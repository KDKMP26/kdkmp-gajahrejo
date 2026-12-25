const STORAGE_API_KEY = "kds_custom_api_url";
const STORAGE_LOGO_KEY = "kds_custom_logo";
const STORAGE_NAME_KEY = "kds_custom_app_name";
const STORAGE_TAGLINE_KEY = "kds_custom_app_tagline";
const STORAGE_SESSION_KEY = "kds_session";
const STORAGE_INV_KEY = "kds_inventory_items";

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
  // Brand & Header
  brandName: document.getElementById("brandName"),
  brandTagline: document.getElementById("brandTagline"),
  sidebarLogo: document.getElementById("sidebarLogo"),
  sidebarBrandName: document.getElementById("sidebarBrandName"),
  sidebarBrandTagline: document.getElementById("sidebarBrandTagline"),
  footerText: document.getElementById("footerText"),

  // Navigation & Sidebar
  menuToggleBtn: document.getElementById("menuToggleBtn"),
  sidebarCloseBtn: document.getElementById("sidebarCloseBtn"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  dashSidebar: document.getElementById("dashSidebar"),
  globalSearch: document.getElementById("globalSearch"),
  userName: document.getElementById("userName"),
  userRoleText: document.getElementById("userRoleText"),
  roleBadge: document.querySelector(".role-badge"),
  settingsNavGroup: document.getElementById("settingsNavGroup"),

  // Views & Auth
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
  sidebarLogoutBtn: document.getElementById("sidebarLogoutBtn"),

  // Status Sheets
  activeDbLabel: document.getElementById("activeDbLabel"),
  sheetsViewLink: document.getElementById("sheetsViewLink"),

  // Dashboard: Cek NIK / KK
  btnSearchNik: document.getElementById("btnSearchNik"),
  btnSearchKk: document.getElementById("btnSearchKk"),
  nikInputCheck: document.getElementById("nikInputCheck"),
  btnCheckNikSubmit: document.getElementById("btnCheckNikSubmit"),
  checkResultBox: document.getElementById("checkResultBox"),

  // Dashboard: Tabel Terbaru & Pagination
  recentRows: document.getElementById("recentRows"),
  pageSizeSelect: document.getElementById("pageSizeSelect"),
  paginationInfo: document.getElementById("paginationInfo"),
  btnPrevPage: document.getElementById("btnPrevPage"),
  btnNextPage: document.getElementById("btnNextPage"),
  pageNumberDisplay: document.getElementById("pageNumberDisplay"),

  // Transaksi
  kk: document.getElementById("kk"),
  nik: document.getElementById("nik"),
  customerName: document.getElementById("customerName"),
  product: document.getElementById("product"),
  qty: document.getElementById("qty"),
  cashier: document.getElementById("cashier"),
  saveTx: document.getElementById("saveTx"),
  txMsg: document.getElementById("txMsg"),
  scanBtn: document.getElementById("scanBtn"),
  ocrMsg: document.getElementById("ocrMsg"),

  // Inventory Barang
  invListRows: document.getElementById("invListRows"),
  invLowRows: document.getElementById("invLowRows"),
  invSelectExisting: document.getElementById("invSelectExisting"),
  invCode: document.getElementById("invCode"),
  invName: document.getElementById("invName"),
  invUnit: document.getElementById("invUnit"),
  invMinStock: document.getElementById("invMinStock"),
  invQty: document.getElementById("invQty"),
  invQtyLabel: document.getElementById("invQtyLabel"),
  invSaveBtn: document.getElementById("invSaveBtn"),
  invMsg: document.getElementById("invMsg"),

  // Opname Stok
  opnameItemSelect: document.getElementById("opnameItemSelect"),
  opnameSystemStock: document.getElementById("opnameSystemStock"),
  opnamePhysicalStock: document.getElementById("opnamePhysicalStock"),
  opnameNote: document.getElementById("opnameNote"),
  saveOpnameBtn: document.getElementById("saveOpnameBtn"),
  opnameMsg: document.getElementById("opnameMsg"),

  // Anggota / Penerima
  memNik: document.getElementById("memNik"),
  memKk: document.getElementById("memKk"),
  memName: document.getElementById("memName"),
  addMemberBtn: document.getElementById("addMemberBtn"),
  memMsg: document.getElementById("memMsg"),
  memberSearch: document.getElementById("memberSearch"),
  refreshMembersBtn: document.getElementById("refreshMembersBtn"),
  membersRows: document.getElementById("membersRows"),

  // Riwayat
  fromDate: document.getElementById("fromDate"),
  toDate: document.getElementById("toDate"),
  loadHistory: document.getElementById("loadHistory"),
  historyRows: document.getElementById("historyRows"),

  // Pengaturan Database
  activeDbName: document.getElementById("activeDbName"),
  activeDbLink: document.getElementById("activeDbLink"),
  sheetUrl: document.getElementById("sheetUrl"),
  testDb: document.getElementById("testDb"),
  saveDb: document.getElementById("saveDb"),
  dbMsg: document.getElementById("dbMsg"),

  // Pengaturan Aturan
  lpgDays: document.getElementById("lpgDays"),
  lpgLimit: document.getElementById("lpgLimit"),
  oilDays: document.getElementById("oilDays"),
  oilLimit: document.getElementById("oilLimit"),
  saveRules: document.getElementById("saveRules"),
  rulesMsg: document.getElementById("rulesMsg"),

  // Pengaturan Password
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
let checkMode = "nik"; // "nik" | "kk"
let allRecentRows = [];
let currentPage = 1;
let pageSize = 10;

// --- Identitas & Logo ---
function applyBrandIdentity() {
  const activeName = getActiveAppName();
  const activeTagline = getActiveAppTagline();
  const activeLogo = getActiveLogoUrl();

  document.title = activeName;
  if (els.brandName) els.brandName.textContent = activeName;
  if (els.brandTagline) els.brandTagline.textContent = activeTagline;
  if (els.sidebarBrandName) els.sidebarBrandName.textContent = activeName;
  if (els.sidebarBrandTagline) els.sidebarBrandTagline.textContent = activeTagline;
  if (els.footerText) els.footerText.textContent = `© ${activeName} · Data tersimpan di Google Spreadsheet koperasi`;

  if (els.customBrandName) els.customBrandName.value = activeName;
  if (els.customBrandTagline) els.customBrandTagline.value = activeTagline;

  const markEl = document.querySelector("header .mark");
  if (markEl) {
    markEl.innerHTML = `<img src="${activeLogo}" alt="Logo ${activeName}" class="brand-logo">`;
  }
  if (els.sidebarLogo) els.sidebarLogo.src = activeLogo;
  if (els.logoPreview) els.logoPreview.src = activeLogo;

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

// --- Sidebar Drawer Controls ---
function openSidebar() {
  els.dashSidebar?.classList.remove("collapsed");
  els.sidebarOverlay?.classList.remove("hidden");
}

function closeSidebar() {
  els.dashSidebar?.classList.add("collapsed");
  els.sidebarOverlay?.classList.add("hidden");
}

els.menuToggleBtn?.addEventListener("click", () => {
  const isClosed = els.dashSidebar?.classList.contains("collapsed");
  isClosed ? openSidebar() : closeSidebar();
});
els.sidebarCloseBtn?.addEventListener("click", closeSidebar);
els.sidebarOverlay?.addEventListener("click", closeSidebar);

// --- Collapsible Menu (Inventory Barang) ---
document.querySelectorAll(".collapsible-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const content = trigger.nextElementSibling;
    if (content && content.classList.contains("collapsible-content")) {
      content.classList.toggle("show");
    }
  });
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

// --- Simpan URL Apps Script kustom ---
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

// --- Product Picker ---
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

// --- Modal Popup ---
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
  els.popupModal?.classList.add("hidden");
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

// --- API Helper ---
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

// --- Tab Navigation ---
function switchTab(tabName) {
  document.querySelectorAll("#dashSidebar button[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  const panels = [
    "dashboardTab",
    "purchaseTab",
    "invListTab",
    "invAddTab",
    "invLowTab",
    "membersTab",
    "historyTab",
    "settingsDbTab",
    "settingsRulesTab",
    "settingsPassTab",
    "settingsLogoTab"
  ];
  panels.forEach((id) => document.getElementById(id)?.classList.add("hidden"));

  const map = {
    dashboard: "dashboardTab",
    purchase: "purchaseTab",
    "inv-list": "invListTab",
    "inv-add": "invAddTab",
    "inv-low": "invLowTab",
    members: "membersTab",
    history: "historyTab",
    "settings-db": "settingsDbTab",
    "settings-rules": "settingsRulesTab",
    "settings-pass": "settingsPassTab",
    "settings-logo": "settingsLogoTab"
  };
  const targetId = map[tabName] || "dashboardTab";
  document.getElementById(targetId)?.classList.remove("hidden");

  closeSidebar();

  if (tabName === "dashboard") {
    loadRecentTransactions();
    loadActiveDbInfo();
  }
  if (tabName === "inv-list") renderInventoryList();
  if (tabName === "inv-add") {
    renderInventorySelectOptions();
    renderOpnameSelectOptions();
  }
  if (tabName === "inv-low") renderLowStockList();
  if (tabName === "members") loadMembers();
  if (tabName === "settings-db") {
    loadActiveDbInfo();
  }
}

document.querySelectorAll("#dashSidebar button[data-tab]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// --- Auth: Role UI Helper ---
function applySessionUI() {
  if (!session) return;
  const isAdmin = session.role === "SUPERADMIN";
  const roleLabel = isAdmin ? "Admin" : "Kasir";

  if (els.userName) els.userName.textContent = session.name || session.username;
  if (els.userRoleText) els.userRoleText.textContent = roleLabel;
  if (els.roleBadge) els.roleBadge.textContent = roleLabel;
  if (els.cashier) els.cashier.value = session.username;
  els.settingsNavGroup?.classList.toggle("hidden", !isAdmin);
}

els.loginBtn?.addEventListener("click", async () => {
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
    applySessionUI();

    els.loginView.classList.add("hidden");
    els.appView.classList.remove("hidden");
    setMsg(els.loginMsg, "");
    switchTab("dashboard");
  } catch (err) {
    setMsg(els.loginMsg, err.message, true);
  }
});

function handleLogout() {
  session = null;
  localStorage.removeItem(STORAGE_SESSION_KEY);
  lastLookedUpNik = "";
  allRecentRows = [];
  if (els.password) els.password.value = "";
  closeSidebar();
  els.appView.classList.add("hidden");
  els.loginView.classList.remove("hidden");
}

els.logoutBtn?.addEventListener("click", handleLogout);
els.sidebarLogoutBtn?.addEventListener("click", handleLogout);

// --- Dashboard: Cek NIK / No. KK ---
function setCheckMode(mode) {
  checkMode = mode;
  const isNik = mode === "nik";
  els.btnSearchNik?.classList.toggle("active", isNik);
  els.btnSearchKk?.classList.toggle("active", !isNik);
  if (els.nikInputCheck) {
    els.nikInputCheck.placeholder = isNik
      ? "Masukkan 16 digit NIK"
      : "Masukkan 16 digit No. KK";
  }
  if (els.btnCheckNikSubmit) {
    els.btnCheckNikSubmit.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${isNik ? "Cek NIK" : "Cek KK"}`;
  }
}

els.btnSearchNik?.addEventListener("click", () => setCheckMode("nik"));
els.btnSearchKk?.addEventListener("click", () => setCheckMode("kk"));

els.nikInputCheck?.addEventListener("input", () => {
  const clean = els.nikInputCheck.value.replace(/\D/g, "");
  if (clean !== els.nikInputCheck.value) els.nikInputCheck.value = clean;
});

function renderCheckResultEmpty(title, desc) {
  if (!els.checkResultBox) return;
  els.checkResultBox.className = "result-box empty-state";
  els.checkResultBox.innerHTML = `
    <div class="empty-icon-box">
      <i class="fa-regular fa-address-card"></i>
    </div>
    <h3>${title}</h3>
    <p>${desc}</p>
  `;
}

function renderCheckResultSuccess(warga, labelCode, quota = null) {
  if (!els.checkResultBox) return;
  let quotaHtml = "";

  if (quota) {
    const lpgRem = quota.lpg.remaining;
    const oilRem = quota.oil.remaining;
    const lpgColor = lpgRem > 0 ? "#15803d" : "#b42318";
    const oilColor = oilRem > 0 ? "#15803d" : "#b42318";

    const lpgText = lpgRem > 0 ? `${lpgRem} ${quota.lpg.unit}` : `Habis (0 ${quota.lpg.unit})`;
    const oilText = oilRem > 0 ? `${oilRem} ${quota.oil.unit}` : `Habis (0 ${quota.oil.unit})`;

    quotaHtml = `
      <div class="detail-item" style="margin-top:8px;padding-top:8px;border-top:1px solid #bbf7d0;">
        <span class="detail-label">Sisa ${quota.lpg.label} hari ini</span>
        <span class="detail-val" style="color:${lpgColor};">${lpgText}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Sisa ${quota.oil.label} hari ini</span>
        <span class="detail-val" style="color:${oilColor};">${oilText}</span>
      </div>
    `;
  }

  els.checkResultBox.className = "result-box result-success";
  els.checkResultBox.innerHTML = `
    <div class="result-success-header">
      <i class="fa-solid fa-circle-check"></i> Data Terdaftar (${labelCode})
    </div>
    <div class="result-details">
      <div class="detail-item">
        <span class="detail-label">Nama</span>
        <span class="detail-val">${warga.name || "-"}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">NIK</span>
        <span class="detail-val">${warga.nik || "-"}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">No. KK</span>
        <span class="detail-val">${warga.kk || "-"}</span>
      </div>
      ${quotaHtml}
    </div>
  `;
}

els.btnCheckNikSubmit?.addEventListener("click", async () => {
  if (!session) return;
  const val = (els.nikInputCheck?.value || "").replace(/\D/g, "");
  const label = checkMode === "nik" ? "NIK" : "No. KK";

  if (val.length !== 16) {
    renderCheckResultEmpty(`${label} harus 16 digit`, `Anda baru memasukkan ${val.length} digit angka.`);
    return;
  }

  renderCheckResultEmpty("Memeriksa database...", `Mencari ${label} ${val} di server koperasi.`);
  try {
    const payload = {
      action: "lookupNik",
      token: session.token
    };
    if (checkMode === "nik") payload.nik = val;
    else payload.kk = val;

    const data = await apiPost(payload);
    if (data.ok && data.found && data.warga) {
      renderCheckResultSuccess(data.warga, `${label}: ${val}`, data.quota);
    } else {
      renderCheckResultEmpty(
        `${label} tidak ditemukan`,
        data.message || `Pastikan ${label} sudah terdaftar di daftar Anggota / Penerima.`
      );
    }
  } catch (err) {
    renderCheckResultEmpty("Gagal memeriksa data", err.message);
  }
});

// --- Dashboard: Daftar Transaksi Terbaru + Pagination + Search ---
function getFilteredRecentRows() {
  const q = (els.globalSearch?.value || "").trim().toLowerCase();
  if (!q) return allRecentRows;
  return allRecentRows.filter((r) => {
    const hay = `${r.id || ""} ${r.time || ""} ${r.nik || ""} ${r.kk || ""} ${r.name || ""} ${r.product || ""} ${r.cashier || ""}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderRecentTransactions() {
  if (!els.recentRows) return;
  const filtered = getFilteredRecentRows();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  if (!pageItems.length) {
    els.recentRows.innerHTML = `<tr><td colspan="6" class="td-loading">Tidak ada data transaksi.</td></tr>`;
  } else {
    els.recentRows.innerHTML = pageItems
      .map((r, idx) => {
        const txId = r.id || `TX-${String(start + idx + 1).padStart(3, "0")}`;
        const idNum = r.nik || r.kk || "-";
        const kasir = r.cashier || "-";
        return `<tr>
          <td>${txId}</td>
          <td>${r.time || "-"}</td>
          <td>${idNum}</td>
          <td>${r.product || "-"}</td>
          <td>${r.qty ?? "-"}</td>
          <td>${kasir}</td>
        </tr>`;
      })
      .join("");
  }

  if (els.paginationInfo) els.paginationInfo.textContent = `of ${total} Results`;
  if (els.pageNumberDisplay) els.pageNumberDisplay.textContent = `Hal ${currentPage} / ${totalPages}`;
  if (els.btnPrevPage) els.btnPrevPage.disabled = currentPage <= 1;
  if (els.btnNextPage) els.btnNextPage.disabled = currentPage >= totalPages;
}

async function loadRecentTransactions() {
  if (!session || !els.recentRows) return;
  els.recentRows.innerHTML = `<tr><td colspan="6" class="td-loading">Memuat data...</td></tr>`;
  try {
    const data = await apiPost({ action: "history", token: session.token });
    allRecentRows = data.rows || [];
    currentPage = 1;
    renderRecentTransactions();
  } catch (err) {
    els.recentRows.innerHTML = `<tr><td colspan="6" class="td-loading">${err.message}</td></tr>`;
  }
}

els.pageSizeSelect?.addEventListener("change", () => {
  pageSize = Number(els.pageSizeSelect.value) || 10;
  currentPage = 1;
  renderRecentTransactions();
});
els.btnPrevPage?.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderRecentTransactions();
  }
});
els.btnNextPage?.addEventListener("click", () => {
  currentPage++;
  renderRecentTransactions();
});
els.globalSearch?.addEventListener("input", () => {
  currentPage = 1;
  renderRecentTransactions();
});

