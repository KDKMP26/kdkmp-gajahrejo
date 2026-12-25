const STORAGE_API_KEY = "kds_custom_api_url";
const STORAGE_LOGO_KEY = "kds_custom_logo";
const STORAGE_NAME_KEY = "kds_custom_app_name";
const STORAGE_TAGLINE_KEY = "kds_custom_app_tagline";
const STORAGE_SESSION_KEY = "kds_session";
const DEFAULT_API_URL = window.APP_CONFIG?.API_URL || "";
const APP_NAME = window.APP_CONFIG?.APP_NAME || "KDS-SUBSIDI";
const APP_TAGLINE = window.APP_CONFIG?.APP_TAGLINE || "Sistem Layanan & Transaksi Koperasi";
const DEFAULT_LOGO_URL = window.APP_CONFIG?.LOGO_URL || "./icon-192.png";

// Otomatis simpan URL server & nama koperasi jika klien membuka link khusus dengan ?api=...&name=...
(function autoBindApiFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const apiParam = params.get("api");
  const nameParam = params.get("name");
  let changed = false;

  if (apiParam && apiParam.startsWith("https://script.google.com/")) {
    localStorage.setItem(STORAGE_API_KEY, apiParam.trim());
    changed = true;
  }
  if (nameParam && nameParam.trim()) {
    localStorage.setItem(STORAGE_NAME_KEY, nameParam.trim());
    changed = true;
  }
  if (changed) {
    // Bersihkan URL di address bar agar rapi
    window.history.replaceState({}, document.title, window.location.pathname);
  }
})();

function getActiveApiUrl() {
  return (localStorage.getItem(STORAGE_API_KEY) || DEFAULT_API_URL || "").trim();
}

function getActiveLogoUrl() {
  return localStorage.getItem(STORAGE_LOGO_KEY) || DEFAULT_LOGO_URL;
}

function getActiveAppName() {
  return (localStorage.getItem(STORAGE_NAME_KEY) || APP_NAME).trim();
}

function getActiveAppTagline() {
  return (localStorage.getItem(STORAGE_TAGLINE_KEY) || APP_TAGLINE).trim();
}

const els = {
  brandName: document.getElementById("brandName"),
  brandTagline: document.getElementById("brandTagline"),
  footerText: document.getElementById("footerText"),
  dashTopTitle: document.getElementById("dashTopTitle"),
  menuToggleBtn: document.getElementById("menuToggleBtn"),
  dashSidebar: document.getElementById("dashSidebar"),
  roleAdminPill: document.getElementById("roleAdminPill"),
  roleKasirPill: document.getElementById("roleKasirPill"),
  loginView: document.getElementById("loginView"),
  appView: document.getElementById("appView"),
  username: document.getElementById("username"),
  password: document.getElementById("password"),
  loginBtn: document.getElementById("loginBtn"),
  loginMsg: document.getElementById("loginMsg"),
  customApiUrl: document.getElementById("customApiUrl"),
  saveApiUrlBtn: document.getElementById("saveApiUrlBtn"),
  apiUrlMsg: document.getElementById("apiUrlMsg"),
  logoutBtn: document.getElementById("logoutBtn"),
  userName: document.getElementById("userName"),
  cashier: document.getElementById("cashier"),
  settingsTab: document.getElementById("settingsNavGroup"),
  settingsParentBtn: document.getElementById("settingsParentBtn"),
  settingsSubmenu: document.getElementById("settingsSubmenu"),
  // Dashboard
  statCount: document.getElementById("statCount"),
  statLpg: document.getElementById("statLpg"),
  statOil: document.getElementById("statOil"),
  recentRows: document.getElementById("recentRows"),
  refreshDashboardBtn: document.getElementById("refreshDashboardBtn"),
  // Transaksi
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
  // Pengaturan
  activeDbName: document.getElementById("activeDbName"),
  activeDbLink: document.getElementById("activeDbLink"),
  sheetUrl: document.getElementById("sheetUrl"),
  testDb: document.getElementById("testDb"),
  saveDb: document.getElementById("saveDb"),
  dbMsg: document.getElementById("dbMsg"),
  lpgDays: document.getElementById("lpgDays"),
  lpgLimit: document.getElementById("lpgLimit"),
  oilDays: document.getElementById("oilDays"),
  oilLimit: document.getElementById("oilLimit"),
  saveRules: document.getElementById("saveRules"),
  rulesMsg: document.getElementById("rulesMsg"),
  oldPass: document.getElementById("oldPass"),
  newPass: document.getElementById("newPass"),
  changePass: document.getElementById("changePass"),
  passMsg: document.getElementById("passMsg"),
  // Identitas & Logo
  customBrandName: document.getElementById("customBrandName"),
  customBrandTagline: document.getElementById("customBrandTagline"),
  saveBrandBtn: document.getElementById("saveBrandBtn"),
  resetBrandBtn: document.getElementById("resetBrandBtn"),
  brandMsg: document.getElementById("brandMsg"),
  logoPreview: document.getElementById("logoPreview"),
  logoFileInput: document.getElementById("logoFileInput"),
  saveLogoBtn: document.getElementById("saveLogoBtn"),
  resetLogoBtn: document.getElementById("resetLogoBtn"),
  logoMsg: document.getElementById("logoMsg"),
  // Modal
  popupModal: document.getElementById("popupModal"),
  popupBadge: document.getElementById("popupBadge"),
  popupTitle: document.getElementById("popupTitle"),
  popupDesc: document.getElementById("popupDesc"),
  popupCloseBtn: document.getElementById("popupCloseBtn")
};

