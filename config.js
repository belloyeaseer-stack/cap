/* config.js — CAPITAIORA ANDROID APP SINGLE CONNECTOR (v9)
 * 👇 PASTE YOUR DEPLOYED NODE.JS BACKEND URL BELOW. THAT IS THE ONLY EDIT.
 */
window.CAPITA = {
  API_BASE_URL: "https://capitaiora-api.pxxlspace.cv",

  APP_NAME: "Capitaiora",
  DEFAULT_CURRENCY: "USD",
  SESSION_MAX_MS: 180 * 24 * 60 * 60 * 1000, // Auto-logout after 6 months

  CURRENCIES: [{"code": "USD", "symbol": "$", "name": "US Dollar", "rate": 1.0}, {"code": "EUR", "symbol": "\u20ac", "name": "Euro", "rate": 0.9132}, {"code": "GBP", "symbol": "\u00a3", "name": "British Pound", "rate": 0.785}, {"code": "NGN", "symbol": "\u20a6", "name": "Nigerian Naira", "rate": 1362.38}, {"code": "CAD", "symbol": "C$", "name": "Canadian Dollar", "rate": 1.39}, {"code": "AUD", "symbol": "A$", "name": "Australian Dollar", "rate": 1.53}, {"code": "JPY", "symbol": "\u00a5", "name": "Japanese Yen", "rate": 152.4}, {"code": "CHF", "symbol": "CHF ", "name": "Swiss Franc", "rate": 0.88}, {"code": "CNY", "symbol": "\u00a5", "name": "Chinese Yuan", "rate": 7.22}, {"code": "INR", "symbol": "\u20b9", "name": "Indian Rupee", "rate": 84.5}, {"code": "AED", "symbol": "\u062f.\u0625 ", "name": "UAE Dirham", "rate": 3.6725}, {"code": "SAR", "symbol": "\ufdfc ", "name": "Saudi Riyal", "rate": 3.75}, {"code": "QAR", "symbol": "QR ", "name": "Qatari Riyal", "rate": 3.64}, {"code": "KWD", "symbol": "KD ", "name": "Kuwaiti Dinar", "rate": 0.307}, {"code": "BHD", "symbol": "BD ", "name": "Bahraini Dinar", "rate": 0.376}, {"code": "OMR", "symbol": "RO ", "name": "Omani Rial", "rate": 0.385}, {"code": "JOD", "symbol": "JD ", "name": "Jordanian Dinar", "rate": 0.709}, {"code": "ZAR", "symbol": "R", "name": "South African Rand", "rate": 18.1}, {"code": "GHS", "symbol": "\u20b5", "name": "Ghanaian Cedi", "rate": 15.6}, {"code": "KES", "symbol": "KSh ", "name": "Kenyan Shilling", "rate": 129.2}, {"code": "EGP", "symbol": "E\u00a3", "name": "Egyptian Pound", "rate": 49.4}, {"code": "MAD", "symbol": "MAD ", "name": "Moroccan Dirham", "rate": 9.95}, {"code": "TZS", "symbol": "TSh ", "name": "Tanzanian Shilling", "rate": 2660.0}, {"code": "UGX", "symbol": "USh ", "name": "Ugandan Shilling", "rate": 3690.0}, {"code": "XOF", "symbol": "CFA ", "name": "West African CFA Franc", "rate": 600.0}, {"code": "XAF", "symbol": "FCFA ", "name": "Central African CFA", "rate": 600.0}, {"code": "RWF", "symbol": "RF ", "name": "Rwandan Franc", "rate": 1375.0}, {"code": "ETB", "symbol": "Br ", "name": "Ethiopian Birr", "rate": 124.5}, {"code": "SGD", "symbol": "S$", "name": "Singapore Dollar", "rate": 1.34}, {"code": "HKD", "symbol": "HK$", "name": "Hong Kong Dollar", "rate": 7.78}, {"code": "KRW", "symbol": "\u20a9", "name": "South Korean Won", "rate": 1395.0}, {"code": "TWD", "symbol": "NT$", "name": "New Taiwan Dollar", "rate": 32.4}, {"code": "MYR", "symbol": "RM ", "name": "Malaysian Ringgit", "rate": 4.44}, {"code": "IDR", "symbol": "Rp ", "name": "Indonesian Rupiah", "rate": 15880.0}, {"code": "THB", "symbol": "\u0e3f", "name": "Thai Baht", "rate": 34.6}, {"code": "PHP", "symbol": "\u20b1", "name": "Philippine Peso", "rate": 58.6}, {"code": "VND", "symbol": "\u20ab", "name": "Vietnamese Dong", "rate": 25380.0}, {"code": "PKR", "symbol": "Rs ", "name": "Pakistani Rupee", "rate": 278.0}, {"code": "BDT", "symbol": "\u09f3", "name": "Bangladeshi Taka", "rate": 119.5}, {"code": "LKR", "symbol": "Rs ", "name": "Sri Lankan Rupee", "rate": 292.0}, {"code": "NZD", "symbol": "NZ$", "name": "New Zealand Dollar", "rate": 1.69}, {"code": "BRL", "symbol": "R$", "name": "Brazilian Real", "rate": 5.82}, {"code": "MXN", "symbol": "MX$", "name": "Mexican Peso", "rate": 20.3}, {"code": "ARS", "symbol": "AR$", "name": "Argentine Peso", "rate": 1005.0}, {"code": "CLP", "symbol": "CL$", "name": "Chilean Peso", "rate": 975.0}, {"code": "COP", "symbol": "CO$", "name": "Colombian Peso", "rate": 4380.0}, {"code": "PEN", "symbol": "S/ ", "name": "Peruvian Sol", "rate": 3.47}, {"code": "JMD", "symbol": "J$", "name": "Jamaican Dollar", "rate": 157.5}, {"code": "TTD", "symbol": "TT$", "name": "Trinidad Dollar", "rate": 6.78}, {"code": "BSD", "symbol": "B$", "name": "Bahamian Dollar", "rate": 1.0}, {"code": "TRY", "symbol": "\u20ba", "name": "Turkish Lira", "rate": 34.6}, {"code": "PLN", "symbol": "z\u0142 ", "name": "Polish Zloty", "rate": 4.08}, {"code": "SEK", "symbol": "kr ", "name": "Swedish Krona", "rate": 10.85}, {"code": "NOK", "symbol": "kr ", "name": "Norwegian Krone", "rate": 11.05}, {"code": "DKK", "symbol": "kr ", "name": "Danish Krone", "rate": 6.81}, {"code": "CZK", "symbol": "K\u010d ", "name": "Czech Koruna", "rate": 23.8}, {"code": "HUF", "symbol": "Ft ", "name": "Hungarian Forint", "rate": 388.0}, {"code": "RON", "symbol": "lei ", "name": "Romanian Leu", "rate": 4.54}, {"code": "ILS", "symbol": "\u20aa", "name": "Israeli New Shekel", "rate": 3.68}, {"code": "UAH", "symbol": "\u20b4", "name": "Ukrainian Hryvnia", "rate": 41.4}],

  ENDPOINTS: {
    REGISTER:          "/api/auth/register",
    LOGIN:             "/api/auth/login",
    FORGOT_PASSWORD:   "/api/auth/forgot-password",
    RESET_PASSWORD:    "/api/auth/reset-password",
    ME:                "/api/auth/me",

    PROFILE:           "/api/user/profile",
    UPDATE_PROFILE:    "/api/user/profile",
    USER_DEPOSIT_INFO: "/api/user/deposit-info",
    CHANGE_CURRENCY:   "/api/user/currency",
    BALANCE:           "/api/user/balance",
    STATEMENT:         "/api/user/statement",
    LOGIN_HISTORY:     "/api/user/login-history",
    SET_PIN:           "/api/user/pin",

    TRANSFER:          "/api/transfer",
    FUND:              "/api/fund",
    DEPOSIT:           "/api/deposit",
    LOAN_REQUEST:      "/api/loan",
    CARD:              "/api/card",
    INVEST_CATALOG:    "/api/investments/catalog",
    INVESTMENTS:       "/api/investments",
    SUPPORT:           "/api/support",
    BTC_TICKER:        "/api/market/ticker",
    MARKET_CURRENCIES: "/api/market/currencies",
    PUBLIC_SETTINGS:   "/api/settings/public"
  }
};

