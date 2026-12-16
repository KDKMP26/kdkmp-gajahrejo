-- KDKMP Gajahrejo: jalankan di Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null default 'cashier' check (role in ('manager','cashier')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.purchases (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  cashier_id uuid not null references public.profiles(id),
  item text not null check (item in ('LPG 3 Kg','Minyak Kita')),
  nik text not null check (nik ~ '^[0-9]{16}$'),
  kk text not null check (kk ~ '^[0-9]{16}$'),
  buyer_name text,
  quantity numeric(8,2) not null check (quantity > 0),
  constraint item_quantity_limit check (
    (item='LPG 3 Kg' and quantity=1) or
    (item='Minyak Kita' and quantity<=2)
  )
);
create index if not exists purchases_kk_item_created_idx on public.purchases(kk,item,created_at desc);

create or replace function public.current_role()
returns text language sql stable security definer set search_path=public
as $$ select role from public.profiles where id=auth.uid() and active=true $$;

alter table public.profiles enable row level security;
alter table public.purchases enable row level security;

drop policy if exists "profile self or manager read" on public.profiles;
create policy "profile self or manager read" on public.profiles for select to authenticated
using (id=auth.uid() or public.current_role()='manager');

drop policy if exists "manager update profiles" on public.profiles;
create policy "manager update profiles" on public.profiles for update to authenticated
using (public.current_role()='manager') with check (public.current_role()='manager');

drop policy if exists "authenticated read purchases" on public.purchases;
create policy "authenticated read purchases" on public.purchases for select to authenticated
using (public.current_role()='manager' or cashier_id=auth.uid());

-- Kasir bisa melihat transaksi sendiri; manager melihat seluruh transaksi.
-- Pemeriksaan dan pencatatan dilakukan dalam transaksi database agar tidak terjadi race condition.
create or replace function public.check_purchase_quota(p_kk text,p_item text,p_qty numeric)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare last_time timestamptz; used_qty numeric; cutoff interval; max_qty numeric;
begin
 if auth.uid() is null or public.current_role() is null then raise exception 'Akses ditolak'; end if;
 if p_kk !~ '^[0-9]{16}$' then raise exception 'Nomor KK harus 16 digit'; end if;
 if p_item='LPG 3 Kg' then cutoff:=interval '7 days'; max_qty:=1;
 elsif p_item='Minyak Kita' then cutoff:=interval '72 hours'; max_qty:=2;
 else raise exception 'Jenis barang tidak valid'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_kk||p_item,0));
 select coalesce(sum(quantity),0),min(created_at) into used_qty,last_time
 from public.purchases where kk=p_kk and item=p_item and created_at>now()-cutoff;
 if used_qty+p_qty>max_qty then
   return jsonb_build_object('allowed',false,'message','Kuota periode ini sudah terpakai. Jumlah tercatat: '||used_qty);
 end if;
 return jsonb_build_object('allowed',true,'message','Kuota tersedia. Sudah digunakan: '||used_qty||' dari '||max_qty);
end $$;

create or replace function public.record_purchase(p_nik text,p_kk text,p_name text,p_item text,p_qty numeric)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare result jsonb; cutoff interval; max_qty numeric; used_qty numeric;
begin
 if auth.uid() is null or public.current_role() is null then raise exception 'Akses ditolak'; end if;
 if p_nik !~ '^[0-9]{16}$' or p_kk !~ '^[0-9]{16}$' then raise exception 'NIK dan KK harus 16 digit'; end if;
 if p_item='LPG 3 Kg' then cutoff:=interval '7 days'; max_qty:=1;
 elsif p_item='Minyak Kita' then cutoff:=interval '72 hours'; max_qty:=2;
 else raise exception 'Jenis barang tidak valid'; end if;
 if p_qty<=0 or p_qty>max_qty or (p_item='LPG 3 Kg' and p_qty<>1) then raise exception 'Jumlah tidak sesuai ketentuan'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_kk||p_item,0));
 select coalesce(sum(quantity),0) into used_qty from public.purchases
 where kk=p_kk and item=p_item and created_at>now()-cutoff;
 if used_qty+p_qty>max_qty then raise exception 'Pembelian ditolak: kuota periode ini sudah terpakai'; end if;
 insert into public.purchases(cashier_id,item,nik,kk,buyer_name,quantity)
 values(auth.uid(),p_item,p_nik,p_kk,p_name,p_qty);
 return jsonb_build_object('success',true,'message','Transaksi berhasil dicatat.');
end $$;

revoke all on function public.check_purchase_quota(text,text,numeric) from public;
revoke all on function public.record_purchase(text,text,text,text,numeric) from public;
grant execute on function public.check_purchase_quota(text,text,numeric) to authenticated;
grant execute on function public.record_purchase(text,text,text,text,numeric) to authenticated;
grant select on public.profiles,public.purchases to authenticated;

-- LANGKAH BOOTSTRAP MANAGER:
-- 1) Buat user pertama di Authentication > Users > Add user.
-- 2) Salin UUID user tersebut.
-- 3) Jalankan perintah di bawah dengan UUID dan nama manager:
-- insert into public.profiles(id,display_name,role,active)
-- values ('UUID-DARI-AUTH','Manager KDKMP Gajahrejo','manager',true);
--
-- Tambahkan profil kasir setelah akun Auth dibuat:
-- insert into public.profiles(id,display_name,role,active)
-- values ('UUID-KASIR','Nama Kasir','cashier',true);
