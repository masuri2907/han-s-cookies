/* ==================================================================
   products.js: EDIT THIS FILE to change business details, products,
   prices, promotions, delivery, payment options and FAQs.
   Text inside quotes is what visitors see. Keep the quotes and commas.
   ================================================================== */

// 1. BUSINESS DETAILS: replace every [placeholder]
const BUSINESS = {
  name: "Han's Cookies",
  whatsapp: "60123456789",   // country code + number, no "+" and no spaces
  phone: "+60 12-345 6789",
  email: "hello@example.com",
  address: "[Your business address]",
  hours: "[Mon to Sat, 10:00 AM to 6:00 PM]",
  maps: "#",                 // paste your Google Maps link here
  facebook: "#",
  instagram: "#",
  tiktok: "#",
};

// 2. DELIVERY: fee in RM. freeAbove = subtotal (RM) for free delivery, or null to turn off
const DELIVERY = { fee: 8, freeAbove: 150 };

// 3. PROMO CODES: type is "percent" (10 = 10% off) or "fixed" (5 = RM5 off)
const PROMO_CODES = {
  HANS10: { type: "percent", value: 10 },
  WELCOME5: { type: "fixed", value: 5 },
};

// 4. PAYMENT OPTIONS: enabled true/false.
// FPX and card payments need a secure payment gateway before you enable them.
const PAYMENT_METHODS = [
  { key: "pay_duitnow", enabled: true },
  { key: "pay_bank", enabled: true },
  { key: "pay_cod", enabled: true, pickupOnly: true },
  { key: "pay_fpx", enabled: false },
  { key: "pay_card", enabled: false },
];

// 5. PRODUCTS. Copy one block to add a product. Delete a block to remove one.
// stock: false shows "Sold out". image: "" shows the emoji until you add a photo.
// categories can use: bestsellers, chocolate, premium, gift, festive, corporate
// DEMO products and prices: replace with your real ones.
const PRODUCTS = [
  { id: "classic-choc", emoji: "🍪", image: "images/chocolatechip.jpg", weight: "200g", price: 25, stock: true,
    categories: ["bestsellers", "chocolate"],
    name: { en: "Classic Chocolate Chip Cookies", ms: "Biskut Chocolate Chip Klasik", zh: "经典巧克力豆曲奇", ta: "கிளாசிக் சாக்லேட் சிப் குக்கீஸ்" },
    desc: { en: "Golden, buttery cookies packed with chocolate chips." } },
  { id: "double-choc", emoji: "🍫", image: "images/doublechocolate.jpg", weight: "200g", price: 28, stock: true,
    categories: ["chocolate"],
    name: { en: "Double Chocolate Cookies", ms: "Biskut Double Coklat", zh: "双重巧克力曲奇", ta: "டபுள் சாக்லேட் குக்கீஸ்" },
    desc: { en: "Rich cocoa cookies with extra chocolate in every bite." } },
  { id: "almond-choc", emoji: "🌰", image: "images/almondcookies.jpg", weight: "200g", price: 30, stock: true,
    categories: ["chocolate", "premium"],
    name: { en: "Almond Chocolate Cookies", ms: "Biskut Badam Coklat", zh: "杏仁巧克力曲奇", ta: "பாதாம் சாக்லேட் குக்கீஸ்" },
    desc: { en: "Crunchy almonds meet smooth chocolate." } },
  { id: "butter", emoji: "🧈", image: "images/butter.jpg", weight: "200g", price: 25, stock: true,
    categories: ["bestsellers"],
    name: { en: "Butter Cookies", ms: "Biskut Mentega", zh: "黄油曲奇", ta: "வெண்ணெய் குக்கீஸ்" },
    desc: { en: "Melt-in-your-mouth classic butter cookies." } },
  { id: "red-velvet", emoji: "❤️", image: "images/redvelvet.jpg", weight: "200g", price: 28, stock: true,
    categories: ["premium", "festive"],
    name: { en: "Red Velvet Cookies", ms: "Biskut Red Velvet", zh: "红丝绒曲奇", ta: "ரெட் வெல்வெட் குக்கீஸ்" },
    desc: { en: "Soft red velvet cookies with a creamy finish." } },
  { id: "gift-premium", emoji: "🎁", image: "images/premiumbox.jpg", weight: "500g", price: 59, stock: true,
    categories: ["gift", "premium"],
    name: { en: "Premium Cookie Gift Box", ms: "Kotak Hadiah Biskut Premium", zh: "高级曲奇礼盒", ta: "பிரீமியம் குக்கீ பரிசுப் பெட்டி" },
    desc: { en: "An elegant box of our finest cookies." } },
  { id: "assorted", emoji: "🎀", image: "images/assortedcookie.jpg", weight: "400g", price: 45, stock: true,
    categories: ["gift", "corporate"],
    name: { en: "Assorted Cookie Box", ms: "Kotak Biskut Pelbagai Rasa", zh: "什锦曲奇礼盒", ta: "கலந்த குக்கீ பெட்டி" },
    desc: { en: "A mix of favourite flavours in one box." } },
  { id: "festive-hamper", emoji: "🧺", image: "images/festivecookieshamper.jpg", weight: "1kg", price: 89, stock: true,
    categories: ["festive", "corporate"],
    name: { en: "Festive Cookies Hamper", ms: "Hamper Biskut Perayaan", zh: "节日曲奇礼篮", ta: "பண்டிகை குக்கீ தொகுப்பு" },
    desc: { en: "A generous hamper for festive celebrations." } },
];

