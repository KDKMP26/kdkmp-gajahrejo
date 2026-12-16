# Sistem Online KDKMP Gajahrejo

## Isi paket
- `index.html`: aplikasi web merah-putih, login, pembelian, riwayat, dan tampilan manager.
- `supabase-schema.sql`: tabel, keamanan RLS, dan fungsi pembatasan kuota.
- `supabase/functions/create-cashier/`: contoh fungsi server untuk membuat akun kasir secara aman (dilengkapi pada tahap berikutnya).

## Aturan kuota
- LPG 3 Kg: 1 tabung per KK dalam 7 x 24 jam sejak transaksi terakhir yang masih berada dalam periode.
- Minyak Kita: total maksimal 2 liter per KK dalam 72 jam.
- Pembatasan dihitung berdasarkan KK, bukan NIK.
- Fungsi database memakai advisory lock sehingga dua kasir yang bertransaksi bersamaan tidak dapat melewati kuota.

## Tahap 1 — Buat project Supabase
1. Buka https://supabase.com dan buat project baru khusus KDKMP Gajahrejo.
2. Simpan Project URL dan anon/public key dari Project Settings > API.
3. Buka SQL Editor, jalankan seluruh isi `supabase-schema.sql`.

## Tahap 2 — Buat akun manager pertama
1. Buka Authentication > Users > Add user.
2. Buat email dan password manager.
3. Salin UUID user yang dibuat.
4. Jalankan SQL berikut di SQL Editor (ganti UUID dan nama):
   `insert into public.profiles(id,display_name,role,active) values ('UUID-MANAGER','Manager KDKMP Gajahrejo','manager',true);`
5. Login melalui aplikasi menggunakan email dan password tersebut.

## Tahap 3 — Publikasikan melalui GitHub Pages
1. Buat repository GitHub. Untuk data aplikasi ini, repository boleh public karena tidak berisi data warga; jangan pernah commit data transaksi, NIK/KK, password, atau Supabase service_role key.
2. Upload `index.html` ke root repository.
3. Settings > Pages > Deploy from a branch > `main` > `/root`.
4. Buka URL GitHub Pages. Masukkan Supabase Project URL dan anon/public key.

## Tahap 4 — Buat akun kasir
Untuk tahap bootstrap awal, buat akun melalui Authentication > Users > Add user. Salin UUID dan tambahkan profil melalui SQL:
`insert into public.profiles(id,display_name,role,active) values ('UUID-KASIR','Nama Kasir','cashier',true);`

## Catatan penting
- Jangan menaruh `service_role` key di HTML/GitHub.
- Saat ini menu kelola kasir tampil sebagai informasi; pembuatan akun kasir dari dashboard manager perlu Edge Function dengan verifikasi role manager. Ini sengaja dipisahkan agar kredensial admin tidak bocor ke browser.
- Aplikasi saat ini meminta NIK dan KK diketik. Modul OCR/scan KTP merupakan tahap integrasi berikutnya.
- Untuk produksi, tambahkan audit log, backup terjadwal, kebijakan retensi, dan tinjauan perlindungan data pribadi. Batasi akses riwayat kasir sesuai SOP.
- Supabase free tier dapat berubah; periksa batas paket dan kebijakan penyimpanan sebelum dipakai operasional.