/* ============ 60-CURRENCY FX & FORMATTING ENGINE ============ */
const _FX_RATES = Object.fromEntries(window.CAPITA.CURRENCIES.map(c => [c.code, c.rate]));
const _CUR_MAP = Object.fromEntries(window.CAPITA.CURRENCIES.map(c => [c.code, c]));

function updateLiveRates(ratesObj) {
  if (!ratesObj || typeof ratesObj !== "object") return;
  Object.entries(ratesObj).forEach(([k, v]) => {
    if (Number(v) > 0) _FX_RATES[k] = Number(v);
  });
}

function getCurrencyRate(code) {
  const c = String(code || "USD").toUpperCase();
  return Number(_FX_RATES[c] || _CUR_MAP[c]?.rate || 1);
}

function getCurrencySymbol(code) {
  const c = String(code || "USD").toUpperCase();
  return _CUR_MAP[c]?.symbol || (c + " ");
}

function convertFromUSD(usdAmount, targetCurrency) {
  return Number((Number(usdAmount || 0) * getCurrencyRate(targetCurrency)).toFixed(2));
}

function convertToUSD(amount, fromCurrency) {
  return Number((Number(amount || 0) / getCurrencyRate(fromCurrency)).toFixed(4));
}

function formatMoney(amount, currency) {
  const c = String(currency || "USD").toUpperCase();
  const sym = getCurrencySymbol(c);
  const num = Number(amount || 0);
  const digits = ["JPY", "KRW", "VND", "IDR", "UGX", "TZS", "RWF", "CLP"].includes(c) ? 0 : 2;
  return sym + num.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function populateCurrencySelect(selectEl, selectedCode) {
  if (!selectEl) return;
  const sel = String(selectedCode || "USD").toUpperCase();
  selectEl.innerHTML = window.CAPITA.CURRENCIES.map(c =>
    '<option value="' + c.code + '"' + (c.code === sel ? " selected" : "") + ">" + c.code + " (" + c.symbol.trim() + ") — " + c.name + "</option>"
  ).join("");
  selectEl.value = sel;
}

function initCurrencySwitcher(currentCode, onChanged) {
  const sel = document.getElementById("topbar-currency");
  if (!sel) return;
  const cur = String(currentCode || "USD").toUpperCase();
  sel.innerHTML = window.CAPITA.CURRENCIES.map(c =>
    '<option value="' + c.code + '"' + (c.code === cur ? " selected" : "") + ">" + c.code + " " + c.symbol.trim() + "</option>"
  ).join("");
  sel.value = cur;
  if (sel.dataset.bound) return;
  sel.dataset.bound = "1";
  sel.addEventListener("change", async () => {
    const next = sel.value;
    try {
      const r = await apiRequest("CHANGE_CURRENCY", "PUT", { currency: next });
      if (r.rates) updateLiveRates(r.rates);
      toast("Currency switched to " + r.currency, "success");
      if (typeof onChanged === "function") onChanged(r);
    } catch (err) {
      toast(err.message, "danger");
    }
  });
}

function goTo(fileName) { location.href = String(fileName || "index.html").replace(/^\/+/, ""); }

function saveSession(token, user) {
  localStorage.setItem("capita_token", token);
  localStorage.setItem("capita_user", JSON.stringify(user || {}));
  localStorage.setItem("capita_login_at", String(Date.now()));
}

function clearSession() {
  localStorage.removeItem("capita_token");
  localStorage.removeItem("capita_user");
  localStorage.removeItem("capita_login_at");
}

function hasValidSession() {
  const token = localStorage.getItem("capita_token");
  if (!token) return false;
  const loginAt = Number(localStorage.getItem("capita_login_at") || 0);
  if (loginAt && Date.now() - loginAt > window.CAPITA.SESSION_MAX_MS) {
    clearSession();
    return false;
  }
  return true;
}

function requireAuth() {
  if (!hasValidSession()) { goTo("login.html"); return false; }
  return true;
}

async function apiRequest(key, method = "GET", body = null, opts = {}) {
  const base = window.CAPITA.API_BASE_URL.replace(/\/+$/, "");
  const path = window.CAPITA.ENDPOINTS[key];
  if (!path) throw new Error("Unknown endpoint: " + key);

  const token = localStorage.getItem("capita_token");
  const headers = { "Content-Type": "application/json" };
  if (token && !opts.noAuth) headers["Authorization"] = "Bearer " + token;

  let url = base + path;
  if (opts.query) {
    const clean = {};
    Object.entries(opts.query).forEach(([k, v]) => { if (v !== undefined && v !== null && v !== "") clean[k] = v; });
    const qs = new URLSearchParams(clean).toString();
    if (qs) url += "?" + qs;
  }

  const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : null });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !opts.noAuth && !location.pathname.endsWith("login.html")) {
    clearSession();
    goTo("login.html");
  }
  if (!res.ok) throw new Error(data.message || "Request failed (" + res.status + ")");
  return data;
}