let session = null;
let lastLookedUpNik = "";

function applyBrandIdentity() {
  const activeName = getActiveAppName();
  const activeTagline = getActiveAppTagline();
  const activeLogo = getActiveLogoUrl();

  document.title = activeName;
  if (els.brandName) els.brandName.textContent = activeName;
  if (els.brandTagline) els.brandTagline.textContent = activeTagline;
  if (els.dashTopTitle) els.dashTopTitle.textContent = `Dasbor · ${activeName}`;
  if (els.footerText) els.footerText.textContent = `© ${activeName} · Data tersimpan di Google Spreadsheet koperasi`;

  if (els.customBrandName) els.customBrandName.value = activeName;
  if (els.customBrandTagline) els.customBrandTagline.value = activeTagline;

  const markEl = document.querySelector("header .mark");
  if (markEl) {
    markEl.innerHTML = `<img src="${activeLogo}" alt="Logo ${activeName}" class="brand-logo">`;
  }
  if (els.logoPreview) {
    els.logoPreview.src = activeLogo;
  }

  let iconLink = document.querySelector('link[rel="icon"]');
  if (!iconLink) {
    iconLink = document.createElement("link");
    iconLink.rel = "icon";
    document.head.appendChild(iconLink);
  }
  iconLink.type = "image/png";
  iconLink.href = activeLogo;

  let appleLink = document.querySelector('link[rel="apple-touch-icon"]');
  if (!appleLink) {
    appleLink = document.createElement("link");
    appleLink.rel = "apple-touch-icon";
    document.head.appendChild(appleLink);
  }
  appleLink.href = activeLogo;

  if (els.customApiUrl) {
    els.customApiUrl.value = getActiveApiUrl();
  }
}

applyBrandIdentity();

function setMsg(el, text, isError = false) {
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? "#b42318" : "#067647";
}

// --- Buka / Tutup Sidebar Kiri (Tombol Garis Tiga ☰) ---
els.menuToggleBtn?.addEventListener("click", () => {
  els.dashSidebar?.classList.toggle("collapsed");
});