// --- Info Database Google Sheets ---
async function loadActiveDbInfo() {
  if (!session) return;
  if (els.activeDbName) els.activeDbName.textContent = "Memuat info database...";
  if (els.activeDbLink) {
    els.activeDbLink.textContent = "";
    els.activeDbLink.removeAttribute("href");
  }
  try {
    const data = await apiPost({ action: "getDbInfo", token: session.token });
    if (data.ok) {
      const dbName = data.name || "Tanpa Nama";
      if (els.activeDbName) els.activeDbName.textContent = dbName;
      if (els.activeDbLabel) els.activeDbLabel.textContent = dbName;
      if (data.url) {
        if (els.activeDbLink) {
          els.activeDbLink.href = data.url;
          els.activeDbLink.textContent = "Buka Spreadsheet ↗";
        }
        if (els.sheetsViewLink) {
          els.sheetsViewLink.href = data.url;
        }
        if (els.sheetUrl && !els.sheetUrl.value) {
          els.sheetUrl.value = data.url;
        }
      }
    } else {
      if (els.activeDbName) els.activeDbName.textContent = "Gagal memuat info database.";
    }
  } catch (err) {
    if (els.activeDbName) els.activeDbName.textContent = "Error: " + err.message;
  }
}

// --- Transaksi Baru & Lookup NIK ---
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