function logout() {
  let m = document.getElementById("capita-logout-modal");
  if (m) m.remove();
  m = document.createElement("div");
  m.id = "capita-logout-modal";
  m.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(5,12,24,.74);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;animation:capitaFade .18s ease";
  m.innerHTML =
    '<div style="width:min(100%,400px);background:#fff;color:#0B1B33;border-radius:20px;padding:28px;box-shadow:0 28px 70px rgba(5,12,24,.38);border:1px solid rgba(11,27,51,.08)">' +
    '<div style="width:52px;height:52px;border-radius:16px;background:rgba(220,38,38,.1);color:#DC2626;display:flex;align-items:center;justify-content:center;margin-bottom:16px">' +
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></div>' +
    '<h3 style="font-size:19px;font-weight:700;margin:0 0 6px">Sign out of Capitaiora?</h3>' +
    '<p style="font-size:14px;color:#64748B;margin:0 0 24px;line-height:1.55">Your session on this device will be safely closed.</p>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end">' +
    '<button type="button" id="cap-lo-cancel" style="min-height:48px;padding:0 18px;border-radius:12px;border:1px solid #E2E8F0;background:#fff;color:#0B1B33;font-weight:600;cursor:pointer">Cancel</button>' +
    '<button type="button" id="cap-lo-ok" style="min-height:48px;padding:0 22px;border-radius:12px;border:none;background:#DC2626;color:#fff;font-weight:600;cursor:pointer">Sign Out</button>' +
    "</div></div>";
  document.body.appendChild(m);
  m.addEventListener("click", (e) => { if (e.target === m) m.remove(); });
  m.querySelector("#cap-lo-cancel").addEventListener("click", () => m.remove());
  m.querySelector("#cap-lo-ok").addEventListener("click", () => { clearSession(); goTo("login.html"); });
}