// --- Pengaturan Ganti Nama & Tagline ---
els.saveBrandBtn?.addEventListener("click", () => {
  const name = (els.customBrandName?.value || "").trim();
  const tagline = (els.customBrandTagline?.value || "").trim();
  if (!name) return setMsg(els.brandMsg, "Nama koperasi/toko tidak boleh kosong.", true);

  localStorage.setItem(STORAGE_NAME_KEY, name);
  if (tagline) localStorage.setItem(STORAGE_TAGLINE_KEY, tagline);
  else localStorage.removeItem(STORAGE_TAGLINE_KEY);

  applyBrandIdentity();
  setMsg(els.brandMsg, "Nama aplikasi berhasil diperbarui!");
});

els.resetBrandBtn?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_NAME_KEY);
  localStorage.removeItem(STORAGE_TAGLINE_KEY);
  applyBrandIdentity();
  setMsg(els.brandMsg, "Nama dikembalikan ke bawaan.");
});

// --- Pengaturan Ganti Logo ---
let pendingLogoDataUrl = "";

els.logoFileInput?.addEventListener("change", () => {
  const file = els.logoFileInput.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    setMsg(els.logoMsg, "Ukuran gambar maksimal 2 MB.", true);
    els.logoFileInput.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 256;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      pendingLogoDataUrl = canvas.toDataURL("image/png");
      if (els.logoPreview) els.logoPreview.src = pendingLogoDataUrl;
      setMsg(els.logoMsg, "Preview diperbarui. Klik 'Simpan Logo' untuk menerapkan.");
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

els.saveLogoBtn?.addEventListener("click", () => {
  if (!pendingLogoDataUrl) {
    return setMsg(els.logoMsg, "Pilih file logo baru terlebih dahulu.", true);
  }
  try {
    localStorage.setItem(STORAGE_LOGO_KEY, pendingLogoDataUrl);
    applyBrandIdentity();
    setMsg(els.logoMsg, "Logo berhasil diperbarui!");
  } catch (err) {
    setMsg(els.logoMsg, "Gagal menyimpan logo: memori browser penuh.", true);
  }
});

els.resetLogoBtn?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_LOGO_KEY);
  pendingLogoDataUrl = "";
  if (els.logoFileInput) els.logoFileInput.value = "";
  applyBrandIdentity();
  setMsg(els.logoMsg, "Logo dikembalikan ke bawaan.");
});

// Simpan URL Apps Script kustom dari halaman login
els.saveApiUrlBtn?.addEventListener("click", () => {
  const url = (els.customApiUrl?.value || "").trim();
  if (!url) {
    localStorage.removeItem(STORAGE_API_KEY);
    return setMsg(els.apiUrlMsg, "URL dikembalikan ke default config.js.");
  }
  if (!url.startsWith("https://script.google.com/")) {
    return setMsg(els.apiUrlMsg, "URL harus diawali https://script.google.com/", true);
  }
  localStorage.setItem(STORAGE_API_KEY, url);
  setMsg(els.apiUrlMsg, "URL Server berhasil disimpan di perangkat ini.");
});

const productButtons = document.querySelectorAll(".product-btn");
function setSelectedProduct(productName) {
  const selected = productName || "LPG 3 KG";
  if (els.product) els.product.value = selected;
  productButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.product === selected);
  });
}

