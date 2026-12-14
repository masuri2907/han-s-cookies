/* ==================================================================
   script.js: how the website works.
   Beginners: you normally only edit products.js and translations.js.
   ================================================================== */

const CART_KEY = "hansCart";   // where the cart is saved in the browser
const LANG_KEY = "hansLang";   // where the chosen language is saved
let lang = localStorage.getItem(LANG_KEY) || "en";
let cart = loadCart();
let currentCategory = "all";
let currentSort = "default";
let reviewIndex = 0;

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const money = n => "RM" + Number(n).toFixed(2);
// Translated text. Falls back to English when a translation is missing.
const t = key => (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
// Picks the current language from an { en, ms, zh, ta } object.
const pick = obj => (obj && (obj[lang] || obj.en)) || "";
const productById = id => PRODUCTS.find(p => p.id === id);

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (saved && Array.isArray(saved.items)) return saved;
  } catch (e) { /* damaged saved data: start with an empty cart */ }
  return { items: [], code: "" };
}

// Saves the cart and refreshes the cart display
function commit() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2000);
}

function waLink(text) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* ---------- Translation of the page ---------- */
function translatePage(root = document) {
  $$("[data-i18n]", root).forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]", root).forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
}

// Fills business details (address, phone, links) from products.js
function fillBusinessInfo() {
  $$("[data-biz]").forEach(el => { el.textContent = BUSINESS[el.dataset.biz]; });
  $$("[data-biz-href]").forEach(el => { el.href = BUSINESS[el.dataset.bizHref]; });
  $("#email-link").href = "mailto:" + BUSINESS.email;
  $("#wa-float").href = waLink(t("wa_hello"));
  $("#contact-wa").href = waLink(t("wa_hello"));
  $("#quote-btn").href = waLink(t("corp_msg"));
}

/* ---------- Cart maths ---------- */
function fulfilment() { return $('input[name="fulfilment"]:checked').value; }
function payment() { const r = $('input[name="payment"]:checked'); return r ? r.value : ""; }

// Items in the cart that still exist in products.js
function orderLines() {
  return cart.items
    .map(i => ({ p: productById(i.id), qty: i.qty }))
    .filter(x => x.p)
    .map(x => ({ name: pick(x.p.name), qty: x.qty, amount: x.p.price * x.qty }));
}

function totals() {
  const subtotal = orderLines().reduce((sum, l) => sum + l.amount, 0);
  const code = PROMO_CODES[cart.code];
  let discount = 0;
  if (code && subtotal > 0) {
    discount = code.type === "percent" ? subtotal * code.value / 100 : Math.min(code.value, subtotal);
  }
  const free = DELIVERY.freeAbove !== null && subtotal >= DELIVERY.freeAbove;
  const delivery = subtotal > 0 && fulfilment() === "delivery" && !free ? DELIVERY.fee : 0;
  const total = Math.max(0, subtotal - discount + delivery);
  return { subtotal, discount, delivery, total };
}

function totalsHTML(tot) {
  const row = (label, value) => `<div><span>${label}</span><span>${value}</span></div>`;
  return row(t("subtotal"), money(tot.subtotal))
    + row(t("discount"), "−" + money(tot.discount))
    + row(t("delivery"), tot.delivery ? money(tot.delivery) : t("free_delivery"))
    + `<div class="grand"><span>${t("total")}</span><span>${money(tot.total)}</span></div>`;
}

/* ---------- Cart actions ---------- */
function addToCart(id, qty) {
  const p = productById(id);
  if (!p || !p.stock) return;
  const item = cart.items.find(i => i.id === id);
  if (item) item.qty = Math.min(20, item.qty + qty);
  else cart.items.push({ id, qty });
  commit();
  toast(t("added_msg"));
}

function applyPromo() {
  const code = $("#promo-input").value.trim().toUpperCase();
  cart.code = PROMO_CODES[code] ? code : "";
  $("#promo-msg").textContent = !code ? "" : cart.code ? t("promo_ok") : t("promo_bad");
  commit();
}