els.nik?.addEventListener("input", () => {
  const cleanNik = els.nik.value.replace(/\D/g, "");
  if (cleanNik !== els.nik.value) els.nik.value = cleanNik;
  if (cleanNik.length === 16) lookupWargaByNik(cleanNik);
});

els.kk?.addEventListener("input", () => {
  const cleanKk = els.kk.value.replace(/\D/g, "");
  if (cleanKk !== els.kk.value) els.kk.value = cleanKk;
});

els.saveTx?.addEventListener("click", async () => {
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

    // --- KURANGI STOK LOKAL AGAR TAMPILAN LANGSUNG BERUBAH ---
    const upperProd = payload.product.toUpperCase();
    const targetCode = upperProd.includes("LPG")
      ? "LPG-3KG"
      : upperProd.includes("MINYAK")
        ? "MYK-KITA"
        : "";

    if (targetCode) {
      const items = getInventory();
      const idx = items.findIndex((it) => it.code === targetCode);
      if (idx >= 0) {
        items[idx].stock = Math.max(0, items[idx].stock - payload.qty);
        saveInventory(items);
        renderInventoryList();
        renderLowStockList();
        renderInventorySelectOptions();
        renderOpnameSelectOptions();
      }
    }

    const okMsg = data.message || "Transaksi tersimpan.";
    setMsg(els.txMsg, okMsg, false);
    lastLookedUpNik = payload.nik;
    els.qty.value = "1";
    setSelectedProduct("LPG 3 KG");
    await loadRecentTransactions();
    showPopup("success", "Transaksi Berhasil", okMsg);
  } catch (err) {
    setMsg(els.txMsg, err.message, true);
    showPopup("error", "Gangguan Koneksi", err.message);
  } finally {
    els.saveTx.disabled = false;
  }
});