productButtons.forEach((btn) => {
  btn.addEventListener("click", () => setSelectedProduct(btn.dataset.product));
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
  const url = getActiveApiUrl();
  if (!url || url.includes("AKfycbx...")) {
    throw new Error("URL Server belum diatur. Buka 'Atur Koneksi Server' atau isi API_URL di config.js.");
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  const text = await res.text();
  return JSON.parse(text);
}

function switchTab(tabName) {
  document.querySelectorAll(".tabs button[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  // Sembunyikan semua panel
  const panels = [
    "dashboardTab",
    "purchaseTab",
    "historyTab",
    "settingsDbTab",
    "settingsRulesTab",
    "settingsPassTab",
    "settingsLogoTab"
  ];
  panels.forEach((id) => document.getElementById(id)?.classList.add("hidden"));

  // Tampilkan panel yang dipilih
  const map = {
    dashboard: "dashboardTab",
    purchase: "purchaseTab",
    history: "historyTab",
    "settings-db": "settingsDbTab",
    "settings-rules": "settingsRulesTab",
    "settings-pass": "settingsPassTab",
    "settings-logo": "settingsLogoTab"
  };
  const targetId = map[tabName] || "dashboardTab";
  document.getElementById(targetId)?.classList.remove("hidden");

  // Otomatis sembunyikan kembali sidebar setelah memilih menu
  els.dashSidebar?.classList.add("collapsed");

  if (tabName === "dashboard") {
    refreshStats();
    loadRecentTransactions();
  }
  if (tabName === "settings-db") loadActiveDbInfo();
}

document.querySelectorAll(".tabs button[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// Buka / tutup submenu Pengaturan saat diklik
els.settingsParentBtn?.addEventListener("click", () => {
  els.settingsSubmenu?.classList.toggle("hidden");
  const isOpen = !els.settingsSubmenu?.classList.contains("hidden");
  els.settingsParentBtn.textContent = isOpen ? "Pengaturan ▴" : "Pengaturan ▾";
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
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));

    const isAdmin = session.role === "SUPERADMIN";
    els.roleAdminPill?.classList.toggle("active", isAdmin);
    els.roleKasirPill?.classList.toggle("active", !isAdmin);

    els.userName.textContent = session.name || session.username;
    els.cashier.value = session.username;
    els.settingsTab?.classList.toggle("hidden", !isAdmin);

    // Tutup submenu secara default setiap kali login
    els.settingsSubmenu?.classList.add("hidden");
    if (els.settingsParentBtn) els.settingsParentBtn.textContent = "Pengaturan ▾";

    els.loginView.classList.add("hidden");
    els.appView.classList.remove("hidden");
    setMsg(els.loginMsg, "");
    switchTab("dashboard");
    await refreshStats();
    await loadRecentTransactions();
  } catch (err) {
    setMsg(els.loginMsg, err.message, true);
  }
});

els.logoutBtn.addEventListener("click", () => {
  session = null;
  localStorage.removeItem(STORAGE_SESSION_KEY);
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
  } catch (_) {}
}

async function loadRecentTransactions() {
  if (!session || !els.recentRows) return;
  els.recentRows.innerHTML = `<tr><td colspan="4">Memuat data...</td></tr>`;
  try {
    const data = await apiPost({ action: "history", token: session.token });
    const rows = (data.rows || []).slice(0, 5);
    if (!rows.length) {
      els.recentRows.innerHTML = `<tr><td colspan="4">Belum ada transaksi.</td></tr>`;
      return;
    }
    els.recentRows.innerHTML = rows
      .map((r) => `<tr><td>${r.time}</td><td>${r.product}</td><td>${r.name}</td><td>${r.qty}</td></tr>`)
      .join("");
  } catch (err) {
    els.recentRows.innerHTML = `<tr><td colspan="4">${err.message}</td></tr>`;
  }
}

els.refreshDashboardBtn?.addEventListener("click", () => {
  refreshStats();
  loadRecentTransactions();
});

async function loadActiveDbInfo() {
  if (!session || !els.activeDbName) return;
  els.activeDbName.textContent = "Memuat info database...";
  if (els.activeDbLink) {
    els.activeDbLink.textContent = "";
    els.activeDbLink.removeAttribute("href");
  }
  try {
    const data = await apiPost({ action: "getDbInfo", token: session.token });
    if (data.ok) {
      els.activeDbName.textContent = data.name || "Tanpa Nama";
      if (els.activeDbLink && data.url) {
        els.activeDbLink.href = data.url;
        els.activeDbLink.textContent = "Buka Spreadsheet ↗";
      }
      if (els.sheetUrl && !els.sheetUrl.value) {
        els.sheetUrl.value = data.url || "";
      }
    } else {
      els.activeDbName.textContent = "Gagal memuat info database.";
    }
  } catch (err) {
    els.activeDbName.textContent = "Error: " + err.message;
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
      showPopup("error", isQuotaError ? "Tidak Bisa Lanjut Transaksi" : "Transaksi Gagal", msg);
      return;
    }

    const okMsg = data.message || "Transaksi tersimpan.";
    setMsg(els.txMsg, okMsg, false);
    lastLookedUpNik = payload.nik;
    els.qty.value = "1";
    setSelectedProduct("LPG 3 KG");
    await refreshStats();
    await loadRecentTransactions();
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

// --- Pengaturan Database, Aturan & Password ---
els.testDb?.addEventListener("click", async () => {
  if (!session) return;
  setMsg(els.dbMsg, "Menguji koneksi spreadsheet...");
  try {
    const data = await apiPost({
      action: "testDb",
      token: session.token,
      sheetUrl: els.sheetUrl.value.trim()
    });
    setMsg(els.dbMsg, data.message || (data.ok ? "Koneksi berhasil." : "Koneksi gagal."), !data.ok);
  } catch (err) {
    setMsg(els.dbMsg, err.message, true);
  }
});

els.saveDb?.addEventListener("click", async () => {
  if (!session) return;
  setMsg(els.dbMsg, "Menyimpan link database...");
  try {
    const data = await apiPost({
      action: "saveDb",
      token: session.token,
      sheetUrl: els.sheetUrl.value.trim()
    });
    setMsg(els.dbMsg, data.message || (data.ok ? "Database disimpan." : "Gagal menyimpan database."), !data.ok);
    if (data.ok) loadActiveDbInfo();
  } catch (err) {
    setMsg(els.dbMsg, err.message, true);
  }
});

els.saveRules?.addEventListener("click", async () => {
  if (!session) return;
  setMsg(els.rulesMsg, "Menyimpan aturan pembelian...");
  try {
    const data = await apiPost({
      action: "saveRules",
      token: session.token,
      lpgDays: Number(els.lpgDays.value),
      lpgLimit: Number(els.lpgLimit.value),
      oilDays: Number(els.oilDays.value),
      oilLimit: Number(els.oilLimit.value)
    });
    setMsg(els.rulesMsg, data.message || (data.ok ? "Aturan tersimpan." : "Gagal menyimpan aturan."), !data.ok);
  } catch (err) {
    setMsg(els.rulesMsg, err.message, true);
  }
});

els.changePass?.addEventListener("click", async () => {
  if (!session) return;
  setMsg(els.passMsg, "Mengubah password...");
  try {
    const data = await apiPost({
      action: "changePass",
      token: session.token,
      oldPass: els.oldPass.value,
      newPass: els.newPass.value
    });
    setMsg(els.passMsg, data.message || (data.ok ? "Password berhasil diubah." : "Gagal mengubah password."), !data.ok);
    if (data.ok) {
      els.oldPass.value = "";
      els.newPass.value = "";
    }
  } catch (err) {
    setMsg(els.passMsg, err.message, true);
  }
});

// --- OCR KTP & KK ---
function normalizeOcrDigits(text) {
  return String(text || "")
    .replace(/[OoQD]/g, "0")
    .replace(/[Il|]/g, "1")
    .replace(/[Ss]/g, "5")
    .replace(/B/g, "8")
    .replace(/Z/g, "2");
}

function preprocessImageForOcr(file, mode = "full") {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const maxW = 1600;
        const scale = Math.min(1, maxW / img.width);
        const srcW = Math.round(img.width * scale);
        const srcH = Math.round(img.height * scale);
        const cropH = mode === "ktp" ? Math.round(srcH * 0.55) : srcH;

        const canvas = document.createElement("canvas");
        canvas.width = srcW;
        canvas.height = cropH;
        const ctx = canvas.getContext("2d");

        ctx.filter = "grayscale(100%) contrast(175%) brightness(105%)";
        ctx.drawImage(img, 0, 0, srcW, srcH);

        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          blob ? resolve(blob) : reject(new Error("Gagal memproses gambar OCR."));
        }, "image/png");
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("File gambar tidak dapat dibaca."));
    };
    img.src = url;
  });
}