function renderCart() {
  const lines = cart.items.filter(i => productById(i.id));
  $("#cart-items").innerHTML = lines.length
    ? lines.map(i => {
        const p = productById(i.id);
        return `<div class="cart-row" data-id="${p.id}">
          <div class="cart-name"><strong>${pick(p.name)}</strong><br><small>${money(p.price)}</small></div>
          <div class="qty">
            <button data-act="dec" aria-label="Decrease">−</button>
            <span>${i.qty}</span>
            <button data-act="inc" aria-label="Increase">+</button>
          </div>
          <button class="remove" data-act="remove" aria-label="Remove item">✕</button>
        </div>`;
      }).join("")
    : `<p class="empty">${t("cart_empty")}</p>`;
  $("#cart-totals").innerHTML = totalsHTML(totals());
  $("#cart-count").textContent = cart.items.reduce((sum, i) => sum + i.qty, 0);
}

function openCart() {
  $("#cart-panel").classList.add("open");
  $("#cart-panel").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  renderCart();
}

function closeCart() {
  $("#cart-panel").classList.remove("open");
  $("#cart-panel").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}

/* ---------- Product catalogue ---------- */
function cardHTML(p) {
  const media = p.image
    ? `<img src="${p.image}" alt="${pick(p.name)}" loading="lazy">`
    : `<span aria-hidden="true">${p.emoji}</span>`;
  const disabled = p.stock ? "" : "disabled";
  return `<article class="product-card pop" data-id="${p.id}">
    <div class="product-img">${media}</div>
    <div class="product-body">
      <h3>${pick(p.name)}</h3>
      <p>${pick(p.desc)}</p>
      <div class="meta"><span>${p.weight}</span><span class="price">${money(p.price)}</span></div>
      <div class="meta">
        <div class="qty">
          <button class="qty-minus" aria-label="Decrease quantity">−</button>
          <input class="qty-input" type="number" min="1" max="20" value="1" aria-label="${t("qty")}">
          <button class="qty-plus" aria-label="Increase quantity">+</button>
        </div>
        <span class="stock ${p.stock ? "in" : "out"}">${p.stock ? t("in_stock") : t("sold_out")}</span>
      </div>
      <div class="card-actions">
        <button class="btn add-btn" ${disabled}>${t("btn_add")}</button>
        <button class="btn btn-primary buy-btn" ${disabled}>${t("btn_buy")}</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const q = $("#search").value.trim().toLowerCase();
  // Search matches the product name in any language
  let list = PRODUCTS.filter(p =>
    (currentCategory === "all" || p.categories.includes(currentCategory)) &&
    Object.values(p.name).join(" ").toLowerCase().includes(q));
  if (currentSort === "low") list.sort((a, b) => a.price - b.price);
  if (currentSort === "high") list.sort((a, b) => b.price - a.price);
  $("#product-grid").innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<p class="empty">${t("no_results")}</p>`;
}

function renderPromos() {
  $("#promo-grid").innerHTML = PROMOTIONS.filter(p => p.active).map(p => `
    <a class="promo-card pop" href="${p.link}">
      <div class="big" aria-hidden="true">${p.emoji}</div>
      <h3>${pick(p.title)}</h3>
      ${p.code ? `<p>Code: <code>${p.code}</code></p>` : ""}
    </a>`).join("");
}

function renderWhy() {
  $("#why-grid").innerHTML = WHY_CARDS.map(w => `
    <div class="why-card pop">
      <div class="icon" aria-hidden="true">${w.icon}</div>
      <h3>${pick(w.title)}</h3>
    </div>`).join("");
}

function renderFaq() {
  $("#faq-list").innerHTML = FAQS.map(f =>
    `<details><summary>${pick(f.q)}</summary><p>${pick(f.a)}</p></details>`).join("");
}

