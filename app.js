const API_URL = window.APP_CONFIG?.API_URL || "";

const els = {
  loginView: document.getElementById("loginView"),
  appView: document.getElementById("appView"),
  username: document.getElementById("username"),
  password: document.getElementById("password"),
  loginBtn: document.getElementById("loginBtn"),
  loginMsg: document.getElementById("loginMsg"),
  logoutBtn: document.getElementById("logoutBtn"),
  userName: document.getElementById("userName"),
  cashier: document.getElementById("cashier"),
  settingsTab: document.getElementById("settingsTab"),
  statCount: document.getElementById("statCount"),
  statLpg: document.getElementById("statLpg"),
  statOil: document.getElementById("statOil"),
  kk: document.getElementById("kk"),
  nik: document.getElementById("nik"),
  customerName: document.getElementById("customerName"),
  product: document.getElementById("product"),
  qty: document.getElementById("qty"),
  saveTx: document.getElementById("saveTx"),
  txMsg: document.getElementById("txMsg"),
  loadHistory: document.getElementById("loadHistory"),
  historyRows: document.getElementById("historyRows"),
  scanBtn: document.getElementById("scanBtn"),
  ocrMsg: document.getElementById("ocrMsg"),
  popupModal: document.getElementById("popupModal"),
  popupBadge: document.getElementById("popupBadge"),
  popupTitle: document.getElementById("popupTitle"),
  popupDesc: document.getElementById("popupDesc"),
  popupCloseBtn: document.getElementById("popupCloseBtn")
};

let session = null;
let lastLookedUpNik = "";

const productButtons = document.querySelectorAll(".product-btn");
function setSelectedProduct(productName) {
  const selected = productName || "LPG 3 KG";
  if (els.product) els.product.value = selected;
  productButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.product === selected);
  });
}

productButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setSelectedProduct(btn.dataset.product);
  });
});

function showPopup(type, title, message) {
  if (!els.popupModal) return;
  const isSuccess = type === "success";
  els.popupBadge.textContent = isSuccess ? "BERHASIL" : "BATAS TERCAPAI";
  els.popupBadge.className = `modal-badge ${isSuccess ? "success" : "error"}`;
  els.popupTitle.textContent = title;
  els.popupDesc.textContent = message;
  els.popupModal.classList.remove("hidden");
}

function hidePopup() {
  if (!els.popupModal) return;
  els.popupModal.classList.add("hidden");
}

els.popupCloseBtn?.addEventListener("click", hidePopup);
els.popupModal?.addEventListener("click", (e) => {
  if (e.target === els.popupModal) hidePopup();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && els.popupModal && !els.popupModal.classList.contains("hidden")) {
    hidePopup();
  }
});

async function apiPost(payload) {
  if (!API_URL || API_URL.includes("AKfycbx...")) {
    throw new Error("API_URL di config.js belum diatur.");
  }
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  const text = await res.text();
  return JSON.parse(text);
}

function setMsg(el, text, isError = false) {
  el.textContent = text;
  el.style.color = isError ? "#b42318" : "#067647";
}