function extractId16(text, keywordRegex) {
  const lines = String(text || "").split(/\r?\n/);
  for (const line of lines) {
    if (keywordRegex.test(line)) {
      const cleaned = normalizeOcrDigits(line).replace(/\D/g, "");
      const m = cleaned.match(/\d{16}/);
      if (m) return m[0];
    }
  }
  const fallback = normalizeOcrDigits(text).match(/\b\d{16}\b/g) || [];
  return fallback[0] || "";
}

els.scanBtn.addEventListener("click", async () => {
  const ktpInput = document.getElementById("ktpPhoto");
  const kkInput = document.getElementById("kkPhoto");
  const ktpFile = ktpInput.files[0];
  const kkFile = kkInput.files[0];

  if (!ktpFile && !kkFile) {
    return setMsg(els.ocrMsg, "Pilih foto KTP atau KK terlebih dahulu.", true);
  }
  if (typeof Tesseract === "undefined") {
    return setMsg(els.ocrMsg, "Library OCR lokal belum termuat. Periksa koneksi internet.", true);
  }

  els.scanBtn.disabled = true;
  setMsg(els.ocrMsg, "Membaca foto secara lokal (OCR)...");
  try {
    let nikCandidate = "";
    let kkCandidate = "";

    if (ktpFile) {
      const ktpBlob = await preprocessImageForOcr(ktpFile, "ktp");
      const { data } = await Tesseract.recognize(ktpBlob, "ind", {
        tessedit_pageseg_mode: "6"
      });
      nikCandidate = extractId16(data.text, /\b(nik|n[il]k)\b/i);
    }

    if (kkFile) {
      const kkBlob = await preprocessImageForOcr(kkFile, "kk");
      const { data } = await Tesseract.recognize(kkBlob, "ind", {
        tessedit_pageseg_mode: "6"
      });
      kkCandidate = extractId16(data.text, /\b(kk|kartu\s*keluarga|no\.?\s*kk)\b/i);
    }

    let foundInDb = false;
    if (nikCandidate) {
      els.nik.value = nikCandidate;
      foundInDb = await lookupWargaByNik(nikCandidate, true);
    }
    if (!foundInDb && kkCandidate && !els.kk.value) {
      els.kk.value = kkCandidate;
    }

    ktpInput.value = "";
    kkInput.value = "";

    setMsg(
      els.ocrMsg,
      foundInDb
        ? `OCR selesai (NIK ${nikCandidate}); KK & Nama otomatis dari database warga.`
        : `OCR selesai (NIK: ${nikCandidate || "-"}, KK: ${kkCandidate || "-"}). Periksa sebelum simpan.`
    );
  } catch (err) {
    setMsg(els.ocrMsg, "Gagal OCR: " + err.message, true);
  } finally {
    els.scanBtn.disabled = false;
  }
});

// --- PULIHKAN SESI OTOMATIS SAAT HALAMAN DI-RELOAD ---
(function restoreSessionOnLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || !saved.token) return;

    session = saved;
    const isAdmin = session.role === "SUPERADMIN";
    els.roleAdminPill?.classList.toggle("active", isAdmin);
    els.roleKasirPill?.classList.toggle("active", !isAdmin);

    if (els.userName) els.userName.textContent = session.name || session.username;
    if (els.cashier) els.cashier.value = session.username;
    els.settingsTab?.classList.toggle("hidden", !isAdmin);

    els.loginView.classList.add("hidden");
    els.appView.classList.remove("hidden");
    switchTab("dashboard");
    refreshStats();
    loadRecentTransactions();
  } catch (_) {
    localStorage.removeItem(STORAGE_SESSION_KEY);
  }
})();