function toast(msg, type) {
  type = type || "info";
  let host = document.getElementById("capita-toasts");
  if (!host) {
    host = document.createElement("div");
    host.id = "capita-toasts";
    host.style.cssText = "position:fixed;top:max(16px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:10000;display:flex;flex-direction:column;gap:10px;width:min(92vw,420px);pointer-events:none";
    document.body.appendChild(host);
  }
  const palette = {
    success: { bg: "#064E3B", border: "rgba(52,211,153,.42)", icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="rgba(52,211,153,.18)" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>' },
    danger:  { bg: "#7F1D1D", border: "rgba(248,113,113,.42)", icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="rgba(248,113,113,.18)" stroke="#FCA5A5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' },
    warning: { bg: "#78350F", border: "rgba(251,191,36,.42)", icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="rgba(251,191,36,.18)" stroke="#FCD34D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
    info:    { bg: "#0B1B33", border: "rgba(212,168,67,.45)", icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="rgba(212,168,67,.18)" stroke="#F5E1A4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' }
  };
  const cfg = palette[type] || palette.info;
  const el = document.createElement("div");
  el.style.cssText = "display:flex;align-items:center;gap:11px;background:" + cfg.bg + ";color:#fff;padding:13px 16px;border-radius:14px;font-size:14px;font-weight:500;border:1px solid " + cfg.border + ";box-shadow:0 16px 40px rgba(0,0,0,.32);animation:capitaIn .24s cubic-bezier(.16,1,.3,1);pointer-events:auto";
  el.innerHTML = '<span style="flex-shrink:0;display:flex">' + cfg.icon + '</span><span style="line-height:1.35">' + escapeHtml(msg) + "</span>";
  host.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(-6px)"; el.style.transition = "all .25s ease"; }, 2800);
  setTimeout(() => el.remove(), 3150);
}
const _capAnim = document.createElement("style");
_capAnim.textContent = "@keyframes capitaIn{from{opacity:0;transform:translateY(-10px) scale(.97)}to{opacity:1;transform:none}}@keyframes capitaFade{from{opacity:0}to{opacity:1}}";
document.head.appendChild(_capAnim);

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(String(text || "")); }
    else { const ta = document.createElement("textarea"); ta.value = String(text || ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast((label || "Value") + " copied to clipboard.", "success");
  } catch (_) { toast("Select and copy manually.", "warning"); }
}

function escapeHtml(str) {
  return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}
function formatDateTime(d) {
  if (!d) return "—";
  const dt = new Date(d);
  return dt.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) + " · " + dt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}
function statusBadge(status) {
  const s = String(status || "pending").toLowerCase();
  const map = { pending: "pending", approved: "success", success: "success", verified: "success", completed: "success", rejected: "danger", suspended: "danger", active: "success", frozen: "danger", open: "pending", resolved: "success", closed: "muted", unverified: "muted" };
  return '<span class="badge badge-' + (map[s] || "muted") + '"><span class="badge-dot"></span>' + escapeHtml(s.replace(/_/g, " ")) + "</span>";
}
const validators = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim()),
  phone: v => /^\+?[0-9]{7,15}$/.test(String(v || "").replace(/[\s\-()]+/g, "")),
  password: v => String(v || "").length >= 8 && /[A-Z]/.test(v) && /[0-9]/.test(v)
};
function openModal(id) { const m = document.getElementById(id); if (m) { m.classList.add("open"); document.body.style.overflow = "hidden"; } }
function closeModal(id) { const m = document.getElementById(id); if (m) { m.classList.remove("open"); document.body.style.overflow = ""; } }

