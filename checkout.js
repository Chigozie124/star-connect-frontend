(function () {
  const celebSelect = document.getElementById("celebSelect");
  const serviceSelect = document.getElementById("serviceSelect");
  const priceFiat = document.getElementById("priceFiat");
  const priceBtc = document.getElementById("priceBtc");
  const btcAddress = document.getElementById("btcAddress");
  const copyBtc = document.getElementById("copyBtc");
  const txid = document.getElementById("txid");
  const giftType = document.getElementById("giftType");
  const giftValue = document.getElementById("giftValue");
  const giftCode = document.getElementById("giftCode");
  const proof = document.getElementById("proof");
  const notes = document.getElementById("notes");
  const msg = document.getElementById("msg");
  const submitOrder = document.getElementById("submitOrder");
  const btcBox = document.getElementById("btcBox");
  const giftBox = document.getElementById("giftBox");
  const adminTestModeBox = document.getElementById("adminTestModeBox");
  const adminTestMode = document.getElementById("adminTestMode");

  const params = new URLSearchParams(location.search);
  const presetCelebId = params.get("celebId");
  const presetServiceId = params.get("serviceId");

  const RATE_CACHE_KEY = "sc_rate_cache";
  const RATE_CACHE_TTL = 5 * 60 * 1000;
  const EMAIL_TIMEOUT_MS = 15000;

  let fxUsd = null;
  let btcUsd = null;
  let isSubmitting = false;

  function t(key, fallback = "") {
    return window.SC_APP?.t?.(key, fallback) || fallback || key;
  }

  function setMsg(text, ok = false) {
    if (!msg) return;
    msg.textContent = text || "";
    msg.style.marginTop = "10px";
    msg.style.fontWeight = "900";
    msg.style.color = ok ? "#047857" : "#b91c1c";
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function getLocalized(value) {
    const lang = window.SC_APP?.getLanguage?.() || "en";
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value.en || Object.values(value)[0] || "";
    }
    return value || "";
  }

  function getLoggedUser() {
    try {
      return JSON.parse(localStorage.getItem("sc_user") || "null");
    } catch {
      return null;
    }
  }

  function isAdminTesting() {
    const user = window.SC_APP?.getUser?.();
    return user?.role === "admin" && !!adminTestMode?.checked;
  }

  function getActiveCurrency() {
    return localStorage.getItem("sc_currency") || window.SC_CONFIG?.defaults?.currency || "USD";
  }

  function formatMoney(amount, currency) {
    const n = Number(amount || 0);
    try {
      return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(n);
    } catch {
      return `${currency} ${n.toFixed(2)}`;
    }
  }

  function computeBtc(usd) {
    if (!btcUsd) return null;
    return usd / btcUsd;
  }

  function getCachedRates() {
    try {
      const raw = localStorage.getItem(RATE_CACHE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (!parsed?.fxUsd || !parsed?.btcUsd || !parsed?.cachedAt) return null;

      const stillFresh = Date.now() - Number(parsed.cachedAt) < RATE_CACHE_TTL;
      if (!stillFresh) return null;

      return parsed;
    } catch {
      return null;
    }
  }

  function saveCachedRates(data) {
    try {
      localStorage.setItem(RATE_CACHE_KEY, JSON.stringify({
        fxUsd: data.fxUsd,
        btcUsd: data.btcUsd,
        cachedAt: Date.now()
      }));
    } catch {}
  }

  function applyPresetSelections() {
    const celebs = window.SC_DATA?.celebs || [];
    const services = (window.SC_DATA?.services || []).filter(s => s.id !== "donation");

    if (celebSelect) {
      const hasPresetCeleb = presetCelebId && celebs.some(c => c.id === presetCelebId);
      if (hasPresetCeleb) {
        celebSelect.value = presetCelebId;
      } else if (!celebSelect.value && celebs[0]) {
        celebSelect.value = celebs[0].id;
      }
    }

    if (serviceSelect) {
      const hasPresetService = presetServiceId && services.some(s => s.id === presetServiceId);
      if (hasPresetService) {
        serviceSelect.value = presetServiceId;
      } else if (!serviceSelect.value && services[0]) {
        serviceSelect.value = services[0].id;
      }
    }
  }

  function populateCelebs() {
    const celebs = window.SC_DATA?.celebs || [];
    const previousValue = celebSelect?.value || "";

    celebSelect.innerHTML = celebs.map(c =>
      `<option value="${esc(c.id)}">${esc(c.name)} (${esc(getLocalized(c.category))})</option>`
    ).join("");

    const stillExists = celebs.some(c => c.id === previousValue);
    if (stillExists) {
      celebSelect.value = previousValue;
    }

    applyPresetSelections();
  }

  function populateServices() {
    const services = (window.SC_DATA?.services || []).filter(s => s.id !== "donation");
    const previousValue = serviceSelect?.value || "";

    serviceSelect.innerHTML = services.map(s =>
      `<option value="${esc(s.id)}">${esc(getLocalized(s.name))} — $${Number(s.baseUsd || 0).toFixed(2)}</option>`
    ).join("");

    const stillExists = services.some(s => s.id === previousValue);
    if (stillExists) {
      serviceSelect.value = previousValue;
    }

    applyPresetSelections();
  }

  function getSelectedCeleb() {
    const id = celebSelect?.value;
    return (window.SC_DATA?.celebs || []).find(c => c.id === id) || null;
  }

  function getSelectedService() {
    const id = serviceSelect?.value;
    return (window.SC_DATA?.services || []).find(s => s.id === id) || null;
  }

  function refreshPrices() {
    const service = getSelectedService();
    const usd = Number(service?.baseUsd || 0);
    const cur = getActiveCurrency();

    if (!usd) {
      priceFiat.textContent = "—";
      priceBtc.textContent = "—";
      return;
    }

    const rate = fxUsd?.[cur];
    const fiat = rate ? usd * Number(rate) : usd;
    const btc = computeBtc(usd);

    priceFiat.textContent = formatMoney(fiat, cur);
    priceBtc.textContent = btc == null ? t("loadingBtc", "Loading BTC...") : `${btc.toFixed(8)} BTC`;
  }

  function refreshDynamicText() {
    if (!submitOrder) return;

    populateCelebs();
    populateServices();

    submitOrder.textContent = isSubmitting
      ? t("submitting", "Submitting...")
      : t("submitBookingRequest", "Submit booking request");

    if (copyBtc) {
      copyBtc.textContent = t("copy", "Copy");
    }

    refreshPrices();
  }

  function setupPayMethodToggle() {
    const radios = document.querySelectorAll('input[name="payMethod"]');
    radios.forEach(radio => {
      radio.addEventListener("change", () => {
        const value = document.querySelector('input[name="payMethod"]:checked')?.value || "btc";
        btcBox.style.display = value === "btc" ? "block" : "none";
        giftBox.style.display = value === "giftcard" ? "block" : "none";
      });
    });
  }

  function setupCopy() {
    btcAddress.value = window.SC_CONFIG?.btcAddress || "";
    copyBtc?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btcAddress.value);
        setMsg(t("btcCopied", "BTC address copied ✅"), true);
      } catch {
        setMsg(t("copyFailed", "Copy failed. Long-press to copy."), false);
      }
    });
  }

  async function safeFetchJson(url, options, fallbackMessage) {
    let res;
    try {
      res = await fetch(url, options);
    } catch (err) {
      throw new Error(fallbackMessage || t("couldNotReachBackend", "Could not reach backend."));
    }

    let data = null;
    try {
      data = await res.json();
    } catch (err) {
      throw new Error(t("invalidBackendResponse", "Backend returned an invalid response."));
    }

    if (!res.ok || data?.error) {
      throw new Error(data?.message || fallbackMessage || t("requestFailed", "Request failed."));
    }

    return data;
  }

  async function safeFetchJsonWithTimeout(url, options, fallbackMessage, timeoutMs = EMAIL_TIMEOUT_MS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      return await safeFetchJson(url, { ...(options || {}), signal: controller.signal }, fallbackMessage);
    } catch (err) {
      if (err.name === "AbortError") {
        throw new Error(t("emailTimedOut", "Email request timed out."));
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadRatesFromBackend() {
    const base = (window.SC_CONFIG?.ratesApiBase || "").trim();
    if (!base) throw new Error(t("backendUrlMissing", "Backend URL missing in config.js"));

    const url = base.replace(/\/+$/, "") + "/api/rates";
    const data = await safeFetchJson(
      url,
      {},
      t("liveRatesFailed", "Could not load live rates. Check Railway URL or CORS.")
    );

    if (!data?.fxUsd || !data?.btcUsd) {
      throw new Error(t("ratesIncomplete", "Rates response is incomplete."));
    }

    fxUsd = data.fxUsd;
    btcUsd = Number(data.btcUsd);
    saveCachedRates({ fxUsd, btcUsd });
  }

  async function uploadProofs() {
    const files = Array.from(proof?.files || []);
    if (!files.length) throw new Error(t("uploadOneProof", "Please upload at least one proof image"));

    const formData = new FormData();
    files.forEach(file => formData.append("proofs", file));

    const base = (window.SC_CONFIG?.ratesApiBase || "").trim();
    const url = base.replace(/\/+$/, "") + "/api/upload-proof";
    const data = await safeFetchJson(url, {
      method: "POST",
      body: formData
    }, t("proofUploadFailed", "Proof upload failed. Check backend or CORS."));

    if (!data?.success) {
      throw new Error(data?.message || t("proofUploadFailedShort", "Proof upload failed"));
    }

    return data.files || [];
  }

  async function sendOrderEmail(payload) {
    const base = (window.SC_CONFIG?.ratesApiBase || "").trim();
    const url = base.replace(/\/+$/, "") + "/api/send-order-email";
    return await safeFetchJsonWithTimeout(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }, t("emailSendFailed", "Email send failed. Check backend mail settings."));
  }

  async function saveOrderToFirestore(payload, testing) {
    const db = window.SC_FB?.db;
    const user = getLoggedUser();
    if (!db || !user?.uid) return null;

    const docRef = await db.collection("orders").add({
      ...payload,
      orderType: "service",
      userId: user.uid,
      isTest: testing,
      paymentStatus: testing ? "test_mode" : "submitted",
      status: testing ? "approved" : "pending_review",
      emailStatus: "pending",
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    return docRef;
  }

  async function updateOrderEmailStatus(docRef, patch = {}) {
    if (!docRef) return;
    await docRef.update({
      ...patch,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function onSubmit() {
    if (isSubmitting) return;

    let orderRef = null;

    try {
      setMsg("");
      isSubmitting = true;
      submitOrder.disabled = true;
      submitOrder.textContent = t("submitting", "Submitting...");

      const user = getLoggedUser();
      if (!localStorage.getItem("sc_loggedIn") || !user) {
        throw new Error(t("loginFirst", "Please login first to submit."));
      }

      const celeb = getSelectedCeleb();
      const service = getSelectedService();
      if (!celeb) throw new Error(t("chooseCelebrity", "Please choose a celebrity."));
      if (!service) throw new Error(t("chooseService", "Please choose a service."));

      const usd = Number(service.baseUsd || 0);
      const btc = computeBtc(usd);
      const cur = getActiveCurrency();

      if (!usd || !btc) throw new Error(t("ratesUnavailable", "Rates unavailable. Please try again."));

      const paymentMethod = document.querySelector('input[name="payMethod"]:checked')?.value || "btc";
      const testing = isAdminTesting();

      if (!testing) {
        if (paymentMethod === "btc" && (txid.value || "").trim().length < 6) {
          throw new Error(t("enterTxid", "Please enter your BTC transaction ID (TXID)."));
        }

        if (paymentMethod === "giftcard") {
          if (!(giftType.value || "").trim()) throw new Error(t("enterGiftType", "Please enter gift card type."));
          if (!(giftValue.value || "").trim()) throw new Error(t("enterGiftValue", "Please enter gift card value."));
          if (!(giftCode.value || "").trim() && !(proof.files && proof.files.length)) {
            throw new Error(t("addGiftCodeOrImage", "Add a gift card code or upload the gift card image."));
          }
        }
      }

      let uploadedProofs = [];
      if (!testing) {
        setMsg(t("uploadingProofs", "Uploading proof images..."));
        uploadedProofs = await uploadProofs();
      }

      const localizedServiceName = getLocalized(service.name);

      const payload = {
        orderType: "service",
        userName: user.fullName || "User",
        userEmail: user.email || "",
        celebName: celeb.name || "",
        celebId: celeb.id || "",
        serviceName: localizedServiceName || "",
        serviceId: service.id || "",
        currency: cur,
        usdAmount: usd.toFixed(2),
        btcAmount: btc.toFixed(8),
        paymentMethod,
        txid: testing ? "ADMIN_TEST_MODE" : (paymentMethod === "btc" ? (txid.value || "").trim() : ""),
        giftType: testing ? "ADMIN_TEST_MODE" : (paymentMethod === "giftcard" ? (giftType.value || "").trim() : ""),
        giftValue: testing ? "ADMIN_TEST_MODE" : (paymentMethod === "giftcard" ? (giftValue.value || "").trim() : ""),
        giftCode: testing ? "ADMIN_TEST_MODE" : (paymentMethod === "giftcard" ? (giftCode.value || "").trim() : ""),
        notes: (notes.value || "").trim(),
        proofs: uploadedProofs,
        isTest: testing,
        paymentStatus: testing ? "test_mode" : "submitted",
        status: testing ? "approved" : "pending_review",
        customFields: [
          { label: "Celebrity", value: celeb.name },
          { label: "Service", value: localizedServiceName },
          { label: "Test Mode", value: testing ? "Yes" : "No" }
        ]
      };

      setMsg(t("savingOrder", "Saving your order..."));
      orderRef = await saveOrderToFirestore(payload, testing);

      try {
        setMsg(t("sendingRequest", "Sending your request..."));
        await sendOrderEmail(payload);
        await updateOrderEmailStatus(orderRef, {
          emailStatus: "sent",
          emailError: ""
        });
      } catch (emailErr) {
        console.error("EMAIL SEND NON-BLOCKING ERROR:", emailErr);
        await updateOrderEmailStatus(orderRef, {
          emailStatus: "failed",
          emailError: emailErr.message || "Email failed"
        });
      }

      setMsg(
        testing
          ? t("testBookingSuccess", "Test booking submitted successfully ✅")
          : t("bookingSuccess", "Booking request submitted successfully ✅"),
        true
      );

      setTimeout(() => {
        location.href = "./dashboard.html";
      }, 1200);
    } catch (err) {
      console.error(err);
      setMsg(err.message || t("somethingWentWrong", "Something went wrong."));
    } finally {
      isSubmitting = false;
      submitOrder.disabled = false;
      submitOrder.textContent = t("submitBookingRequest", "Submit booking request");
    }
  }

  async function waitForCheckoutDependencies(timeoutMs = 8000) {
    const start = Date.now();

    while (Date.now() - start < timeoutMs) {
      const ready =
        !!window.SC_DATA &&
        !!window.SC_CONFIG &&
        !!window.SC_APP &&
        Array.isArray(window.SC_DATA?.celebs) &&
        Array.isArray(window.SC_DATA?.services);

      if (ready) return true;

      await new Promise(resolve => setTimeout(resolve, 100));
    }

    throw new Error(t("checkoutLoadFailed", "Checkout is still loading. Please wait a moment and try again."));
  }

  async function init() {
    try {
      await waitForCheckoutDependencies();
    } catch (err) {
      console.error("CHECKOUT INIT ERROR:", err);
      setMsg(err.message || t("checkoutLoadFailed", "Checkout is still loading. Please wait a moment and try again."));
      if (submitOrder) submitOrder.disabled = true;
      return;
    }

    populateCelebs();
    populateServices();
    setupPayMethodToggle();
    setupCopy();

    const currentUser = window.SC_APP?.getUser?.();
    if (currentUser?.role === "admin" && adminTestModeBox) {
      adminTestModeBox.style.display = "block";
    }

    celebSelect?.addEventListener("change", refreshPrices);
    serviceSelect?.addEventListener("change", refreshPrices);

    const currencySelect = document.getElementById("currencySelect");
    currencySelect?.addEventListener("change", () => {
      localStorage.setItem("sc_currency", currencySelect.value);
      refreshPrices();
    });

    window.addEventListener("sc:language-changed", () => {
      refreshDynamicText();
    });

    submitOrder?.addEventListener("click", onSubmit);

    const cached = getCachedRates();
    if (cached) {
      fxUsd = cached.fxUsd;
      btcUsd = Number(cached.btcUsd);
    }

    refreshDynamicText();

    try {
      await loadRatesFromBackend();
      refreshDynamicText();
    } catch (err) {
      console.error("RATE ERROR:", err);
      if (!cached) {
        setMsg(err.message || t("liveRatesFailedShort", "Could not load live rates."));
      }
      refreshDynamicText();
    }
  }

  init();
})();