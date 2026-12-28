/* =====================================================================
   RateCard v1 — Shop Menu, Price List & Poster Studio Engine
   10 Templates • 8 Themes • 4 Layouts • High-Res Canvas Export • Zero Watermark
   ===================================================================== */
(function () {
  "use strict";

  const STORE_KEY = "ratecard_studio_v1";
  const UI_THEME_KEY = "ratecard_ui_theme_v1";
  const LANG_KEY = "ratecard_lang_v1";

  const I18N = {
    en: {
      brandSub: "Menu & Price List Studio",
      tabEdit: "Edit",
      tabDesign: "Design",
      tabExport: "Preview",
      tabSaved: "Saved",
      secTemplates: "10 Ready Shop Templates",
      secShop: "Shop Header & Branding",
      lblShopName: "Shop / Business Name *",
      lblTagline: "Tagline / Subtitle",
      lblRibbon: "Top Offer Ribbon (Optional)",
      lblPhone: "Phone / WhatsApp",
      lblCurrency: "Currency",
      lblAddress: "Shop Address",
      lblHours: "Open Timings",
      lblUpi: "UPI ID (Optional)",
      lblFooter: "Footer Note / Terms",
      secItems: "Categories & Items",
      secSize: "Poster Size",
      secThemes: "8 Designer Themes",
      secLayout: "Menu Layout Style",
      secStyle: "Fonts, Frame & Spacing",
      secShowHide: "Show / Hide Elements",
      secExport: "Download & Share (No Watermark)",
      secSavedCards: "My Saved Shop Cards"
    },
    hi: {
      brandSub: "मेनू व रेट लिस्ट स्टूडियो",
      tabEdit: "एडिट",
      tabDesign: "डिज़ाइन",
      tabExport: "प्रीव्यू",
      tabSaved: "सेव कार्ड",
      secTemplates: "10 तैयार दुकान टेम्पलेट्स",
      secShop: "दुकान का नाम व जानकारी",
      lblShopName: "दुकान / बिज़नेस का नाम *",
      lblTagline: "टैगलाइन / विशेषता",
      lblRibbon: "ऑफर पट्टी (वैकल्पिक)",
      lblPhone: "फोन / व्हाट्सएप",
      lblCurrency: "करेंसी",
      lblAddress: "दुकान का पता",
      lblHours: "खुलने का समय",
      lblUpi: "UPI आईडी (वैकल्पिक)",
      lblFooter: "नीचे का नोट / शर्तें",
      secItems: "कैटेगरी व आइटम",
      secSize: "पोस्टर साइज़",
      secThemes: "8 डिज़ाइनर थीम",
      secLayout: "मेनू लेआउट स्टाइल",
      secStyle: "फ़ॉन्ट, बॉर्डर व गैप",
      secShowHide: "दिखाएं / छुपाएं",
      secExport: "डाउनलोड व शेयर (बिना वॉटरमार्क)",
      secSavedCards: "मेरे सेव किए रेट कार्ड"
    },
    hinglish: {
      brandSub: "Menu & Rate List Studio",
      tabEdit: "Edit",
      tabDesign: "Design",
      tabExport: "Preview",
      tabSaved: "Saved",
      secTemplates: "10 Ready Shop Templates",
      secShop: "Dukaan Name & Branding",
      lblShopName: "Shop / Business Name *",
      lblTagline: "Tagline / Subtitle",
      lblRibbon: "Top Offer Ribbon (Optional)",
      lblPhone: "Phone / WhatsApp",
      lblCurrency: "Currency",
      lblAddress: "Shop Address",
      lblHours: "Open Timings",
      lblUpi: "UPI ID (Optional)",
      lblFooter: "Footer Note / Terms",
      secItems: "Categories & Items",
      secSize: "Poster Size",
      secThemes: "8 Designer Themes",
      secLayout: "Menu Layout Style",
      secStyle: "Fonts, Frame & Spacing",
      secShowHide: "Show / Hide Elements",
      secExport: "Download & Share (No Watermark)",
      secSavedCards: "Mere Saved Shop Cards"
    }
  };

  /* ---------- 8 DESIGNER THEMES ---------- */
  const THEMES = [
    { id: "kraft",      name: "Warm Kraft Cafe",     bg: "#fffaf2", header: "#2b1e16", accent: "#c2410c", ink: "#1c1917" },
    { id: "royal",      name: "Royal Black & Gold",  bg: "#171412", header: "#0c0a09", accent: "#eab308", ink: "#fafaf9" },
    { id: "emerald",    name: "Fresh Emerald",       bg: "#f3faf6", header: "#064e3b", accent: "#059669", ink: "#0f2922" },
    { id: "spicy",      name: "Bold Fast-Food",      bg: "#fff8f5", header: "#991b1b", accent: "#ea580c", ink: "#1f1311" },
    { id: "teal",       name: "Clean Teal Studio",   bg: "#f2fbfa", header: "#115e59", accent: "#0d9488", ink: "#0f2a2a" },
    { id: "terracotta", name: "Editorial Rose",      bg: "#fdf6f3", header: "#7c2d12", accent: "#be185d", ink: "#291815" },
    { id: "midnight",   name: "Midnight Tech",       bg: "#0f172a", header: "#020617", accent: "#38bdf8", ink: "#f1f5f9" },
    { id: "saffron",    name: "Festive Saffron",     bg: "#fffbeb", header: "#78350f", accent: "#d97706", ink: "#261608" }
  ];

  /* ---------- 10 READY SHOP TEMPLATES ---------- */
  const TEMPLATES = [
    {
      id: "cafe", label: "Chai & Cafe", sub: "3 sections • 12 items", icon: "i-coffee", color: "#c2410c", theme: "kraft", layout: "classic",
      shop: { name: "Sharma Chai & Cafe", tagline: "Freshly Brewed • Kulhad Taste Every Day", ribbon: "FREE WI-FI • FRESH SNACKS DAILY", phone: "98765 43210", currency: "₹", address: "Main Market, Near Clock Tower", hours: "7 AM – 10 PM Daily", upi: "sharmacafe@ybl", footer: "Thank you for visiting! Bulk & office orders welcome.", qrLabel: "Scan to Pay / UPI" },
      cats: [
        { name: "Hot Beverages", note: "Served in kulhad & cups", items: [
          { name: "Kulhad Masala Chai", price: 15, mrp: "", unit: "cup", desc: "Ginger, cardamom & fresh milk", tag: "BESTSELLER" },
          { name: "Adrak Elaichi Tea", price: 12, mrp: "", unit: "cup", desc: "Classic strong kadak chai", tag: "HOT" },
          { name: "Filter Coffee", price: 30, mrp: "", unit: "cup", desc: "Rich frothy decoction", tag: "" },
          { name: "Black Lemon Tea", price: 20, mrp: "", unit: "cup", desc: "Refreshing honey lemon blend", tag: "" }
        ]},
        { name: "Cold Drinks & Shakes", note: "Chilled thick blends", items: [
          { name: "Thick Cold Coffee", price: 60, mrp: 80, unit: "glass", desc: "Topped with choco drizzle", tag: "POPULAR" },
          { name: "Oreo Shake", price: 80, mrp: "", unit: "glass", desc: "Creamy vanilla & crunchy Oreo", tag: "NEW" },
          { name: "Fresh Lime Soda", price: 35, mrp: "", unit: "glass", desc: "Sweet, salted or mixed", tag: "" },
          { name: "Mango Lassi", price: 55, mrp: "", unit: "glass", desc: "Seasonal thick dahi lassi", tag: "SPECIAL" }
        ]},
        { name: "Quick Snacks", note: "Crispy & hot", items: [
          { name: "Bun Maska", price: 30, mrp: "", unit: "pc", desc: "Soft toasted bun with butter", tag: "BESTSELLER" },
          { name: "Punjabi Samosa", price: 15, mrp: "", unit: "pc", desc: "Served with green & sweet chutney", tag: "VEG" },
          { name: "Cheese Veg Sandwich", price: 65, mrp: 80, unit: "plate", desc: "Grilled jumbo bread", tag: "VEG" },
          { name: "Masala Maggi", price: 45, mrp: "", unit: "bowl", desc: "Loaded with butter & veggies", tag: "HOT" }
        ]}
      ]
    },
    {
      id: "dhaba", label: "Dhaba / Fast Food", sub: "3 sections • 11 items", icon: "i-utensils", color: "#b91c1c", theme: "spicy", layout: "twocol",
      shop: { name: "Raja Ji Dhaba & Kitchen", tagline: "Desi Swad • Family Dining & Takeaway", ribbon: "FREE HOME DELIVERY WITHIN 3 KM", phone: "98765 11223", currency: "₹", address: "Highway Chowk, Main Road", hours: "11 AM – 11 PM", upi: "rajajidhaba@okaxis", footer: "Parcel packing charges extra on bulk orders.", qrLabel: "Pay via UPI" },
      cats: [
        { name: "Fast Food & Starters", note: "", items: [
          { name: "Veg Steam Momos", price: 60, mrp: "", unit: "plate", desc: "8 pcs with spicy red chutney", tag: "BESTSELLER" },
          { name: "Crispy Chowmein", price: 80, mrp: 100, unit: "full", desc: "Hakka style wok noodles", tag: "VEG" },
          { name: "Paneer Tikka Roll", price: 110, mrp: "", unit: "roll", desc: "Mint chutney & laccha onion", tag: "POPULAR" },
          { name: "Chilli Potato", price: 90, mrp: "", unit: "plate", desc: "Sweet & spicy honey glaze", tag: "HOT" }
        ]},
        { name: "Main Course", note: "", items: [
          { name: "Special Dal Tadka", price: 120, mrp: "", unit: "full", desc: "Desi ghee garlic tadka", tag: "VEG" },
          { name: "Kadhai Paneer", price: 190, mrp: 220, unit: "full", desc: "Rich capsicum gravy", tag: "SPECIAL" },
          { name: "Shahi Paneer", price: 200, mrp: "", unit: "full", desc: "Creamy mild cashew gravy", tag: "VEG" },
          { name: "Special Veg Thali", price: 140, mrp: 160, unit: "thali", desc: "Dal, Paneer, 4 Roti, Rice, Raita", tag: "OFFER" }
        ]},
        { name: "Breads & Rice", note: "", items: [
          { name: "Tandoori Butter Roti", price: 15, mrp: "", unit: "pc", desc: "", tag: "VEG" },
          { name: "Butter Naan", price: 40, mrp: "", unit: "pc", desc: "", tag: "VEG" },
          { name: "Jeera Rice", price: 90, mrp: "", unit: "full", desc: "Basmati steamed rice", tag: "VEG" }
        ]}
      ]
    },
    {
      id: "mobile", label: "Mobile & Repair", sub: "2 sections • 10 items", icon: "i-phone", color: "#0f172a", theme: "midnight", layout: "cards",
      shop: { name: "Smart Mobile Gallery", tagline: "Accessories • Screen Guard • Fast Repair", ribbon: "ORIGINAL QUALITY • BEST PRICE GUARANTEE", phone: "98765 55443", currency: "₹", address: "Shop 4, Main Bazar Road", hours: "9:30 AM – 9:30 PM", upi: "mobilegallery@ybl", footer: "Warranty valid only with original bill & intact seal.", qrLabel: "Scan & Pay" },
      cats: [
        { name: "Mobile Accessories", note: "All major smartphone models", items: [
          { name: "11D Tempered Glass", price: 70, mrp: 120, unit: "pc", desc: "Edge-to-edge fitting included", tag: "BESTSELLER" },
          { name: "UV Curved Glass", price: 250, mrp: 400, unit: "pc", desc: "Bubble-free pro fitting", tag: "NEW" },
          { name: "Silicone Back Cover", price: 120, mrp: 200, unit: "pc", desc: "Shockproof soft grip", tag: "POPULAR" },
          { name: "Fast Type-C Cable", price: 149, mrp: 249, unit: "pc", desc: "65W braided durable cable", tag: "OFFER" },
          { name: "Wired Earphones", price: 180, mrp: 299, unit: "pc", desc: "Deep bass + clear mic", tag: "" },
          { name: "Wireless Neckband", price: 699, mrp: 1299, unit: "pc", desc: "40hr playback • 6mo warranty", tag: "HOT" }
        ]},
        { name: "Repair Services", note: "Same-day service", items: [
          { name: "Charging Jack Repair", price: 250, mrp: "", unit: "onwards", desc: "Fast charging tested", tag: "" },
          { name: "Display Combo Replace", price: 1200, mrp: "", unit: "onwards", desc: "Original / OG grade options", tag: "SPECIAL" },
          { name: "Battery Replacement", price: 650, mrp: "", unit: "onwards", desc: "3 months warranty", tag: "" },
          { name: "Software / FRP Reset", price: 200, mrp: "", unit: "service", desc: "Safe device check", tag: "" }
        ]}
      ]
    },
    {
      id: "salon", label: "Salon & Parlour", sub: "2 sections • 10 items", icon: "i-scissors", color: "#a16207", theme: "royal", layout: "classic",
      shop: { name: "Royal Cutz Studio", tagline: "Hair • Beard • Grooming & Skin Care", ribbon: "FLAT 15% OFF ON GROOMING COMBOS", phone: "98765 77889", currency: "₹", address: "First Floor, City Plaza", hours: "9 AM – 9 PM (Tue Open)", upi: "royalcutz@ibl", footer: "Walk-ins welcome • Call ahead to skip waiting.", qrLabel: "Book / Pay UPI" },
      cats: [
        { name: "Hair & Beard Styling", note: "Hygiene blades & sanitized tools", items: [
          { name: "Classic Haircut", price: 120, mrp: "", unit: "visit", desc: "Includes wash & quick blow-dry", tag: "POPULAR" },
          { name: "Fade / Designer Cut", price: 180, mrp: 220, unit: "visit", desc: "Custom styling & finish", tag: "NEW" },
          { name: "Beard Trim & Shape", price: 70, mrp: "", unit: "visit", desc: "Hot towel crisp outline", tag: "" },
          { name: "Hair + Beard Combo", price: 170, mrp: 200, unit: "combo", desc: "Most booked grooming pack", tag: "BESTSELLER" },
          { name: "Hair Colour (Ammonia Free)", price: 350, mrp: "", unit: "full", desc: "Natural black or brown", tag: "" }
        ]},
        { name: "Skin, Spa & Grooming", note: "Relaxing care packages", items: [
          { name: "Relaxing Head Massage", price: 120, mrp: "", unit: "20 min", desc: "Almond / navratna oil", tag: "" },
          { name: "D-Tan Cleanup", price: 300, mrp: 450, unit: "session", desc: "Instant sun-tan removal", tag: "OFFER" },
          { name: "Gold / Pearl Facial", price: 650, mrp: "", unit: "session", desc: "Deep glow treatment", tag: "SPECIAL" },
          { name: "Hair Spa Treatment", price: 450, mrp: "", unit: "session", desc: "Smooth anti-dandruff care", tag: "" },
          { name: "Groom Package", price: 2499, mrp: 3500, unit: "full", desc: "Facial, Spa, Hair, Beard & D-Tan", tag: "OFFER" }
        ]}
      ]
    },
    {
      id: "kirana", label: "Kirana / Grocery", sub: "2 sections • 10 items", icon: "i-bag", color: "#047857", theme: "emerald", layout: "table",
      shop: { name: "Apna Kirana Mart", tagline: "Fresh Ration • Fair Rates • Home Delivery", ribbon: "TODAY'S FRESH STOCK RATE LIST", phone: "98765 22334", currency: "₹", address: "Gali No. 2, Ward 5 Market", hours: "7 AM – 9:30 PM", upi: "apnakirana@ybl", footer: "Rates depend on daily mandi prices. Check bill on delivery.", qrLabel: "Scan to Pay" },
      cats: [
        { name: "Daily Staples & Grains", note: "Cleaned & packed fresh", items: [
          { name: "Chakki Fresh Atta", price: 38, mrp: 42, unit: "kg", desc: "MP sharbati wheat", tag: "BESTSELLER" },
          { name: "Basmati Rice (Full)", price: 95, mrp: 115, unit: "kg", desc: "Aged long-grain", tag: "" },
          { name: "Toor / Arhar Dal", price: 145, mrp: 165, unit: "kg", desc: "Unpolished premium", tag: "" },
          { name: "Moong Yellow Dal", price: 118, mrp: "", unit: "kg", desc: "", tag: "" },
          { name: "Crystal Sugar (Cheeni)", price: 44, mrp: "", unit: "kg", desc: "", tag: "" }
        ]},
        { name: "Oils & Essentials", note: "", items: [
          { name: "Mustard Oil (Kachi Ghani)", price: 155, mrp: 175, unit: "L", desc: "Pure cold-pressed", tag: "POPULAR" },
          { name: "Refined Sunflower Oil", price: 138, mrp: 155, unit: "L", desc: "1L pouch", tag: "OFFER" },
          { name: "Toned Fresh Milk", price: 54, mrp: "", unit: "L", desc: "Morning delivery available", tag: "" },
          { name: "Assam CTC Tea Leaf", price: 240, mrp: 280, unit: "500g", desc: "Strong aroma dust/leaf", tag: "" },
          { name: "Rock Salt / Sendha", price: 32, mrp: "", unit: "kg", desc: "", tag: "" }
        ]}
      ]
    },
    {
      id: "bakery", label: "Bakery & Sweets", sub: "2 sections • 8 items", icon: "i-cake", color: "#be185d", theme: "terracotta", layout: "cards",
      shop: { name: "Sweet Crust Bakery", tagline: "100% Eggless Cakes • Fresh Bakes Daily", ribbon: "CUSTOM BIRTHDAY CAKES IN 2 HOURS", phone: "98765 99001", currency: "₹", address: "Opposite Central Park", hours: "9 AM – 10 PM", upi: "sweetcrust@ybl", footer: "Advance booking preferred for photo & theme cakes.", qrLabel: "Order / Pay" },
      cats: [
        { name: "Celebration Cakes", note: "Pure Veg • Eggless", items: [
          { name: "Pineapple Cream Cake", price: 320, mrp: 380, unit: "500g", desc: "Soft sponge & fresh cream", tag: "VEG" },
          { name: "Black Forest Cake", price: 380, mrp: 450, unit: "500g", desc: "Dark chocolate & cherry", tag: "BESTSELLER" },
          { name: "Choco Truffle Cake", price: 480, mrp: "", unit: "500g", desc: "Rich Belgian ganache", tag: "SPECIAL" },
          { name: "Butterscotch Crunch", price: 360, mrp: "", unit: "500g", desc: "Caramel praline bits", tag: "VEG" }
        ]},
        { name: "Pastries & Mithai", note: "Fresh batch every morning", items: [
          { name: "Choco Lava Cup", price: 65, mrp: "", unit: "pc", desc: "Warm molten center", tag: "HOT" },
          { name: "Paneer Patties", price: 25, mrp: "", unit: "pc", desc: "Flaky baked puff", tag: "VEG" },
          { name: "Desi Ghee Gulab Jamun", price: 320, mrp: "", unit: "kg", desc: "Soft melt-in-mouth", tag: "POPULAR" },
          { name: "Kaju Katli", price: 920, mrp: 1050, unit: "kg", desc: "Pure cashew mithai box", tag: "OFFER" }
        ]}
      ]
    },
    {
      id: "tent", label: "Tent & Catering", sub: "2 sections • 8 items", icon: "i-tent", color: "#9a3412", theme: "saffron", layout: "table",
      shop: { name: "Shree Ganesh Tent House", tagline: "Wedding • Birthday • Jagran & Events", ribbon: "COMPLETE EVENT SETUP BOOKINGS OPEN", phone: "98765 33221", currency: "₹", address: "Near Sabzi Mandi Chowk", hours: "8 AM – 9 PM", upi: "ganeshtent@ybl", footer: "Transport charges depend on venue distance. 30% booking advance.", qrLabel: "Advance UPI" },
      cats: [
        { name: "Tent & Decoration", note: "Per day rental rates", items: [
          { name: "Waterproof Pandaal", price: 45, mrp: "", unit: "sq.ft", desc: "Strong pipe & ceiling cloth", tag: "POPULAR" },
          { name: "Wedding Stage Decor", price: 8500, mrp: 12000, unit: "setup", desc: "Flowers, sofa & backdrop", tag: "OFFER" },
          { name: "LED Gate & Entry Light", price: 3500, mrp: "", unit: "set", desc: "Warm fairy lighting", tag: "" },
          { name: "Green Carpet Roll", price: 350, mrp: "", unit: "roll", desc: "Clean event flooring", tag: "" }
        ]},
        { name: "Furniture & Catering Items", note: "Minimum order applies", items: [
          { name: "Plastic Chair (White)", price: 12, mrp: "", unit: "pc/day", desc: "Clean sturdy chairs", tag: "" },
          { name: "Cover Chair (VIP)", price: 35, mrp: 45, unit: "pc/day", desc: "With ribbon bow cover", tag: "SPECIAL" },
          { name: "Catering Table (6ft)", price: 150, mrp: "", unit: "pc/day", desc: "With pressed table frill", tag: "" },
          { name: "Gas Bhatti & Kadhai Set", price: 450, mrp: "", unit: "day", desc: "Commercial heavy duty", tag: "" }
        ]}
      ]
    },
    {
      id: "gym", label: "Gym & Fitness", sub: "2 sections • 7 items", icon: "i-dumbbell", color: "#1e3a8a", theme: "midnight", layout: "cards",
      shop: { name: "Iron Core Fitness Club", tagline: "Strength • Cardio • Weight Transformation", ribbon: "FREE 2-DAY TRIAL WORKOUT", phone: "98765 88990", currency: "₹", address: "2nd Floor, Metro Complex", hours: "5:30 AM – 10 PM", upi: "ironcoregym@ybl", footer: "Carry clean indoor shoes & towel. Fees non-refundable.", qrLabel: "Join / Pay Fees" },
      cats: [
        { name: "Membership Plans", note: "Includes locker & water", items: [
          { name: "Monthly Plan", price: 999, mrp: 1299, unit: "month", desc: "Gym + Cardio full access", tag: "POPULAR" },
          { name: "Quarterly (3 Months)", price: 2499, mrp: 3500, unit: "3 mo", desc: "Save ₹1000+ on combo", tag: "BESTSELLER" },
          { name: "Half-Yearly (6 Months)", price: 4499, mrp: 6500, unit: "6 mo", desc: "Free diet guide included", tag: "OFFER" },
          { name: "Annual Pro Pass", price: 7999, mrp: 12000, unit: "year", desc: "Best value membership", tag: "SPECIAL" }
        ]},
        { name: "Training Add-Ons", note: "", items: [
          { name: "Personal Trainer (1-on-1)", price: 4500, mrp: "", unit: "month", desc: "Custom form & progress log", tag: "HOT" },
          { name: "Custom Diet Chart", price: 499, mrp: 999, unit: "plan", desc: "Veg / Non-veg Indian meals", tag: "NEW" },
          { name: "Steam Bath Session", price: 150, mrp: "", unit: "visit", desc: "Post-workout recovery", tag: "" }
        ]}
      ]
    },
    {
      id: "coaching", label: "Coaching / Tuition", sub: "2 sections • 7 items", icon: "i-grad", color: "#0f766e", theme: "teal", layout: "classic",
      shop: { name: "Bright Path Academy", tagline: "Classes 6–12 • Maths, Science & English", ribbon: "NEW BATCHES STARTING — BOOK DEMO", phone: "98765 66778", currency: "₹", address: "Near Govt. School Road", hours: "3 PM – 8 PM (Mon–Sat)", upi: "brightpath@ybl", footer: "Small batch size (max 20 students). Fees due by 5th of every month.", qrLabel: "Pay Fees UPI" },
      cats: [
        { name: "Monthly Tuition Batches", note: "Printed notes included", items: [
          { name: "Class 6th – 8th (All Subj.)", price: 800, mrp: 1000, unit: "month", desc: "Daily homework & test support", tag: "" },
          { name: "Class 9th – 10th (Maths+Sci)", price: 1200, mrp: "", unit: "month", desc: "Board exam focus & PYQs", tag: "BESTSELLER" },
          { name: "Class 11th – 12th (Physics)", price: 1000, mrp: "", unit: "subject", desc: "Concept + numericals", tag: "" },
          { name: "Class 11th – 12th (Maths)", price: 1000, mrp: "", unit: "subject", desc: "Weekly practice sheet", tag: "" }
        ]},
        { name: "Special Courses", note: "", items: [
          { name: "Spoken English Batch", price: 999, mrp: 1500, unit: "month", desc: "Confidence & daily practice", tag: "NEW" },
          { name: "Computer Basics (DCA)", price: 1499, mrp: "", unit: "month", desc: "Word, Excel, Typing & Internet", tag: "POPULAR" },
          { name: "Board Test Series", price: 499, mrp: "", unit: "full", desc: "10 mock papers checked", tag: "OFFER" }
        ]}
      ]
    },
    {
      id: "blank", label: "Blank Custom", sub: "Start fresh", icon: "i-blank", color: "#57534e", theme: "kraft", layout: "classic",
      shop: { name: "My Shop Name", tagline: "Quality Products • Fair Prices", ribbon: "", phone: "", currency: "₹", address: "", hours: "", upi: "", footer: "Thank you for choosing us!", qrLabel: "Scan to Pay" },
      cats: [
        { name: "Main Items", note: "", items: [
          { name: "Sample Item 1", price: 100, mrp: "", unit: "pc", desc: "Tap to edit or delete", tag: "" },
          { name: "Sample Item 2", price: 250, mrp: 300, unit: "pack", desc: "Add your real price", tag: "OFFER" }
        ]}
      ]
    }
  ];

  /* ---------- HELPERS ---------- */
  const $ = (id) => document.getElementById(id);
  const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };

  function makeId(p) {
    return `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function round2(val) {
    const n = Number(val) || 0;
    const r = Math.sign(n) * Math.round((Math.abs(n) + 1e-9) * 100) / 100;
    return Math.abs(r) < 0.004 ? 0 : r;
  }

  function formatPrice(val, currency) {
    const n = round2(val);
    const isWhole = Math.abs(n - Math.round(n)) < 0.005;
    const txt = isWhole
      ? Math.round(n).toLocaleString("en-IN")
      : n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${currency || "₹"}${txt}`;
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function showToast(msg) {
    const el = $("rcToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
  }

  function hexToRgb(hex) {
    let h = String(hex || "#1c1917").replace("#", "").trim();
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const num = parseInt(h, 16);
    if (!Number.isFinite(num)) return { r: 28, g: 25, b: 23 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function isDark(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 148;
  }

  function findTheme(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  function getCanvasBaseDims(size) {
    if (size === "status") return { w: 1080, h: 1920 };
    if (size === "square") return { w: 1200, h: 1200 };
    return { w: 1240, h: 1754 }; // A4 portrait
  }

  function sanitizeHex(val, fallback) {
    return /^#[0-9a-fA-F]{6}$/.test(String(val || "")) ? String(val) : fallback;
  }

  function sanitizeDataUrl(val) {
    const s = String(val || "");
    return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : "";
  }

  function slugFile(name) {
    const s = String(name || "ratecard").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return s || "ratecard";
  }

  /* ---------- DEFAULT CARD & STATE ---------- */
  function buildCardFromTemplate(tpl) {
    const th = findTheme(tpl.theme);
    return {
      id: makeId("card"),
      updatedAt: Date.now(),
      shop: { ...tpl.shop },
      logoDataUrl: "",
      qrDataUrl: "",
      categories: tpl.cats.map((c) => ({
        id: makeId("cat"),
        name: c.name,
        note: c.note || "",
        items: c.items.map((it) => ({
          id: makeId("it"),
          name: it.name,
          price: round2(it.price),
          mrp: it.mrp !== "" && it.mrp != null ? round2(it.mrp) : "",
          unit: it.unit || "",
          desc: it.desc || "",
          tag: it.tag || ""
        }))
      })),
      design: {
        size: "a4",
        themeId: th.id,
        colors: { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink },
        layout: tpl.layout || "classic",
        font: "sans",
        headerAlign: "center",
        logoShape: "circle",
        border: "thin",
        pattern: "none",
        textScale: 100,
        padding: 48,
        rowGap: 1.0,
        quality: 1.5,
        show: {
          ribbon: true, logo: true, desc: true, mrp: true, tags: true,
          units: true, meta: true, qr: true, footer: true, catBar: true
        }
      }
    };
  }

  function normalizeCard(raw) {
    const fallback = buildCardFromTemplate(TEMPLATES[0]);
    if (!raw || typeof raw !== "object") return fallback;
    const d = raw.design || {};
    const th = findTheme(d.themeId || "kraft");
    const c = d.colors || {};
    const s = d.show || {};
    return {
      id: String(raw.id || makeId("card")),
      updatedAt: Number(raw.updatedAt) || Date.now(),
      shop: {
        name: String((raw.shop && raw.shop.name) || ""),
        tagline: String((raw.shop && raw.shop.tagline) || ""),
        ribbon: String((raw.shop && raw.shop.ribbon) || ""),
        phone: String((raw.shop && raw.shop.phone) || ""),
        currency: String((raw.shop && raw.shop.currency) || "₹"),
        address: String((raw.shop && raw.shop.address) || ""),
        hours: String((raw.shop && raw.shop.hours) || ""),
        upi: String((raw.shop && raw.shop.upi) || ""),
        footer: String((raw.shop && raw.shop.footer) || ""),
        qrLabel: String((raw.shop && raw.shop.qrLabel) || "Scan to Pay / UPI")
      },
      logoDataUrl: sanitizeDataUrl(raw.logoDataUrl),
      qrDataUrl: sanitizeDataUrl(raw.qrDataUrl),
      categories: Array.isArray(raw.categories)
        ? raw.categories.map((cat) => ({
            id: String(cat.id || makeId("cat")),
            name: String(cat.name || "Section").slice(0, 40),
            note: String(cat.note || "").slice(0, 55),
            items: Array.isArray(cat.items)
              ? cat.items.map((it) => ({
                  id: String(it.id || makeId("it")),
                  name: String(it.name || "Item").slice(0, 60),
                  price: round2(it.price),
                  mrp: it.mrp !== "" && it.mrp != null && Number(it.mrp) > 0 ? round2(it.mrp) : "",
                  unit: String(it.unit || "").slice(0, 16),
                  desc: String(it.desc || "").slice(0, 90),
                  tag: String(it.tag || "").slice(0, 16)
                }))
              : []
          }))
        : [],
      design: {
        size: ["a4", "status", "square"].includes(d.size) ? d.size : "a4",
        themeId: th.id,
        colors: {
          bg: sanitizeHex(c.bg, th.bg),
          header: sanitizeHex(c.header, th.header),
          accent: sanitizeHex(c.accent, th.accent),
          ink: sanitizeHex(c.ink, th.ink)
        },
        layout: ["classic", "twocol", "cards", "table"].includes(d.layout) ? d.layout : "classic",
        font: ["sans", "serif", "display"].includes(d.font) ? d.font : "sans",
        headerAlign: d.headerAlign === "left" ? "left" : "center",
        logoShape: ["circle", "rounded", "square"].includes(d.logoShape) ? d.logoShape : "circle",
        border: ["none", "thin", "double", "dashed", "accent"].includes(d.border) ? d.border : "thin",
        pattern: ["none", "dots", "grid", "corners"].includes(d.pattern) ? d.pattern : "none",
        textScale: Math.max(80, Math.min(125, Number(d.textScale) || 100)),
        padding: Math.max(24, Math.min(80, Number(d.padding) || 48)),
        rowGap: Math.max(0.8, Math.min(1.4, Number(d.rowGap) || 1)),
        quality: Number(d.quality) === 2 ? 2 : 1.5,
        show: {
          ribbon: s.ribbon !== false,
          logo: s.logo !== false,
          desc: s.desc !== false,
          mrp: s.mrp !== false,
          tags: s.tags !== false,
          units: s.units !== false,
          meta: s.meta !== false,
          qr: s.qr !== false,
          footer: s.footer !== false,
          catBar: s.catBar !== false
        }
      }
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) {
        const initialCard = buildCardFromTemplate(TEMPLATES[0]);
        const fresh = { activeId: initialCard.id, card: initialCard, saved: [deepClone(initialCard)] };
        localStorage.setItem(STORE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const p = JSON.parse(raw);
      const card = normalizeCard(p.card);
      const saved = Array.isArray(p.saved) ? p.saved.map(normalizeCard) : [];
      return { activeId: String(p.activeId || card.id), card, saved };
    } catch (_) {
      const initialCard = buildCardFromTemplate(TEMPLATES[0]);
      return { activeId: initialCard.id, card: initialCard, saved: [deepClone(initialCard)] };
    }
  }

  function saveStore() {
    try {
      store.card.updatedAt = Date.now();
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (_) {
      showToast("Browser storage full — remove a logo/QR or export JSON backup.");
    }
  }

  /* ---------- RUNTIME STATE ---------- */
  let store = loadStore();
  let activeTab = "edit";
  let activeLang = "en";
  let zoomMode = "fit"; // "fit" | number multiplier (0.5..1.8)
  let draftItemTag = "";
  let deferredInstallPrompt = null;
  const imgCache = new Map();
  let renderRaf = 0;

  // Android Back Button modal/tab stack
  const modalStack = [];
  let ignoreNextPop = false;

  // Distinct selectors for the Bulk Paste open button & modal submit button
  const openBulkModalBtn = document.querySelector("#panel-edit #bulkImportBtn");
  const submitBulkImportBtn = document.querySelector("#bulkModal #bulkImportBtn");

  /* ---------- IMAGE CACHE & COMPRESSION ---------- */
  function getLoadedImage(dataUrl) {
    if (!dataUrl) return null;
    const hit = imgCache.get(dataUrl);
    if (hit) return hit.ready ? hit.img : null;
    const img = new Image();
    const entry = { img, ready: false };
    imgCache.set(dataUrl, entry);
    img.onload = () => { entry.ready = true; scheduleRender(); };
    img.src = dataUrl;
    return null;
  }

  function compressUploadedImage(file, maxDim, usePng, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        if (!usePng) { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(img, 0, 0, w, h);
        const url = usePng ? c.toDataURL("image/png") : c.toDataURL("image/png");
        // For photos with large PNG size, fall back to JPEG 0.88 (QR stays PNG for sharp scan)
        const finalUrl = (!usePng && url.length > 140000) ? c.toDataURL("image/jpeg", 0.88) : url;
        cb(finalUrl);
      };
      img.onerror = () => showToast("Could not read that image file.");
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  }

  /* ---------- CANVAS POSTER RENDERING ENGINE ---------- */
  function fontStack(fontKey) {
    if (fontKey === "serif") return 'Georgia, "Times New Roman", "Noto Serif", serif';
    if (fontKey === "display") return '"Trebuchet MS", system-ui, "Segoe UI", Roboto, sans-serif';
    return 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const words = raw.split(/\s+/);
    const lines = [];
    let cur = "";
    for (let i = 0; i < words.length; i++) {
      const wd = words[i];
      const test = cur ? `${cur} ${wd}` : wd;
      if (ctx.measureText(test).width <= maxW) {
        cur = test;
      } else {
        if (cur) lines.push(cur);
        // Break ultra-long word if wider than maxW
        if (ctx.measureText(wd).width > maxW) {
          let chunk = "";
          for (const ch of wd) {
            if (ctx.measureText(chunk + ch).width <= maxW) chunk += ch;
            else { if (chunk) lines.push(chunk); chunk = ch; }
          }
          cur = chunk;
        } else {
          cur = wd;
        }
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawDottedLeader(ctx, x1, x2, y, color) {
    if (x2 - x1 < 16) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([2, 6]);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.restore();
  }

  function drawImageCover(ctx, img, x, y, w, h, shape) {
    ctx.save();
    const r = shape === "circle" ? Math.min(w, h) / 2 : shape === "rounded" ? Math.min(w, h) * 0.22 : Math.min(w, h) * 0.05;
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
    return r;
  }

  function drawPattern(ctx, W, H, pattern, ink) {
    if (pattern === "none") return;
    ctx.save();
    if (pattern === "dots") {
      ctx.fillStyle = rgba(ink, 0.075);
      const step = 30;
      for (let y = 16; y < H; y += step) {
        for (let x = 16; x < W; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === "grid") {
      ctx.strokeStyle = rgba(ink, 0.055);
      ctx.lineWidth = 1.2;
      const step = 42;
      ctx.beginPath();
      for (let x = 0; x <= W; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 0; y <= H; y += step) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFrame(ctx, W, H, pad, border, accent, ink, pattern) {
    const inset = Math.max(14, pad * 0.45);
    ctx.save();
    if (border === "thin") {
      ctx.strokeStyle = rgba(ink, 0.24);
      ctx.lineWidth = 3;
      roundRectPath(ctx, inset, inset, W - inset * 2, H - inset * 2, 16);
      ctx.stroke();
    } else if (border === "double") {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4.5;
      roundRectPath(ctx, inset, inset, W - inset * 2, H - inset * 2, 14);
      ctx.stroke();
      ctx.strokeStyle = rgba(accent, 0.55);
      ctx.lineWidth = 2;
      roundRectPath(ctx, inset + 10, inset + 10, W - (inset + 10) * 2, H - (inset + 10) * 2, 9);
      ctx.stroke();
    } else if (border === "dashed") {
      ctx.strokeStyle = rgba(accent, 0.72);
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 10]);
      roundRectPath(ctx, inset, inset, W - inset * 2, H - inset * 2, 18);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (border === "accent") {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 12;
      roundRectPath(ctx, inset, inset, W - inset * 2, H - inset * 2, 12);
      ctx.stroke();
      ctx.strokeStyle = rgba(ink, 0.16);
      ctx.lineWidth = 1.5;
      roundRectPath(ctx, inset + 13, inset + 13, W - (inset + 13) * 2, H - (inset + 13) * 2, 8);
      ctx.stroke();
    }

    if (pattern === "corners") {
      const len = 46;
      const cOff = inset + 16;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      const pts = [
        [cOff, cOff, 1, 1],
        [W - cOff, cOff, -1, 1],
        [cOff, H - cOff, 1, -1],
        [W - cOff, H - cOff, -1, -1]
      ];
      pts.forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x + dx * len, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + dy * len);
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(x + dx * 10, y + dy * 10, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
    return inset;
  }

  function tagColors(tag, accent) {
    const t = String(tag || "").toUpperCase();
    if (t === "VEG") return { bg: "#15803d", fg: "#ffffff" };
    if (t === "NON-VEG") return { bg: "#b91c1c", fg: "#ffffff" };
    if (t === "OFFER" || t === "HOT") return { bg: "#dc2626", fg: "#ffffff" };
    if (t === "NEW") return { bg: "#0284c7", fg: "#ffffff" };
    if (t === "BESTSELLER" || t === "SPECIAL") return { bg: accent, fg: isDark(accent) ? "#fffaf5" : "#1c1917" };
    return { bg: rgba(accent, 0.16), fg: accent };
  }

  function drawTagPill(ctx, tag, x, baselineY, s, accent, fontFam, draw) {
    const txt = String(tag || "").toUpperCase();
    if (!txt) return 0;
    const fSize = Math.max(11, Math.round(13 * s));
    ctx.font = `800 ${fSize}px ${fontFam}`;
    const padX = Math.round(9 * s);
    const w = ctx.measureText(txt).width + padX * 2;
    const h = Math.round(21 * s);
    if (draw) {
      const col = tagColors(txt, accent);
      ctx.save();
      ctx.fillStyle = col.bg;
      roundRectPath(ctx, x, baselineY - h + Math.round(4 * s), w, h, Math.round(6 * s));
      ctx.fill();
      ctx.fillStyle = col.fg;
      ctx.textBaseline = "middle";
      ctx.fillText(txt, x + padX, baselineY - h / 2 + Math.round(4 * s));
      ctx.restore();
    }
    return w;
  }

  function renderPoster(canvas, card, resScale) {
    const { w: W, h: H } = getCanvasBaseDims(card.design.size);
    const dpr = Math.max(1, Number(resScale) || 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const d = card.design;
    const col = d.colors;
    const sh = d.show;
    const shop = card.shop;
    const fFam = fontStack(d.font);
    const pad = d.padding;
    const inset = d.border === "none" ? 18 : Math.max(14, pad * 0.45);
    const innerPad = Math.round(pad * 0.72) + (d.border === "double" ? 16 : d.border === "accent" ? 14 : 8);
    const contentX = inset + innerPad;
    const contentW = W - (inset + innerPad) * 2;
    const baseUserScale = d.textScale / 100;
    const gapMult = d.rowGap;

    const logoImg = sh.logo ? getLoadedImage(card.logoDataUrl) : null;
    const qrImg = sh.qr ? getLoadedImage(card.qrDataUrl) : null;

    // 1. Background & Pattern
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);
    drawPattern(ctx, W, H, d.pattern, col.ink);

    // 2. Measure/Draw helpers
    function drawRibbon(y, draw) {
      const text = sh.ribbon ? String(shop.ribbon || "").trim().toUpperCase() : "";
      if (!text) return 0;
      const rh = Math.round(42 * Math.min(1.1, baseUserScale));
      if (draw) {
        ctx.save();
        ctx.fillStyle = col.accent;
        roundRectPath(ctx, contentX, y, contentW, rh, 10);
        ctx.fill();
        ctx.fillStyle = isDark(col.accent) ? "#fffaf5" : "#1c1917";
        const fSz = Math.round(18 * Math.min(1.08, baseUserScale));
        ctx.font = `900 ${fSz}px ${fFam}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        let displayTxt = text;
        while (ctx.measureText(displayTxt).width > contentW - 36 && displayTxt.length > 6) {
          displayTxt = displayTxt.slice(0, -1);
        }
        ctx.fillText(displayTxt, contentX + contentW / 2, y + rh / 2 + 1);
        ctx.restore();
      }
      return rh + 16;
    }

    function drawHeader(y, draw) {
      const hInk = isDark(col.header) ? "#fffaf5" : "#1c1917";
      const hSub = isDark(col.header) ? "rgba(255,250,245,0.8)" : "rgba(28,25,23,0.72)";
      const isLeft = d.headerAlign === "left";
      const logoSz = logoImg ? (d.size === "square" ? 96 : 112) : 0;
      const hdrPadX = 34;
      const hdrPadY = d.size === "square" ? 26 : 34;
      const textAvailW = isLeft && logoImg ? contentW - hdrPadX * 2 - logoSz - 24 : contentW - hdrPadX * 2;

      const titleRaw = (shop.name || "MY SHOP NAME").trim();
      const titleTxt = d.font === "display" ? titleRaw.toUpperCase() : titleRaw;
      const titleSz = Math.round((d.size === "square" ? 44 : 52) * Math.min(1.12, baseUserScale));
      ctx.font = `900 ${titleSz}px ${fFam}`;
      const titleLines = wrapLines(ctx, titleTxt, textAvailW).slice(0, 2);
      const titleLH = Math.round(titleSz * 1.12);

      const tagTxt = (shop.tagline || "").trim();
      const tagSz = Math.round(20 * Math.min(1.08, baseUserScale));
      ctx.font = `600 ${tagSz}px ${fFam}`;
      const tagLines = tagTxt ? wrapLines(ctx, tagTxt, textAvailW).slice(0, 2) : [];
      const tagLH = Math.round(tagSz * 1.3);

      const metaParts = [];
      if (sh.meta) {
        if (shop.phone && shop.phone.trim()) metaParts.push(`📞 ${shop.phone.trim()}`);
        if (shop.hours && shop.hours.trim()) metaParts.push(`🕒 ${shop.hours.trim()}`);
        if (shop.address && shop.address.trim()) metaParts.push(`📍 ${shop.address.trim()}`);
      }
      const metaSz = Math.round(16.5 * Math.min(1.08, baseUserScale));
      ctx.font = `700 ${metaSz}px ${fFam}`;
      const metaLines = metaParts.length ? wrapLines(ctx, metaParts.join("   •   "), contentW - hdrPadX * 2).slice(0, 2) : [];
      const metaLH = Math.round(metaSz * 1.38);

      let textH = titleLines.length * titleLH;
      if (tagLines.length) textH += 8 + tagLines.length * tagLH;
      const topRowH = isLeft ? Math.max(textH, logoSz) : ((logoImg ? logoSz + 16 : 0) + textH);
      const totalH = hdrPadY * 2 + topRowH + (metaLines.length ? 16 + metaLines.length * metaLH : 0);

      if (draw) {
        ctx.save();
        ctx.fillStyle = col.header;
        roundRectPath(ctx, contentX, y, contentW, totalH, 18);
        ctx.fill();

        // Thin accent bar along bottom edge of header
        ctx.fillStyle = col.accent;
        ctx.fillRect(contentX + 26, y + totalH - 6, contentW - 52, 6);

        let curY = y + hdrPadY;
        let tx = contentX + contentW / 2;

        if (isLeft) {
          if (logoImg) {
            const ly = curY + Math.max(0, (topRowH - logoSz) / 2);
            const lr = drawImageCover(ctx, logoImg, contentX + hdrPadX, ly, logoSz, logoSz, d.logoShape);
            ctx.strokeStyle = col.accent;
            ctx.lineWidth = 4;
            roundRectPath(ctx, contentX + hdrPadX, ly, logoSz, logoSz, lr);
            ctx.stroke();
            tx = contentX + hdrPadX + logoSz + 24;
          } else {
            tx = contentX + hdrPadX;
          }
          curY = y + hdrPadY + Math.max(0, (topRowH - textH) / 2);
          ctx.textAlign = "left";
        } else {
          if (logoImg) {
            const lx = contentX + (contentW - logoSz) / 2;
            const lr = drawImageCover(ctx, logoImg, lx, curY, logoSz, logoSz, d.logoShape);
            ctx.strokeStyle = col.accent;
            ctx.lineWidth = 4;
            roundRectPath(ctx, lx, curY, logoSz, logoSz, lr);
            ctx.stroke();
            curY += logoSz + 16;
          }
          ctx.textAlign = "center";
        }

        ctx.textBaseline = "top";
        ctx.fillStyle = hInk;
        ctx.font = `900 ${titleSz}px ${fFam}`;
        titleLines.forEach((ln) => { ctx.fillText(ln, tx, curY); curY += titleLH; });

        if (tagLines.length) {
          curY += 8;
          ctx.fillStyle = hSub;
          ctx.font = `600 ${tagSz}px ${fFam}`;
          tagLines.forEach((ln) => { ctx.fillText(ln, tx, curY); curY += tagLH; });
        }

        if (metaLines.length) {
          let my = y + hdrPadY + topRowH + 16;
          ctx.strokeStyle = isDark(col.header) ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.12)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(contentX + hdrPadX, my - 8);
          ctx.lineTo(contentX + contentW - hdrPadX, my - 8);
          ctx.stroke();

          ctx.textAlign = "center";
          ctx.fillStyle = isDark(col.header) ? "#fef3c7" : col.accent;
          ctx.font = `700 ${metaSz}px ${fFam}`;
          metaLines.forEach((ln) => { ctx.fillText(ln, contentX + contentW / 2, my); my += metaLH; });
        }
        ctx.restore();
      }
      return totalH;
    }

    function measureOrDrawFooter(yBottom, draw) {
      const hasQr = sh.qr && Boolean(qrImg);
      const hasUpi = sh.qr && Boolean(shop.upi && shop.upi.trim());
      const hasFooterTxt = sh.footer && Boolean(shop.footer && shop.footer.trim());
      if (!hasQr && !hasUpi && !hasFooterTxt) return 0;

      const qrBoxSz = hasQr ? (d.size === "square" ? 114 : 132) : 0;
      const qrCapH = hasQr ? 24 : 0;
      const leftAvailW = hasQr ? contentW - qrBoxSz - 36 : contentW - 8;

      const footSz = 16;
      ctx.font = `600 ${footSz}px ${fFam}`;
      const footLines = hasFooterTxt ? wrapLines(ctx, shop.footer.trim(), leftAvailW).slice(0, 3) : [];
      const leftH = (hasUpi ? 40 : 0) + (footLines.length ? footLines.length * 22 + 4 : 0);
      const rightH = hasQr ? qrBoxSz + qrCapH + 10 : 0;
      const innerH = Math.max(leftH, rightH, 36);
      const totalH = 20 + innerH;

      if (draw) {
        const topY = yBottom - totalH;
        ctx.save();
        ctx.strokeStyle = rgba(col.ink, 0.16);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(contentX, topY);
        ctx.lineTo(contentX + contentW, topY);
        ctx.stroke();

        const cy = topY + 18 + (innerH - leftH) / 2;
        let ly = cy;
        ctx.textBaseline = "top";
        ctx.textAlign = hasQr ? "left" : "center";
        const tx = hasQr ? contentX : contentX + contentW / 2;

        if (hasUpi) {
          const upiTxt = `UPI: ${shop.upi.trim()}`;
          ctx.font = `800 17px ${fFam}`;
          const uw = ctx.measureText(upiTxt).width + 26;
          const ux = hasQr ? contentX : contentX + (contentW - uw) / 2;
          ctx.fillStyle = rgba(col.accent, 0.13);
          ctx.strokeStyle = rgba(col.accent, 0.45);
          ctx.lineWidth = 1.6;
          roundRectPath(ctx, ux, ly, uw, 32, 999);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = col.ink;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(upiTxt, ux + uw / 2, ly + 17);
          ly += 42;
          ctx.textAlign = hasQr ? "left" : "center";
          ctx.textBaseline = "top";
        }

        if (footLines.length) {
          ctx.fillStyle = rgba(col.ink, 0.72);
          ctx.font = `600 ${footSz}px ${fFam}`;
          footLines.forEach((ln) => { ctx.fillText(ln, tx, ly); ly += 22; });
        }

        if (hasQr) {
          const qx = contentX + contentW - qrBoxSz - 8;
          const qy = topY + 16;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = rgba(col.ink, 0.22);
          ctx.lineWidth = 2;
          roundRectPath(ctx, qx - 6, qy - 6, qrBoxSz + 12, qrBoxSz + 12, 12);
          ctx.fill();
          ctx.stroke();
          ctx.drawImage(qrImg, qx, qy, qrBoxSz, qrBoxSz);

          ctx.fillStyle = col.accent;
          ctx.font = `800 13px ${fFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText((shop.qrLabel || "Scan to Pay").slice(0, 26), qx + qrBoxSz / 2, qy + qrBoxSz + 11);
        }
        ctx.restore();
      }
      return totalH;
    }

    function drawCatHeader(ctx2, cat, x, y, w, s, draw) {
      const hSz = Math.round(23 * s);
      const subSz = Math.round(14 * s);
      const barH = Math.round(sh.catBar ? 42 * s : 34 * s);
      const hasNote = Boolean(cat.note && cat.note.trim());
      if (draw) {
        ctx2.save();
        if (sh.catBar) {
          ctx2.fillStyle = col.accent;
          roundRectPath(ctx2, x, y, w, barH, Math.round(9 * s));
          ctx2.fill();
          ctx2.fillStyle = isDark(col.accent) ? "#fffaf5" : "#1c1917";
          ctx2.font = `900 ${hSz}px ${fFam}`;
          ctx2.textBaseline = "middle";
          ctx2.textAlign = "left";
          const title = (cat.name || "Section").toUpperCase();
          ctx2.fillText(title, x + Math.round(15 * s), y + barH / 2 + 1);
          if (hasNote) {
            ctx2.font = `600 ${subSz}px ${fFam}`;
            ctx2.textAlign = "right";
            ctx2.globalAlpha = 0.9;
            ctx2.fillText(cat.note.trim().slice(0, 32), x + w - Math.round(14 * s), y + barH / 2 + 1);
          }
        } else {
          ctx2.fillStyle = col.accent;
          ctx2.font = `900 ${hSz}px ${fFam}`;
          ctx2.textBaseline = "top";
          ctx2.textAlign = "left";
          ctx2.fillText((cat.name || "Section").toUpperCase(), x, y + Math.round(4 * s));
          ctx2.strokeStyle = col.accent;
          ctx2.lineWidth = Math.max(2, 3 * s);
          ctx2.beginPath();
          ctx2.moveTo(x, y + barH - 2);
          ctx2.lineTo(x + w, y + barH - 2);
          ctx2.stroke();
        }
        ctx2.restore();
      }
      return barH + Math.round(10 * s);
    }

    function renderClassicCatItems(ctx2, items, x, y, w, s, draw) {
      let cy = y;
      const nmSz = Math.round(21 * s);
      const prSz = Math.round(22 * s);
      const mrpSz = Math.round(14 * s);
      const dsSz = Math.round(14.5 * s);
      const unitSz = Math.round(13.5 * s);
      const rowPad = Math.round(11 * s * gapMult);

      items.forEach((it, idx) => {
        const prTxt = formatPrice(it.price, shop.currency);
        ctx2.font = `900 ${prSz}px ${fFam}`;
        const prW = ctx2.measureText(prTxt).width;
        const unitTxt = sh.units && it.unit ? ` / ${it.unit}` : "";
        ctx2.font = `600 ${unitSz}px ${fFam}`;
        const unitW = unitTxt ? ctx2.measureText(unitTxt).width : 0;
        const mrpTxt = sh.mrp && it.mrp ? formatPrice(it.mrp, shop.currency) : "";
        ctx2.font = `600 ${mrpSz}px ${fFam}`;
        const mrpW = mrpTxt ? ctx2.measureText(mrpTxt).width + 10 : 0;
        const rightReserve = prW + unitW + mrpW + 24;

        const tagW = sh.tags && it.tag ? drawTagPill(ctx2, it.tag, 0, 0, s, col.accent, fFam, false) + 10 : 0;
        ctx2.font = `800 ${nmSz}px ${fFam}`;
        const nameMax = Math.max(80, w - rightReserve - tagW);
        const nameLines = wrapLines(ctx2, it.name, nameMax).slice(0, 2);
        const nameLH = Math.round(nmSz * 1.2);

        const descLines = sh.desc && it.desc ? wrapLines(ctx2, it.desc, Math.max(100, w - rightReserve * 0.65)).slice(0, 2) : [];
        const descLH = Math.round(dsSz * 1.26);

        const itemH = nameLines.length * nameLH + (descLines.length ? descLines.length * descLH + Math.round(3 * s) : 0);

        if (draw) {
          ctx2.save();
          ctx2.textBaseline = "top";
          ctx2.textAlign = "left";
          ctx2.fillStyle = col.ink;
          ctx2.font = `800 ${nmSz}px ${fFam}`;
          nameLines.forEach((ln, li) => ctx2.fillText(ln, x + 4, cy + li * nameLH));

          const firstLineW = ctx2.measureText(nameLines[0] || "").width;
          if (sh.tags && it.tag) {
            drawTagPill(ctx2, it.tag, x + 4 + firstLineW + 10, cy + Math.round(nmSz * 0.9), s, col.accent, fFam, true);
          }

          // Right-aligned price cluster
          let rx = x + w - 4;
          ctx2.textAlign = "right";
          if (unitTxt) {
            ctx2.fillStyle = rgba(col.ink, 0.6);
            ctx2.font = `600 ${unitSz}px ${fFam}`;
            ctx2.fillText(unitTxt, rx, cy + Math.round((prSz - unitSz) * 0.72));
            rx -= unitW;
          }
          ctx2.fillStyle = col.accent;
          ctx2.font = `900 ${prSz}px ${fFam}`;
          ctx2.fillText(prTxt, rx, cy - 1);
          rx -= prW;

          if (mrpTxt) {
            rx -= 10;
            ctx2.fillStyle = rgba(col.ink, 0.45);
            ctx2.font = `600 ${mrpSz}px ${fFam}`;
            ctx2.fillText(mrpTxt, rx, cy + Math.round((prSz - mrpSz) * 0.66));
            const ly = cy + Math.round(prSz * 0.56);
            ctx2.strokeStyle = rgba(col.ink, 0.48);
            ctx2.lineWidth = 1.6;
            ctx2.beginPath();
            ctx2.moveTo(rx - ctx2.measureText(mrpTxt).width - 2, ly);
            ctx2.lineTo(rx + 2, ly);
            ctx2.stroke();
            rx -= ctx2.measureText(mrpTxt).width + 6;
          }

          // Dotted leader line between name+tag and price
          const leadStart = x + 4 + firstLineW + (sh.tags && it.tag ? tagW + 6 : 14);
          const leadEnd = rx - 14;
          drawDottedLeader(ctx2, leadStart, leadEnd, cy + Math.round(nmSz * 0.72), rgba(col.ink, 0.24));

          if (descLines.length) {
            ctx2.textAlign = "left";
            ctx2.fillStyle = rgba(col.ink, 0.64);
            ctx2.font = `500 ${dsSz}px ${fFam}`;
            let dy = cy + nameLines.length * nameLH + Math.round(3 * s);
            descLines.forEach((ln) => { ctx2.fillText(ln, x + 4, dy); dy += descLH; });
          }

          if (idx < items.length - 1) {
            ctx2.strokeStyle = rgba(col.ink, 0.1);
            ctx2.lineWidth = 1.2;
            ctx2.beginPath();
            ctx2.moveTo(x + 4, cy + itemH + Math.round(rowPad * 0.55));
            ctx2.lineTo(x + w - 4, cy + itemH + Math.round(rowPad * 0.55));
            ctx2.stroke();
          }
          ctx2.restore();
        }
        cy += itemH + (idx < items.length - 1 ? rowPad : Math.round(6 * s));
      });
      return cy - y;
    }

    function renderCardsCatItems(ctx2, items, x, y, w, s, draw) {
      const cols = 2;
      const gX = Math.round(14 * s);
      const gY = Math.round(13 * s * gapMult);
      const cardW = (w - gX * (cols - 1)) / cols;
      const padC = Math.round(14 * s);
      const nmSz = Math.round(19 * s);
      const prSz = Math.round(21 * s);
      const mrpSz = Math.round(13 * s);
      const dsSz = Math.round(13.5 * s);
      const unitSz = Math.round(12.5 * s);
      let cy = y;

      for (let i = 0; i < items.length; i += cols) {
        const pair = items.slice(i, i + cols);
        let rowH = 0;
        const meta = pair.map((it) => {
          ctx2.font = `800 ${nmSz}px ${fFam}`;
          const nameLines = wrapLines(ctx2, it.name, cardW - padC * 2).slice(0, 2);
          ctx2.font = `500 ${dsSz}px ${fFam}`;
          const descLines = sh.desc && it.desc ? wrapLines(ctx2, it.desc, cardW - padC * 2).slice(0, 2) : [];
          const hasTag = sh.tags && Boolean(it.tag);
          const h = padC * 2 + (hasTag ? Math.round(22 * s) : 0) + nameLines.length * Math.round(nmSz * 1.18) + (descLines.length ? descLines.length * Math.round(dsSz * 1.24) + 4 : 0) + Math.round(32 * s);
          if (h > rowH) rowH = h;
          return { it, nameLines, descLines, hasTag };
        });

        if (draw) {
          meta.forEach((m, ci) => {
            const cx = x + ci * (cardW + gX);
            ctx2.save();
            ctx2.fillStyle = isDark(col.bg) ? rgba("#ffffff", 0.06) : "#ffffff";
            ctx2.strokeStyle = rgba(col.accent, 0.28);
            ctx2.lineWidth = 1.8;
            roundRectPath(ctx2, cx, cy, cardW, rowH, Math.round(12 * s));
            ctx2.fill();
            ctx2.stroke();

            let iy = cy + padC;
            if (m.hasTag) {
              drawTagPill(ctx2, m.it.tag, cx + padC, iy + Math.round(15 * s), s * 0.9, col.accent, fFam, true);
              iy += Math.round(22 * s);
            }
            ctx2.textAlign = "left";
            ctx2.textBaseline = "top";
            ctx2.fillStyle = col.ink;
            ctx2.font = `800 ${nmSz}px ${fFam}`;
            m.nameLines.forEach((ln) => { ctx2.fillText(ln, cx + padC, iy); iy += Math.round(nmSz * 1.18); });

            if (m.descLines.length) {
              iy += 3;
              ctx2.fillStyle = rgba(col.ink, 0.65);
              ctx2.font = `500 ${dsSz}px ${fFam}`;
              m.descLines.forEach((ln) => { ctx2.fillText(ln, cx + padC, iy); iy += Math.round(dsSz * 1.24); });
            }

            // Bottom price bar
            const py = cy + rowH - padC - Math.round(prSz * 1.0);
            ctx2.fillStyle = col.accent;
            ctx2.font = `900 ${prSz}px ${fFam}`;
            const prTxt = formatPrice(m.it.price, shop.currency);
            ctx2.fillText(prTxt, cx + padC, py);
            let px = cx + padC + ctx2.measureText(prTxt).width;
            if (sh.units && m.it.unit) {
              ctx2.fillStyle = rgba(col.ink, 0.58);
              ctx2.font = `600 ${unitSz}px ${fFam}`;
              ctx2.fillText(` / ${m.it.unit}`, px, py + Math.round((prSz - unitSz) * 0.72));
              px += ctx2.measureText(` / ${m.it.unit}`).width;
            }
            if (sh.mrp && m.it.mrp) {
              const mrpTxt = formatPrice(m.it.mrp, shop.currency);
              ctx2.textAlign = "right";
              ctx2.fillStyle = rgba(col.ink, 0.44);
              ctx2.font = `600 ${mrpSz}px ${fFam}`;
              ctx2.fillText(mrpTxt, cx + cardW - padC, py + Math.round((prSz - mrpSz) * 0.66));
              const mw = ctx2.measureText(mrpTxt).width;
              const ly = py + Math.round(prSz * 0.54);
              ctx2.strokeStyle = rgba(col.ink, 0.48);
              ctx2.lineWidth = 1.5;
              ctx2.beginPath();
              ctx2.moveTo(cx + cardW - padC - mw - 2, ly);
              ctx2.lineTo(cx + cardW - padC + 2, ly);
              ctx2.stroke();
            }
            ctx2.restore();
          });
        }
        cy += rowH + (i + cols < items.length ? gY : Math.round(6 * s));
      }
      return cy - y;
    }

    function renderTableCatItems(ctx2, items, x, y, w, s, draw) {
      let cy = y;
      const headH = Math.round(30 * s);
      const nmSz = Math.round(19 * s);
      const prSz = Math.round(20 * s);
      const mrpSz = Math.round(13 * s);
      const dsSz = Math.round(13.5 * s);
      const unitSz = Math.round(13 * s);
      const padV = Math.round(10 * s * gapMult);

      if (draw) {
        ctx2.save();
        ctx2.fillStyle = rgba(col.ink, 0.08);
        ctx2.fillRect(x, cy, w, headH);
        ctx2.fillStyle = rgba(col.ink, 0.7);
        ctx2.font = `800 ${Math.round(12.5 * s)}px ${fFam}`;
        ctx2.textBaseline = "middle";
        ctx2.textAlign = "left";
        ctx2.fillText("ITEM / SERVICE", x + 12, cy + headH / 2 + 1);
        ctx2.textAlign = "right";
        ctx2.fillText("RATE", x + w - 12, cy + headH / 2 + 1);
        ctx2.restore();
      }
      cy += headH;

      items.forEach((it, idx) => {
        const rightW = Math.round(190 * s);
        ctx2.font = `800 ${nmSz}px ${fFam}`;
        const tagW = sh.tags && it.tag ? drawTagPill(ctx2, it.tag, 0, 0, s * 0.9, col.accent, fFam, false) + 8 : 0;
        const nameLines = wrapLines(ctx2, it.name, Math.max(80, w - rightW - tagW - 24)).slice(0, 2);
        const descLines = sh.desc && it.desc ? wrapLines(ctx2, it.desc, Math.max(80, w - rightW - 24)).slice(0, 2) : [];
        const innerH = nameLines.length * Math.round(nmSz * 1.18) + (descLines.length ? descLines.length * Math.round(dsSz * 1.24) + 3 : 0);
        const rowH = innerH + padV * 2;

        if (draw) {
          ctx2.save();
          if (idx % 2 === 1) {
            ctx2.fillStyle = isDark(col.bg) ? rgba("#ffffff", 0.045) : rgba(col.ink, 0.035);
            ctx2.fillRect(x, cy, w, rowH);
          }
          ctx2.strokeStyle = rgba(col.ink, 0.12);
          ctx2.lineWidth = 1;
          ctx2.beginPath(); ctx2.moveTo(x, cy + rowH); ctx2.lineTo(x + w, cy + rowH); ctx2.stroke();

          ctx2.textBaseline = "top";
          ctx2.textAlign = "left";
          ctx2.fillStyle = col.ink;
          ctx2.font = `800 ${nmSz}px ${fFam}`;
          let iy = cy + padV;
          nameLines.forEach((ln) => { ctx2.fillText(ln, x + 12, iy); iy += Math.round(nmSz * 1.18); });
          if (sh.tags && it.tag) {
            const fw = ctx2.measureText(nameLines[0] || "").width;
            drawTagPill(ctx2, it.tag, x + 12 + fw + 8, cy + padV + Math.round(nmSz * 0.85), s * 0.9, col.accent, fFam, true);
          }
          if (descLines.length) {
            ctx2.fillStyle = rgba(col.ink, 0.62);
            ctx2.font = `500 ${dsSz}px ${fFam}`;
            descLines.forEach((ln) => { ctx2.fillText(ln, x + 12, iy + 2); iy += Math.round(dsSz * 1.24); });
          }

          let rx = x + w - 12;
          const py = cy + Math.round((rowH - prSz) / 2) - 1;
          ctx2.textAlign = "right";
          if (sh.units && it.unit) {
            ctx2.fillStyle = rgba(col.ink, 0.6);
            ctx2.font = `600 ${unitSz}px ${fFam}`;
            const ut = ` / ${it.unit}`;
            ctx2.fillText(ut, rx, py + Math.round((prSz - unitSz) * 0.72));
            rx -= ctx2.measureText(ut).width;
          }
          ctx2.fillStyle = col.accent;
          ctx2.font = `900 ${prSz}px ${fFam}`;
          const pt = formatPrice(it.price, shop.currency);
          ctx2.fillText(pt, rx, py);
          rx -= ctx2.measureText(pt).width;
          if (sh.mrp && it.mrp) {
            rx -= 10;
            const mt = formatPrice(it.mrp, shop.currency);
            ctx2.fillStyle = rgba(col.ink, 0.45);
            ctx2.font = `600 ${mrpSz}px ${fFam}`;
            ctx2.fillText(mt, rx, py + Math.round((prSz - mrpSz) * 0.66));
            const mw = ctx2.measureText(mt).width;
            ctx2.strokeStyle = rgba(col.ink, 0.48);
            ctx2.lineWidth = 1.4;
            ctx2.beginPath(); ctx2.moveTo(rx - mw - 2, py + Math.round(prSz * 0.56)); ctx2.lineTo(rx + 2, py + Math.round(prSz * 0.56)); ctx2.stroke();
          }
          ctx2.restore();
        }
        cy += rowH;
      });
      return cy - y;
    }

    function measureOrDrawBody(startY, s, draw) {
      const cats = card.categories.filter((c) => c.items.length > 0 || c.name.trim());
      if (!cats.length) {
        if (draw) {
          ctx.save();
          ctx.fillStyle = rgba(col.ink, 0.45);
          ctx.font = `700 ${Math.round(24 * s)}px ${fFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText("Add items in Edit tab to build your Rate Card", contentX + contentW / 2, startY + 60);
          ctx.restore();
        }
        return 120;
      }

      const catGap = Math.round(22 * s * gapMult);

      if (d.layout === "twocol") {
        const colGap = Math.round(28 * s);
        const colW = (contentW - colGap) / 2;
        const colY = [startY, startY];
        cats.forEach((cat) => {
          const ci = colY[0] <= colY[1] ? 0 : 1;
          const x = contentX + ci * (colW + colGap);
          colY[ci] += drawCatHeader(ctx, cat, x, colY[ci], colW, s * 0.92, draw);
          colY[ci] += renderClassicCatItems(ctx, cat.items, x, colY[ci], colW, s * 0.92, draw);
          colY[ci] += catGap;
        });
        return Math.max(colY[0], colY[1]) - startY - catGap;
      }

      let cy = startY;
      cats.forEach((cat, idx) => {
        cy += drawCatHeader(ctx, cat, contentX, cy, contentW, s, draw);
        if (d.layout === "cards") cy += renderCardsCatItems(ctx, cat.items, contentX, cy, contentW, s, draw);
        else if (d.layout === "table") cy += renderTableCatItems(ctx, cat.items, contentX, cy, contentW, s, draw);
        else cy += renderClassicCatItems(ctx, cat.items, contentX, cy, contentW, s, draw);
        if (idx < cats.length - 1) cy += catGap;
      });
      return cy - startY;
    }

    // 3. Measure chrome heights
    let yCursor = inset + innerPad;
    const ribbonH = drawRibbon(yCursor, false);
    const headerH = drawHeader(yCursor + ribbonH, false);
    const bodyStartY = yCursor + ribbonH + headerH + 26;
    const footerH = measureOrDrawFooter(H - inset - innerPad, false);
    const bodyMaxH = Math.max(120, H - inset - innerPad - (footerH ? footerH + 18 : 0) - bodyStartY);

    // 4. Auto-fit text scale so items never clip off the bottom!
    let fitScale = baseUserScale;
    let bodyH = measureOrDrawBody(bodyStartY, fitScale, false);
    for (let pass = 0; pass < 16 && bodyH > bodyMaxH && fitScale > 0.42; pass++) {
      fitScale = Math.max(0.42, fitScale * 0.91);
      bodyH = measureOrDrawBody(bodyStartY, fitScale, false);
    }

    // 5. Paint chrome + body + footer + outer frame
    drawFrame(ctx, W, H, pad, d.border, col.accent, col.ink, d.pattern);
    drawRibbon(yCursor, true);
    drawHeader(yCursor + ribbonH, true);
    measureOrDrawBody(bodyStartY, fitScale, true);
    measureOrDrawFooter(H - inset - innerPad, true);
  }

  function scheduleRender() {
    if (renderRaf) cancelAnimationFrame(renderRaf);
    renderRaf = requestAnimationFrame(() => {
      renderRaf = 0;
      const canvas = $("posterCanvas");
      if (!canvas) return;
      renderPoster(canvas, store.card, Math.min(1.5, store.card.design.quality || 1.5));
      applyStageZoom();
    });
  }

  function applyStageZoom() {
    const frame = $("canvasFrame");
    const scroller = $("stageScroll");
    if (!frame || !scroller) return;
    const dims = getCanvasBaseDims(store.card.design.size);
    const aspect = dims.w / dims.h;

    const availW = Math.max(220, scroller.clientWidth - 28);
    const availH = Math.max(260, scroller.clientHeight - 40);
    let fitW = Math.min(availW, 640);
    if (window.innerWidth >= 960 && fitW / aspect > availH) {
      fitW = Math.max(220, Math.floor(availH * aspect));
    }

    const finalW = zoomMode === "fit" ? fitW : Math.round(Math.max(180, Math.min(980, fitW * zoomMode)));
    frame.style.width = `${finalW}px`;
    $("zoomLbl").textContent = zoomMode === "fit" ? "Fit" : `${Math.round(zoomMode * 100)}%`;
  }

  /* ---------- UI SYNC & RENDERING ---------- */
  function countTotalItems() {
    return store.card.categories.reduce((s, c) => s + c.items.length, 0);
  }

  function renderTemplatesGrid() {
    $("tplGrid").innerHTML = TEMPLATES.map((t) => `
      <button type="button" class="tpl-card" data-tpl="${escHtml(t.id)}">
        <div class="tpl-icon" style="background:${t.color};">
          <svg class="ico sm" viewBox="0 0 24 24"><use href="#${t.icon}"/></svg>
        </div>
        <div style="min-width:0;">
          <strong>${escHtml(t.label)}</strong>
          <small>${escHtml(t.sub)}</small>
        </div>
      </button>
    `).join("");
  }

  function renderThemesGrid() {
    const active = store.card.design.themeId;
    $("themeGrid").innerHTML = THEMES.map((t) => `
      <button type="button" class="theme-card${active === t.id ? " active" : ""}" data-theme-id="${escHtml(t.id)}">
        <div class="theme-swatch-bar">
          <span style="background:${t.bg};"></span>
          <span style="background:${t.header};"></span>
          <span style="background:${t.accent};"></span>
          <span style="background:${t.ink};"></span>
        </div>
        <strong>${escHtml(t.name)}</strong>
      </button>
    `).join("");
  }

  function syncShopForm() {
    const s = store.card.shop;
    if (document.activeElement !== $("shopName")) $("shopName").value = s.name || "";
    if (document.activeElement !== $("shopTagline")) $("shopTagline").value = s.tagline || "";
    if (document.activeElement !== $("shopRibbon")) $("shopRibbon").value = s.ribbon || "";
    if (document.activeElement !== $("shopPhone")) $("shopPhone").value = s.phone || "";
    $("shopCurrency").value = s.currency || "₹";
    if (document.activeElement !== $("shopAddress")) $("shopAddress").value = s.address || "";
    if (document.activeElement !== $("shopHours")) $("shopHours").value = s.hours || "";
    if (document.activeElement !== $("shopUpi")) $("shopUpi").value = s.upi || "";
    if (document.activeElement !== $("shopFooter")) $("shopFooter").value = s.footer || "";
    if (document.activeElement !== $("qrLabel")) $("qrLabel").value = s.qrLabel || "";

    // Logo & QR thumbnails
    if (store.card.logoDataUrl) {
      $("logoThumb").innerHTML = `<img src="${store.card.logoDataUrl}" alt="Shop logo" />`;
      $("logoClearBtn").style.display = "inline-flex";
    } else {
      $("logoThumb").innerHTML = `<svg class="ico sm" viewBox="0 0 24 24"><use href="#i-img"/></svg>`;
      $("logoClearBtn").style.display = "none";
    }
    if (store.card.qrDataUrl) {
      $("qrThumb").innerHTML = `<img src="${store.card.qrDataUrl}" alt="QR code" />`;
      $("qrClearBtn").style.display = "inline-flex";
    } else {
      $("qrThumb").innerHTML = `<svg class="ico sm" viewBox="0 0 24 24"><use href="#i-qr"/></svg>`;
      $("qrClearBtn").style.display = "none";
    }
  }

  function syncDesignControls() {
    const d = store.card.design;
    document.querySelectorAll("#designSizeGroup [data-size]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-size") === d.size));
    document.querySelectorAll("#stageSizeGroup [data-stage-size]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-stage-size") === d.size));
    renderThemesGrid();
    $("clrBg").value = d.colors.bg;
    $("clrHeader").value = d.colors.header;
    $("clrAccent").value = d.colors.accent;
    $("clrInk").value = d.colors.ink;
    document.querySelectorAll("#layoutGrid [data-layout]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-layout") === d.layout));
    document.querySelectorAll("#fontGroup [data-font]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-font") === d.font));
    document.querySelectorAll("#alignGroup [data-align]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-align") === d.headerAlign));
    document.querySelectorAll("#logoShapeGroup [data-logoshape]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-logoshape") === d.logoShape));
    document.querySelectorAll("#borderGroup [data-border]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-border") === d.border));
    document.querySelectorAll("#patternGroup [data-pattern]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-pattern") === d.pattern));
    document.querySelectorAll("#qualityGroup [data-quality]").forEach((b) => b.classList.toggle("active", Number(b.getAttribute("data-quality")) === d.quality));

    $("rngScale").value = String(d.textScale); $("lblScaleVal").textContent = `${d.textScale}%`;
    $("rngPad").value = String(d.padding); $("lblPadVal").textContent = `${d.padding}px`;
    $("rngGap").value = String(d.rowGap); $("lblGapVal").textContent = `${Number(d.rowGap).toFixed(1)}x`;

    const s = d.show;
    $("togRibbon").checked = s.ribbon; $("togLogo").checked = s.logo; $("togDesc").checked = s.desc;
    $("togMrp").checked = s.mrp; $("togTags").checked = s.tags; $("togUnits").checked = s.units;
    $("togMeta").checked = s.meta; $("togQr").checked = s.qr; $("togFooter").checked = s.footer;
    $("togCatBar").checked = s.catBar;
  }

  function renderCategoriesList() {
    const total = countTotalItems();
    $("totalItemBadge").textContent = `${total} Item${total === 1 ? "" : "s"}`;
    const wrap = $("catList");
    const cats = store.card.categories;
    if (!cats.length) {
      wrap.innerHTML = `<div class="empty-mini">No sections yet. Tap <strong>+ Add Section</strong> or pick a template above.</div>`;
      return;
    }

    const cur = store.card.shop.currency || "₹";
    wrap.innerHTML = cats.map((cat, ci) => {
      const itemsHtml = cat.items.length
        ? cat.items.map((it, ii) => {
            const tagCls = it.tag === "VEG" ? " veg" : it.tag === "NON-VEG" ? " nonveg" : "";
            return `
              <div class="item-row" data-cat-id="${escHtml(cat.id)}" data-item-id="${escHtml(it.id)}">
                <div class="item-main" data-act="edit-item">
                  <div class="item-name-line">
                    <strong>${escHtml(it.name)}</strong>
                    ${it.tag ? `<span class="item-tag-chip${tagCls}">${escHtml(it.tag)}</span>` : ""}
                  </div>
                  ${it.desc ? `<span class="item-desc-txt">${escHtml(it.desc)}</span>` : ""}
                </div>
                <div class="item-price-col">
                  <strong>${escHtml(formatPrice(it.price, cur))}</strong>
                  ${it.mrp ? `<s>${escHtml(formatPrice(it.mrp, cur))}</s>` : ""}
                  ${it.unit ? `<small>/ ${escHtml(it.unit)}</small>` : ""}
                </div>
                <div class="item-btns">
                  <button type="button" class="btn btn-icon xs" data-act="it-up" ${ii === 0 ? "disabled" : ""} aria-label="Move item up"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-up"/></svg></button>
                  <button type="button" class="btn btn-icon xs" data-act="it-down" ${ii === cat.items.length - 1 ? "disabled" : ""} aria-label="Move item down"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-down"/></svg></button>
                  <button type="button" class="btn btn-icon xs" data-act="it-dup" title="Duplicate" aria-label="Duplicate item"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-copy"/></svg></button>
                </div>
              </div>
            `;
          }).join("")
        : `<div class="empty-mini" style="padding:12px;">No items in this section yet.</div>`;

      return `
        <div class="cat-block" data-cat-id="${escHtml(cat.id)}">
          <div class="cat-head">
            <div class="cat-title-wrap">
              <strong>${escHtml(cat.name)}</strong>
              <span class="cat-count">${cat.items.length}</span>
            </div>
            <div class="cat-head-btns">
              <button type="button" class="btn btn-icon xs" data-act="cat-up" ${ci === 0 ? "disabled" : ""} aria-label="Move section up"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-up"/></svg></button>
              <button type="button" class="btn btn-icon xs" data-act="cat-down" ${ci === cats.length - 1 ? "disabled" : ""} aria-label="Move section down"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-down"/></svg></button>
              <button type="button" class="btn btn-icon xs" data-act="cat-edit" aria-label="Rename section"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-edit"/></svg></button>
              <button type="button" class="btn btn-danger btn-icon xs" data-act="cat-del" aria-label="Delete section"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-trash"/></svg></button>
            </div>
          </div>
          <div class="item-rows">${itemsHtml}</div>
          <button type="button" class="cat-foot-add" data-act="add-item">
            <svg class="ico xs" viewBox="0 0 24 24"><use href="#i-plus"/></svg> Add Item to ${escHtml(cat.name)}
          </button>
        </div>
      `;
    }).join("");
  }

  function renderSavedGrid() {
    const wrap = $("savedGrid");
    if (!store.saved.length) {
      wrap.innerHTML = `<div class="empty-mini">No saved shop cards yet. Click <strong>Preview → Save Current Design</strong> to store your first card.</div>`;
      return;
    }

    wrap.innerHTML = store.saved.map((c) => {
      const cnt = c.categories.reduce((s, cat) => s + cat.items.length, 0);
      const isCur = c.id === store.card.id;
      const dt = new Date(c.updatedAt || Date.now()).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      return `
        <div class="saved-card${isCur ? " current" : ""}" data-saved-id="${escHtml(c.id)}">
          <div class="saved-top">
            <div style="display:flex;align-items:center;gap:9px;min-width:0;">
              <i class="saved-dot" style="background:${sanitizeHex(c.design.colors.accent, "#c2410c")};"></i>
              <div style="min-width:0;">
                <strong>${escHtml(c.shop.name || "Untitled Shop")}</strong>
                <small>${cnt} items • ${escHtml(c.design.size.toUpperCase())} • Updated ${dt}${isCur ? " • Active" : ""}</small>
              </div>
            </div>
          </div>
          <div class="saved-btns">
            <button type="button" class="btn btn-accent btn-sm" data-sv-act="load">Load</button>
            <button type="button" class="btn btn-sm" data-sv-act="dup">Duplicate</button>
            <button type="button" class="btn btn-danger btn-sm" data-sv-act="del">Delete</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function syncAll() {
    syncShopForm();
    syncDesignControls();
    renderCategoriesList();
    renderSavedGrid();
    scheduleRender();
  }

  /* ---------- THEME, LANGUAGE, TABS & MODALS ---------- */
  function applyUiTheme(mode) {
    const m = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", m);
    $("themeToggleBtn").innerHTML = `<svg class="ico" viewBox="0 0 24 24"><use href="${m === "dark" ? "#i-sun" : "#i-moon"}"/></svg>`;
    $("metaThemeColor").setAttribute("content", m === "dark" ? "#121110" : "#c2410c");
    try { localStorage.setItem(UI_THEME_KEY, m); } catch (_) {}
  }

  function applyLanguage(lang) {
    activeLang = I18N[lang] ? lang : "en";
    const dict = I18N[activeLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    if ($("langSelect").value !== activeLang) $("langSelect").value = activeLang;
    try { localStorage.setItem(LANG_KEY, activeLang); } catch (_) {}
  }

  function switchTab(tab, fromPop = false) {
    const valid = ["edit", "design", "export", "saved"];
    const next = valid.includes(tab) ? tab : "edit";
    if (!fromPop && next !== activeTab) {
      try {
        if (next === "edit") history.replaceState({ app: "rc", tab: "edit" }, "");
        else if (activeTab === "edit") history.pushState({ app: "rc", tab: next }, "");
        else history.replaceState({ app: "rc", tab: next }, "");
      } catch (_) {}
    }
    activeTab = next;
    document.querySelectorAll(".rc-tab[data-tab]").forEach((b) => {
      const act = b.getAttribute("data-tab") === activeTab;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", act ? "true" : "false");
    });
    document.querySelectorAll(".rc-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${activeTab}`));
    $("rcWorkspace").classList.toggle("show-export-stage", activeTab === "export");
    if (activeTab === "saved") renderSavedGrid();
    if (activeTab === "export") scheduleRender();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openModal(id) {
    const el = $(id);
    if (!el || el.classList.contains("open")) return;
    el.classList.add("open");
    modalStack.push(id);
    document.body.classList.add("modal-open");
    try { history.pushState({ app: "rc", modal: id, tab: activeTab }, ""); } catch (_) {}
  }

  function closeModal(id, fromPop = false) {
    const el = $(id);
    if (!el) return;
    el.classList.remove("open");
    const i = modalStack.indexOf(id);
    if (i >= 0) modalStack.splice(i, 1);
    if (!modalStack.length) document.body.classList.remove("modal-open");
    if (!fromPop && history.state && history.state.modal === id) {
      ignoreNextPop = true;
      try { history.back(); } catch (_) { ignoreNextPop = false; }
    }
  }

  /* ---------- MODALS: CATEGORY, ITEM, BULK PASTE ---------- */
  function openCatModal(catId) {
    const cat = catId ? store.card.categories.find((c) => c.id === catId) : null;
    $("catModalTitleText").textContent = cat ? "Edit Section" : "Add Section";
    $("catEditId").value = cat ? cat.id : "";
    $("catName").value = cat ? cat.name : "";
    $("catNote").value = cat ? (cat.note || "") : "";
    openModal("catModal");
    setTimeout(() => $("catName").focus(), 90);
  }

  function handleSaveCat(e) {
    e.preventDefault();
    const editId = $("catEditId").value.trim();
    const name = $("catName").value.trim();
    if (!name) { showToast("Enter section heading."); $("catName").focus(); return; }
    const note = $("catNote").value.trim();

    if (editId) {
      const cat = store.card.categories.find((c) => c.id === editId);
      if (cat) { cat.name = name; cat.note = note; }
      showToast("Section updated!");
    } else {
      store.card.categories.push({ id: makeId("cat"), name, note, items: [] });
      showToast(`"${name}" added!`);
    }
    saveStore();
    closeModal("catModal");
    renderCategoriesList();
    scheduleRender();
  }

  function syncTagPicker() {
    document.querySelectorAll("#itTagPicker .tag-opt").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tag") === draftItemTag);
    });
  }

  function openItemModal(catId, itemId) {
    if (!store.card.categories.length) {
      store.card.categories.push({ id: makeId("cat"), name: "Main Items", note: "", items: [] });
      saveStore();
      renderCategoriesList();
    }
    const sel = $("itCatSelect");
    sel.innerHTML = store.card.categories.map((c) => `<option value="${escHtml(c.id)}">${escHtml(c.name)}</option>`).join("");
    const targetCat = store.card.categories.find((c) => c.id === catId) || store.card.categories[0];
    sel.value = targetCat.id;

    const item = itemId ? targetCat.items.find((x) => x.id === itemId) : null;
    $("itemModalTitleText").textContent = item ? "Edit Item" : "Add Item";
    $("itEditCatId").value = targetCat.id;
    $("itEditItemId").value = item ? item.id : "";
    $("itName").value = item ? item.name : "";
    $("itPrice").value = item ? String(item.price) : "";
    $("itMrp").value = item && item.mrp ? String(item.mrp) : "";
    $("itUnit").value = item ? (item.unit || "") : "";
    $("itDesc").value = item ? (item.desc || "") : "";
    draftItemTag = item ? (item.tag || "") : "";
    syncTagPicker();
    $("itDeleteBtn").style.display = item ? "inline-flex" : "none";
    openModal("itemModal");
    setTimeout(() => $("itName").focus(), 90);
  }

  function handleSaveItem(e) {
    e.preventDefault();
    const oldCatId = $("itEditCatId").value;
    const newCatId = $("itCatSelect").value;
    const itemId = $("itEditItemId").value;
    const name = $("itName").value.trim();
    const price = parseFloat($("itPrice").value);
    if (!name) { showToast("Enter item name."); $("itName").focus(); return; }
    if (!Number.isFinite(price) || price < 0) { showToast("Enter valid price."); $("itPrice").focus(); return; }

    const mrpVal = parseFloat($("itMrp").value);
    const obj = {
      id: itemId || makeId("it"),
      name,
      price: round2(price),
      mrp: Number.isFinite(mrpVal) && mrpVal > 0 ? round2(mrpVal) : "",
      unit: $("itUnit").value.trim(),
      desc: $("itDesc").value.trim(),
      tag: draftItemTag
    };

    const destCat = store.card.categories.find((c) => c.id === newCatId) || store.card.categories[0];
    if (itemId) {
      const oldCat = store.card.categories.find((c) => c.id === oldCatId);
      if (oldCat && oldCat.id === destCat.id) {
        const idx = oldCat.items.findIndex((x) => x.id === itemId);
        if (idx >= 0) oldCat.items[idx] = obj;
      } else {
        if (oldCat) oldCat.items = oldCat.items.filter((x) => x.id !== itemId);
        destCat.items.push(obj);
      }
      showToast("Item updated!");
    } else {
      destCat.items.push(obj);
      showToast(`${name} added!`);
    }
    saveStore();
    closeModal("itemModal");
    renderCategoriesList();
    scheduleRender();
  }

  function handleDeleteItem() {
    const catId = $("itEditCatId").value;
    const itemId = $("itEditItemId").value;
    const cat = store.card.categories.find((c) => c.id === catId);
    if (!cat) return;
    cat.items = cat.items.filter((x) => x.id !== itemId);
    saveStore();
    closeModal("itemModal");
    renderCategoriesList();
    scheduleRender();
    showToast("Item deleted.");
  }

  function openBulkModal() {
    const sel = $("bulkTargetCat");
    sel.innerHTML = store.card.categories.map((c) => `<option value="${escHtml(c.id)}">${escHtml(c.name)}</option>`).join("")
      + `<option value="__new__">+ Create New Section</option>`;
    if (!store.card.categories.length) {
      sel.value = "__new__";
      $("bulkNewCatWrap").style.display = "flex";
    } else {
      sel.value = store.card.categories[0].id;
      $("bulkNewCatWrap").style.display = "none";
    }
    $("bulkNewCatName").value = "";
    openModal("bulkModal");
    setTimeout(() => $("bulkTextarea").focus(), 90);
  }

  function parseBulkLine(raw) {
    let line = String(raw || "").trim();
    if (!line) return null;
    line = line.replace(/^(\d+[.)]\s+|[-•*]\s+)/, "").trim();
    if (!line) return null;

    let mrp = "";
    line = line.replace(/[\(\[]\s*mrp\s*[:=-]?\s*[₹$€£]?\s*(\d+(?:\.\d+)?)\s*[\)\]]/i, (_, m) => {
      mrp = String(round2(m));
      return " ";
    }).trim();

    const m = line.match(/^(.*?)\s*(?:[-–—:|]|,\s*|\s{2,})\s*(?:₹|\$|€|£|rs\.?|inr)?\s*(\d+(?:\.\d+)?)(?:\s*\/\s*([^\-–—|]+?))?(?:\s*[-–—|]\s*(.+))?$/i);
    if (m) {
      return {
        id: makeId("it"),
        name: m[1].trim().slice(0, 60) || "Item",
        price: round2(m[2]),
        mrp: mrp ? round2(mrp) : "",
        unit: (m[3] || "").trim().slice(0, 16),
        desc: (m[4] || "").trim().slice(0, 90),
        tag: ""
      };
    }

    const m2 = line.match(/^(.*?)\s+(?:₹|\$|€|£|rs\.?)\s*(\d+(?:\.\d+)?)(?:\s*\/\s*(\S+))?$/i);
    if (m2) {
      return {
        id: makeId("it"),
        name: m2[1].trim().slice(0, 60) || "Item",
        price: round2(m2[2]),
        mrp: mrp ? round2(mrp) : "",
        unit: (m2[3] || "").trim().slice(0, 16),
        desc: "",
        tag: ""
      };
    }

    return { id: makeId("it"), name: line.slice(0, 60), price: 0, mrp: mrp ? round2(mrp) : "", unit: "", desc: "", tag: "" };
  }

  function handleBulkImport() {
    const raw = $("bulkTextarea").value || "";
    const parsed = raw.split(/\r?\n/).map(parseBulkLine).filter(Boolean);
    if (!parsed.length) { showToast("Paste at least one item line."); return; }

    let targetId = $("bulkTargetCat").value;
    let cat = null;
    if (targetId === "__new__" || !store.card.categories.length) {
      const nName = $("bulkNewCatName").value.trim() || "Imported Items";
      cat = { id: makeId("cat"), name: nName, note: "", items: [] };
      store.card.categories.push(cat);
    } else {
      cat = store.card.categories.find((c) => c.id === targetId) || store.card.categories[0];
    }
    cat.items.push(...parsed);
    $("bulkTextarea").value = "";
    saveStore();
    closeModal("bulkModal");
    renderCategoriesList();
    scheduleRender();
    showToast(`Imported ${parsed.length} item${parsed.length > 1 ? "s" : ""}!`);
  }

  /* ---------- EXPORT, SHARE, PRINT & WHATSAPP ---------- */
  function buildExportCanvas(scaleOverride) {
    const off = document.createElement("canvas");
    renderPoster(off, store.card, scaleOverride || store.card.design.quality || 1.5);
    return off;
  }

  function downloadPng() {
    const off = buildExportCanvas(store.card.design.quality || 1.5);
    off.toBlob((blob) => {
      if (!blob) { showToast("Export failed — try Standard HD."); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slugFile(store.card.shop.name)}-${store.card.design.size}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("HD PNG downloaded!");
    }, "image/png");
  }

  function printA4() {
    const off = buildExportCanvas(2);
    const dataUrl = off.toDataURL("image/png");
    const img = $("printPosterImg");
    const trigger = () => {
      img.onload = null;
      setTimeout(() => window.print(), 80);
    };
    img.onload = trigger;
    img.src = dataUrl;
    if (img.complete && img.naturalWidth > 0) trigger();
  }

  function sharePosterImage() {
    const off = buildExportCanvas(store.card.design.quality || 1.5);
    off.toBlob(async (blob) => {
      if (!blob) { showToast("Could not prepare image."); return; }
      const fileName = `${slugFile(store.card.shop.name)}-${store.card.design.size}.png`;
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: store.card.shop.name || "RateCard Menu",
            text: `${store.card.shop.name || "Shop"} — Price List`
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      // Fallback: download PNG so user can share manually
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("PNG downloaded — attach it on WhatsApp!");
    }, "image/png");
  }

  function buildMenuText() {
    const s = store.card.shop;
    const cur = s.currency || "₹";
    const lines = [];
    lines.push(`*${(s.name || "Rate Card").toUpperCase()}*`);
    if (s.tagline) lines.push(s.tagline);
    if (s.ribbon) lines.push(`_${s.ribbon}_`);
    lines.push("----------------");
    store.card.categories.forEach((cat) => {
      if (!cat.items.length) return;
      lines.push(`\n*${cat.name}*`);
      cat.items.forEach((it) => {
        const mrp = it.mrp ? ` (MRP ${formatPrice(it.mrp, cur)})` : "";
        const unit = it.unit ? ` / ${it.unit}` : "";
        lines.push(`• ${it.name} — *${formatPrice(it.price, cur)}*${unit}${mrp}`);
      });
    });
    lines.push("\n----------------");
    if (s.phone) lines.push(`Call/WhatsApp: ${s.phone}`);
    if (s.hours) lines.push(`Timings: ${s.hours}`);
    if (s.address) lines.push(`Address: ${s.address}`);
    if (s.upi) lines.push(`UPI: ${s.upi}`);
    if (s.footer) lines.push(s.footer);
    return lines.join("\n");
  }

  function saveCurrentCardToList() {
    const copy = deepClone(store.card);
    copy.updatedAt = Date.now();
    const idx = store.saved.findIndex((x) => x.id === copy.id);
    if (idx >= 0) store.saved[idx] = copy;
    else store.saved.unshift(copy);
    saveStore();
    renderSavedGrid();
    showToast("Saved to My Shops!");
  }

  function exportAllJson() {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ratecard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("JSON backup downloaded!");
  }

  function importAllJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const p = JSON.parse(String(reader.result || ""));
        if (!p || !p.card) throw new Error("Invalid");
        const nextCard = normalizeCard(p.card);
        const nextSaved = Array.isArray(p.saved) ? p.saved.map(normalizeCard) : [deepClone(nextCard)];
        if (!confirm(`Restore ${nextSaved.length} saved card${nextSaved.length === 1 ? "" : "s"}? Current active card will be replaced.`)) return;
        store = { activeId: nextCard.id, card: nextCard, saved: nextSaved };
        saveStore();
        syncAll();
        showToast("Backup restored!");
      } catch (_) {
        showToast("Invalid RateCard JSON backup.");
      }
    };
    reader.readAsText(file);
  }

  /* ---------- INIT ---------- */
  function init() {
    // Launch splash auto-hide
    const splash = $("appSplash");
    if (splash) {
      setTimeout(() => splash.classList.add("hide"), 640);
      setTimeout(() => { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 1200);
    }

    // Android Back button handling
    try { history.replaceState({ app: "rc", tab: "edit" }, ""); } catch (_) {}
    window.addEventListener("popstate", (e) => {
      if (ignoreNextPop) { ignoreNextPop = false; return; }
      if (modalStack.length > 0) { closeModal(modalStack[modalStack.length - 1], true); return; }
      if (e.state && e.state.tab) switchTab(e.state.tab, true);
      else if (activeTab !== "edit") switchTab("edit", true);
    });

    // Load UI theme & language
    let uiTheme = "light", lang = "en";
    try { uiTheme = localStorage.getItem(UI_THEME_KEY) || "light"; lang = localStorage.getItem(LANG_KEY) || "en"; } catch (_) {}
    applyUiTheme(uiTheme);
    applyLanguage(lang);

    renderTemplatesGrid();
    syncAll();

    // Topbar
    on($("topBrandBtn"), "click", () => switchTab("edit"));
    on($("langSelect"), "change", (e) => applyLanguage(e.target.value));
    on($("themeToggleBtn"), "click", () => applyUiTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    on($("topQuickPngBtn"), "click", downloadPng);

    // Tabs & Accordions
    document.querySelectorAll(".rc-tab[data-tab]").forEach((b) => {
      on(b, "click", () => switchTab(b.getAttribute("data-tab")));
    });
    document.querySelectorAll(".ed-card-head.toggle[data-toggle-card]").forEach((h) => {
      on(h, "click", () => h.closest(".ed-card").classList.toggle("collapsed"));
    });

    // Templates Grid
    on($("tplGrid"), "click", (e) => {
      const btn = e.target.closest("[data-tpl]");
      if (!btn) return;
      const tpl = TEMPLATES.find((t) => t.id === btn.getAttribute("data-tpl"));
      if (!tpl) return;
      if (countTotalItems() > 0 && !confirm(`Load "${tpl.label}" template? This replaces the current editor (save to My Shops first if you want to keep it).`)) return;
      const next = buildCardFromTemplate(tpl);
      // Preserve uploaded logo/QR only if blank wasn't picked? Clean template starts fresh.
      store.card = next;
      store.activeId = next.id;
      saveStore();
      syncAll();
      $("tplCard").classList.add("collapsed");
      showToast(`"${tpl.label}" loaded!`);
    });

    // Shop Inputs -> live save & canvas redraw
    const shopBindings = [
      ["shopName", "name"], ["shopTagline", "tagline"], ["shopRibbon", "ribbon"],
      ["shopPhone", "phone"], ["shopCurrency", "currency"], ["shopAddress", "address"],
      ["shopHours", "hours"], ["shopUpi", "upi"], ["shopFooter", "footer"], ["qrLabel", "qrLabel"]
    ];
    shopBindings.forEach(([id, key]) => {
      on($(id), key === "currency" ? "change" : "input", (e) => {
        store.card.shop[key] = e.target.value;
        saveStore();
        if (key === "currency") renderCategoriesList();
        scheduleRender();
      });
    });

    // Logo & QR Uploads
    on($("logoUploadBtn"), "click", () => $("logoFileInput").click());
    on($("logoFileInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      compressUploadedImage(f, 300, false, (url) => {
        store.card.logoDataUrl = url;
        saveStore(); syncShopForm(); scheduleRender();
        showToast("Shop logo added!");
      });
      e.target.value = "";
    });
    on($("logoClearBtn"), "click", () => {
      store.card.logoDataUrl = "";
      saveStore(); syncShopForm(); scheduleRender();
      showToast("Logo removed.");
    });

    on($("qrUploadBtn"), "click", () => $("qrFileInput").click());
    on($("qrFileInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      compressUploadedImage(f, 380, true, (url) => {
        store.card.qrDataUrl = url;
        saveStore(); syncShopForm(); scheduleRender();
        showToast("QR image added!");
      });
      e.target.value = "";
    });
    on($("qrClearBtn"), "click", () => {
      store.card.qrDataUrl = "";
      saveStore(); syncShopForm(); scheduleRender();
      showToast("QR removed.");
    });

    // Categories & Items Toolbar
    on($("addCatBtn"), "click", () => openCatModal(null));
    on(openBulkModalBtn, "click", openBulkModal);
    on($("clearItemsBtn"), "click", () => {
      if (!store.card.categories.length) return;
      if (!confirm("Clear all sections and items from this card?")) return;
      store.card.categories = [];
      saveStore(); renderCategoriesList(); scheduleRender();
      showToast("All items cleared.");
    });

    // Delegated Category & Item Actions
    on($("catList"), "click", (e) => {
      const actBtn = e.target.closest("[data-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-act");
      const catEl = actBtn.closest(".cat-block");
      if (!catEl) return;
      const catId = catEl.getAttribute("data-cat-id");
      const ci = store.card.categories.findIndex((c) => c.id === catId);
      if (ci < 0) return;
      const cat = store.card.categories[ci];

      if (act === "cat-up" && ci > 0) {
        [store.card.categories[ci - 1], store.card.categories[ci]] = [store.card.categories[ci], store.card.categories[ci - 1]];
      } else if (act === "cat-down" && ci < store.card.categories.length - 1) {
        [store.card.categories[ci + 1], store.card.categories[ci]] = [store.card.categories[ci], store.card.categories[ci + 1]];
      } else if (act === "cat-edit") {
        openCatModal(catId); return;
      } else if (act === "cat-del") {
        if (!confirm(`Delete "${cat.name}" and its ${cat.items.length} item(s)?`)) return;
        store.card.categories.splice(ci, 1);
      } else if (act === "add-item") {
        openItemModal(catId, null); return;
      } else {
        const rowEl = actBtn.closest(".item-row");
        if (!rowEl) return;
        const itemId = rowEl.getAttribute("data-item-id");
        const ii = cat.items.findIndex((x) => x.id === itemId);
        if (ii < 0) return;
        if (act === "edit-item") { openItemModal(catId, itemId); return; }
        else if (act === "it-up" && ii > 0) {
          [cat.items[ii - 1], cat.items[ii]] = [cat.items[ii], cat.items[ii - 1]];
        } else if (act === "it-down" && ii < cat.items.length - 1) {
          [cat.items[ii + 1], cat.items[ii]] = [cat.items[ii], cat.items[ii + 1]];
        } else if (act === "it-dup") {
          const dup = { ...cat.items[ii], id: makeId("it"), name: `${cat.items[ii].name} Copy`.slice(0, 60) };
          cat.items.splice(ii + 1, 0, dup);
          showToast("Item duplicated!");
        }
      }
      saveStore();
      renderCategoriesList();
      scheduleRender();
    });

    // Design Panel Controls
    const setSize = (sz) => {
      store.card.design.size = sz;
      saveStore(); syncDesignControls(); scheduleRender();
    };
    on($("designSizeGroup"), "click", (e) => { const b = e.target.closest("[data-size]"); if (b) setSize(b.getAttribute("data-size")); });
    on($("stageSizeGroup"), "click", (e) => { const b = e.target.closest("[data-stage-size]"); if (b) setSize(b.getAttribute("data-stage-size")); });

    on($("themeGrid"), "click", (e) => {
      const b = e.target.closest("[data-theme-id]");
      if (!b) return;
      const th = findTheme(b.getAttribute("data-theme-id"));
      store.card.design.themeId = th.id;
      store.card.design.colors = { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink };
      saveStore(); syncDesignControls(); scheduleRender();
    });

    [["clrBg", "bg"], ["clrHeader", "header"], ["clrAccent", "accent"], ["clrInk", "ink"]].forEach(([id, key]) => {
      on($(id), "input", (e) => {
        store.card.design.colors[key] = e.target.value;
        saveStore(); scheduleRender();
      });
    });
    on($("resetThemeClrBtn"), "click", () => {
      const th = findTheme(store.card.design.themeId);
      store.card.design.colors = { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink };
      saveStore(); syncDesignControls(); scheduleRender();
      showToast("Theme colors restored.");
    });

    on($("layoutGrid"), "click", (e) => {
      const b = e.target.closest("[data-layout]");
      if (!b) return;
      store.card.design.layout = b.getAttribute("data-layout");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("fontGroup"), "click", (e) => {
      const b = e.target.closest("[data-font]");
      if (!b) return;
      store.card.design.font = b.getAttribute("data-font");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("alignGroup"), "click", (e) => {
      const b = e.target.closest("[data-align]");
      if (!b) return;
      store.card.design.headerAlign = b.getAttribute("data-align");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("logoShapeGroup"), "click", (e) => {
      const b = e.target.closest("[data-logoshape]");
      if (!b) return;
      store.card.design.logoShape = b.getAttribute("data-logoshape");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("borderGroup"), "click", (e) => {
      const b = e.target.closest("[data-border]");
      if (!b) return;
      store.card.design.border = b.getAttribute("data-border");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("patternGroup"), "click", (e) => {
      const b = e.target.closest("[data-pattern]");
      if (!b) return;
      store.card.design.pattern = b.getAttribute("data-pattern");
      saveStore(); syncDesignControls(); scheduleRender();
    });

    on($("rngScale"), "input", (e) => {
      store.card.design.textScale = Number(e.target.value);
      $("lblScaleVal").textContent = `${e.target.value}%`;
      saveStore(); scheduleRender();
    });
    on($("rngPad"), "input", (e) => {
      store.card.design.padding = Number(e.target.value);
      $("lblPadVal").textContent = `${e.target.value}px`;
      saveStore(); scheduleRender();
    });
    on($("rngGap"), "input", (e) => {
      store.card.design.rowGap = Number(e.target.value);
      $("lblGapVal").textContent = `${Number(e.target.value).toFixed(1)}x`;
      saveStore(); scheduleRender();
    });

    [
      ["togRibbon", "ribbon"], ["togLogo", "logo"], ["togDesc", "desc"], ["togMrp", "mrp"],
      ["togTags", "tags"], ["togUnits", "units"], ["togMeta", "meta"], ["togQr", "qr"],
      ["togFooter", "footer"], ["togCatBar", "catBar"]
    ].forEach(([id, key]) => {
      on($(id), "change", (e) => {
        store.card.design.show[key] = e.target.checked;
        saveStore(); scheduleRender();
      });
    });

    // Stage Zoom
    on($("zoomInBtn"), "click", () => {
      zoomMode = zoomMode === "fit" ? 1.2 : Math.min(1.8, round2(zoomMode + 0.15));
      applyStageZoom();
    });
    on($("zoomOutBtn"), "click", () => {
      zoomMode = zoomMode === "fit" ? 0.85 : Math.max(0.55, round2(zoomMode - 0.15));
      applyStageZoom();
    });
    on($("zoomFitBtn"), "click", () => { zoomMode = "fit"; applyStageZoom(); });
    let resizeT = 0;
    window.addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(applyStageZoom, 120); });

    // Export Tab
    on($("qualityGroup"), "click", (e) => {
      const b = e.target.closest("[data-quality]");
      if (!b) return;
      store.card.design.quality = Number(b.getAttribute("data-quality")) === 2 ? 2 : 1.5;
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("expPngBtn"), "click", downloadPng);
    on($("expPrintBtn"), "click", printA4);
    on($("expShareImgBtn"), "click", sharePosterImage);
    on($("expWaTextBtn"), "click", () => {
      const txt = buildMenuText();
      copyTextSafe(txt);
      window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    });
    on($("expCopyTextBtn"), "click", () => {
      copyTextSafe(buildMenuText()).then(() => showToast("Menu text copied!"));
    });
    on($("expSaveCardBtn"), "click", saveCurrentCardToList);

    // Saved Cards Tab
    on($("newBlankCardBtn"), "click", () => {
      const fresh = buildCardFromTemplate(TEMPLATES[TEMPLATES.length - 1]);
      store.card = fresh;
      store.activeId = fresh.id;
      saveStore(); syncAll(); switchTab("edit");
      showToast("Started a fresh card!");
    });
    on($("savedGrid"), "click", (e) => {
      const btn = e.target.closest("[data-sv-act]");
      if (!btn) return;
      const cardEl = btn.closest(".saved-card");
      const id = cardEl && cardEl.getAttribute("data-saved-id");
      const idx = store.saved.findIndex((x) => x.id === id);
      if (idx < 0) return;
      const act = btn.getAttribute("data-sv-act");
      if (act === "load") {
        store.card = deepClone(store.saved[idx]);
        store.activeId = store.card.id;
        saveStore(); syncAll(); switchTab("edit");
        showToast("Card loaded!");
      } else if (act === "dup") {
        const dup = deepClone(store.saved[idx]);
        dup.id = makeId("card");
        dup.updatedAt = Date.now();
        dup.shop.name = `${dup.shop.name || "Shop"} Copy`.slice(0, 50);
        store.saved.unshift(dup);
        saveStore(); renderSavedGrid();
        showToast("Card duplicated!");
      } else if (act === "del") {
        if (!confirm(`Delete saved card "${store.saved[idx].shop.name || "Untitled"}"?`)) return;
        store.saved.splice(idx, 1);
        saveStore(); renderSavedGrid();
        showToast("Saved card deleted.");
      }
    });

    // Backup & Restore
    on($("bkExportJsonBtn"), "click", exportAllJson);
    on($("bkImportJsonBtn"), "click", () => $("bkRestoreInput").click());
    on($("bkRestoreInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importAllJson(f);
      e.target.value = "";
    });
    on($("bkShareAppBtn"), "click", () => {
      const shareData = {
        title: "RateCard — Free Shop Menu & Price List Studio",
        text: "Design clean HD menus, salon rate lists & price posters free with zero watermark.",
        url: "https://sahilansari-ui.github.io/ratecard/"
      };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else copyTextSafe(`${shareData.text}\n${shareData.url}`).then(() => showToast("App link copied!"));
    });
    on($("bkResetAllBtn"), "click", () => {
      if (!confirm("Reset RateCard studio to default sample cafe? Saved shop cards will be cleared.")) return;
      const fresh = buildCardFromTemplate(TEMPLATES[0]);
      store = { activeId: fresh.id, card: fresh, saved: [deepClone(fresh)] };
      saveStore(); syncAll(); switchTab("edit", true);
      showToast("Studio reset.");
    });

    // Modals: Category
    on($("catForm"), "submit", handleSaveCat);
    on($("catCloseBtn"), "click", () => closeModal("catModal"));
    on($("catCancelBtn"), "click", () => closeModal("catModal"));

    // Modals: Item
    on($("itTagPicker"), "click", (e) => {
      const b = e.target.closest("[data-tag]");
      if (!b) return;
      draftItemTag = b.getAttribute("data-tag");
      syncTagPicker();
    });
    on($("itemForm"), "submit", handleSaveItem);
    on($("itDeleteBtn"), "click", handleDeleteItem);
    on($("itCloseBtn"), "click", () => closeModal("itemModal"));
    on($("itCancelBtn"), "click", () => closeModal("itemModal"));

    // Modals: Bulk Paste
    on($("bulkTargetCat"), "change", (e) => {
      $("bulkNewCatWrap").style.display = e.target.value === "__new__" ? "flex" : "none";
    });
    on($("bulkExampleBtn"), "click", () => {
      $("bulkTextarea").value = "Masala Chai - 15 / cup - Fresh ginger\nCold Coffee - 60 (MRP 80)\nBun Maska - 30 - Toasted butter\nVeg Sandwich - 65 / plate";
    });
    on(submitBulkImportBtn, "click", handleBulkImport);
    on($("bulkCloseBtn"), "click", () => closeModal("bulkModal"));
    on($("bulkCancelBtn"), "click", () => closeModal("bulkModal"));

    // Close modals on backdrop / Escape
    document.querySelectorAll(".rc-modal-backdrop").forEach((bd) => {
      on(bd, "click", (e) => { if (e.target === bd) closeModal(bd.id); });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalStack.length > 0) closeModal(modalStack[modalStack.length - 1]);
    });

    // PWA Install
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $("installAppBtn").style.display = "inline-flex";
    });
    on($("installAppBtn"), "click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      $("installAppBtn").style.display = "none";
    });

    // Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js")
        .then((reg) => { if (reg && reg.update) reg.update().catch(() => {}); })
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
