(function () {
  "use strict";

  const STORAGE_KEY = "panel_store_wb_v1";

  const PRODUCTS = [
    // NON ROOT
    {
      id: "panthom-hack",
      name: "PANTHOM - HACK",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 25,
      image: "assets/phantom-25.jpg?v=1",
      fallbackImage: "assets/prod-phantom.svg",
      statusBadge: "🔥 HOT",
      statusColor: "status-hot",
      maintenance: false,
      packages: [
        { label: "১ ঘন্টা", price: 25 },
        { label: "৩ ঘন্টা", price: 70 },
        { label: "৬ ঘন্টা", price: 110 },
        { label: "১২ ঘন্টা", price: 150 },
        { label: "১ দিন", price: 200 },
        { label: "৩ দিন", price: 450 },
        { label: "৭ দিন", price: 750 },
        { label: "৩০ দিন", price: 1500 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO", url: "https://t.me/panel_seller_com/58" },
        { label: "PANTHOM - HACK LINK", url: "https://ph4nt0m.lol/" },
        { label: "V2Box - V2ray Client VPN LINK", url: "https://play.google.com/store/apps/details?id=dev.hexasoftware.v2box" }
      ],
      gradient: "linear-gradient(135deg, #020617, #0369a1)",
      monogram: "PH"
    },
    {
      id: "drip-wire-non-root",
      name: "DRIP WIRE - NON ROOT",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 35,
      image: "https://panelseller.com/uploads/media/255/01M6AA6097B27JYKRGGYTHKWE4.png",
      fallbackImage: "assets/prod-dripwire.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "3 HOURS", price: 35 },
        { label: "6 HOURS", price: 60 },
        { label: "12 HOURS", price: 100 },
        { label: "1 DAYS", price: 150 },
        { label: "3 DAYS", price: 330 },
        { label: "7 DAYS", price: 550 },
        { label: "15 DAYS", price: 950 },
        { label: "30 DAYS", price: 1400 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com/60" },
        { label: "DRIP WIRE PANEL DOWNLOAD LINK", url: "https://dripwire.cc" },
        { label: "HAPP VPN DOWNLOAD LINK", url: "https://www.mediafire.com/file/r4b9qa30tjzx8b6/Happ+Vpn+Phantom+Webmode.apk/fileapk/file" }
      ],
      gradient: "linear-gradient(135deg, #1e1b4b, #6d28d9)",
      monogram: "DW"
    },
    {
      id: "rezzx-mod-non-root",
      name: "REZZX MOD NON ROOT",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 50,
      image: "https://panelseller.com/uploads/media/268/01M6T2V8GQQW0AEGH2S9S2398T.png",
      fallbackImage: "assets/prod-rezzx.svg",
      statusBadge: "ANTI BAN 100% SAFE",
      statusColor: "status-green",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 50 },
        { label: "3 HOURS", price: 70 },
        { label: "6 HOURS", price: 100 },
        { label: "1 DAYS", price: 200 },
        { label: "3 DAYS", price: 350 },
        { label: "7 DAYS", price: 600 },
        { label: "15 DAYS", price: 1000 },
        { label: "30 DAYS", price: 1500 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com/50" },
        { label: "HAPP VPN DOWNLOAD LINK", url: "https://www.mediafire.com/file/r4b9qa30tjzx8b6/Happ+Vpn+Phantom+Webmode.apk/fileapk/file" },
        { label: "REZZX MOD DOWNLOAD LINK", url: "https://panel.rezzxtools.com/" }
      ],
      gradient: "linear-gradient(135deg, #450a0a, #991b1b)",
      monogram: "RZ"
    },
    {
      id: "aim-hack-android",
      name: "AIM HACK - ANDROID",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 30,
      image: "https://panelseller.com/uploads/media/277/01M72ZZKBEWK8BHYT2FP10VPTP.png",
      fallbackImage: "assets/prod-aimhack.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 30 },
        { label: "3 HOURS", price: 60 },
        { label: "6 HOURS", price: 100 },
        { label: "12 HOURS", price: 150 },
        { label: "1 DAYS", price: 200 },
        { label: "3 DAYS", price: 350 },
        { label: "7 DAYS", price: 600 },
        { label: "15 DAYS", price: 900 },
        { label: "30 DAYS", price: 1300 }
      ],
      setupLinks: [
        { label: "AIMHACK - PANEL DOWNLOAD LINK", url: "https://client.aimhack.shop/" },
        { label: "HAPP VPN DOWNLOAD LINK", url: "https://www.mediafire.com/file/r4b9qa30tjzx8b6/Happ+Vpn+Phantom+Webmode.apk/fileapk/file" },
        { label: "PANEL - SETUP - VIDEO", url: "https://t.me/panel_seller_com/27" }
      ],
      gradient: "linear-gradient(135deg, #09090b, #dc2626)",
      monogram: "AH"
    },
    {
      id: "drip-client-apk-non-root",
      name: "DRIP CLIENT APK - NON ROOT",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 50,
      image: "https://panelseller.com/uploads/media/283/01M80EQHFS277GK5HAPM7YQF75.png",
      fallbackImage: "assets/prod-dripclient.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "6 HOURS", price: 50 },
        { label: "12 HOURS", price: 90 },
        { label: "1 DAYS", price: 150 },
        { label: "3 DAYS", price: 350 },
        { label: "7 DAYS", price: 650 },
        { label: "15 DAYS", price: 1100 },
        { label: "30 DAYS", price: 1700 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com/57" },
        { label: "DRIP CLIENT APK DOWNLOAD LINK", url: "https://www.mediafire.com/file/etuq25sos3y2un0/DRIPCLIENT-APKM0D-GLOBAL-V1.2-sf.apk/file" }
      ],
      gradient: "linear-gradient(135deg, #1e1b4b, #7c3aed)",
      monogram: "DC"
    },
    {
      id: "legend-wire-panel",
      name: "LEGEND WIRE",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 20,
      image: "https://panelseller.com/uploads/media/293/01M8H7YNVFRVZ7ZYFTC2AA64X3.png",
      fallbackImage: "assets/prod-dripwire.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 20 },
        { label: "3 HOURS", price: 50 },
        { label: "6 HOURS", price: 80 },
        { label: "1 DAYS", price: 150 },
        { label: "3 DAYS", price: 320 },
        { label: "7 DAYS", price: 550 },
        { label: "30 DAYS", price: 1200 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com/61" },
        { label: "LEGEND WIRE DOWNLOAD LINK", url: "https://client.legendwire.site/" },
        { label: "HIDDIFY VPN DOWNLOAD LINK", url: "https://play.google.com/store/apps/details?id=app.hiddify.com" }
      ],
      gradient: "linear-gradient(135deg, #0f766e, #0d9488)",
      monogram: "LW"
    },
    {
      id: "zyro-non-root",
      name: "ZYRO - NON ROOT",
      categories: ["cat-non-root"],
      catLabel: "NON ROOT",
      price: 25,
      image: "https://panelseller.com/uploads/media/292/01M8H7HZQTX3GS66FF8HTWNHGR.png",
      fallbackImage: "assets/prod-brmod.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 25 },
        { label: "3 HOURS", price: 55 },
        { label: "6 HOURS", price: 90 },
        { label: "1 DAYS", price: 170 },
        { label: "3 DAYS", price: 380 },
        { label: "7 DAYS", price: 650 },
        { label: "30 DAYS", price: 1300 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com" },
        { label: "ZYRO PANEL DOWNLOAD LINK", url: "https://t.me/panel_seller_com/63" },
        { label: "HIDDIFY VPN DOWNLOAD LINK", url: "https://play.google.com/store/apps/details?id=app.hiddify.com" }
      ],
      gradient: "linear-gradient(135deg, #082f49, #0284c7)",
      monogram: "ZY"
    },
    // ROOT
    {
      id: "drip-client-root-panel",
      name: "DRIP CLIENT - ROOT",
      categories: ["cat-root"],
      catLabel: "ROOT",
      price: 100,
      image: "https://panelseller.com/uploads/media/257/01M6AQ2YTE6SCRCPHGA4P75CDH.png",
      fallbackImage: "assets/prod-dripclient.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 DAYS", price: 100 },
        { label: "3 DAYS", price: 270 },
        { label: "7 DAYS", price: 500 },
        { label: "15 DAYS", price: 900 },
        { label: "30 DAYS", price: 1600 }
      ],
      setupLinks: [
        { label: "প্যানেল সেটআপ ভিডিও", url: "https://youtube.be/" },
        { label: "ROOT PANEL DOWNLOAD LINK", url: "https://www.mediafire.com/file/g1s4hpbhf2vlkuh/DPL0ADER-R00T-V1.2x.apk/file" },
        { label: "USE PLAYSTORE FREE FIRE", url: "https://play.google.com/store/apps/details?id=com.dts.freefireth" }
      ],
      gradient: "linear-gradient(135deg, #312e81, #4f46e5)",
      monogram: "DR"
    },
    {
      id: "hex-blade-panel",
      name: "HEX BLADE - PANEL",
      categories: ["cat-root"],
      catLabel: "ROOT",
      price: 120,
      image: "https://panelseller.com/uploads/media/258/01M6ARS43846WHPZDB71A4CSV9.png",
      fallbackImage: "assets/prod-aimhack.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 DAYS", price: 120 },
        { label: "3 DAYS", price: 300 },
        { label: "7 DAYS", price: 600 },
        { label: "15 DAYS", price: 1050 },
        { label: "30 DAYS", price: 1800 }
      ],
      setupLinks: [
        { label: "প্যানেল সেটআপ ভিডিও", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" },
        { label: "প্যানেল ডাউনলোড", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" }
      ],
      gradient: "linear-gradient(135deg, #4c1d95, #6d28d9)",
      monogram: "HB"
    },
    {
      id: "angry-mod-panel",
      name: "ANGRY MOD PANEL",
      categories: ["cat-root"],
      catLabel: "ROOT",
      price: 50,
      image: "https://panelseller.com/uploads/media/259/01M6AS27Z78J0RAPH6H0E47J4B.png",
      fallbackImage: "assets/prod-rezzx.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 50 },
        { label: "3 HOURS", price: 70 },
        { label: "6 HOURS", price: 100 },
        { label: "1 DAYS", price: 200 },
        { label: "3 DAYS", price: 350 },
        { label: "7 DAYS", price: 600 },
        { label: "15 DAYS", price: 1000 },
        { label: "30 DAYS", price: 1500 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO", url: "https://t.me/panel_seller_com/5" },
        { label: "ANGRY MOD ROOT PANEL DOWNLOAD", url: "https://www.mediafire.com/file/ycj5zutf69j7nlr/Bravo+Angry.apk/file" },
        { label: "FREE FIRE MAX DOWNLOAD LINK", url: "https://play.google.com/store/apps/details?id=com.dts.freefiremax" },
        { label: "DRIVER LOADER DOWNLOAD LINK", url: "https://www.mediafire.com/file/3w9igsqlwetfi0g/Driver+Loader+V3.apk/file" }
      ],
      gradient: "linear-gradient(135deg, #7f1d1d, #dc2626)",
      monogram: "AM"
    },
    {
      id: "st-modz-root",
      name: "ST MODZ - ROOT",
      categories: ["cat-root"],
      catLabel: "ROOT",
      price: 90,
      image: "https://panelseller.com/uploads/media/260/01M6ASAREQQNVAF1JGXHT9GYYH.png",
      fallbackImage: "assets/prod-brmod.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 DAYS", price: 90 },
        { label: "3 DAYS", price: 240 },
        { label: "7 DAYS", price: 480 },
        { label: "15 DAYS", price: 850 },
        { label: "30 DAYS", price: 1450 }
      ],
      setupLinks: [
        { label: "প্যানেল সেটআপ ভিডিও", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" },
        { label: "প্যানেল ডাউনলোড", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" }
      ],
      gradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
      monogram: "ST"
    },
    // IPHONE
    {
      id: "drip-wire-ios-panel",
      name: "DRIP WIRE - IOS PANEL",
      categories: ["cat-ios"],
      catLabel: "IPHONE",
      price: 50,
      image: "https://panelseller.com/uploads/media/287/01M8CEC6S83BPE19W3RN6GTWBR.png",
      fallbackImage: "assets/prod-phantom.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "6 HOURS", price: 50 },
        { label: "1 DAYS", price: 170 },
        { label: "3 DAYS", price: 390 },
        { label: "7 DAYS", price: 700 },
        { label: "15 DAYS", price: 1200 },
        { label: "30 DAYS", price: 1950 }
      ],
      setupLinks: [
        { label: "PANEL - SETUP - VIDEO LINK", url: "https://t.me/panel_seller_com" },
        { label: "HACK DOWNLOAD LINK", url: "https://dripwire.cc" }
      ],
      gradient: "linear-gradient(135deg, #0369a1, #0ea5e9)",
      monogram: "DI"
    },
    {
      id: "rezzx-mod-ios",
      name: "REZZX MOD IOS",
      categories: ["cat-ios"],
      catLabel: "IPHONE",
      price: 50,
      image: "https://panelseller.com/uploads/media/291/01M8EQQEAQ6HTVBTNJZD6VQAYB.png",
      fallbackImage: "assets/prod-rezzx.svg",
      statusBadge: "",
      statusColor: "",
      maintenance: false,
      packages: [
        { label: "1 HOURS", price: 50 },
        { label: "3 HOURS", price: 70 },
        { label: "6 HOURS", price: 100 },
        { label: "1 DAYS", price: 200 },
        { label: "3 DAYS", price: 350 },
        { label: "7 DAYS", price: 600 },
        { label: "15 DAYS", price: 1000 },
        { label: "30 DAYS", price: 1500 }
      ],
      setupLinks: [
        { label: "প্যানেল সেটআপ ভিডিও", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" },
        { label: "প্যানেল ডাউনলোড", url: "https://youtu.be/3ODKRXA9ZMk?si=YyEaUEOYuDw3Rkmz" }
      ],
      gradient: "linear-gradient(135deg, #991b1b, #ef4444)",
      monogram: "RI"
    }
  ];

  const DEFAULT_ORDERS = [
    { name: "Nadira Begum", item: "DRIP WIRE - NON ROOT - ৩ ঘন্টা", amount: "20৳", color: "linear-gradient(135deg, #4f46e5, #4338ca)", verified: false },
    { name: "Ashraful Islam", item: "AIM HACK - ANDROID - 1 Hours", amount: "10৳", color: "linear-gradient(135deg, #0ea5e9, #0284c7)", verified: false },
    { name: "Nadira Begum", item: "REZZX MOD NON ROOT - ১ ঘন্টা", amount: "10৳", color: "linear-gradient(135deg, #3b82f6, #1e40af)", verified: true },
    { name: "Shourob Bormon", item: "DRIP WIRE - NON ROOT - ৩ ঘন্টা", amount: "20৳", color: "linear-gradient(135deg, #1d4ed8, #1e3a8a)", verified: false },
    { name: "Ashraful Islam", item: "REZZX MOD NON ROOT - ১ ঘন্টা", amount: "10৳", color: "linear-gradient(135deg, #0d9488, #0f766e)", verified: false }
  ];

  const TOP_BUYERS = [
    { name: "RIFAT MODS", spent: "430.60৳", rank: 1, color: "linear-gradient(135deg, #0284c7, #0369a1)" },
    { name: "Rairox Ff", spent: "285৳", rank: 2, color: "linear-gradient(135deg, #0ea5e9, #0284c7)" },
    { name: "Hamza Hussain", spent: "216.75৳", rank: 3, color: "linear-gradient(135deg, #2563eb, #1d4ed8)" }
  ];

  const COUPONS = { VIP10: 0.1, STORE15: 0.15 };

  function loadState() {
    const base = {
      user: null,
      balance: 0,
      recentOrders: DEFAULT_ORDERS,
      myOrders: [],
      deposits: [],
      productOverrides: {},
      customProducts: [],
      keyPools: {},
      keyMode: "fallback"
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...base, ...JSON.parse(raw) } : base;
    } catch {
      return base;
    }
  }

  let state = loadState();
  let activeProduct = null;
  let activeVariantIdx = 0;
  let activeCoupon = "";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }

  let API_ACTIVE = false;

  async function apiRequest(path, method = "GET", body = null) {
    const opts = {
      method,
      headers: { Accept: "application/json" }
    };
    if (body !== null) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    const res = await fetch(path, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function applyServerPayload(data, includeUser = true) {
    if (!data || typeof data !== "object") return;
    if (includeUser) {
      if ("user" in data && data.user) state.user = data.user;
      if (typeof data.balance === "number") state.balance = data.balance;
      if (Array.isArray(data.myOrders)) state.myOrders = data.myOrders;
      if (Array.isArray(data.deposits)) state.deposits = data.deposits;
    }
    if (data.productOverrides) state.productOverrides = data.productOverrides;
    if (Array.isArray(data.customProducts)) state.customProducts = data.customProducts;
    if (data.keyPools) state.keyPools = data.keyPools;
    if (data.keyMode) state.keyMode = data.keyMode;
    if (Array.isArray(data.recentOrders) && data.recentOrders.length > 0) {
      state.recentOrders = [...data.recentOrders, ...DEFAULT_ORDERS].slice(0, 5);
    }
    saveState();
  }

  async function syncStateFromServer() {
    const isHttp =
      typeof window !== "undefined" &&
      window.location &&
      /^https?:$/i.test(window.location.protocol);
    if (!isHttp) {
      API_ACTIVE = false;
      return;
    }
    try {
      const health = await apiRequest("/api/health");
      if (!health || !health.ok) {
        API_ACTIVE = false;
        return;
      }
      API_ACTIVE = true;
      const email = state.user?.email ? encodeURIComponent(state.user.email) : "";
      const data = await apiRequest(`/api/state?email=${email}`);
      applyServerPayload(data, Boolean(state.user?.email));
    } catch {
      API_ACTIVE = false;
    }
  }

  function getPoolKeys(productId) {
    return Array.isArray(state.keyPools?.[productId]) ? state.keyPools[productId] : [];
  }

  function getCatalogProducts() {
    const combined = [...PRODUCTS, ...(Array.isArray(state.customProducts) ? state.customProducts : [])];
    return combined.map((raw) => {
      const ov = (state.productOverrides && state.productOverrides[raw.id]) || {};
      const merged = {
        ...raw,
        ...ov,
        statusBadge: ov.statusBadge || raw.statusBadge || "",
        statusColor: ov.statusColor || raw.statusColor || "",
        packages: Array.isArray(ov.packages) && ov.packages.length ? ov.packages : raw.packages
      };
      let stockStatus = merged.stockStatus || (merged.maintenance ? "maintenance" : "in_stock");
      const poolCount = getPoolKeys(merged.id).length;
      if (state.keyMode === "strict" && stockStatus === "in_stock" && poolCount === 0) {
        stockStatus = "stock_out";
      }
      const isUnavailable = stockStatus !== "in_stock";
      let displayBadge = merged.statusBadge || "";
      let displayColor = merged.statusColor || "";
      if (stockStatus === "stock_out") {
        displayBadge = "STOCK OUT";
        displayColor = "status-stockout";
      } else if (stockStatus === "maintenance") {
        displayBadge = "MAINTENANCE";
        displayColor = "status-green";
      } else if (stockStatus === "updating") {
        displayBadge = "UPDATING";
        displayColor = "status-red";
      }
      return {
        ...merged,
        stockStatus,
        isUnavailable,
        poolCount,
        displayBadge,
        displayColor
      };
    });
  }

  function deliverKeysFromPool(productId, pkgLabel, qty) {
    const pool = [...getPoolKeys(productId)];
    const delivered = [];
    let fromPool = 0;
    const normLabel = String(pkgLabel || "").trim().toUpperCase();

    for (let i = 0; i < qty; i++) {
      // 1. Prefer package-specific key: "1 HOURS|KEY-XXXX"
      let idx = pool.findIndex((entry) => {
        const pipe = entry.indexOf("|");
        return pipe > 0 && entry.slice(0, pipe).trim().toUpperCase() === normLabel;
      });
      // 2. Fallback to general pool key (no "|")
      if (idx === -1) {
        idx = pool.findIndex((entry) => !entry.includes("|"));
      }
      if (idx !== -1) {
        const raw = pool.splice(idx, 1)[0];
        const keyVal = raw.includes("|") ? raw.slice(raw.indexOf("|") + 1).trim() : raw.trim();
        delivered.push(keyVal);
        fromPool++;
      } else if (state.keyMode !== "strict") {
        delivered.push(generateKey());
      }
    }

    if (!state.keyPools) state.keyPools = {};
    state.keyPools[productId] = pool;
    return {
      keyString: delivered.join(", "),
      keys: delivered,
      fromPool
    };
  }

  function showToast(msg) {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "vp-toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("show");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("setup-popup-open");
  }

  function closeOverlay(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("show");
    el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("setup-popup-open");
  }

  function verifiedSvg() {
    return `<span class="vp-sign-badge" title="Verified Buyer"><svg viewBox="0 0 24 24" fill="none"><path d="M12 2L14.6 3.7L17.7 3.4L19.1 6.2L21.8 7.8L21.3 10.9L22.6 13.7L20.5 16L20.1 19.1L17.1 19.9L15.1 22.3L12 21.1L8.9 22.3L6.9 19.9L3.9 19.1L3.5 16L1.4 13.7L2.7 10.9L2.2 7.8L4.9 6.2L6.3 3.4L9.4 3.7L12 2Z" fill="#24A1DE"/><path d="M8.5 12.2L10.8 14.5L15.7 9.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  }

  function openSidebar() {
    document.getElementById("sidebar")?.classList.add("on");
    document.getElementById("sbOverlay")?.classList.add("on");
    document.body.style.overflow = "hidden";
  }

  function closeSidebar() {
    document.getElementById("sidebar")?.classList.remove("on");
    document.getElementById("sbOverlay")?.classList.remove("on");
    document.body.style.overflow = "";
  }

  /* ================= SHARED HEADER & SIDEBAR ================= */
  function renderHeaderAndSidebar() {
    const actions = document.getElementById("hdrActions");
    const sbBody = document.getElementById("sbBody");
    const sbFooter = document.getElementById("sbFooter");
    const sbName = document.getElementById("sbUserName");
    const sbMail = document.getElementById("sbUserEmail");
    const sbAvatar = document.getElementById("sbAvatarInitial");
    if (!actions || !sbBody) return;

    actions.innerHTML = "";
    sbBody.innerHTML = "";

    if (state.user) {
      const initial = state.user.name.charAt(0).toUpperCase();
      if (sbName) sbName.textContent = state.user.name;
      if (sbMail) sbMail.textContent = state.user.email;
      if (sbAvatar) sbAvatar.textContent = initial;
      if (sbFooter) sbFooter.style.display = "block";

      const walletLink = document.createElement("a");
      walletLink.href = "deposit.html";
      walletLink.className = "hdr-wallet-pill";
      walletLink.textContent = `৳ ${state.balance} +`;

      const menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.className = "hdr-menu";
      menuBtn.setAttribute("aria-label", "Open Menu");
      menuBtn.innerHTML = `<span class="hdr-menu-profile-initial"></span>`;
      menuBtn.firstElementChild.textContent = initial;
      menuBtn.addEventListener("click", openSidebar);

      actions.append(walletLink, menuBtn);
    } else {
      if (sbName) sbName.textContent = "RS PANEL ZONE";
      if (sbMail) sbMail.textContent = "Please login or register";
      if (sbAvatar) sbAvatar.textContent = "R";
      if (sbFooter) sbFooter.style.display = "none";

      const loginLink = document.createElement("a");
      loginLink.href = "account.html?tab=login";
      loginLink.className = "hdr-guest-btn hdr-guest-login";
      loginLink.textContent = "Login";

      const regLink = document.createElement("a");
      regLink.href = "account.html?tab=register";
      regLink.className = "hdr-guest-btn hdr-guest-register";
      regLink.textContent = "Register";

      actions.append(loginLink, regLink);
    }

    sbBody.innerHTML = `
      <a href="index.html" class="sb-link">
        <span class="sb-link-icon">⌂</span>
        <span class="sb-link-text">HOME</span>
      </a>
      <a href="deposit.html" class="sb-link">
        <span class="sb-link-icon">+</span>
        <span class="sb-link-text">DEPOSIT BALANCE (৳${state.balance})</span>
      </a>
      <a href="orders.html" class="sb-link">
        <span class="sb-link-icon">✓</span>
        <span class="sb-link-text">MY ORDERS (${state.myOrders.length})</span>
      </a>
      <a href="account.html" class="sb-link">
        <span class="sb-link-icon">★</span>
        <span class="sb-link-text">${state.user ? "MY ACCOUNT" : "LOGIN / REGISTER"}</span>
      </a>
      <a href="admin.html" class="sb-link">
        <span class="sb-link-icon">⚙</span>
        <span class="sb-link-text">ADMIN PANEL</span>
      </a>
    `;
  }

  function bindSharedControls() {
    document.getElementById("sbClose")?.addEventListener("click", closeSidebar);
    document.getElementById("sbOverlay")?.addEventListener("click", closeSidebar);
    document.getElementById("sidebarLogoutBtn")?.addEventListener("click", () => {
      state.user = null;
      saveState();
      closeSidebar();
      renderHeaderAndSidebar();
      if (document.body.dataset.page === "account") renderAccountPage();
      showToast("Logged out successfully!");
    });
  }

  /* ================= HOME PAGE ================= */
  function initHomePage() {
    const grid = document.getElementById("masterProductGrid");
    if (!grid) return;

    // Render products
    grid.innerHTML = "";
    getCatalogProducts().forEach((p, idx) => {
      const unavailable = p.isUnavailable;
      const card = document.createElement("article");
      card.className = `vp-card vp-card-in ${unavailable ? "is-maintenance" : ""}`;
      card.dataset.categories = (p.categories || ["cat-non-root"]).join(" ");
      card.style.animationDelay = `${Math.min(idx * 35, 210)}ms`;

      const thumb = document.createElement("a");
      thumb.href = unavailable ? "#" : `panel.html?id=${encodeURIComponent(p.id)}`;
      thumb.className = `vp-thumb ${unavailable ? "js-maint-trigger" : ""}`;
      thumb.setAttribute("aria-label", p.name);
      if (unavailable) {
        thumb.addEventListener("click", (e) => {
          e.preventDefault();
          openMaintenancePopup(p.name, p.displayBadge || "STOCK OUT");
        });
      }

      if (p.displayBadge) {
        thumb.innerHTML += `<span class="vp-maint-badge ${p.displayColor || ""}"><span class="vp-maint-dot"></span><span>${p.displayBadge}</span></span>`;
      }

      const poster = document.createElement("img");
      poster.src = p.image;
      poster.alt = p.name;
      poster.className = "vp-thumb-poster";
      poster.loading = "lazy";
      poster.onerror = function () {
        this.onerror = null;
        if (p.fallbackImage) this.src = p.fallbackImage;
      };
      thumb.appendChild(poster);
      card.appendChild(thumb);

      const body = document.createElement("div");
      body.className = "vp-card-body";

      const titleBtn = document.createElement("a");
      titleBtn.href = unavailable ? "#" : `panel.html?id=${encodeURIComponent(p.id)}`;
      titleBtn.className = "vp-prod-name-bottom";
      titleBtn.title = p.name;
      titleBtn.innerHTML = `<span class="vp-pkg-marquee"><span class="vp-pkg-name-text"></span></span>`;
      titleBtn.querySelector(".vp-pkg-name-text").textContent = p.name;
      if (unavailable) {
        titleBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openMaintenancePopup(p.name, p.displayBadge || "STOCK OUT");
        });
      }

      const priceRow = document.createElement("div");
      priceRow.className = "vp-price-green";
      priceRow.textContent = `PRICE ${p.price}৳`;

      const btnStack = document.createElement("div");
      btnStack.className = "vp-btn-stack";

      const setupBtn = document.createElement("button");
      setupBtn.type = "button";
      setupBtn.className = "vp-btn vp-btn-file";
      setupBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <span>FILE &amp; SETUP</span>
      `;
      setupBtn.addEventListener("click", () => openSetupPopup(p.setupLinks, p.name));

      const buyBtn = document.createElement("button");
      buyBtn.type = "button";
      if (unavailable) {
        buyBtn.className = `vp-btn ${p.stockStatus === "stock_out" ? "vp-btn-stockout" : "vp-btn-maintenance"}`;
        buyBtn.innerHTML = `<span>${p.displayBadge || "STOCK OUT"}</span>`;
        buyBtn.addEventListener("click", () => openMaintenancePopup(p.name, p.displayBadge || "STOCK OUT"));
      } else {
        buyBtn.className = "vp-btn vp-btn-buy-pink";
        buyBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span>BUY NOW</span>
        `;
        buyBtn.addEventListener("click", () => {
          window.location.href = `panel.html?id=${encodeURIComponent(p.id)}`;
        });
      }

      btnStack.append(setupBtn, buyBtn);
      body.append(titleBtn, priceRow, btnStack);
      card.appendChild(body);
      grid.appendChild(card);
    });

    initNameMarquees();
    renderFeeds();
    bindHomeEvents();
  }

  function initNameMarquees() {
    document.querySelectorAll("#masterProductGrid .vp-pkg-marquee").forEach((box) => {
      const txt = box.querySelector(".vp-pkg-name-text");
      if (!txt) return;
      txt.style.removeProperty("--scroll-dist");
      box.classList.remove("is-scrolling");
      if (txt.scrollWidth > box.clientWidth + 2) {
        const diff = txt.scrollWidth - box.clientWidth + 6;
        txt.style.setProperty("--scroll-dist", `-${diff}px`);
        box.classList.add("is-scrolling");
      }
    });
  }

  function renderFeeds() {
    const ordersEl = document.getElementById("recentOrdersFeed");
    const buyersEl = document.getElementById("topBuyersFeed");
    if (!ordersEl || !buyersEl) return;

    ordersEl.innerHTML = "";
    state.recentOrders.slice(0, 5).forEach((ord) => {
      const row = document.createElement("div");
      row.className = "vp-list-card";
      row.innerHTML = `
        <div class="vp-list-left">
          <div class="vp-avatar-wrap">
            <span class="vp-avatar" style="background:${ord.color};">${ord.name.charAt(0).toUpperCase()}</span>
          </div>
          <div class="vp-list-info">
            <div class="vp-name-line">
              <p class="vp-user-name"></p>
              ${ord.verified ? verifiedSvg() : ""}
            </div>
            <p class="vp-sub-line"></p>
          </div>
        </div>
        <div class="vp-list-right">
          <span class="vp-amount-text">${ord.amount}</span>
          <span class="vp-completed-glass">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Completed</span>
          </span>
        </div>
      `;
      row.querySelector(".vp-user-name").textContent = ord.name;
      row.querySelector(".vp-sub-line").textContent = ord.item;
      ordersEl.appendChild(row);
    });

    buyersEl.innerHTML = "";
    TOP_BUYERS.forEach((b) => {
      const row = document.createElement("div");
      row.className = "vp-list-card";
      row.innerHTML = `
        <div class="vp-list-left">
          <div class="vp-avatar-wrap">
            <span class="vp-avatar" style="background:${b.color};">${b.name.charAt(0)}</span>
            <span class="vp-rank-pill rank-${b.rank}">${b.rank}</span>
          </div>
          <div class="vp-list-info">
            <div class="vp-name-line">
              <p class="vp-user-name"></p>
              ${verifiedSvg()}
            </div>
            <span class="vp-pill-tag">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Top Member</span>
            </span>
          </div>
        </div>
        <div class="vp-list-right">
          <span class="vp-amount-text">${b.spent}</span>
          <span class="vp-status-text">Total Spent</span>
        </div>
      `;
      row.querySelector(".vp-user-name").textContent = b.name;
      buyersEl.appendChild(row);
    });
  }

  function openSetupPopup(links, name) {
    const box = document.getElementById("setupPopupBox");
    const title = document.getElementById("setupPopupTitle");
    const content = document.getElementById("setupPopupContent");
    box.classList.remove("is-maint-modal");
    title.textContent = name || "FILE & SETUP";
    content.innerHTML = "";

    const list = Array.isArray(links) ? links : (links ? [{ label: "SETUP LINK", url: links }] : []);

    if (list.length > 0) {
      const stack = document.createElement("div");
      stack.className = "setup-links-stack";
      list.forEach((item, idx) => {
        const a = document.createElement("a");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = `setup-popup-link var-${idx % 4}`;
        const left = document.createElement("span");
        left.className = "setup-popup-link-left";
        left.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>
          </svg>
          <span></span>
        `;
        left.querySelector("span:last-child").textContent = item.label;
        const arrow = document.createElement("span");
        arrow.textContent = ">";
        a.append(left, arrow);
        stack.appendChild(a);
      });
      content.appendChild(stack);
    } else {
      const noLink = document.createElement("div");
      noLink.className = "setup-no-link";
      noLink.textContent = "Setup link is not available for this product.";
      content.appendChild(noLink);
    }
    openOverlay("setupPopup");
  }

  function openMaintenancePopup(name, statusLabel = "MAINTENANCE") {
    const box = document.getElementById("setupPopupBox");
    const title = document.getElementById("setupPopupTitle");
    const content = document.getElementById("setupPopupContent");
    const upper = String(statusLabel).toUpperCase();
    const isUpdating = upper === "UPDATING";
    const isStockOut = upper === "STOCK OUT";
    box.classList.add("is-maint-modal");
    title.textContent = name.toUpperCase();
    const pillLabel = isStockOut ? "STOCK OUT NOTICE" : (isUpdating ? "UPDATING NOTICE" : "MAINTENANCE NOTICE");
    const msgText = isStockOut
      ? "এই প্যানেলটি বর্তমানে Stock Out আছে। স্টক বা API Key যোগ করা হলে আবার অর্ডার করতে পারবেন।"
      : (isUpdating
          ? "This product is currently updating for the latest patch. Please try again shortly."
          : "This product is under maintenance right now. Please try again later.");
    content.innerHTML = `
      <div class="maint-card-modal">
        <div class="maint-icon-box" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
        </div>
        <div class="maint-pill-badge"><span>${pillLabel}</span></div>
        <h4 class="maint-prod-heading"></h4>
        <div class="maint-msg-box">${msgText}</div>
        <button type="button" class="maint-understood-btn" id="maintUnderstoodBtn"><span>UNDERSTOOD</span></button>
      </div>
    `;
    content.querySelector(".maint-prod-heading").textContent = name.toUpperCase();
    document.getElementById("maintUnderstoodBtn").addEventListener("click", () => closeOverlay("setupPopup"));
    openOverlay("setupPopup");
  }

  function openBuyModal(product) {
    activeProduct = product;
    activeVariantIdx = 0;
    activeCoupon = "";
    document.getElementById("buyModalTitle").textContent = product.name;
    document.getElementById("buyNoteInput").value = "";
    document.getElementById("buyCouponInput").value = "";
    renderBuyVariants();
    updateBuySummary();
    openOverlay("buyModal");
  }

  function renderBuyVariants() {
    const grid = document.getElementById("buyVariantGrid");
    grid.innerHTML = "";
    activeProduct.variants.forEach((v, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `variant-chip ${idx === activeVariantIdx ? "active" : ""}`;
      btn.innerHTML = `<span>${v.label}</span><strong>${v.price}৳</strong>`;
      btn.addEventListener("click", () => {
        activeVariantIdx = idx;
        renderBuyVariants();
        updateBuySummary();
      });
      grid.appendChild(btn);
    });
  }

  function updateBuySummary() {
    const base = activeProduct.variants[activeVariantIdx].price;
    const rate = COUPONS[activeCoupon] || 0;
    const payable = Math.max(1, Math.round(base * (1 - rate)));
    document.getElementById("buyWalletBal").textContent = `${state.balance}৳`;
    document.getElementById("buyPayableAmt").textContent = `${payable}৳`;

    const low = state.balance < payable;
    document.getElementById("buyInsufficientBox").style.display = low ? "block" : "none";
    document.getElementById("buyGoDepositBtn").style.display = low ? "inline-flex" : "none";
    document.getElementById("confirmBuyBtn").disabled = low;
    document.getElementById("confirmBuyBtn").style.opacity = low ? "0.55" : "1";
    return payable;
  }

  function generateKey() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const chunk = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    return `KEY-${chunk()}-${chunk()}`;
  }

  function bindHomeEvents() {
    // Scroll reveal
    const revealEls = document.querySelectorAll(".vp-reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Notice close
    document.querySelector('[data-dismiss="notice"]')?.addEventListener("click", function () {
      const wrap = this.closest(".vp-notice-wrap");
      if (wrap) {
        wrap.classList.add("is-closing");
        setTimeout(() => wrap.remove(), 340);
      }
    });

    // Category filter
    const catWrap = document.getElementById("catWrap");
    let filterTimer = null;
    catWrap?.addEventListener("click", (e) => {
      const btn = e.target.closest(".vp-cat-btn[data-filter]");
      if (!btn) return;
      catWrap.querySelectorAll(".vp-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.dataset.filter;
      const cards = document.querySelectorAll("#masterProductGrid .vp-card");
      clearTimeout(filterTimer);
      cards.forEach((card) => {
        const cats = (card.dataset.categories || "").split(" ");
        const show = target === "all" || cats.includes(target);
        if (show) {
          card.hidden = false;
          card.classList.remove("vp-card-out", "vp-card-in");
          void card.offsetWidth;
          card.classList.add("vp-card-in");
        } else if (!card.hidden) {
          card.classList.remove("vp-card-in");
          card.classList.add("vp-card-out");
        }
      });
      filterTimer = setTimeout(() => {
        cards.forEach((card) => {
          if (card.classList.contains("vp-card-out")) {
            card.hidden = true;
            card.classList.remove("vp-card-out");
          }
        });
        initNameMarquees();
      }, 220);
    });

    // Lower tabs
    const tabBtns = document.querySelectorAll(".vp-tab-btn[data-tab]");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-tab");
        tabBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.getElementById("pane-recent-orders").classList.toggle("active", key === "recent-orders");
        document.getElementById("pane-top-buyers").classList.toggle("active", key === "top-buyers");
      });
    });

    // Modal close handlers
    document.getElementById("setupPopupClose")?.addEventListener("click", () => closeOverlay("setupPopup"));
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeOverlay(btn.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".setup-popup-overlay").forEach((ov) => {
      ov.addEventListener("click", (e) => {
        if (e.target === ov) closeOverlay(ov.id);
      });
    });

    // Buy modal controls
    document.getElementById("applyCouponBtn")?.addEventListener("click", () => {
      const code = document.getElementById("buyCouponInput").value.trim().toUpperCase();
      if (COUPONS[code]) {
        activeCoupon = code;
        updateBuySummary();
        showToast(`Promo ${code} applied!`);
      } else {
        showToast("Invalid promo code (try VIP10)");
      }
    });

    document.getElementById("buyGoDepositBtn")?.addEventListener("click", () => {
      window.location.href = "deposit.html";
    });

    document.getElementById("confirmBuyBtn")?.addEventListener("click", async () => {
      const payable = updateBuySummary();
      if (state.balance < payable) return;
      const variantLabel = activeProduct.variants[activeVariantIdx].label;
      const itemText = `${activeProduct.name} - ${variantLabel}`;
      const buyerName = state.user ? state.user.name : "Guest Buyer";
      let key = "";

      if (API_ACTIVE && state.user?.email) {
        try {
          const res = await apiRequest("/api/order", "POST", {
            email: state.user.email,
            productId: activeProduct.id,
            pkgLabel: variantLabel,
            qty: 1,
            need: payable,
            itemText,
            defaultMaintenance: Boolean(activeProduct.maintenance)
          });
          applyServerPayload(res, true);
          key = res.deliveredKey;
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.balance -= payable;
        key = generateKey();
        state.myOrders.unshift({
          id: `ORD-${Math.floor(10000 + Math.random() * 89999)}`,
          item: itemText,
          key,
          amount: `${payable}৳`,
          priceNum: payable,
          date: new Date().toLocaleDateString()
        });
        state.recentOrders.unshift({
          name: buyerName,
          item: itemText,
          amount: `${payable}৳`,
          color: "linear-gradient(135deg, #2563eb, #1d4ed8)",
          verified: Boolean(state.user)
        });
        state.recentOrders = state.recentOrders.slice(0, 5);
        saveState();
      }

      renderHeaderAndSidebar();
      renderFeeds();
      closeOverlay("buyModal");
      showToast(`Purchased! Key: ${key}`);
      setTimeout(() => {
        window.location.href = "orders.html";
      }, 900);
    });

    // Carousel
    const carousel = document.querySelector(".vp-slider-block .carousel");
    if (carousel) {
      const track = carousel.querySelector(".carousel__track");
      const slides = carousel.querySelectorAll(".carousel__slide");
      const prev = carousel.querySelector(".carousel__prev");
      const next = carousel.querySelector(".carousel__next");
      const dots = carousel.querySelectorAll(".carousel__pagination-button");
      let current = 0;

      function goToSlide(idx) {
        if (idx < 0) idx = slides.length - 1;
        if (idx >= slides.length) idx = 0;
        current = idx;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("carousel__pagination-button--active", i === current));
      }

      prev?.addEventListener("click", () => goToSlide(current - 1));
      next?.addEventListener("click", () => goToSlide(current + 1));
      dots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i)));
      setInterval(() => goToSlide(current + 1), 4500);
    }

    window.addEventListener("resize", () => {
      clearTimeout(window._vpMarqueeResize);
      window._vpMarqueeResize = setTimeout(initNameMarquees, 120);
    });
  }

  /* ================= DEPOSIT PAGE ================= */
  function initDepositPage() {
    const form = document.getElementById("depositPageForm");
    if (!form) return;

    function refreshDepositUI() {
      document.getElementById("pageWalletBalance").textContent = `${state.balance}৳`;
      document.getElementById("depositCountBadge").textContent = `${state.deposits.length} TOTAL`;
      const list = document.getElementById("depositHistoryList");
      list.innerHTML = "";

      if (state.deposits.length === 0) {
        list.innerHTML = `<div class="setup-no-link">No deposits yet. Add funds using bKash or Nagad.</div>`;
        return;
      }

      state.deposits.forEach((d) => {
        const card = document.createElement("div");
        card.className = "vp-list-card";
        card.innerHTML = `
          <div class="vp-list-info">
            <p class="vp-user-name"></p>
            <p class="vp-sub-line"></p>
          </div>
          <div class="vp-list-right">
            <span class="vp-amount-text">+${d.amount}৳</span>
            <span class="vp-completed-glass"><span>Completed</span></span>
          </div>
        `;
        card.querySelector(".vp-user-name").textContent = `${d.method} • ${d.trxId}`;
        card.querySelector(".vp-sub-line").textContent = `${d.phone} • ${d.date}`;
        list.appendChild(card);
      });
    }

    document.querySelectorAll("#depositMethodGrid .mfs-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#depositMethodGrid .mfs-card").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("payMethodText").textContent = `${btn.dataset.method} Personal (Send Money)`;
        document.getElementById("payTargetNum").textContent = btn.dataset.num;
      });
    });

    document.querySelectorAll(".amt-quick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".amt-quick-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("depositAmtInput").value = btn.dataset.amt;
      });
    });

    document.getElementById("copyPayNumBtn").addEventListener("click", () => {
      const num = document.getElementById("payTargetNum").textContent;
      navigator.clipboard?.writeText(num);
      showToast(`Number copied: ${num}`);
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const amount = Number(document.getElementById("depositAmtInput").value);
      const phone = document.getElementById("depositPhoneInput").value.trim();
      const trxId = document.getElementById("depositTrxInput").value.trim().toUpperCase();
      const method = document.querySelector("#depositMethodGrid .mfs-card.active")?.dataset.method || "bKash";

      if (!amount || amount < 10 || !phone || !trxId) return;

      const waLines = [
        "RS PANEL ZONE - DEPOSIT PAYMENT",
        `TrxID / Code: ${trxId}`,
        `Method: ${method}`,
        "Pay Number: 01973885957",
        `Amount: ${amount}৳`,
        `Sender: ${phone}`,
        `Account: ${state.user?.email || "Guest"}`
      ];
      const waUrl = `https://wa.me/8801973885957?text=${encodeURIComponent(waLines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      if (API_ACTIVE) {
        try {
          const res = await apiRequest("/api/deposit", "POST", {
            email: state.user?.email || "",
            method,
            phone,
            trxId,
            amount
          });
          applyServerPayload(res, true);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.balance += amount;
        if (!state.user) {
          state.user = { name: "Panel User", email: "user@rspanelzone.local" };
        }
        state.deposits.unshift({
          method,
          phone,
          trxId,
          amount,
          date: new Date().toLocaleDateString()
        });
        saveState();
      }

      renderHeaderAndSidebar();
      refreshDepositUI();
      form.reset();
      document.getElementById("depositAmtInput").value = 100;
      showToast(`${amount}৳ added to your wallet!`);
    });

    refreshDepositUI();
  }

  /* ================= ORDERS PAGE ================= */
  function initOrdersPage() {
    const list = document.getElementById("ordersPageList");
    if (!list) return;

    function renderList(filterText = "") {
      const totalSpent = state.myOrders.reduce((sum, o) => sum + (Number(o.priceNum) || parseInt(o.amount, 10) || 0), 0);
      document.getElementById("ordersStatTotal").textContent = state.myOrders.length;
      document.getElementById("ordersStatSpent").textContent = `${totalSpent}৳`;
      document.getElementById("ordersStatBalance").textContent = `${state.balance}৳`;

      const q = filterText.trim().toLowerCase();
      const items = state.myOrders.filter(
        (o) => !q || o.item.toLowerCase().includes(q) || o.key.toLowerCase().includes(q)
      );

      list.innerHTML = "";
      if (items.length === 0) {
        list.innerHTML = `<div class="setup-no-link">No orders found. Go to <a href="index.html" style="color:#2563eb;font-weight:700;">Home</a> to buy a panel!</div>`;
        return;
      }

      items.forEach((o) => {
        const card = document.createElement("div");
        card.className = "vp-list-card";
        card.innerHTML = `
          <div class="vp-list-info">
            <p class="vp-user-name"></p>
            <p class="vp-sub-line"></p>
            <span class="key-code-pill"></span>
          </div>
          <div class="vp-list-right">
            <span class="vp-amount-text">${o.amount}</span>
            <button type="button" class="copy-pill-btn">Copy Key</button>
          </div>
        `;
        card.querySelector(".vp-user-name").textContent = o.item;
        card.querySelector(".vp-sub-line").textContent = `${o.id || "ORDER"} • ${o.date || "Instant"}`;
        card.querySelector(".key-code-pill").textContent = o.key;
        card.querySelector("button").addEventListener("click", () => {
          navigator.clipboard?.writeText(o.key);
          showToast(`Copied: ${o.key}`);
        });
        list.appendChild(card);
      });
    }

    document.getElementById("ordersSearchInput")?.addEventListener("input", (e) => {
      renderList(e.target.value);
    });

    renderList();
  }

  /* ================= ACCOUNT PAGE ================= */
  let authMode = "login";

  function renderAccountPage() {
    const guestView = document.getElementById("accountGuestView");
    const profileView = document.getElementById("accountProfileView");
    const arena = document.querySelector(".auth-arena");
    if (!guestView || !profileView) return;

    if (state.user) {
      guestView.style.display = "none";
      profileView.style.display = "block";
      arena?.classList.add("is-logged-in");
      document.getElementById("accHeroAvatar").textContent = state.user.name.charAt(0).toUpperCase();
      document.getElementById("accHeroName").textContent = state.user.name;
      document.getElementById("accHeroEmail").textContent = state.user.email;
      const phoneEl = document.getElementById("accHeroPhone");
      if (phoneEl) phoneEl.textContent = state.user.phone ? `WhatsApp: ${state.user.phone}` : "";
      document.getElementById("accWalletStat").textContent = `${state.balance}৳`;
      document.getElementById("accOrdersStat").textContent = state.myOrders.length;
      document.getElementById("accDepositsStat").textContent = state.deposits.length;

      const nameInput = document.getElementById("setDisplayName");
      const phoneInput = document.getElementById("setPhone");
      if (nameInput) nameInput.value = state.user.name;
      if (phoneInput) phoneInput.value = state.user.phone || "";
    } else {
      guestView.style.display = "block";
      profileView.style.display = "none";
      arena?.classList.remove("is-logged-in");
    }
  }

  function initAccountPage() {
    const form = document.getElementById("accountAuthForm");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "register") {
      authMode = "register";
    }

    function syncAuthTabs() {
      const isReg = authMode === "register";
      document.getElementById("authNameField").style.display = isReg ? "flex" : "none";
      document.getElementById("accNameInput").required = isReg;
      const heading = document.getElementById("authCardHeading");
      const sub = document.getElementById("authCardSub");
      const submitText = document.getElementById("accAuthSubmitText");
      const switchPrompt = document.getElementById("authSwitchPrompt");
      const switchBtn = document.getElementById("authSwitchBtn");

      if (heading) heading.textContent = isReg ? "Create Account" : "Account Login";
      if (sub) sub.textContent = isReg ? "Join RS Panel Zone for instant panel access." : "Login to access your panel, manage orders and more.";
      if (submitText) submitText.textContent = isReg ? "Create Account" : "Login";
      if (switchPrompt) switchPrompt.textContent = isReg ? "Already have an account?" : "Don't have an account?";
      if (switchBtn) switchBtn.textContent = isReg ? "Login" : "Create Account";
    }

    document.getElementById("authSwitchBtn")?.addEventListener("click", () => {
      authMode = authMode === "login" ? "register" : "login";
      syncAuthTabs();
    });

    document.getElementById("togglePassEye")?.addEventListener("click", () => {
      const passInput = document.getElementById("accPassInput");
      if (!passInput) return;
      passInput.type = passInput.type === "password" ? "text" : "password";
    });

    document.getElementById("forgotPassBtn")?.addEventListener("click", () => {
      showToast("Password reset-এর জন্য Admin Telegram / WhatsApp-এ যোগাযোগ করুন।");
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("accEmailInput").value.trim();
      const rawName = document.getElementById("accNameInput").value.trim();
      const password = document.getElementById("accPassInput")?.value || "";
      if (!email) return;
      const name = authMode === "register" && rawName ? rawName : email.split("@")[0];

      if (API_ACTIVE) {
        try {
          const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
          const res = await apiRequest(endpoint, "POST", { name, email, password });
          applyServerPayload(res, true);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.user = { name, email };
        saveState();
      }

      renderHeaderAndSidebar();
      renderAccountPage();
      showToast(`Welcome, ${state.user?.name || name}!`);
    });

    document.getElementById("accSettingsToggle")?.addEventListener("click", () => {
      const panel = document.getElementById("accSettingsPanel");
      const btn = document.getElementById("accSettingsToggle");
      if (!panel) return;
      const show = panel.style.display === "none";
      panel.style.display = show ? "flex" : "none";
      btn?.classList.toggle("active", show);
    });

    document.getElementById("accSupportToggle")?.addEventListener("click", () => {
      const panel = document.getElementById("accSupportPanel");
      const btn = document.getElementById("accSupportToggle");
      if (!panel) return;
      const show = panel.style.display === "none";
      panel.style.display = show ? "flex" : "none";
      btn?.classList.toggle("active", show);
    });

    document.getElementById("accSettingsPanel")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!state.user) return;
      const newName = document.getElementById("setDisplayName").value.trim();
      const newPhone = document.getElementById("setPhone").value.trim();
      const newPass = document.getElementById("setNewPass")?.value.trim() || "";

      if (API_ACTIVE) {
        try {
          const res = await apiRequest("/api/auth/profile", "POST", {
            email: state.user.email,
            name: newName,
            phone: newPhone,
            newPassword: newPass
          });
          applyServerPayload(res, true);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        if (newName) state.user.name = newName;
        state.user.phone = newPhone;
        saveState();
      }

      document.getElementById("setNewPass").value = "";
      renderHeaderAndSidebar();
      renderAccountPage();
      document.getElementById("accSettingsPanel").style.display = "none";
      document.getElementById("accSettingsToggle")?.classList.remove("active");
      showToast("Profile settings saved!");
    });

    document.getElementById("accLogoutBtn")?.addEventListener("click", () => {
      state.user = null;
      saveState();
      renderHeaderAndSidebar();
      renderAccountPage();
      showToast("Logged out successfully!");
    });

    syncAuthTabs();
    renderAccountPage();
  }

  /* ================= PANEL DETAILS PAGE (Screenshot 2 Style) ================= */
  function buildExtendedPackages(product) {
    if (product && Array.isArray(product.packages) && product.packages.length) {
      return product.packages;
    }
    return [
      { label: "1 HOURS", price: 50 },
      { label: "3 HOURS", price: 70 },
      { label: "6 HOURS", price: 100 },
      { label: "1 DAYS", price: 200 },
      { label: "3 DAYS", price: 350 },
      { label: "7 DAYS", price: 600 },
      { label: "15 DAYS", price: 1000 },
      { label: "30 DAYS", price: 1500 }
    ];
  }

  function initPanelPage() {
    const rechargeGrid = document.getElementById("panelRechargeGrid");
    if (!rechargeGrid) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const catalog = getCatalogProducts();
    const product = catalog.find((p) => p.id === id) || catalog.find((p) => !p.isUnavailable) || catalog[0];
    const packages = buildExtendedPackages(product);

    let selectedIdx = 0;
    let qty = 1;
    let promoCode = "";
    let payType = "wallet";

    const thumbEl = document.getElementById("panelTopThumb");
    thumbEl.innerHTML = `<img src="${product.image}" alt="${product.name}" />`;
    const thumbImg = thumbEl.querySelector("img");
    if (thumbImg && product.fallbackImage) {
      thumbImg.onerror = function () {
        this.onerror = null;
        this.src = product.fallbackImage;
      };
    }
    thumbEl.style.background = product.gradient;
    document.getElementById("panelTopTitle").textContent = product.name;
    document.getElementById("panelTopCategory").textContent = `${product.catLabel} / Instant Key Delivery`;

    function getNeedAmount() {
      const unit = packages[selectedIdx].price;
      const rate = COUPONS[promoCode] || 0;
      return Math.max(1, Math.round(unit * qty * (1 - rate)));
    }

    function renderPackages() {
      rechargeGrid.innerHTML = "";
      packages.forEach((pkg, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `recharge-card ${idx === selectedIdx ? "active" : ""}`;
        btn.innerHTML = `
          <span class="recharge-left">
            <span class="recharge-dot"></span>
            <span class="recharge-label">${pkg.label}</span>
          </span>
          <span class="recharge-price">৳${pkg.price}</span>
        `;
        btn.addEventListener("click", () => {
          selectedIdx = idx;
          renderPackages();
          syncSummary();
        });
        rechargeGrid.appendChild(btn);
      });
    }

    function getTierStockCount(pkgLabel) {
      const pool = getPoolKeys(product.id);
      const norm = String(pkgLabel || "").trim().toUpperCase();
      return pool.filter((entry) => {
        if (!entry.includes("|")) return true;
        return entry.split("|")[0].trim().toUpperCase() === norm;
      }).length;
    }

    function syncSummary() {
      const need = getNeedAmount();
      const selectedPkg = packages[selectedIdx];
      document.getElementById("qtyValue").textContent = qty;
      document.getElementById("panelUserBal").textContent = `৳${state.balance}`;
      document.getElementById("panelNeedAmt").textContent = `৳${need}`;

      const tierEmptyStrict =
        state.keyMode === "strict" && getTierStockCount(selectedPkg.label) < qty;

      const cta = document.getElementById("panelPrimaryBtn");
      if (product.isUnavailable || tierEmptyStrict) {
        cta.textContent = tierEmptyStrict
          ? `STOCK OUT (${selectedPkg.label})`
          : product.displayBadge || "STOCK OUT";
        cta.disabled = true;
        cta.style.opacity = "0.6";
        cta.style.cursor = "not-allowed";
      } else {
        cta.disabled = false;
        cta.style.opacity = "1";
        cta.style.cursor = "pointer";
        if (payType === "instant") {
          cta.textContent = `PAY VIA WHATSAPP (৳${need})`;
        } else if (!state.user) {
          cta.textContent = "LOG IN";
        } else if (state.balance < need) {
          cta.textContent = `ADD BALANCE (NEED ৳${need - state.balance})`;
        } else {
          cta.textContent = `BUY NOW (৳${need})`;
        }
      }
    }

    document.getElementById("qtyMinusBtn").addEventListener("click", () => {
      if (qty > 1) {
        qty -= 1;
        syncSummary();
      }
    });

    document.getElementById("qtyPlusBtn").addEventListener("click", () => {
      if (qty < 10) {
        qty += 1;
        syncSummary();
      }
    });

    document.getElementById("panelPromoApplyBtn").addEventListener("click", () => {
      const code = document.getElementById("panelPromoInput").value.trim().toUpperCase();
      if (COUPONS[code]) {
        promoCode = code;
        syncSummary();
        showToast(`Promo code ${code} applied!`);
      } else {
        showToast("Invalid promo code (try VIP10)");
      }
    });

    document.querySelectorAll("#panelPayMethods .pay-method-card").forEach((card) => {
      card.addEventListener("click", () => {
        document.querySelectorAll("#panelPayMethods .pay-method-card").forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        payType = card.dataset.payType;
        syncSummary();
      });
    });

    document.getElementById("panelPrimaryBtn").addEventListener("click", async () => {
      if (product.isUnavailable) {
        showToast(`${product.name} বর্তমানে ${product.displayBadge || "Stock Out"} আছে।`);
        return;
      }
      const need = getNeedAmount();
      const pkgLabel = packages[selectedIdx].label;

      if (payType === "instant") {
        const payCode = `RS-${Math.floor(100000 + Math.random() * 899999)}`;
        const buyerLine = state.user ? `${state.user.name} (${state.user.email})` : "Guest";
        const promoLine = promoCode ? `\nPromo Applied: ${promoCode}` : "";
        const waMessage = [
          "RS PANEL ZONE - NEW ORDER PAYMENT",
          `Order Code: ${payCode}`,
          `Panel: ${product.name}`,
          `Package: ${pkgLabel} (x${qty})`,
          `Total Amount: ${need}৳${promoLine}`,
          "Payment Number (bKash/Nagad): 01973885957",
          `Customer: ${buyerLine}`
        ].join("\n");
        const waUrl = `https://wa.me/8801973885957?text=${encodeURIComponent(waMessage)}`;
        const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
        showToast(`WhatsApp opened! Order Code: ${payCode}`);
        if (!popup) {
          window.location.href = waUrl;
        }
        return;
      }

      if (!state.user) {
        window.location.href = "account.html?tab=login";
        return;
      }
      if (payType === "wallet") {
        if (state.balance < need) {
          window.location.href = "deposit.html";
          return;
        }
        const itemText = `${product.name} - ${pkgLabel}${qty > 1 ? ` (x${qty})` : ""}`;
        let key = "";

        if (API_ACTIVE) {
          try {
            const res = await apiRequest("/api/order", "POST", {
              email: state.user.email,
              productId: product.id,
              pkgLabel,
              qty,
              need,
              itemText,
              defaultMaintenance: Boolean(product.maintenance)
            });
            applyServerPayload(res, true);
            key = res.deliveredKey;
          } catch (err) {
            showToast(err.message);
            return;
          }
        } else {
          const delivery = deliverKeysFromPool(product.id, pkgLabel, qty);
          if (delivery.keys.length < qty) {
            showToast("দুঃখিত! এই প্যানেলের API Key স্টক শেষ (Stock Out)।");
            return;
          }
          state.balance -= need;
          key = delivery.keyString;

          state.myOrders.unshift({
            id: `ORD-${Math.floor(10000 + Math.random() * 89999)}`,
            item: itemText,
            key,
            source: delivery.fromPool > 0 ? "API Pool" : "Auto Gen",
            amount: `${need}৳`,
            priceNum: need,
            date: new Date().toLocaleDateString()
          });
          state.recentOrders.unshift({
            name: state.user.name,
            item: itemText,
            amount: `${need}৳`,
            color: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            verified: true
          });
          state.recentOrders = state.recentOrders.slice(0, 5);
          saveState();
        }

        renderHeaderAndSidebar();
        showToast(`Order successful! Delivered Key: ${key}`);
        setTimeout(() => {
          window.location.href = "orders.html";
        }, 900);
      }
    });

    const openGuide = () => openSetupPopup(product.setupLinks, `${product.name} — SETUP`);
    document.getElementById("panelSetupBtn").addEventListener("click", openGuide);
    document.getElementById("tutorialGuideBtn").addEventListener("click", openGuide);
    document.getElementById("setupPopupClose")?.addEventListener("click", () => closeOverlay("setupPopup"));
    document.getElementById("setupPopup")?.addEventListener("click", (e) => {
      if (e.target.id === "setupPopup") closeOverlay("setupPopup");
    });
    document.getElementById("panelHelpBtn")?.addEventListener("click", () => {
      const waHelp = `https://wa.me/8801973885957?text=${encodeURIComponent(`Hello RS PANEL ZONE, need help with ${product.name}`)}`;
      window.open(waHelp, "_blank", "noopener,noreferrer");
    });

    renderPackages();
    syncSummary();
  }

  /* ================= ADMIN PANEL PAGE ================= */
  function initAdminPage() {
    const gate = document.getElementById("adminGate");
    const workspace = document.getElementById("adminWorkspace");
    const lockBtn = document.getElementById("adminLockBtn");
    if (!gate || !workspace) return;

    const ADMIN_PIN = "575757";
    const SESSION_KEY = "rs_admin_unlocked";
    const SESSION_PIN_KEY = "rs_admin_pin";
    let editingProductId = null;
    let editTiersDraft = [];
    let searchTerm = "";
    let adminPinInUse = ADMIN_PIN;
    let adminOrdersCache = null;
    let adminDepositsCache = null;
    let adminTotalBalance = null;

    function applyAdminSnapshot(res) {
      if (!res || typeof res !== "object") return;
      applyServerPayload(res, false);
      if (Array.isArray(res.orders)) adminOrdersCache = res.orders;
      if (Array.isArray(res.deposits)) adminDepositsCache = res.deposits;
      if (typeof res.totalWalletBalance === "number") adminTotalBalance = res.totalWalletBalance;
    }

    async function setUnlocked(unlocked, pinOverride = null) {
      if (pinOverride) adminPinInUse = pinOverride;
      if (unlocked && API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/unlock", "POST", { pin: adminPinInUse });
          applyAdminSnapshot(snap);
        } catch {
          unlocked = false;
        }
      }
      try {
        if (unlocked) {
          sessionStorage.setItem(SESSION_KEY, "1");
          sessionStorage.setItem(SESSION_PIN_KEY, adminPinInUse);
        } else {
          sessionStorage.removeItem(SESSION_KEY);
          sessionStorage.removeItem(SESSION_PIN_KEY);
        }
      } catch {
        // Ignore session storage errors
      }
      gate.style.display = unlocked ? "none" : "block";
      workspace.style.display = unlocked ? "block" : "none";
      if (lockBtn) lockBtn.style.display = unlocked ? "inline-flex" : "none";
      if (unlocked) renderAdminAll();
    }

    function renderAdminStats() {
      const catalog = getCatalogProducts();
      const unavailableCount = catalog.filter((p) => p.isUnavailable).length;
      const totalKeys = catalog.reduce((sum, p) => sum + p.poolCount, 0);
      const ordersList = adminOrdersCache !== null ? adminOrdersCache : state.myOrders;
      document.getElementById("admStatPanels").textContent = catalog.length;
      document.getElementById("admStatUnavailable").textContent = unavailableCount;
      document.getElementById("admStatKeys").textContent = totalKeys;
      document.getElementById("admStatOrders").textContent = ordersList.length;
      document.getElementById("admKeyModeSelect").value = state.keyMode || "fallback";
    }

    function renderAdminPanels() {
      const list = document.getElementById("admPanelsList");
      if (!list) return;
      list.innerHTML = "";
      const q = searchTerm.trim().toLowerCase();
      const catalog = getCatalogProducts().filter(
        (p) => !q || p.name.toLowerCase().includes(q) || p.catLabel.toLowerCase().includes(q)
      );

      if (catalog.length === 0) {
        list.innerHTML = `<div class="setup-no-link">No matching panels found.</div>`;
        return;
      }

      catalog.forEach((p) => {
        const row = document.createElement("div");
        row.className = "admin-panel-row";

        const left = document.createElement("div");
        left.className = "admin-panel-left";

        const img = document.createElement("img");
        img.src = p.image;
        img.alt = p.name;
        img.className = "admin-panel-thumb";
        img.onerror = function () {
          this.onerror = null;
          if (p.fallbackImage) this.src = p.fallbackImage;
        };

        const meta = document.createElement("div");
        meta.className = "admin-panel-meta";
        const h4 = document.createElement("h4");
        h4.textContent = p.name;

        const badges = document.createElement("div");
        badges.className = "admin-panel-badges";
        badges.innerHTML = `
          <span class="admin-pill">${p.catLabel}</span>
          <span class="admin-pill">Start: ${p.price}৳</span>
          <span class="admin-pill ${p.poolCount > 0 ? "keys-ok" : "keys-empty"}">${p.poolCount} API Keys</span>
        `;
        meta.append(h4, badges);
        left.append(img, meta);

        const controls = document.createElement("div");
        controls.className = "admin-panel-controls";

        const select = document.createElement("select");
        select.className = "admin-select";
        select.innerHTML = `
          <option value="in_stock">In Stock</option>
          <option value="stock_out">Stock Out</option>
          <option value="maintenance">Maintenance</option>
          <option value="updating">Updating</option>
        `;
        const explicitStatus = (state.productOverrides?.[p.id]?.stockStatus) || (p.maintenance ? "maintenance" : "in_stock");
        select.value = explicitStatus;
        select.addEventListener("change", async () => {
          const nextStatus = select.value;
          if (API_ACTIVE) {
            try {
              const snap = await apiRequest("/api/admin/panel/save", "POST", {
                pin: adminPinInUse,
                panelId: p.id,
                override: { stockStatus: nextStatus }
              });
              applyAdminSnapshot(snap);
            } catch (err) {
              showToast(err.message);
              return;
            }
          } else {
            if (!state.productOverrides) state.productOverrides = {};
            const prev = state.productOverrides[p.id] || {};
            state.productOverrides[p.id] = { ...prev, stockStatus: nextStatus };
            saveState();
          }
          renderAdminAll();
          showToast(`${p.name} status -> ${nextStatus.replace("_", " ").toUpperCase()}`);
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "vp-btn vp-btn-buy";
        editBtn.style.height = "34px";
        editBtn.style.padding = "0 12px";
        editBtn.textContent = "Edit Price & Keys";
        editBtn.addEventListener("click", () => openEditModal(p.id));

        controls.append(select, editBtn);
        row.append(left, controls);
        list.appendChild(row);
      });
    }

    function renderAdminOrders() {
      const list = document.getElementById("admOrdersList");
      const badge = document.getElementById("admOrdersBadge");
      const ordersList = adminOrdersCache !== null ? adminOrdersCache : state.myOrders;
      if (!list) return;
      if (badge) badge.textContent = `${ordersList.length} ORDERS`;
      list.innerHTML = "";

      if (ordersList.length === 0) {
        list.innerHTML = `<div class="setup-no-link">No customer orders placed yet.</div>`;
        return;
      }

      ordersList.forEach((o) => {
        const card = document.createElement("div");
        card.className = "vp-list-card";
        card.innerHTML = `
          <div class="vp-list-info">
            <p class="vp-user-name"></p>
            <p class="vp-sub-line"></p>
            <span class="key-code-pill"></span>
          </div>
          <div class="vp-list-right">
            <span class="vp-amount-text">${o.amount}</span>
            <span class="admin-pill">${o.source || "Auto"}</span>
          </div>
        `;
        card.querySelector(".vp-user-name").textContent = o.item;
        const who = o.userEmail ? `${o.userEmail} • ` : "";
        card.querySelector(".vp-sub-line").textContent = `${who}${o.id || "ORD"} • ${o.date || "Today"}`;
        card.querySelector(".key-code-pill").textContent = o.key;
        list.appendChild(card);
      });
    }

    function renderAdminWallet() {
      const list = document.getElementById("admDepositsList");
      const badge = document.getElementById("admWalletBadge");
      const depositsList = adminDepositsCache !== null ? adminDepositsCache : state.deposits;
      const shownBal = adminTotalBalance !== null ? adminTotalBalance : state.balance;
      if (badge) badge.textContent = `Balance: ${shownBal}৳`;
      if (!list) return;
      list.innerHTML = "";

      if (depositsList.length === 0) {
        list.innerHTML = `<div class="setup-no-link">No deposit records yet.</div>`;
        return;
      }

      depositsList.forEach((d) => {
        const card = document.createElement("div");
        card.className = "vp-list-card";
        card.innerHTML = `
          <div class="vp-list-info">
            <p class="vp-user-name"></p>
            <p class="vp-sub-line"></p>
          </div>
          <div class="vp-list-right">
            <span class="vp-amount-text">+${d.amount}৳</span>
            <span class="vp-completed-glass"><span>Approved</span></span>
          </div>
        `;
        card.querySelector(".vp-user-name").textContent = `${d.method} • ${d.trxId}`;
        const who = d.userEmail ? `${d.userEmail} • ` : "";
        card.querySelector(".vp-sub-line").textContent = `${who}${d.phone} • ${d.date}`;
        list.appendChild(card);
      });
    }

    function renderAdminAll() {
      renderAdminStats();
      renderAdminPanels();
      renderAdminOrders();
      renderAdminWallet();
    }

    function renderEditTiers() {
      const wrap = document.getElementById("admEditTiersList");
      wrap.innerHTML = "";
      editTiersDraft.forEach((tier, idx) => {
        const row = document.createElement("div");
        row.className = "admin-pkg-row";

        const labelIn = document.createElement("input");
        labelIn.type = "text";
        labelIn.value = tier.label;
        labelIn.placeholder = "Duration (e.g. 1 DAYS)";
        labelIn.addEventListener("input", () => {
          editTiersDraft[idx].label = labelIn.value;
          renderKeysPreview();
        });

        const priceIn = document.createElement("input");
        priceIn.type = "number";
        priceIn.min = "0";
        priceIn.value = tier.price;
        priceIn.addEventListener("input", () => {
          editTiersDraft[idx].price = Number(priceIn.value) || 0;
          renderKeysPreview();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "admin-del-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", () => {
          editTiersDraft.splice(idx, 1);
          renderEditTiers();
          renderKeysPreview();
        });

        row.append(labelIn, priceIn, delBtn);
        wrap.appendChild(row);
      });
    }

    async function appendFormattedKeys(formattedKeys) {
      if (!editingProductId || !formattedKeys.length) return false;
      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/keys/append", "POST", {
            pin: adminPinInUse,
            panelId: editingProductId,
            keys: formattedKeys
          });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return false;
        }
      } else {
        if (!state.keyPools) state.keyPools = {};
        state.keyPools[editingProductId] = [...getPoolKeys(editingProductId), ...formattedKeys];
        saveState();
      }
      return true;
    }

    async function deleteKeyFromPool(payload) {
      if (!editingProductId) return false;
      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/keys/delete", "POST", {
            pin: adminPinInUse,
            panelId: editingProductId,
            ...payload
          });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return false;
        }
      } else {
        const pool = [...getPoolKeys(editingProductId)];
        if (payload.clearAll && payload.tierLabel) {
          const norm = payload.tierLabel.trim().toUpperCase();
          state.keyPools[editingProductId] = pool.filter((entry) => {
            if (norm === "__GENERAL__") return entry.includes("|");
            return !(entry.includes("|") && entry.split("|")[0].trim().toUpperCase() === norm);
          });
        } else if (payload.clearAll) {
          state.keyPools[editingProductId] = [];
        } else if (payload.keyValue !== undefined) {
          const rmIdx = pool.indexOf(payload.keyValue);
          if (rmIdx >= 0) pool.splice(rmIdx, 1);
          state.keyPools[editingProductId] = pool;
        }
        saveState();
      }
      return true;
    }

    function renderKeysPreview() {
      const pool = getPoolKeys(editingProductId);
      document.getElementById("admPoolCount").textContent = pool.length;
      const container = document.getElementById("admTierKeyBoxes");
      if (!container) return;

      // Preserve unsaved textarea drafts across tier edits
      const savedDrafts = {};
      container.querySelectorAll("[data-tier-input]").forEach((ta) => {
        if (ta.value) savedDrafts[ta.dataset.tierInput] = ta.value;
      });
      container.innerHTML = "";

      const tiersToShow = editTiersDraft
        .map((t) => ({ label: String(t.label || "").trim(), price: t.price }))
        .filter((t) => t.label);

      const generalKeys = pool.filter((k) => !k.includes("|"));
      if (generalKeys.length > 0) {
        tiersToShow.push({ label: "__GENERAL__", displayLabel: "GENERAL (ANY TIER)", price: null });
      }

      tiersToShow.forEach((tier) => {
        const isGeneral = tier.label === "__GENERAL__";
        const normTier = tier.label.toUpperCase();
        const tierEntries = isGeneral
          ? generalKeys
          : pool.filter((k) => k.includes("|") && k.split("|")[0].trim().toUpperCase() === normTier);

        const card = document.createElement("div");
        card.className = "admin-tier-key-box";

        const head = document.createElement("div");
        head.className = "admin-tier-key-head";

        const titleWrap = document.createElement("div");
        titleWrap.className = "admin-tier-key-title";
        const nameSpan = document.createElement("span");
        nameSpan.textContent = tier.displayLabel || tier.label;
        titleWrap.appendChild(nameSpan);
        if (tier.price !== null && tier.price !== undefined) {
          const priceSmall = document.createElement("small");
          priceSmall.textContent = `(৳${tier.price})`;
          titleWrap.appendChild(priceSmall);
        }

        const actWrap = document.createElement("div");
        actWrap.className = "admin-tier-key-actions";
        const countPill = document.createElement("span");
        countPill.className = `admin-pill ${tierEntries.length > 0 ? "keys-ok" : "keys-empty"}`;
        countPill.textContent = `${tierEntries.length} Keys`;
        actWrap.appendChild(countPill);

        if (tierEntries.length > 0) {
          const clearBtn = document.createElement("button");
          clearBtn.type = "button";
          clearBtn.className = "admin-tier-mini-btn";
          clearBtn.textContent = "Clear";
          clearBtn.addEventListener("click", async () => {
            if (await deleteKeyFromPool({ clearAll: true, tierLabel: tier.label })) {
              renderKeysPreview();
              renderAdminAll();
              showToast(`Cleared ${tier.displayLabel || tier.label} keys.`);
            }
          });
          actWrap.appendChild(clearBtn);
        }

        head.append(titleWrap, actWrap);
        card.appendChild(head);

        if (tierEntries.length > 0) {
          const chips = document.createElement("div");
          chips.className = "admin-keys-chips admin-tier-chips";
          tierEntries.forEach((rawKey) => {
            const displayKey = isGeneral ? rawKey : rawKey.split("|").slice(1).join("|").trim();
            const chip = document.createElement("span");
            chip.className = "admin-key-chip";
            const span = document.createElement("span");
            span.textContent = displayKey;
            const rm = document.createElement("button");
            rm.type = "button";
            rm.textContent = "×";
            rm.addEventListener("click", async () => {
              if (await deleteKeyFromPool({ keyValue: rawKey })) {
                renderKeysPreview();
                renderAdminAll();
              }
            });
            chip.append(span, rm);
            chips.appendChild(chip);
          });
          card.appendChild(chips);
        }

        const textarea = document.createElement("textarea");
        textarea.className = "admin-textarea admin-tier-textarea";
        textarea.dataset.tierInput = tier.label;
        textarea.placeholder = isGeneral
          ? "Paste keys for any tier..."
          : `Paste ${tier.label} keys (1 per line)...`;
        if (savedDrafts[tier.label]) textarea.value = savedDrafts[tier.label];
        card.appendChild(textarea);

        if (!isGeneral) {
          const addBtn = document.createElement("button");
          addBtn.type = "button";
          addBtn.className = "vp-btn vp-btn-setup";
          addBtn.style.height = "30px";
          addBtn.style.fontSize = "11px";
          addBtn.textContent = `+ Add to ${tier.label}`;
          addBtn.addEventListener("click", async () => {
            const lines = textarea.value
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter(Boolean);
            if (lines.length === 0) {
              showToast(`Paste ${tier.label} keys in the box first.`);
              return;
            }
            const formatted = lines.map((k) => (k.includes("|") ? k : `${tier.label}|${k}`));
            if (await appendFormattedKeys(formatted)) {
              textarea.value = "";
              renderKeysPreview();
              renderAdminAll();
              showToast(`${lines.length} keys added to ${tier.label}!`);
            }
          });
          card.appendChild(addBtn);
        }

        container.appendChild(card);
      });
    }

    function openEditModal(productId) {
      const prod = getCatalogProducts().find((p) => p.id === productId);
      if (!prod) return;
      editingProductId = productId;
      document.getElementById("admEditTitle").textContent = `EDIT: ${prod.name}`;
      document.getElementById("admEditName").value = prod.name;
      document.getElementById("admEditCardPrice").value = prod.price;
      document.getElementById("admEditStock").value =
        (state.productOverrides?.[prod.id]?.stockStatus) || (prod.maintenance ? "maintenance" : "in_stock");
      document.getElementById("admEditBadge").value = prod.statusBadge || "";

      editTiersDraft = buildExtendedPackages(prod).map((t) => ({ ...t }));
      renderEditTiers();
      const tierBoxWrap = document.getElementById("admTierKeyBoxes");
      if (tierBoxWrap) tierBoxWrap.innerHTML = "";
      renderKeysPreview();
      openOverlay("adminEditModal");
    }

    // Bind Admin UI events
    document.getElementById("adminPinForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const pin = document.getElementById("adminPinInput").value.trim();
      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/unlock", "POST", { pin });
          applyAdminSnapshot(snap);
          adminPinInUse = pin;
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
            sessionStorage.setItem(SESSION_PIN_KEY, pin);
          } catch {
            // Ignore session storage errors
          }
          gate.style.display = "none";
          workspace.style.display = "block";
          if (lockBtn) lockBtn.style.display = "inline-flex";
          renderAdminAll();
          showToast("Admin unlocked (SQLite Live)!");
        } catch (err) {
          showToast(err.message);
        }
        return;
      }
      if (pin === ADMIN_PIN) {
        setUnlocked(true, pin);
        showToast("Admin unlocked!");
      } else {
        showToast("Wrong Admin Password!");
      }
    });

    lockBtn?.addEventListener("click", () => {
      setUnlocked(false);
      showToast("Admin locked.");
    });

    document.getElementById("admKeyModeSelect").addEventListener("change", async (e) => {
      const nextMode = e.target.value;
      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/mode", "POST", {
            pin: adminPinInUse,
            keyMode: nextMode
          });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.keyMode = nextMode;
        saveState();
      }
      renderAdminAll();
      showToast(`Delivery mode: ${state.keyMode.toUpperCase()}`);
    });

    document.querySelectorAll("[data-adm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.admTab;
        document.querySelectorAll("[data-adm-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("admPanePanels").style.display = key === "panels" ? "block" : "none";
        document.getElementById("admPaneOrders").style.display = key === "orders" ? "block" : "none";
        document.getElementById("admPaneWallet").style.display = key === "wallet" ? "block" : "none";
      });
    });

    document.getElementById("admSearchInput").addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderAdminPanels();
    });

    document.getElementById("admAddTierBtn").addEventListener("click", () => {
      editTiersDraft.push({ label: "NEW TIER", price: 100 });
      renderEditTiers();
      renderKeysPreview();
    });

    document.getElementById("admClearPoolBtn").addEventListener("click", async () => {
      if (!editingProductId) return;
      if (await deleteKeyFromPool({ clearAll: true })) {
        renderKeysPreview();
        renderAdminAll();
        showToast("All key pools cleared for this panel.");
      }
    });

    document.getElementById("admSavePanelBtn").addEventListener("click", async () => {
      if (!editingProductId) return;

      // Auto-collect any pasted keys left inside tier boxes so nothing is missed on Save
      const pendingKeys = [];
      document.querySelectorAll("#admTierKeyBoxes [data-tier-input]").forEach((ta) => {
        const tierLabel = ta.dataset.tierInput;
        const lines = ta.value
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        lines.forEach((k) => {
          if (tierLabel === "__GENERAL__" || k.includes("|")) pendingKeys.push(k);
          else pendingKeys.push(`${tierLabel}|${k}`);
        });
        ta.value = "";
      });
      if (pendingKeys.length > 0) {
        const ok = await appendFormattedKeys(pendingKeys);
        if (!ok) return;
      }

      const cleanTiers = editTiersDraft
        .map((t) => ({ label: String(t.label || "").trim(), price: Math.max(0, Number(t.price) || 0) }))
        .filter((t) => t.label);

      const overrideObj = {
        name: document.getElementById("admEditName").value.trim() || "PANEL",
        price: Math.max(0, Number(document.getElementById("admEditCardPrice").value) || 0),
        stockStatus: document.getElementById("admEditStock").value,
        statusBadge: document.getElementById("admEditBadge").value.trim(),
        packages: cleanTiers
      };

      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/panel/save", "POST", {
            pin: adminPinInUse,
            panelId: editingProductId,
            override: overrideObj
          });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        if (!state.productOverrides) state.productOverrides = {};
        state.productOverrides[editingProductId] = {
          ...(state.productOverrides[editingProductId] || {}),
          ...overrideObj
        };
        saveState();
      }

      renderAdminAll();
      closeOverlay("adminEditModal");
      showToast("Panel changes saved!");
    });

    document.getElementById("openAddPanelBtn").addEventListener("click", () => {
      openOverlay("adminAddModal");
    });

    document.getElementById("admAddPanelForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("admNewName").value.trim().toUpperCase();
      const category = document.getElementById("admNewCategory").value;
      const price = Math.max(0, Number(document.getElementById("admNewPrice").value) || 0);
      const image = document.getElementById("admNewImage").value.trim() || "assets/prod-phantom.svg";
      const keys = document.getElementById("admNewKeys").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      if (!name) return;

      const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
      const catMap = { "cat-non-root": "NON ROOT", "cat-root": "ROOT", "cat-ios": "IPHONE" };
      const newProduct = {
        id,
        name,
        categories: [category],
        catLabel: catMap[category] || "NON ROOT",
        price,
        image,
        fallbackImage: "assets/prod-phantom.svg",
        statusBadge: "",
        statusColor: "",
        maintenance: false,
        packages: [
          { label: "1 HOURS", price },
          { label: "1 DAYS", price: Math.max(price * 2, 100) },
          { label: "7 DAYS", price: Math.max(price * 5, 350) },
          { label: "30 DAYS", price: Math.max(price * 10, 700) }
        ],
        setupLinks: [],
        gradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
        monogram: name.slice(0, 2)
      };

      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/panel/add", "POST", {
            pin: adminPinInUse,
            product: newProduct,
            keys
          });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        if (!Array.isArray(state.customProducts)) state.customProducts = [];
        state.customProducts.push(newProduct);
        if (keys.length) {
          if (!state.keyPools) state.keyPools = {};
          state.keyPools[id] = keys;
        }
        saveState();
      }

      renderAdminAll();
      e.target.reset();
      document.getElementById("admNewPrice").value = 50;
      closeOverlay("adminAddModal");
      showToast(`${name} added!`);
    });

    document.getElementById("resetCatalogBtn").addEventListener("click", async () => {
      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/reset", "POST", { pin: adminPinInUse });
          applyAdminSnapshot(snap);
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.productOverrides = {};
        state.customProducts = [];
        state.keyPools = {};
        state.keyMode = "fallback";
        saveState();
      }
      renderAdminAll();
      showToast("Catalog reset to default panels & prices!");
    });

    document.getElementById("admAddCreditForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const amt = Number(document.getElementById("admCreditAmtInput").value);
      if (!amt || amt <= 0) return;

      if (API_ACTIVE) {
        try {
          const snap = await apiRequest("/api/admin/credit", "POST", {
            pin: adminPinInUse,
            email: state.user?.email || "",
            amount: amt
          });
          applyAdminSnapshot(snap);
          await syncStateFromServer();
        } catch (err) {
          showToast(err.message);
          return;
        }
      } else {
        state.balance += amt;
        if (!state.user) {
          state.user = { name: "Panel User", email: "user@rspanelzone.local" };
        }
        state.deposits.unshift({
          method: "Admin Credit",
          phone: "ADMIN",
          trxId: `ADM-${Math.floor(1000 + Math.random() * 8999)}`,
          amount: amt,
          date: new Date().toLocaleDateString()
        });
        saveState();
      }

      renderHeaderAndSidebar();
      renderAdminWallet();
      e.target.reset();
      showToast(`Credited ${amt}৳ to user wallet!`);
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeOverlay(btn.dataset.closeModal));
    });
    document.querySelectorAll(".setup-popup-overlay").forEach((ov) => {
      ov.addEventListener("click", (e) => {
        if (e.target === ov) closeOverlay(ov.id);
      });
    });

    let alreadyUnlocked = false;
    try {
      alreadyUnlocked = sessionStorage.getItem(SESSION_KEY) === "1";
      const savedPin = sessionStorage.getItem(SESSION_PIN_KEY);
      if (savedPin) adminPinInUse = savedPin;
    } catch {
      alreadyUnlocked = false;
    }
    setUnlocked(alreadyUnlocked);
  }

  /* ================= BOOT ================= */
  document.addEventListener("DOMContentLoaded", async () => {
    await syncStateFromServer();
    renderHeaderAndSidebar();
    bindSharedControls();

    const page = document.body.dataset.page || "home";
    if (page === "home") initHomePage();
    if (page === "panel") initPanelPage();
    if (page === "deposit") initDepositPage();
    if (page === "orders") initOrdersPage();
    if (page === "account") initAccountPage();
    if (page === "admin") initAdminPage();
  });
})();
