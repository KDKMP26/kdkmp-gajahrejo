
const API_URL = window.APP_CONFIG?.API_URL || "";
const LOGO_URL = "./icon-192.png";

// ===============================
// ELEMENT APLIKASI
// ===============================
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

// ===============================
// LOGO KOPDES GAJAHREJO
// ===============================
function applyBrandLogo() {
  const markEl = document.querySelector("header .mark");

  if (markEl) {
    markEl.innerHTML = `
      <img
        src="${LOGO_URL}"
        alt="Logo KOPDES GAJAHREJO"
        class="brand-logo"
      >
    `;

    const logo = markEl.querySelector("img");

    logo.addEventListener("error", () => {
      markEl.textContent = "K";
    });
  }

  // Favicon browser
  let iconLink = document.querySelector('link[rel="icon"]');

  if (!iconLink) {
    iconLink = document.createElement("link");
    iconLink.rel = "icon";
    document.head.appendChild(iconLink);
  }

  iconLink.type = "image/png";
  iconLink.href = LOGO_URL;

  // Ikon Android / Apple
  let appleLink = document.querySelector(
    'link[rel="apple-touch-icon"]'
  );

  if (!appleLink) {
    appleLink = document.createElement("link");
    appleLink.rel = "apple-touch-icon";
    document.head.appendChild(appleLink);
  }

  appleLink.href = LOGO_URL;
}

applyBrandLogo();