// --- INVENTORY BARANG (DAFTAR, TAMBAH STOK, OPNAME & STOK MENIPIS) ---
const DEFAULT_INVENTORY = [
  { code: "LPG-3KG", name: "LPG 3 KG", unit: "Tabung", stock: 25, minStock: 10 },
  { code: "MYK-KITA", name: "MINYAK KITA", unit: "Pouch", stock: 8, minStock: 15 }
];

function getInventory() {
  try {
    const raw = localStorage.getItem(STORAGE_INV_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_INV_KEY, JSON.stringify(DEFAULT_INVENTORY));
      return [...DEFAULT_INVENTORY];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_INVENTORY];
  } catch {
    return [...DEFAULT_INVENTORY];
  }
}

function saveInventory(items) {
  localStorage.setItem(STORAGE_INV_KEY, JSON.stringify(items));
}

function renderInventoryList() {
  if (!els.invListRows) return;
  const items = getInventory();
  if (!items.length) {
    els.invListRows.innerHTML = `<tr><td colspan="7" class="td-loading">Belum ada data barang.</td></tr>`;
    return;
  }
  els.invListRows.innerHTML = items
    .map((item) => {
      const isLow = item.stock <= item.minStock;
      const badge = isLow
        ? `<span style="background:#fee2e2;color:#b42318;padding:3px 8px;border-radius:6px;font-size:11px;font-weight:700;">Menipis</span>`
        : `<span style="background:#dcfce7;color:#15803d;padding:3px 8px;border-radius:6px;font-size:11px;font-weight:700;">Aman</span>`;
      return `<tr>
        <td><b>${item.code}</b></td>
        <td>${item.name}</td>
        <td>${item.unit}</td>
        <td><b>${item.stock}</b></td>
        <td>${item.minStock}</td>
        <td>${badge}</td>
        <td>
          <button type="button" class="secondary" style="padding:5px 10px;font-size:12px;" onclick="quickRestock('${item.code}')">+ Stok</button>
        </td>
      </tr>`;
    })
    .join("");
}