function openDrawer(html) {
  let d = document.getElementById("capita-drawer");
  if (!d) {
    d = document.createElement("div");
    d.id = "capita-drawer";
    d.style.cssText = "position:fixed;inset:0;z-index:9998;background:rgba(4,10,20,.68);backdrop-filter:blur(5px);display:none;opacity:0;transition:opacity .22s ease";
    d.innerHTML = '<aside id="capita-drawer-panel" style="margin-left:auto;width:min(500px,100%);height:100%;background:#FFFFFF;color:#0F172A;overflow-y:auto;padding:24px;padding-bottom:max(28px,env(safe-area-inset-bottom));transform:translateX(28px);transition:transform .24s cubic-bezier(.16,1,.3,1);box-shadow:-20px 0 60px rgba(0,0,0,.35)"></aside>';
    d.addEventListener("click", (e) => { if (e.target === d) closeDrawer(); });
    document.body.appendChild(d);
  }
  d.querySelector("#capita-drawer-panel").innerHTML = html;
  d.style.display = "block";
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => { d.style.opacity = "1"; d.querySelector("#capita-drawer-panel").style.transform = "none"; });
}
function closeDrawer() {
  const d = document.getElementById("capita-drawer");
  if (!d) return;
  d.style.opacity = "0";
  const p = d.querySelector("#capita-drawer-panel");
  if (p) p.style.transform = "translateX(28px)";
  document.body.style.overflow = "";
  setTimeout(() => { d.style.display = "none"; }, 220);
}

function renderAvatarEl(el, user) {
  if (!el) return;
  const initials = ((user && user.fullName) ? user.fullName : "CA").split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
  if (user && user.avatar && user.avatar.startsWith("data:image/")) {
    el.innerHTML = '<img src="' + user.avatar + '" alt="Profile" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block" />';
  } else {
    el.textContent = initials;
  }
}