function switchTab(tabName) {
  document.querySelectorAll(".tabs button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.getElementById("purchaseTab").classList.toggle("hidden", tabName !== "purchase");
  document.getElementById("historyTab").classList.toggle("hidden", tabName !== "history");
  document.getElementById("settingsTabPanel").classList.toggle("hidden", tabName !== "settings");
}

document.querySelectorAll(".tabs button").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

els.loginBtn.addEventListener("click", async () => {
  setMsg(els.loginMsg, "Memproses masuk...");
  try {
    const data = await apiPost({
      action: "login",
      username: els.username.value.trim(),
      password: els.password.value
    });
    if (!data.ok) return setMsg(els.loginMsg, data.message || "Login gagal.", true);

    session = data.session;
    els.userName.textContent = session.name || session.username;
    els.cashier.value = session.username;
    els.settingsTab.classList.toggle("hidden", session.role !== "SUPERADMIN");

    els.loginView.classList.add("hidden");
    els.appView.classList.remove("hidden");
    setMsg(els.loginMsg, "");
    await refreshStats();
  } catch (err) {
    setMsg(els.loginMsg, err.message, true);
  }
});

els.logoutBtn.addEventListener("click", () => {
  session = null;
  lastLookedUpNik = "";
  els.password.value = "";
  els.appView.classList.add("hidden");
  els.loginView.classList.remove("hidden");
});

async function refreshStats() {
  if (!session) return;
  try {
    const data = await apiPost({ action: "stats", token: session.token });
    if (data.ok && data.stats) {
      els.statCount.textContent = data.stats.count ?? 0;
      els.statLpg.textContent = data.stats.lpg ?? 0;
      els.statOil.textContent = data.stats.oil ?? 0;
    }
  } catch (_) {
    // Abaikan kegagalan sinkronisasi awal statistik
  }
}

async function lookupWargaByNik(nik, force = false) {
  const cleanNik = String(nik || "").replace(/\D/g, "");
  if (cleanNik.length !== 16 || !session) return false;
  if (!force && cleanNik === lastLookedUpNik) return false;

  lastLookedUpNik = cleanNik;
  setMsg(els.txMsg, "Mencari data NIK di database warga...");
  try {
    const data = await apiPost({
      action: "lookupNik",
      token: session.token,
      nik: cleanNik
    });
    if (data.ok && data.found && data.warga) {
      els.kk.value = data.warga.kk || "";
      els.customerName.value = data.warga.name || "";
      setMsg(els.txMsg, `Data ditemukan: ${data.warga.name} (KK & Nama terisi otomatis).`);
      return true;
    }
    setMsg(els.txMsg, "NIK belum terdaftar. Lengkapi No. KK & Nama untuk mendaftar.", true);
    return false;
  } catch (err) {
    setMsg(els.txMsg, "Gagal cek NIK: " + err.message, true);
    return false;
  }
}

els.nik.addEventListener("input", () => {
  const cleanNik = els.nik.value.replace(/\D/g, "");
  if (cleanNik !== els.nik.value) els.nik.value = cleanNik;
  if (cleanNik.length === 16) lookupWargaByNik(cleanNik);
});

els.kk.addEventListener("input", () => {
  const cleanKk = els.kk.value.replace(/\D/g, "");
  if (cleanKk !== els.kk.value) els.kk.value = cleanKk;
});

els.saveTx.addEventListener("click", async () => {
  if (!session) return;
  els.saveTx.disabled = true;
  setMsg(els.txMsg, "Menyimpan transaksi...");
  try {
    const payload = {
      action: "saveTx",
      token: session.token,
      product: els.product.value,
      kk: els.kk.value.trim(),
      nik: els.nik.value.trim(),
      customerName: els.customerName.value.trim(),
      qty: Number(els.qty.value || 1),
      cashier: session.username
    };
    const data = await apiPost(payload);
    if (!data.ok) {
      const msg = data.message || "Gagal menyimpan transaksi.";
      setMsg(els.txMsg, msg, true);
      const isQuotaError = /batas|kuota|maks/i.test(msg);
      showPopup(
        "error",
        isQuotaError ? "Tidak Bisa Lanjut Transaksi" : "Transaksi Gagal",
        msg
      );
      return;
    }

    const okMsg = data.message || "Transaksi tersimpan.";
    setMsg(els.txMsg, okMsg, false);
    lastLookedUpNik = payload.nik;
    els.qty.value = "1";
    setSelectedProduct("LPG 3 KG");
    await refreshStats();
    showPopup("success", "Transaksi Berhasil", okMsg);
  } catch (err) {
    setMsg(els.txMsg, err.message, true);
    showPopup("error", "Gangguan Koneksi", err.message);
  } finally {
    els.saveTx.disabled = false;
  }
});

els.loadHistory.addEventListener("click", async () => {
  if (!session) return;
  els.historyRows.innerHTML = `<tr><td colspan="5">Memuat...</td></tr>`;
  try {
    const data = await apiPost({
      action: "history",
      token: session.token,
      fromDate: document.getElementById("fromDate").value,
      toDate: document.getElementById("toDate").value
    });
    const rows = data.rows || [];
    if (!rows.length) {
      els.historyRows.innerHTML = `<tr><td colspan="5">Tidak ada data.</td></tr>`;
      return;
    }
    els.historyRows.innerHTML = rows
      .map(
        (r) =>
          `<tr><td>${r.time}</td><td>${r.product}</td><td>${r.kk}</td><td>${r.name}</td><td>${r.qty}</td></tr>`
      )
      .join("");
  } catch (err) {
    els.historyRows.innerHTML = `<tr><td colspan="5">${err.message}</td></tr>`;
  }
});

els.scanBtn.addEventListener("click", async () => {
  const ktpFile = document.getElementById("ktpPhoto").files[0];
  const kkFile = document.getElementById("kkPhoto").files[0];
  if (!ktpFile && !kkFile) {
    return setMsg(els.ocrMsg, "Pilih foto KTP atau KK terlebih dahulu.", true);
  }
  setMsg(els.ocrMsg, "Membaca gambar dengan OCR...");
  try {
    let combinedText = "";
    for (const file of [ktpFile, kkFile].filter(Boolean)) {
      const { data } = await Tesseract.recognize(file, "ind");
      combinedText += "\n" + data.text;
    }
    const digits = combinedText.match(/\b\d{16}\b/g) || [];
    let foundInDb = false;

    if (digits[0]) {
      els.nik.value = digits[0];
      foundInDb = await lookupWargaByNik(digits[0], true);
    }
    if (!foundInDb && digits[1] && !els.kk.value) {
      els.kk.value = digits[1];
    }

    setMsg(
      els.ocrMsg,
      foundInDb
        ? "OCR KTP selesai; KK & Nama otomatis diambil dari database warga."
        : "OCR selesai. Periksa kembali NIK, KK, dan nama."
    );
  } catch (err) {
    setMsg(els.ocrMsg, "Gagal OCR: " + err.message, true);
  }
});