function renderLowStockList() {
  if (!els.invLowRows) return;
  const lowItems = getInventory().filter((item) => item.stock <= item.minStock);
  if (!lowItems.length) {
    els.invLowRows.innerHTML = `<tr><td colspan="6" class="td-loading">Semua stok barang dalam kondisi aman!</td></tr>`;
    return;
  }
  els.invLowRows.innerHTML = lowItems
    .map(
      (item) => `<tr>
        <td><b>${item.code}</b></td>
        <td>${item.name}</td>
        <td style="color:#b42318;font-weight:700;">${item.stock}</td>
        <td>${item.minStock}</td>
        <td>${item.unit}</td>
        <td>
          <button type="button" class="primary" style="padding:5px 10px;font-size:12px;" onclick="quickRestock('${item.code}')">Tambah Stok</button>
        </td>
      </tr>`
    )
    .join("");
}

function renderInventorySelectOptions() {
  if (!els.invSelectExisting) return;
  const items = getInventory();
  els.invSelectExisting.innerHTML =
    `<option value="">-- Tambah Barang Baru --</option>` +
    items.map((it) => `<option value="${it.code}">${it.code} - ${it.name} (Stok: ${it.stock})</option>`).join("");
}

function renderOpnameSelectOptions() {
  if (!els.opnameItemSelect) return;
  const items = getInventory();
  els.opnameItemSelect.innerHTML =
    `<option value="">-- Pilih barang --</option>` +
    items.map((it) => `<option value="${it.code}">${it.code} - ${it.name} (Stok: ${it.stock})</option>`).join("");
}