function renderReviews() {
  $("#review-track").innerHTML = REVIEWS.map(r => `
    <figure class="review">
      <div class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <blockquote>“${r.text}”</blockquote>
      <figcaption><strong>${r.name}</strong></figcaption>
    </figure>`).join("");
  showReview(0);
}

function showReview(i) {
  reviewIndex = (i + REVIEWS.length) % REVIEWS.length;
  $("#review-track").style.transform = `translateX(-${reviewIndex * 100}%)`;
}

/* ---------- Checkout ---------- */
function openCheckout() {
  if (!cart.items.length) return toast(t("cart_empty"));
  closeCart();
  $("#checkout").hidden = false;
  document.body.classList.add("no-scroll");
  renderCheckout();
}

function closeCheckout() {
  $("#checkout").hidden = true;
  document.body.classList.remove("no-scroll");
}

function renderCheckout() {
  const delivery = fulfilment() === "delivery";
  $("#address-row").hidden = !delivery;     // address is only needed for delivery
  $("#postcode-row").hidden = !delivery;
  // Cash on Pickup is only offered for self-pickup
  const methods = PAYMENT_METHODS.filter(m => m.enabled && (!m.pickupOnly || !delivery));
  const keep = payment();
  const checked = methods.some(m => m.key === keep) ? keep : (methods[0] || {}).key;
  $("#pay-options").innerHTML = methods.map(m => `
    <label><input type="radio" name="payment" value="${m.key}" ${m.key === checked ? "checked" : ""}>
    <span>${t(m.key)}</span></label>`).join("");
  $("#checkout-summary").innerHTML =
    orderLines().map(l => `<div><span>${l.name} × ${l.qty}</span><span>${money(l.amount)}</span></div>`).join("")
    + totalsHTML(totals());
  renderCart();
}

// Builds the WhatsApp message that contains the full order
function orderMessage(d) {
  const tot = totals();
  const L = [`*${t("wa_title")}* 🍪`, "", `*${t("wa_items")}:*`];
  orderLines().forEach(l => L.push(`• ${l.name} x${l.qty} = ${money(l.amount)}`));
  L.push("", `${t("subtotal")}: ${money(tot.subtotal)}`);
  if (tot.discount) L.push(`${t("discount")} (${cart.code}): −${money(tot.discount)}`);
  L.push(`${t("delivery")}: ${tot.delivery ? money(tot.delivery) : t("free_delivery")}`);
  L.push(`*${t("total")}: ${money(tot.total)}*`, "");
  L.push(`${t("f_name")}: ${d.name}`, `${t("f_phone")}: ${d.phone}`);
  if (d.email) L.push(`${t("f_email")}: ${d.email}`);
  L.push(`${t("f_method")}: ${t(d.fulfilment === "delivery" ? "m_delivery" : "m_pickup")}`);
  if (d.fulfilment === "delivery") L.push(`${t("f_address")}: ${d.address}, ${d.postcode}, ${d.state}`);
  L.push(`${t("f_pay")}: ${t(d.payment)}`);
  if (d.notes) L.push(`${t("f_notes")}: ${d.notes}`);
  return L.join("\n");
}

/* ---------- Language switching ---------- */
function setLanguage(code) {
  lang = code;
  localStorage.setItem(LANG_KEY, code);
  document.documentElement.lang = code === "zh" ? "zh-CN" : code;
  renderAll();
}

function renderAll() {
  translatePage();
  $("#lang-select").value = lang;
  renderPromos();
  renderWhy();
  renderProducts();
  renderFaq();
  renderCart();
  fillBusinessInfo();
  if (!$("#checkout").hidden) renderCheckout();
}

/* ---------- Scroll reveal ---------- */
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

function watchReveal(root) {
  $$(".reveal", root).forEach(el => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("visible");
  });
}

// Detects content added after the page loads (for example, rendered product cards)
// and applies the current language and reveal effects to it.
const mutationObserver = new MutationObserver(mutations => {
  mutations.forEach(m => m.addedNodes.forEach(node => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    translatePage(node);
    watchReveal(node);
  }));
});

