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
  saveTx: document.getElementById("saveTx"),
  txMsg: document.getElementById("txMsg"),
  loadHistory: document.getElementById("loadHistory"),
  historyRows: document.getElementById("historyRows"),
  scanBtn: document.getElementById("scanBtn"),
  ocrMsg: document.getElementById("ocrMsg")
};

let session = null;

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
  els.password.value = "";
  els.appView.classList.add("hidden");
  els.loginView.classList.remove("hidden");
});

async function refreshStats() {
  if (!session) return;
  const data = await apiPost({ action: "stats", token: session.token });
  if (data.ok) {
    els.statCount.textContent = data.stats.count ?? 0;
    els.statLpg.textContent = data.stats.lpg ?? 0;
    els.statOil.textContent = data.stats.oil ?? 0;
  }
}

els.saveTx.addEventListener("click", async () => {
  if (!session) return;
  setMsg(els.txMsg, "Menyimpan transaksi...");
  try {
    const payload = {
      action: "saveTx",
      token: session.token,
      product: document.getElementById("product").value,
      kk: document.getElementById("kk").value.trim(),
      nik: document.getElementById("nik").value.trim(),
      customerName: document.getElementById("customerName").value.trim(),
      qty: Number(document.getElementById("qty").value || 1),
      cashier: session.username
    };
    const data = await apiPost(payload);
    if (!data.ok) return setMsg(els.txMsg, data.message || "Gagal menyimpan.", true);
    setMsg(els.txMsg, data.message || "Transaksi tersimpan.");
    await refreshStats();
  } catch (err) {
    setMsg(els.txMsg, err.message, true);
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
    if (digits[0] && !document.getElementById("nik").value) {
      document.getElementById("nik").value = digits[0];
    }
    if (digits[1] && !document.getElementById("kk").value) {
      document.getElementById("kk").value = digits[1];
    }
    setMsg(els.ocrMsg, "OCR selesai. Periksa kembali NIK, KK, dan nama.");
  } catch (err) {
    setMsg(els.ocrMsg, "Gagal OCR: " + err.message, true);
  }
});