function compressImageFile(file, maxSize = 320, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = Math.min(maxSize, Math.max(img.width, img.height));
        const minSide = Math.min(img.width, img.height);
        canvas.width = size; canvas.height = size;
        canvas.getContext("2d").drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function initSidebar() {
  const toggles = document.querySelectorAll("[data-sidebar-toggle]");
  const closeBtns = document.querySelectorAll("[data-sidebar-close]");
  const sidebar = document.querySelector("[data-sidebar]");
  const overlay = document.querySelector("[data-sidebar-overlay]");

  const close = () => {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
    document.body.style.overflow = "";
  };
  toggles.forEach((btn) => btn.addEventListener("click", (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!sidebar) return;
    const open = sidebar.classList.toggle("open");
    if (overlay) overlay.classList.toggle("open", open);
    document.body.style.overflow = open && window.innerWidth < 1024 ? "hidden" : "";
  }));
  closeBtns.forEach((btn) => btn.addEventListener("click", close));
  if (overlay) overlay.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); closeDrawer(); } });

  const curFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("[data-sidebar] a[href], .bottom-nav a[href]").forEach((a) => {
    const target = (a.getAttribute("href") || "").split("/").pop().toLowerCase();
    if (target === curFile) a.classList.add("active");
    if (a.closest("[data-sidebar]")) a.addEventListener("click", () => { if (window.innerWidth < 1024) close(); });
  });
}

function initProfileMenu(user) {
  const av = document.querySelector("[data-profile-avatar]");
  const menu = document.querySelector("[data-profile-menu]");
  renderAvatarEl(av, user);
  if (user) { try { localStorage.setItem("capita_user", JSON.stringify(user)); } catch (_) {} }
  if (!av || !menu) return;
  av.addEventListener("click", (e) => { e.stopPropagation(); menu.classList.toggle("open"); });
  document.addEventListener("click", () => menu.classList.remove("open"));
}

function initTicker(el) {
  if (!el) return;
  async function tick() {
    try {
      const data = await apiRequest("BTC_TICKER", "GET", null, { noAuth: true });
      const arr = data.items || data;
      if (!Array.isArray(arr) || !arr.length) return;
      const chunk = arr.map((t) => {
        const up = Number(t.changePercent || 0) >= 0;
        const color = up ? "#34D399" : "#F87171";
        const pNum = Number(t.price || 0);
        const pStr = pNum < 2 ? "$" + pNum.toFixed(4) : formatMoney(pNum, "USD");
        return '<span class="tick"><span class="tick-sym">' + escapeHtml(t.symbol) + '</span><span class="tick-price">' + pStr + '</span><span class="tick-chg" style="color:' + color + '">' + (up ? "▲" : "▼") + Math.abs(t.changePercent).toFixed(2) + "%</span></span>";
      }).join("");
      el.innerHTML = '<div class="tick-group">' + chunk + '</div><div class="tick-group" aria-hidden="true">' + chunk + "</div>";
    } catch (_) {}
  }
  tick();
  setInterval(tick, 30000);
}
/* ============ 4-DIGIT TRANSACTION PIN VERIFICATION MODAL ============ */
function ensurePinConfigured(user) {
  if (user && user.hasPin === false && !location.pathname.endsWith("set-pin.html")) {
    goTo("set-pin.html");
    return false;
  }
  return true;
}