/* ---------- Start up ---------- */
function init() {
  mutationObserver.observe(document.body, { childList: true, subtree: true });

  $("#lang-select").addEventListener("change", e => setLanguage(e.target.value));

  // Cart
  $("#cart-open").addEventListener("click", openCart);
  $("#cart-close").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#apply-code").addEventListener("click", applyPromo);
  $("#go-checkout").addEventListener("click", openCheckout);
  $("#cart-items").addEventListener("click", e => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = btn.closest(".cart-row").dataset.id;
    const item = cart.items.find(i => i.id === id);
    if (btn.dataset.act === "remove") cart.items = cart.items.filter(i => i.id !== id);
    if (item && btn.dataset.act === "inc") item.qty = Math.min(20, item.qty + 1);
    if (item && btn.dataset.act === "dec") item.qty = Math.max(1, item.qty - 1);
    commit();
  });
  $("#promo-input").value = cart.code;

  // Checkout
  $("#checkout-close").addEventListener("click", closeCheckout);
  $("#checkout").addEventListener("click", e => { if (e.target.id === "checkout") closeCheckout(); });
  $("#checkout-form").addEventListener("change", e => { if (e.target.name === "fulfilment") renderCheckout(); });
  $("#checkout-form").addEventListener("submit", e => {
    e.preventDefault();
    const field = name => $(`#checkout-form [name="${name}"]`).value.trim();
    const d = {
      name: field("customer_name"), phone: field("phone"), email: field("email"),
      address: field("address"), postcode: field("postcode"), state: field("state"),
      notes: field("notes"), fulfilment: fulfilment(), payment: payment(),
    };
    const needsAddress = d.fulfilment === "delivery";
    const missing = !d.name || !d.phone || !d.payment || !cart.items.length
      || (needsAddress && !(d.address && d.postcode && d.state));
    if (missing) {
      $("#checkout-msg").textContent = t("req_msg");
      return;
    }
    $("#checkout-msg").textContent = "";
    window.open(waLink(orderMessage(d)), "_blank", "noopener");
  });

  // Keyboard: Escape closes panels
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeCheckout(); closeCart(); }
  });

  // Mobile menu
  $("#menu-toggle").addEventListener("click", () => {
    const open = $("#main-nav").classList.toggle("open");
    $("#menu-toggle").setAttribute("aria-expanded", String(open));
  });
  $$("#main-nav a").forEach(a => a.addEventListener("click", () => {
    $("#main-nav").classList.remove("open");
    $("#menu-toggle").setAttribute("aria-expanded", "false");
  }));

  // Category buttons, search and sorting
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    currentCategory = chip.dataset.cat;
    $$(".chip").forEach(c => c.classList.toggle("active", c === chip));
    renderProducts();
  }));
  $("#search").addEventListener("input", renderProducts);
  $("#sort").addEventListener("change", e => { currentSort = e.target.value; renderProducts(); });

  // Product cards: quantity, Add to Cart, Buy Now
  $("#product-grid").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const card = btn.closest(".product-card");
    const input = card.querySelector(".qty-input");
    const qty = Math.min(20, Math.max(1, parseInt(input.value, 10) || 1));
    input.value = qty;
    if (btn.classList.contains("qty-plus")) input.value = Math.min(20, qty + 1);
    if (btn.classList.contains("qty-minus")) input.value = Math.max(1, qty - 1);
    if (btn.classList.contains("add-btn")) addToCart(card.dataset.id, qty);
    if (btn.classList.contains("buy-btn")) { addToCart(card.dataset.id, qty); openCheckout(); }
  });

  // Reviews carousel
  $("#prev-review").addEventListener("click", () => showReview(reviewIndex - 1));
  $("#next-review").addEventListener("click", () => showReview(reviewIndex + 1));

  $("#year").textContent = new Date().getFullYear();
  renderReviews();
  setLanguage(lang);
  watchReveal(document);
}

init();