window.quickRestock = function (code) {
  switchTab("inv-add");
  if (els.invSelectExisting) {
    els.invSelectExisting.value = code;
    els.invSelectExisting.dispatchEvent(new Event("change"));
  }
};

els.invSelectExisting?.addEventListener("change", () => {
  const code = els.invSelectExisting.value;
  if (!code) {
    if (els.invCode) { els.invCode.value = ""; els.invCode.disabled = false; }
    if (els.invName) els.invName.value = "";
    if (els.invUnit) els.invUnit.value = "";
    if (els.invMinStock) els.invMinStock.value = "10";
    if (els.invQtyLabel) els.invQtyLabel.childNodes[0].textContent = "Jumlah Stok Awal ";
    return;
  }
  const found = getInventory().find((it) => it.code === code);
  if (found) {
    if (els.invCode) { els.invCode.value = found.code; els.invCode.disabled = true; }
    if (els.invName) els.invName.value = found.name;
    if (els.invUnit) els.invUnit.value = found.unit;
    if (els.invMinStock) els.invMinStock.value = found.minStock;
    if (els.invQtyLabel) els.invQtyLabel.childNodes[0].textContent = "Jumlah Stok Masuk (+ Tambahan) ";
  }
});

els.invSaveBtn?.addEventListener("click", () => {
  const existingCode = els.invSelectExisting?.value || "";
  const code = (els.invCode?.value || "").trim().toUpperCase();
  const name = (els.invName?.value || "").trim();
  const unit = (els.invUnit?.value || "").trim() || "Pcs";
  const minStock = Number(els.invMinStock?.value || 0);
  const qty = Number(els.invQty?.value || 0);

  if (!code || !name || qty <= 0) {
    return setMsg(els.invMsg, "Kode, nama barang, dan jumlah stok (> 0) wajib diisi.", true);
  }

  const items = getInventory();
  const idx = items.findIndex((it) => it.code === (existingCode || code));

  if (idx >= 0) {
    items[idx].name = name;
    items[idx].unit = unit;
    items[idx].minStock = minStock;
    items[idx].stock += qty;
    saveInventory(items);
    setMsg(els.invMsg, `Stok ${name} berhasil ditambah (+${qty}). Total stok: ${items[idx].stock} ${unit}.`);
  } else {
    items.push({ code, name, unit, stock: qty, minStock });
    saveInventory(items);
    setMsg(els.invMsg, `Barang baru "${name}" berhasil ditambahkan dengan stok ${qty} ${unit}.`);
  }

  renderInventorySelectOptions();
  renderOpnameSelectOptions();
  if (els.invQty) els.invQty.value = "10";
});

