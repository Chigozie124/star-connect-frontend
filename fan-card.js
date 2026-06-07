(function () {
  const celebSelect = document.getElementById("celebSelect");
  const tierGrid = document.getElementById("tierGrid");
  const billingGrid = document.getElementById("billingGrid");
  const fanPreview = document.getElementById("fanPreview");
  const priceFiat = document.getElementById("priceFiat");
  const priceBtc = document.getElementById("priceBtc");
  const btcAddress = document.getElementById("btcAddress");
  const copyBtc = document.getElementById("copyBtc");
  const txid = document.getElementById("txid");
  const giftType = document.getElementById("giftType");
  const giftValue = document.getElementById("giftValue");
  const giftCode = document.getElementById("giftCode");
  const holderName = document.getElementById("holderName");
  const proof = document.getElementById("proof");
  const msg = document.getElementById("msg");
  const notes = document.getElementById("notes");
  const submitFanCard = document.getElementById("submitFanCard");
  const btcBox = document.getElementById("btcBox");
  const giftBox = document.getElementById("giftBox");
  const adminTestModeBox = document.getElementById("adminTestModeBox");
  const adminTestMode = document.getElementById("adminTestMode");

  const params = new URLSearchParams(location.search);
  const presetCelebId = params.get("celebId");

  const EMAIL_TIMEOUT_MS = 15000;

  let selectedTier = null;
  let selectedBilling = null;
  let fxUsd = null;
  let btcUsd = null;
  let isSubmitting = false;

  function t(key, fallback = "") {
    return window.SC_APP?.t?.(key, fallback) || fallback || key;
  }

  function setPageTitle() {
    document.title = t("fanCardPageTitle", "Fan Card — Star Connect");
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

  function getLocalizedArray(value) {
    const lang = window.SC_APP?.getLanguage?.() || "en";
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value.en || Object.values(value)[0] || [];
    }
    return Array.isArray(value) ? value : [];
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

  function formatDateText(value) {
    try {
      if (!value) return t("fanCardLifetime", "Lifetime");
      return new Date(value).toLocaleDateString();
    } catch {
      return "—";
    }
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

  function getSelectedCeleb() {
    const id = celebSelect?.value;
    return (window.SC_DATA?.celebs || []).find(c => c.id === id) || null;
  }

  function applyPresetCeleb() {
    if (!celebSelect) return;

    const celebs = window.SC_DATA?.celebs || [];
    const hasPreset = presetCelebId && celebs.some(c => c.id === presetCelebId);

    if (hasPreset) {
      celebSelect.value = presetCelebId;
      return;
    }

    if (!celebSelect.value && celebs[0]) {
      celebSelect.value = celebs[0].id;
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

    applyPresetCeleb();
  }

  function computeUsdAmount(card, billingKey) {
    if (!card || !billingKey) return 0;
    if (billingKey === "lifetime") return Number(card.lifetime?.oneTimeUsd || 0);
    if (billingKey === "monthly") return Number(card.subscription?.monthlyUsd || 0);
    if (billingKey === "yearly") return Number(card.subscription?.yearlyUsd || 0);
    return 0;
  }

  function computeBtc(usd) {
    if (!btcUsd) return null;
    return usd / btcUsd;
  }

  function getCardMetaPreview() {
    const celeb = getSelectedCeleb();
    const holder = (holderName?.value || "").trim() || t("fanCardPreviewName", "Fan Name");
    const tier = getLocalized(selectedTier?.tier) || "Silver";
    const billing = selectedBilling || "monthly";

    const now = new Date();
    const issueDate = now.toISOString();
    let expiryDate = null;

    if (billing === "monthly") {
      const d = new Date(now);
      d.setMonth(d.getMonth() + 1);
      expiryDate = d.toISOString();
    } else if (billing === "yearly") {
      const d = new Date(now);
      d.setFullYear(d.getFullYear() + 1);
      expiryDate = d.toISOString();
    }

    return {
      cardHolderName: holder,
      celebName: celeb?.name || t("labelCelebrity", "Celebrity"),
      tier,
      billingPlan: billing,
      memberId: "FC-PREVIEW",
      issueDate,
      expiryDate
    };
  }

  function renderPreview() {
    if (!fanPreview) return;

    const meta = getCardMetaPreview();
    const tierClass = String(selectedTier?.id || "silver").toLowerCase();

    fanPreview.innerHTML = `
      <div class="fan-card-visual ${esc(tierClass)}">
        <div class="fan-card-chip">${esc(meta.tier)} ${esc(t("fanCardMember", "Member"))}</div>
        <div class="fan-card-brand">${esc(t("fanCardBrandText", "Star Connect Fan Card"))}</div>
        <div class="fan-card-name">${esc(meta.cardHolderName)}</div>
        <div class="fan-card-celeb">${esc(t("fanCardFor", "For"))} ${esc(meta.celebName)}</div>

        <div class="fan-card-meta">
          <div class="fan-card-meta-box">
            <div class="fan-card-meta-label">${esc(t("fanCardMemberId", "Member ID"))}</div>
            <div class="fan-card-meta-value">${esc(meta.memberId)}</div>
          </div>
          <div class="fan-card-meta-box">
            <div class="fan-card-meta-label">${esc(t("fanCardBilling", "Billing"))}</div>
            <div class="fan-card-meta-value">${esc(meta.billingPlan)}</div>
          </div>
          <div class="fan-card-meta-box">
            <div class="fan-card-meta-label">${esc(t("fanCardIssueDate", "Issue Date"))}</div>
            <div class="fan-card-meta-value">${esc(formatDateText(meta.issueDate))}</div>
          </div>
          <div class="fan-card-meta-box">
            <div class="fan-card-meta-label">${esc(t("fanCardExpiry", "Expiry"))}</div>
            <div class="fan-card-meta-value">${esc(formatDateText(meta.expiryDate))}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTiers() {
    const cards = window.SC_DATA?.fanCards || [];
    if (!selectedTier && cards.length) {
      selectedTier = cards[0];
    }

    tierGrid.innerHTML = cards.map(card => `
      <div class="tier-card ${selectedTier?.id === card.id ? "active" : ""}" data-tier-id="${esc(card.id)}">
        <div class="tier-title">${esc(getLocalized(card.tier))}</div>
        <ul class="tier-perks">
          ${getLocalizedArray(card.perks).map(perk => `<li>${esc(perk)}</li>`).join("")}
        </ul>
      </div>
    `).join("");

    tierGrid.querySelectorAll(".tier-card").forEach(el => {
      el.addEventListener("click", () => {
        const tierId = el.getAttribute("data-tier-id");
        selectedTier = cards.find(c => c.id === tierId) || null;
        selectedBilling = null;
        renderTiers();
        renderBilling();
        refreshPrices();
      });
    });
  }

  function renderBilling() {
    if (!selectedTier) {
      billingGrid.innerHTML = "";
      return;
    }

    const options = [
      { id: "monthly", title: t("fanCardMonthly", "Monthly"), usd: Number(selectedTier.subscription?.monthlyUsd || 0) },
      { id: "yearly", title: t("fanCardYearly", "Yearly"), usd: Number(selectedTier.subscription?.yearlyUsd || 0) },
      { id: "lifetime", title: t("fanCardLifetime", "Lifetime"), usd: Number(selectedTier.lifetime?.oneTimeUsd || 0) }
    ].filter(opt => opt.usd > 0);

    if (!selectedBilling && options.length) {
      selectedBilling = options[0].id;
    }

    billingGrid.innerHTML = options.map(opt => `
      <div class="billing-card ${selectedBilling === opt.id ? "active" : ""}" data-billing="${opt.id}">
        <div class="billing-title">${esc(opt.title)}</div>
        <div class="billing-price">$${opt.usd.toFixed(2)}</div>
      </div>
    `).join("");

    billingGrid.querySelectorAll(".billing-card").forEach(el => {
      el.addEventListener("click", () => {
        selectedBilling = el.getAttribute("data-billing");
        renderBilling();
        refreshPrices();
      });
    });
  }

  function refreshPrices() {
    const usd = computeUsdAmount(selectedTier, selectedBilling);
    const cur = getActiveCurrency();
    const rate = fxUsd?.[cur];

    if (!usd || !rate) {
      priceFiat.textContent = "—";
      priceBtc.textContent = "—";
      renderPreview();
      return;
    }

    const fiat = usd * Number(rate);
    const btc = computeBtc(usd);

    priceFiat.textContent = formatMoney(fiat, cur);
    priceBtc.textContent = btc == null ? t("loadingBtc", "Loading BTC...") : `${btc.toFixed(8)} BTC`;
    renderPreview();
  }

  function refreshDynamicText() {
    setPageTitle();

    if (submitFanCard) {
      submitFanCard.textContent = isSubmitting
        ? t("submitting", "Submitting...")
        : t("submitFanCardRequest", "Submit fan card request");
    }

    if (copyBtc) {
      copyBtc.textContent = t("copy", "Copy");
    }

    populateCelebs();
    renderTiers();
    renderBilling();
    renderPreview();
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
    } catch {
      throw new Error(fallbackMessage || t("couldNotReachBackend", "Could not reach backend."));
    }

    let data = null;
    try {
      data = await res.json();
    } catch {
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
  }

  async function uploadProofs() {
    const files = Array.from(proof?.files || []);
    if (!files.length) throw new Error(t("uploadOneProof", "Please upload at least one proof image"));

    const formData = new FormData();
    files.forEach(file => formData.append("proofs", file));

    const base = (window.SC_CONFIG?.ratesApiBase || "").trim();
    const url = base.replace(/\/+$/, "") + "/api/upload-proof";

    const data = await safeFetchJson(
      url,
      {
        method: "POST",
        body: formData
      },
      t("proofUploadFailed", "Proof upload failed. Check backend or CORS.")
    );

    if (!data?.success) {
      throw new Error(data?.message || t("proofUploadFailedShort", "Proof upload failed"));
    }

    return data.files || [];
  }

  async function sendOrderEmail(payload) {
    const base = (window.SC_CONFIG?.ratesApiBase || "").trim();
    const url = base.replace(/\/+$/, "") + "/api/send-order-email";

    return await safeFetchJsonWithTimeout(
      url,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      },
      t("emailSendFailed", "Email send failed. Check backend mail settings.")
    );
  }

  function buildCardMeta(user, celeb, testing) {
    const now = new Date();
    const issueDate = now.toISOString();

    let expiryDate = null;
    if (selectedBilling === "monthly") {
      const d = new Date(now);
      d.setMonth(d.getMonth() + 1);
      expiryDate = d.toISOString();
    } else if (selectedBilling === "yearly") {
      const d = new Date(now);
      d.setFullYear(d.getFullYear() + 1);
      expiryDate = d.toISOString();
    }

    const memberId = testing
      ? "FC-TEST-" + Math.random().toString(36).slice(2, 8).toUpperCase()
      : "FC-" + Math.random().toString(36).slice(2, 10).toUpperCase();

    return {
      cardHolderName: (holderName?.value || "").trim() || user.fullName || "Fan",
      celebName: celeb?.name || "",
      celebId: celeb?.id || "",
      tier: getLocalized(selectedTier?.tier) || "",
      tierId: selectedTier?.id || "",
      billingPlan: selectedBilling || "",
      memberId,
      issueDate,
      expiryDate,
      cardStatus: testing ? "active" : "pending_approval",
      requestStatus: testing ? "approved" : "pending_review",
      paymentStatus: testing ? "test_mode" : "submitted",
      isTest: testing,
      visual: {
        theme: String(selectedTier?.id || "silver").toLowerCase(),
        brand: "Star Connect Fan Card"
      }
    };
  }

  async function saveFanCardToFirestore(payload, cardMeta, testing) {
    const db = window.SC_FB?.db;
    const user = getLoggedUser();
    if (!db || !user?.uid) return null;

    const orderRef = await db.collection("orders").add({
      ...payload,
      orderType: "fan_card",
      userId: user.uid,
      isTest: testing,
      paymentStatus: testing ? "test_mode" : "submitted",
      status: testing ? "approved" : "pending_review",
      emailStatus: "pending",
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    await db.collection("fan_cards").add({
      userId: user.uid,
      userEmail: user.email || "",
      userName: user.fullName || "",
      ...cardMeta,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    return orderRef;
  }

  async function updateOrderEmailStatus(orderRef, patch = {}) {
    if (!orderRef) return;
    await orderRef.update({
      ...patch,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function waitForDependencies(timeoutMs = 8000) {
    const start = Date.now();

    while (Date.now() - start < timeoutMs) {
      const ready =
        !!window.SC_DATA &&
        !!window.SC_CONFIG &&
        !!window.SC_APP &&
        Array.isArray(window.SC_DATA?.celebs) &&
        Array.isArray(window.SC_DATA?.fanCards);

      if (ready) return true;
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    throw new Error(t("fanCardLoadFailed", "Fan card page is still loading. Please wait a moment and try again."));
  }

  async function onSubmit() {
    if (isSubmitting) return;

    let orderRef = null;

    try {
      setMsg("");
      isSubmitting = true;
      refreshDynamicText();
      submitFanCard.disabled = true;

      const user = getLoggedUser();
      if (!localStorage.getItem("sc_loggedIn") || !user) {
        throw new Error(t("loginFirst", "Please login first to submit."));
      }

      const celeb = getSelectedCeleb();
      if (!celeb) throw new Error(t("chooseCelebrity", "Please choose a celebrity."));
      if (!selectedTier) throw new Error(t("fanCardChooseTier", "Please choose a fan card tier."));
      if (!selectedBilling) throw new Error(t("fanCardChooseBilling", "Please choose a billing option."));

      const displayName = (holderName?.value || "").trim();
      if (!displayName) throw new Error(t("fanCardEnterHolderName", "Please enter the card holder name."));

      const usd = computeUsdAmount(selectedTier, selectedBilling);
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

      const cardMeta = buildCardMeta(user, celeb, testing);
      const localizedTier = getLocalized(selectedTier?.tier);

      const payload = {
        orderType: "fan_card",
        userName: user.fullName || "User",
        userEmail: user.email || "",
        celebName: celeb.name || "",
        celebId: celeb.id || "",
        serviceName: "Fan Card",
        serviceId: "fan_card",
        fanCardTier: localizedTier,
        fanCardTierId: selectedTier?.id || "",
        billingPlan: selectedBilling,
        cardHolderName: cardMeta.cardHolderName,
        memberId: cardMeta.memberId,
        issueDate: cardMeta.issueDate,
        expiryDate: cardMeta.expiryDate,
        visualTheme: cardMeta.visual.theme,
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
          { label: "Fan Card Tier", value: localizedTier },
          { label: "Billing Plan", value: selectedBilling },
          { label: "Card Holder Name", value: cardMeta.cardHolderName },
          { label: "Member ID", value: cardMeta.memberId },
          { label: "Test Mode", value: testing ? "Yes" : "No" }
        ]
      };

      setMsg(t("savingOrder", "Saving your order..."));
      orderRef = await saveFanCardToFirestore(payload, cardMeta, testing);

      try {
        setMsg(t("sendingRequest", "Sending your request..."));
        await sendOrderEmail(payload);
        await updateOrderEmailStatus(orderRef, {
          emailStatus: "sent",
          emailError: ""
        });
      } catch (emailErr) {
        console.error("FAN CARD EMAIL NON-BLOCKING ERROR:", emailErr);
        await updateOrderEmailStatus(orderRef, {
          emailStatus: "failed",
          emailError: emailErr.message || "Email failed"
        });
      }

      setMsg(
        testing
          ? t("fanCardTestSuccess", "Test fan card submitted successfully ✅")
          : t("fanCardSuccess", "Fan card request submitted successfully ✅"),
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
      submitFanCard.disabled = false;
      refreshDynamicText();
    }
  }

  async function init() {
    try {
      await waitForDependencies();
    } catch (err) {
      console.error("FAN CARD INIT ERROR:", err);
      setMsg(err.message || t("fanCardLoadFailed", "Fan card page is still loading. Please wait a moment and try again."));
      if (submitFanCard) submitFanCard.disabled = true;
      return;
    }

    setPageTitle();
    populateCelebs();
    renderTiers();
    renderBilling();
    setupPayMethodToggle();
    setupCopy();
    renderPreview();
    refreshPrices();

    const currentUser = window.SC_APP?.getUser?.();
    if (currentUser?.role === "admin" && adminTestModeBox) {
      adminTestModeBox.style.display = "block";
    }

    celebSelect?.addEventListener("change", () => {
      renderPreview();
      refreshPrices();
    });

    holderName?.addEventListener("input", renderPreview);

    const currencySelect = document.getElementById("currencySelect");
    currencySelect?.addEventListener("change", () => {
      localStorage.setItem("sc_currency", currencySelect.value);
      refreshPrices();
    });

    window.addEventListener("sc:language-changed", () => {
      refreshDynamicText();
    });

    submitFanCard?.addEventListener("click", onSubmit);

    try {
      await loadRatesFromBackend();
      refreshDynamicText();
    } catch (err) {
      console.error("RATE ERROR:", err);
      setMsg(err.message || t("liveRatesFailedShort", "Could not load live rates."));
      refreshDynamicText();
    }
  }

  init();
})();