function requestTransactionPin(title, subtitle) {
  return new Promise((resolve) => {
    let existing = document.getElementById("capita-pin-modal");
    if (existing) existing.remove();

    let entered = "";
    const wrap = document.createElement("div");
    wrap.id = "capita-pin-modal";
    wrap.style.cssText =
      "position:fixed;inset:0;z-index:10001;background:rgba(5,12,24,.78);backdrop-filter:blur(8px);" +
      "display:flex;align-items:center;justify-content:center;padding:16px;animation:capitaFade .18s ease";

    wrap.innerHTML =
      '<div style="width:min(100%,380px);background:#fff;color:#0B1B33;border-radius:24px;padding:26px 22px;box-shadow:0 28px 72px rgba(5,12,24,.45);border:1px solid rgba(11,27,51,.08);text-align:center">' +
        '<div style="width:52px;height:52px;margin:0 auto 14px;border-radius:16px;background:linear-gradient(135deg,#0B1B33,#14305A);color:#FBF0C9;display:flex;align-items:center;justify-content:center;border:1px solid rgba(212,168,67,.45)">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="11" width="17" height="10.5" rx="2.5"/><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/></svg>' +
        '</div>' +
        '<h3 style="font-size:19px;font-weight:700;margin:0 0 4px">' + escapeHtml(title || "Enter Transaction PIN") + '</h3>' +
        '<p style="font-size:13px;color:#64748B;margin:0 0 20px;line-height:1.45">' + escapeHtml(subtitle || "Confirm with your 4-digit Capitaiora Transaction PIN to authorize.") + '</p>' +
        '<div id="cap-pin-dots" style="display:flex;justify-content:center;gap:14px;margin-bottom:20px">' +
          '<span class="cpin-box" style="width:52px;height:56px;border-radius:14px;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:#0B1B33;background:#F8FAFC"></span>' +
          '<span class="cpin-box" style="width:52px;height:56px;border-radius:14px;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:#0B1B33;background:#F8FAFC"></span>' +
          '<span class="cpin-box" style="width:52px;height:56px;border-radius:14px;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:#0B1B33;background:#F8FAFC"></span>' +
          '<span class="cpin-box" style="width:52px;height:56px;border-radius:14px;border:2px solid #CBD5E1;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;color:#0B1B33;background:#F8FAFC"></span>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px">' +
          ["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(k =>
            '<button type="button" data-pk="' + k + '" style="min-height:52px;border-radius:14px;border:1px solid #E2E8F0;background:' + (k==="C"||k==="⌫"?"#F1F5F9":"#FFFFFF") + ';color:#0B1B33;font-size:20px;font-weight:700;cursor:pointer;touch-action:manipulation">' + k + '</button>'
          ).join("") +
        '</div>' +
        '<div style="display:flex;gap:10px">' +
          '<button type="button" id="cap-pin-cancel" style="flex:1;min-height:48px;border-radius:12px;border:1px solid #E2E8F0;background:#fff;color:#475569;font-weight:600;cursor:pointer">Cancel</button>' +
          '<button type="button" id="cap-pin-ok" disabled style="flex:1.4;min-height:48px;border-radius:12px;border:none;background:linear-gradient(135deg,#D4A843,#BC8C26);color:#0B1B33;font-weight:700;cursor:pointer;opacity:.55">Authorize</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap);
    const boxes = wrap.querySelectorAll(".cpin-box");
    const okBtn = wrap.querySelector("#cap-pin-ok");

    function paint() {
      boxes.forEach((b, idx) => {
        const filled = idx < entered.length;
        b.textContent = filled ? "●" : "";
        b.style.borderColor = filled ? "#0B1B33" : (idx === entered.length ? "#D4A843" : "#CBD5E1");
        b.style.background = filled ? "rgba(212,168,67,.12)" : "#F8FAFC";
      });
      okBtn.disabled = entered.length !== 4;
      okBtn.style.opacity = entered.length === 4 ? "1" : ".55";
    }

    function cleanup(val) {
      document.removeEventListener("keydown", onKey);
      wrap.remove();
      resolve(val);
    }

    function handleKey(k) {
      if (k === "C") { entered = ""; }
      else if (k === "⌫" || k === "Backspace") { entered = entered.slice(0, -1); }
      else if (/^\d$/.test(k) && entered.length < 4) { entered += k; }
      paint();
    }

    function onKey(e) {
      if (e.key === "Escape") return cleanup(null);
      if (e.key === "Enter" && entered.length === 4) return cleanup(entered);
      if (e.key === "Backspace" || /^\d$/.test(e.key)) {
        e.preventDefault();
        handleKey(e.key);
      }
    }

    document.addEventListener("keydown", onKey);
    wrap.querySelectorAll("[data-pk]").forEach((b) => b.addEventListener("click", () => handleKey(b.dataset.pk)));
    wrap.querySelector("#cap-pin-cancel").addEventListener("click", () => cleanup(null));
    okBtn.addEventListener("click", () => { if (entered.length === 4) cleanup(entered); });
    wrap.addEventListener("click", (e) => { if (e.target === wrap) cleanup(null); });
    paint();
  });
}