// --- OPNAME STOK (PENYESUAIAN FISIK) ---
els.opnameItemSelect?.addEventListener("change", () => {
  const code = els.opnameItemSelect.value;
  const found = getInventory().find((it) => it.code === code);
  if (found) {
    if (els.opnameSystemStock) els.opnameSystemStock.value = found.stock;
    if (els.opnamePhysicalStock) els.opnamePhysicalStock.value = found.stock;
  } else {
    if (els.opnameSystemStock) els.opnameSystemStock.value = "";
    if (els.opnamePhysicalStock) els.opnamePhysicalStock.value = "";
  }
});

els.saveOpnameBtn?.addEventListener("click", async () => {
  if (!session) return;
  const code = els.opnameItemSelect?.value || "";
  const physicalStock = Number(els.opnamePhysicalStock?.value);
  const note = (els.opnameNote?.value || "").trim();

  if (!code || !Number.isFinite(physicalStock) || physicalStock < 0) {
    return setMsg(els.opnameMsg, "Pilih barang dan masukkan stok fisik (>= 0).", true);
  }

  els.saveOpnameBtn.disabled = true;
  setMsg(els.opnameMsg, "Menyimpan hasil opname...");

  try {
    // 1. Update lokal agar UI langsung berubah
    const items = getInventory();
    const idx = items.findIndex((it) => it.code === code);
    const foundItem = idx >= 0 ? items[idx] : {};
    if (idx >= 0) {
      items[idx].stock = physicalStock;
      saveInventory(items);
    }

    // 2. Kirim ke Google Sheets (tab Inventory & Log_Opname)
    const data = await apiPost({
      action: "saveOpname",
      token: session.token,
      code,
      name: foundItem.name || code,
      unit: foundItem.unit || "Pcs",
      minStock: foundItem.minStock || 10,
      physicalStock,
      note,
      officer: session.username
    });

    if (!data.ok) {
      setMsg(els.opnameMsg, data.message || "Gagal menyimpan opname ke server.", true);
      return;
    }

    setMsg(els.opnameMsg, data.message);
    if (els.opnameNote) els.opnameNote.value = "";
    renderInventoryList();
    renderInventorySelectOptions();
    renderOpnameSelectOptions();
    showPopup("success", "Opname Tersimpan", data.message);
  } catch (err) {
    setMsg(els.opnameMsg, err.message, true);
  } finally {
    els.saveOpnameBtn.disabled = false;
  }
});