// 6. PROMOTIONS: active false hides a banner. Delete a block to remove it.
const PROMOTIONS = [
  { active: true, emoji: "🎉", code: "WELCOME5", link: "#products", title: { en: "New Customer Offers", ms: "Tawaran Pelanggan Baharu", zh: "新客户优惠", ta: "புதிய வாடிக்கையாளர் சலுகை" } },
  { active: true, emoji: "🌙", link: "#products", title: { en: "Hari Raya Collection", ms: "Koleksi Hari Raya", zh: "开斋节系列", ta: "ஹரி ராயா தொகுப்பு" } },
  { active: true, emoji: "🧧", link: "#products", title: { en: "Chinese New Year Collection", ms: "Koleksi Tahun Baru Cina", zh: "农历新年系列", ta: "சீனப் புத்தாண்டு தொகுப்பு" } },
  { active: true, emoji: "🪔", link: "#products", title: { en: "Deepavali Collection", ms: "Koleksi Deepavali", zh: "屠妖节系列", ta: "தீபாவளி தொகுப்பு" } },
  { active: true, emoji: "🎄", link: "#products", title: { en: "Christmas Collection", ms: "Koleksi Krismas", zh: "圣诞系列", ta: "கிறிஸ்துமஸ் தொகுப்பு" } },
  { active: true, emoji: "🎂", link: "#products", title: { en: "Birthday Gifts", ms: "Hadiah Hari Lahir", zh: "生日礼物", ta: "பிறந்தநாள் பரிசுகள்" } },
  { active: true, emoji: "🏢", link: "#corporate", title: { en: "Corporate and Bulk Orders", ms: "Pesanan Korporat & Pukal", zh: "企业及批量订单", ta: "நிறுவன மற்றும் மொத்த ஆர்டர்கள்" } },
];

// 7. WHY CHOOSE US: edit the wording to match your real strengths.
const WHY_CARDS = [
  { icon: "🌾", title: { en: "Quality Ingredients" } },
  { icon: "😋", title: { en: "Delicious Cookies" } },
  { icon: "🎁", title: { en: "Beautiful Packaging" } },
  { icon: "💝", title: { en: "Perfect for Gifting" } },
  { icon: "📱", title: { en: "Easy Online Ordering" } },
];

// 8. CUSTOMER REVIEWS: DEMO ONLY. Replace with genuine feedback before publishing.
const REVIEWS = [
  { name: "[Demo] Customer A", stars: 5, text: "Delicious cookies and beautiful packaging!" },
  { name: "[Demo] Customer B", stars: 5, text: "Perfect for our office gift exchange." },
  { name: "[Demo] Customer C", stars: 4, text: "Soft, chewy and so fragrant." },
];

// 9. FAQ: edit each answer to match your real policies. Bracketed answers are placeholders.
const FAQS = [
  { q: { en: "How do I place an order?" },
    a: { en: "Add cookies to your cart, tap Checkout, then Place Order via WhatsApp." } },
  { q: { en: "What payment methods are available?" },
    a: { en: "[Edit: for example DuitNow QR, bank transfer and cash on pickup.]" } },
  { q: { en: "Do you deliver throughout Malaysia?" },
    a: { en: "[Edit: your delivery areas and delivery times.]" } },
  { q: { en: "How long can the cookies be stored?" },
    a: { en: "[Edit: storage instructions and shelf life.]" } },
  { q: { en: "What ingredients and allergens are present?" },
    a: { en: "[Edit: list your ingredients and allergen warnings accurately.]" } },
  { q: { en: "Can I place a bulk or corporate order?" },
    a: { en: "Yes. Use the Corporate Gifts section to request a quotation on WhatsApp." } },
  { q: { en: "Are gift boxes available?" },
    a: { en: "Yes. See the Gift Boxes category in Our Products." } },
  { q: { en: "Can I request customised packaging?" },
    a: { en: "[Edit: your customisation policy.]" } },
];