// --- ANGGOTA / PENERIMA ---
let allMembers = [];

function renderMembersTable() {
  if (!els.membersRows) return;
  const q = (els.memberSearch?.value || "").trim().toLowerCase();
  const filtered = q
    ? allMembers.filter((m) =>
        `${m.nik || ""} ${m.kk || ""} ${m.name || ""}`.toLowerCase().includes(q)
      )
    : allMembers;

  if (!filtered.length) {
    els.membersRows.innerHTML = `<tr><td colspan="4" class="td-loading">Belum ada data anggota.</td></tr>`;
    return;
  }

  els.membersRows.innerHTML = filtered
    .map(
      (m, i) => `<tr>
        <td>${i + 1}</td>
        <td>${m.nik || "-"}</td>
        <td>${m.kk || "-"}</td>
        <td><b>${m.name || "-"}</b></td>
      </tr>`
    )
    .join("");
}

async function loadMembers() {
  if (!session || !els.membersRows) return;
  els.membersRows.innerHTML = `<tr><td colspan="4" class="td-loading">Memuat data warga...</td></tr>`;
  try {
    const data = await apiPost({ action: "listMembers", token: session.token });
    if (!data.ok) {
      els.membersRows.innerHTML = `<tr><td colspan="4" class="td-loading">${data.message || "Gagal memuat data."}</td></tr>`;
      return;
    }
    allMembers = data.rows || [];
    renderMembersTable();
  } catch (err) {
    els.membersRows.innerHTML = `<tr><td colspan="4" class="td-loading">${err.message}</td></tr>`;
  }
}

els.memNik?.addEventListener("input", () => {
  els.memNik.value = els.memNik.value.replace(/\D/g, "");
});
els.memKk?.addEventListener("input", () => {
  els.memKk.value = els.memKk.value.replace(/\D/g, "");
});
els.memberSearch?.addEventListener("input", renderMembersTable);
els.refreshMembersBtn?.addEventListener("click", loadMembers);

els.addMemberBtn?.addEventListener("click", async () => {
  if (!session) return;
  const nik = (els.memNik?.value || "").trim();
  const kk = (els.memKk?.value || "").trim();
  const name = (els.memName?.value || "").trim();

  if (nik.length !== 16 || kk.length !== 16 || !name) {
    return setMsg(els.memMsg, "NIK (16 digit), No. KK (16 digit), dan Nama wajib diisi.", true);
  }

  els.addMemberBtn.disabled = true;
  setMsg(els.memMsg, "Menyimpan anggota ke Google Sheets...");
  try {
    const data = await apiPost({
      action: "addMember",
      token: session.token,
      nik,
      kk,
      name
    });
    if (!data.ok) {
      setMsg(els.memMsg, data.message || "Gagal menambahkan anggota.", true);
      showPopup("error", "Gagal Tambah Anggota", data.message || "Terjadi kesalahan.");
      return;
    }
    setMsg(els.memMsg, data.message || "Anggota berhasil ditambahkan.");
    if (els.memNik) els.memNik.value = "";
    if (els.memKk) els.memKk.value = "";
    if (els.memName) els.memName.value = "";
    await loadMembers();
    showPopup("success", "Anggota Tersimpan", `${name} berhasil ditambahkan ke database warga.`);
  } catch (err) {
    setMsg(els.memMsg, err.message, true);
  } finally {
    els.addMemberBtn.disabled = false;
  }
});

// --- Tab Riwayat ---
els.loadHistory?.addEventListener("click", async () => {
  if (!session) return;
  els.historyRows.innerHTML = `<tr><td colspan="5">Memuat...</td></tr>`;
  try {
    const data = await apiPost({
      action: "history",
      token: session.token,
      fromDate: els.fromDate?.value || "",
      toDate: els.toDate?.value || ""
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

els.scanBtn?.addEventListener("click", async () => {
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
    applySessionUI();

    els.loginView.classList.add("hidden");
    els.appView.classList.remove("hidden");
    switchTab("dashboard");
  } catch (_) {
    localStorage.removeItem(STORAGE_SESSION_KEY);
  }
})();
