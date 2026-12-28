/* =====================================================================
   RateCard v2 — Shop Menu, Price List & Poster Studio Engine
   5 Shapes (Auto-Fit, Tall, A4, Wide, Square) • 3 Fill Modes
   Custom Vector Trade Artwork • 10 Templates • 8 Themes • Zero Watermark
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
      secSize: "Poster Shape & Fill",
      secArtwork: "Business Artwork & Stickers",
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
      secSize: "पोस्टर आकार व फ़िल",
      secArtwork: "दुकान से जुड़ा आर्टवर्क",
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
      secSize: "Poster Shape & Fill",
      secArtwork: "Business Artwork & Stickers",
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
    { id: "kraft",      name: "Warm Kraft Cafe",    bg: "#fffaf2", header: "#2b1e16", accent: "#c2410c", ink: "#1c1917" },
    { id: "royal",      name: "Royal Black & Gold", bg: "#171412", header: "#0c0a09", accent: "#eab308", ink: "#fafaf9" },
    { id: "emerald",    name: "Fresh Emerald",      bg: "#f3faf6", header: "#064e3b", accent: "#059669", ink: "#0f2922" },
    { id: "spicy",      name: "Bold Fast-Food",     bg: "#fff8f5", header: "#991b1b", accent: "#ea580c", ink: "#1f1311" },
    { id: "teal",       name: "Clean Teal Studio",  bg: "#f2fbfa", header: "#115e59", accent: "#0d9488", ink: "#0f2a2a" },
    { id: "terracotta", name: "Editorial Rose",     bg: "#fdf6f3", header: "#7c2d12", accent: "#be185d", ink: "#291815" },
    { id: "midnight",   name: "Midnight Tech",      bg: "#0f172a", header: "#020617", accent: "#38bdf8", ink: "#f1f5f9" },
    { id: "saffron",    name: "Festive Saffron",    bg: "#fffbeb", header: "#78350f", accent: "#d97706", ink: "#261608" }
  ];

  /* ---------- 10 BUSINESS ARTWORK OPTIONS ---------- */
  const ARTWORKS = [
    { id: "cafe",     label: "Chai & Samosa",    sub: "Steaming cup + snack", icon: "i-coffee",   color: "#c2410c" },
    { id: "dhaba",    label: "Kadhai & Thali",   sub: "Hot handi + steam",    icon: "i-utensils", color: "#b91c1c" },
    { id: "salon",    label: "Scissors & Comb",  sub: "Barber & parlour",     icon: "i-scissors", color: "#a16207" },
    { id: "mobile",   label: "Phone & Wrench",   sub: "Mobile & repair",      icon: "i-phone",    color: "#0f172a" },
    { id: "kirana",   label: "Basket & Wheat",   sub: "Kirana & grocery",     icon: "i-bag",      color: "#047857" },
    { id: "bakery",   label: "Cake & Candle",    sub: "Bakery & sweets",      icon: "i-cake",     color: "#be185d" },
    { id: "tent",     label: "Pandaal & Lights", sub: "Tent & catering",      icon: "i-tent",     color: "#9a3412" },
    { id: "gym",      label: "Dumbbell Power",   sub: "Gym & fitness",        icon: "i-dumbbell", color: "#1e3a8a" },
    { id: "coaching", label: "Cap & Open Book",  sub: "Coaching & classes",   icon: "i-grad",     color: "#0f766e" },
    { id: "none",     label: "Clean Monogram",   sub: "No stickers",          icon: "i-ban",      color: "#57534e" }
  ];

  /* ---------- 10 READY SHOP TEMPLATES ---------- */
  const TEMPLATES = [
    {
      id: "cafe", label: "Chai & Cafe", sub: "3 sections • 12 items", icon: "i-coffee", color: "#c2410c", theme: "kraft", layout: "classic", art: "cafe",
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
      id: "dhaba", label: "Dhaba / Fast Food", sub: "3 sections • 11 items", icon: "i-utensils", color: "#b91c1c", theme: "spicy", layout: "twocol", art: "dhaba",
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
      id: "mobile", label: "Mobile & Repair", sub: "2 sections • 10 items", icon: "i-phone", color: "#0f172a", theme: "midnight", layout: "cards", art: "mobile",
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
      id: "salon", label: "Salon & Parlour", sub: "2 sections • 10 items", icon: "i-scissors", color: "#a16207", theme: "royal", layout: "classic", art: "salon",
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
      id: "kirana", label: "Kirana / Grocery", sub: "2 sections • 10 items", icon: "i-bag", color: "#047857", theme: "emerald", layout: "table", art: "kirana",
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
      id: "bakery", label: "Bakery & Sweets", sub: "2 sections • 8 items", icon: "i-cake", color: "#be185d", theme: "terracotta", layout: "cards", art: "bakery",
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
      id: "tent", label: "Tent & Catering", sub: "2 sections • 8 items", icon: "i-tent", color: "#9a3412", theme: "saffron", layout: "table", art: "tent",
      shop: { name: "Shree Ganesh Tent House", tagline: "Wedding • Birthday • Jagran & Events", ribbon: "COMPLETE EVENT SETUP BOOKINGS OPEN", phone: "98765 33221", currency: "₹", address: "Near Sabzi Mandi Chowk", hours: "8 AM – 9 PM", upi: "ganeshtent@ybl", footer: "Transport charges depend on venue distance. 30% booking advance.", qrLabel: "Advance UPI" },
      cats: [
        { name: "Tent & Decoration", note: "Per day rental rates", items: [
          { name: "Waterproof Pandaal", price: 45, mrp: "", unit: "sq.ft", desc: "Strong pipe & ceiling cloth", tag: "POPULAR" },
          { name: "Wedding Stage Decor", price: 8500, mrp: 12000, unit: "setup", desc: "Flowers, sofa & backdrop", tag: "OFFER" },
          { name: "LED Gate & Entry Light", price: 3500, mrp: "", unit: "set", desc: "Warm fairy lighting", tag: "" },
          { name: "Green Carpet Roll", price: 350, mrp: "", unit: "roll", desc: "Clean event flooring", tag: "" }
        ]},
        { name: "Furniture & Catering", note: "Minimum order applies", items: [
          { name: "Plastic Chair (White)", price: 12, mrp: "", unit: "pc/day", desc: "Clean sturdy chairs", tag: "" },
          { name: "Cover Chair (VIP)", price: 35, mrp: 45, unit: "pc/day", desc: "With ribbon bow cover", tag: "SPECIAL" },
          { name: "Catering Table (6ft)", price: 150, mrp: "", unit: "pc/day", desc: "With pressed table frill", tag: "" },
          { name: "Gas Bhatti & Kadhai Set", price: 450, mrp: "", unit: "day", desc: "Commercial heavy duty", tag: "" }
        ]}
      ]
    },
    {
      id: "gym", label: "Gym & Fitness", sub: "2 sections • 7 items", icon: "i-dumbbell", color: "#1e3a8a", theme: "midnight", layout: "cards", art: "gym",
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
      id: "coaching", label: "Coaching / Tuition", sub: "2 sections • 7 items", icon: "i-grad", color: "#0f766e", theme: "teal", layout: "classic", art: "coaching",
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
      id: "blank", label: "Blank Custom", sub: "Start fresh", icon: "i-blank", color: "#57534e", theme: "kraft", layout: "classic", art: "none",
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

  function shopInitials(name) {
    const parts = String(name || "RC").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "RC";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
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

  function getBaseWidthForSize(size) {
    if (size === "auto") return 1040;
    if (size === "status") return 1080;
    if (size === "wide") return 1680;
    if (size === "square") return 1200;
    return 1240; // a4
  }

  function getFixedHeightForSize(size) {
    if (size === "status") return 1920;
    if (size === "wide") return 1188;
    if (size === "square") return 1200;
    if (size === "a4") return 1754;
    return 0; // auto computes exact content height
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

  function inferArtworkFromName(name) {
    const n = String(name || "").toLowerCase();
    if (/chai|tea|coffee|cafe|kulhad|shake/.test(n)) return "cafe";
    if (/dhaba|kitchen|rasoi|food|momo|roll|biryani|bhoj/.test(n)) return "dhaba";
    if (/salon|barber|cutz|hair|parlour|parlor|beard|spa/.test(n)) return "salon";
    if (/mobile|phone|repair|tech|screen|glass/.test(n)) return "mobile";
    if (/kirana|mart|grocery|ration|store|general/.test(n)) return "kirana";
    if (/bakery|cake|sweet|mithai|pastry/.test(n)) return "bakery";
    if (/tent|catering|decor|event|pandaal|dj|wedding/.test(n)) return "tent";
    if (/gym|fitness|club|muscle|iron|workout/.test(n)) return "gym";
    if (/academy|coaching|tuition|class|school|institute/.test(n)) return "coaching";
    return "none";
  }

  /* ---------- DEFAULT CARD & STATE (COMPATIBLE WITH v1 DATA) ---------- */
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
        size: "auto",
        fillMode: "smart",
        themeId: th.id,
        colors: { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink },
        layout: tpl.layout || "classic",
        art: tpl.art || "none",
        artPos: "both",
        artOpacity: 14,
        font: "sans",
        headerAlign: "center",
        logoShape: "circle",
        border: "thin",
        pattern: "none",
        textScale: 100,
        padding: 44,
        rowGap: 1.0,
        quality: 1.5,
        show: {
          ribbon: true, logo: true, art: true, desc: true, mrp: true, tags: true,
          units: true, meta: true, qr: true, footer: true, catBar: true, footerBand: true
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
    const shopName = String((raw.shop && raw.shop.name) || "");
    const validArts = ARTWORKS.map((a) => a.id);
    const chosenArt = validArts.includes(d.art) ? d.art : inferArtworkFromName(shopName);

    return {
      id: String(raw.id || makeId("card")),
      updatedAt: Number(raw.updatedAt) || Date.now(),
      shop: {
        name: shopName,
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
        size: ["auto", "status", "a4", "wide", "square"].includes(d.size) ? d.size : "auto",
        fillMode: ["smart", "compact", "manual"].includes(d.fillMode) ? d.fillMode : "smart",
        themeId: th.id,
        colors: {
          bg: sanitizeHex(c.bg, th.bg),
          header: sanitizeHex(c.header, th.header),
          accent: sanitizeHex(c.accent, th.accent),
          ink: sanitizeHex(c.ink, th.ink)
        },
        layout: ["classic", "twocol", "cards", "table"].includes(d.layout) ? d.layout : "classic",
        art: chosenArt,
        artPos: ["both", "header", "bg"].includes(d.artPos) ? d.artPos : "both",
        artOpacity: Math.max(4, Math.min(32, Number(d.artOpacity) || 14)),
        font: ["sans", "serif", "display"].includes(d.font) ? d.font : "sans",
        headerAlign: d.headerAlign === "left" ? "left" : "center",
        logoShape: ["circle", "rounded", "square"].includes(d.logoShape) ? d.logoShape : "circle",
        border: ["none", "thin", "double", "dashed", "accent"].includes(d.border) ? d.border : "thin",
        pattern: ["none", "dots", "grid", "corners"].includes(d.pattern) ? d.pattern : "none",
        textScale: Math.max(80, Math.min(130, Number(d.textScale) || 100)),
        padding: Math.max(20, Math.min(80, Number(d.padding) || 44)),
        rowGap: Math.max(0.8, Math.min(1.5, Number(d.rowGap) || 1)),
        quality: Number(d.quality) === 2 ? 2 : 1.5,
        show: {
          ribbon: s.ribbon !== false,
          logo: s.logo !== false,
          art: s.art !== false,
          desc: s.desc !== false,
          mrp: s.mrp !== false,
          tags: s.tags !== false,
          units: s.units !== false,
          meta: s.meta !== false,
          qr: s.qr !== false,
          footer: s.footer !== false,
          catBar: s.catBar !== false,
          footerBand: s.footerBand !== false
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
  let zoomMode = "fit";
  let draftItemTag = "";
  let deferredInstallPrompt = null;
  const imgCache = new Map();
  let renderRaf = 0;
  let lastRenderedAspect = 1040 / 1380;

  const modalStack = [];
  let ignoreNextPop = false;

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
        const url = c.toDataURL("image/png");
        const finalUrl = (!usePng && url.length > 140000) ? c.toDataURL("image/jpeg", 0.88) : url;
        cb(finalUrl);
      };
      img.onerror = () => showToast("Could not read that image file.");
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  }

  /* ---------- CUSTOM VECTOR TRADE ARTWORK (RAZOR SHARP AT ANY SIZE) ---------- */
  function drawTradeArtwork(ctx, artId, cx, cy, size, strokeCol, accentCol, alpha, angleDeg) {
    if (!artId || artId === "none") return;
    ctx.save();
    ctx.translate(cx, cy);
    if (angleDeg) ctx.rotate((angleDeg * Math.PI) / 180);
    const sc = size / 100;
    ctx.scale(sc, sc);
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.strokeStyle = strokeCol;
    ctx.fillStyle = accentCol;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 4.2;

    if (artId === "cafe") {
      // Steaming Chai Cup / Kulhad
      ctx.beginPath();
      ctx.moveTo(-34, -2);
      ctx.lineTo(8, -2);
      ctx.lineTo(1, 30);
      ctx.lineTo(-27, 30);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.22;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();

      // Cup handle
      ctx.beginPath();
      ctx.arc(6, 12, 9.5, -Math.PI * 0.45, Math.PI * 0.48);
      ctx.stroke();

      // Saucer
      ctx.beginPath();
      ctx.ellipse(-13, 35, 25, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Rising Steam Waves
      ctx.lineWidth = 3.6;
      [-23, -13, -3].forEach((sx, idx) => {
        const topY = idx === 1 ? -39 : -32;
        ctx.beginPath();
        ctx.moveTo(sx, -10);
        ctx.bezierCurveTo(sx - 6, -18, sx + 6, -24, sx - 1, topY);
        ctx.stroke();
      });

      // Crispy Samosa (right side)
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(27, -6);
      ctx.lineTo(44, 29);
      ctx.quadraticCurveTo(26, 35, 9, 29);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.34;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();
      // Samosa center fold
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(27, -5);
      ctx.quadraticCurveTo(24, 15, 26, 31);
      ctx.stroke();
    } else if (artId === "dhaba") {
      // Hot Kadhai / Handi bowl
      ctx.beginPath();
      ctx.moveTo(-36, 4);
      ctx.lineTo(18, 4);
      ctx.bezierCurveTo(18, 32, -36, 32, -36, 4);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.25;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();

      // Rim lip
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-40, 4);
      ctx.lineTo(22, 4);
      ctx.stroke();

      // Side handles
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-41, 10, 6.5, Math.PI * 0.4, Math.PI * 1.6); ctx.stroke();
      ctx.beginPath(); ctx.arc(23, 10, 6.5, -Math.PI * 0.6, Math.PI * 0.6); ctx.stroke();

      // Ladle sticking out
      ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(25, -24); ctx.stroke();
      ctx.beginPath(); ctx.arc(27, -26, 4, 0, Math.PI * 2); ctx.fill();

      // Rising steam curls
      ctx.lineWidth = 3.4;
      [-21, -9, 3].forEach((sx, i) => {
        ctx.beginPath();
        ctx.moveTo(sx, -5);
        ctx.bezierCurveTo(sx - 5, -14, sx + 5, -21, sx, i === 1 ? -35 : -28);
        ctx.stroke();
      });

      // Small Katori / Thali accent on bottom-right
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.ellipse(32, 31, 14, 5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(32, 26, 9, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    } else if (artId === "salon") {
      // Barber Scissors (left-center)
      ctx.save();
      ctx.translate(-12, 0);
      ctx.rotate(-0.22);
      ctx.lineWidth = 4.2;
      // Blades
      ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(13, -34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(-13, -34); ctx.stroke();
      // Pivot
      ctx.beginPath(); ctx.arc(0, -5, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.stroke();
      // Finger rings
      ctx.beginPath(); ctx.arc(-13, 25, 9.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(13, 25, 9.5, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Styling Comb (right side, angled)
      ctx.save();
      ctx.translate(27, 2);
      ctx.rotate(0.28);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.3;
      ctx.fillRect(-3, -36, 9, 72);
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.lineWidth = 3.6;
      ctx.strokeRect(-3, -36, 9, 72);
      for (let ty = -30; ty <= 30; ty += 7.5) {
        ctx.beginPath();
        ctx.moveTo(-3, ty);
        ctx.lineTo(-16, ty);
        ctx.stroke();
      }
      ctx.restore();
    } else if (artId === "mobile") {
      // Smartphone (left-center)
      ctx.save();
      ctx.translate(-10, 2);
      ctx.rotate(-0.14);
      ctx.lineWidth = 4.2;
      roundRectPath(ctx, -22, -38, 44, 76, 8);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.18;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();
      // Inner screen
      ctx.lineWidth = 2.6;
      roundRectPath(ctx, -16, -28, 32, 52, 4);
      ctx.stroke();
      // Notch & home dot
      ctx.beginPath(); ctx.moveTo(-6, -33); ctx.lineTo(6, -33); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 31, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Repair Wrench / Spanner (right side)
      ctx.save();
      ctx.translate(23, 2);
      ctx.rotate(0.55);
      ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 30); ctx.stroke();
      // Open C-jaw
      ctx.beginPath();
      ctx.arc(0, -24, 12, Math.PI * 0.72, Math.PI * 0.28, false);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 31, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (artId === "kirana") {
      // Golden Wheat Stalk (behind right)
      ctx.save();
      ctx.translate(28, -2);
      ctx.rotate(0.28);
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(0, 38); ctx.quadraticCurveTo(2, -4, 0, -34); ctx.stroke();
      for (let gy = -24; gy <= 8; gy += 11) {
        ctx.beginPath(); ctx.ellipse(-7, gy, 4.5, 7, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(7, gy, 4.5, 7, 0.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Shopping Basket
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-36, -2);
      ctx.lineTo(18, -2);
      ctx.lineTo(10, 32);
      ctx.lineTo(-28, 32);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.24;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();
      // Basket rim & handles
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-40, -2); ctx.lineTo(22, -2); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-24, -2); ctx.lineTo(-15, -24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6, -2); ctx.lineTo(-3, -24); ctx.stroke();
      // Weave lines
      ctx.lineWidth = 2.6;
      [-18, -9, 0].forEach((bx) => {
        ctx.beginPath(); ctx.moveTo(bx, 6); ctx.lineTo(bx, 25); ctx.stroke();
      });
    } else if (artId === "bakery") {
      // Plate
      ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(-42, 34); ctx.lineTo(42, 34); ctx.stroke();

      // Bottom tier
      ctx.lineWidth = 4;
      roundRectPath(ctx, -34, 8, 68, 26, 6);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.28;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();

      // Top tier
      roundRectPath(ctx, -22, -16, 44, 24, 6);
      ctx.stroke();

      // Wavy frosting drips
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-22, -7);
      ctx.quadraticCurveTo(-15, 1, -10, -7);
      ctx.quadraticCurveTo(-4, 2, 2, -7);
      ctx.quadraticCurveTo(9, 2, 15, -7);
      ctx.quadraticCurveTo(20, -1, 22, -7);
      ctx.stroke();

      // Candle + Flame
      ctx.lineWidth = 3.4;
      ctx.strokeRect(-3, -31, 6, 15);
      ctx.beginPath();
      ctx.moveTo(0, -45);
      ctx.quadraticCurveTo(7, -36, 0, -33);
      ctx.quadraticCurveTo(-7, -36, 0, -45);
      ctx.fill();

      // Accent dots
      ctx.beginPath(); ctx.arc(-18, 21, 3.2, 0, Math.PI * 2); ctx.arc(0, 21, 3.2, 0, Math.PI * 2); ctx.arc(18, 21, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (artId === "tent") {
      // Base line
      ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.moveTo(-42, 34); ctx.lineTo(42, 34); ctx.stroke();

      // Marquee roof triangle
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(40, -2);
      ctx.lineTo(-40, -2);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.3;
      ctx.fill();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      ctx.stroke();

      // Apex flag
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(13, -39); ctx.lineTo(0, -34); ctx.closePath(); ctx.fill();

      // Side poles & draped entry curtains
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-34, -2); ctx.lineTo(-34, 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(34, -2); ctx.lineTo(34, 34); ctx.stroke();
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(-18, 12, -34, 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(18, 12, 34, 34); ctx.stroke();

      // Hanging festive lights garland
      [-22, -11, 0, 11, 22].forEach((lx) => {
        ctx.beginPath(); ctx.arc(lx, 2 + Math.abs(lx) * 0.08, 2.8, 0, Math.PI * 2); ctx.fill();
      });
    } else if (artId === "gym") {
      ctx.rotate(-0.48);
      ctx.lineWidth = 4.4;
      // Central grip bar
      ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.stroke();
      // Left plates
      roundRectPath(ctx, -35, -18, 11, 36, 4);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.35; ctx.fill(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.stroke();
      roundRectPath(ctx, -22, -26, 12, 52, 4);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.35; ctx.fill(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.stroke();
      // Right plates
      roundRectPath(ctx, 10, -26, 12, 52, 4);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.35; ctx.fill(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.stroke();
      roundRectPath(ctx, 24, -18, 11, 36, 4);
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.35; ctx.fill(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.stroke();
      // Power spark lines
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, 34); ctx.stroke();
    } else if (artId === "coaching") {
      // Graduation Cap (top)
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.lineTo(36, -24);
      ctx.lineTo(0, -8);
      ctx.lineTo(-36, -24);
      ctx.closePath();
      ctx.globalAlpha = (alpha == null ? 1 : alpha) * 0.3; ctx.fill(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.stroke();
      // Cap skull base
      ctx.beginPath();
      ctx.moveTo(-20, -16);
      ctx.lineTo(-20, -4);
      ctx.quadraticCurveTo(0, 4, 20, -4);
      ctx.lineTo(20, -16);
      ctx.stroke();
      // Tassel
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(32, -22); ctx.lineTo(32, -4); ctx.stroke();
      ctx.beginPath(); ctx.arc(32, -2, 3.8, 0, Math.PI * 2); ctx.fill();

      // Open Book (bottom)
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 12); ctx.quadraticCurveTo(-18, 4, -36, 10); ctx.lineTo(-36, 36); ctx.quadraticCurveTo(-18, 30, 0, 38);
      ctx.quadraticCurveTo(18, 30, 36, 36); ctx.lineTo(36, 10); ctx.quadraticCurveTo(18, 4, 0, 12);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, 38); ctx.stroke();
      // Book text lines
      ctx.lineWidth = 2.4;
      [18, 25].forEach((ly) => {
        ctx.beginPath(); ctx.moveTo(-28, ly); ctx.lineTo(-8, ly); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(8, ly); ctx.lineTo(28, ly); ctx.stroke();
      });
    }

    ctx.restore();
  }

  /* ---------- THEME-MATCHED CANVAS VECTOR HEADER ICONS (NO EMOJIS!) ---------- */
  function drawMetaIcon(ctx, type, cx, cy, sz, color) {
    ctx.save();
    ctx.translate(cx, cy);
    const sc = sz / 20;
    ctx.scale(sc, sc);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (type === "phone") {
      ctx.beginPath();
      ctx.moveTo(-5, -8);
      ctx.lineTo(-2, -4);
      ctx.lineTo(-4, -1);
      ctx.quadraticCurveTo(-2, 3, 2, 5);
      ctx.lineTo(5, 3);
      ctx.lineTo(8, 6);
      ctx.quadraticCurveTo(6, 10, 1, 8);
      ctx.quadraticCurveTo(-6, 5, -8, -3);
      ctx.quadraticCurveTo(-9, -7, -5, -8);
      ctx.stroke();
    } else if (type === "clock") {
      ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -4.5); ctx.lineTo(0, 0); ctx.lineTo(3.5, 2); ctx.stroke();
    } else if (type === "pin") {
      ctx.beginPath();
      ctx.moveTo(0, 8.5);
      ctx.bezierCurveTo(-7, 2, -7.5, -6, 0, -8.5);
      ctx.bezierCurveTo(7.5, -6, 7, 2, 0, 8.5);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -2.2, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- CANVAS POSTER ENGINE ---------- */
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
    if (x2 - x1 < 18) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([2, 6.5]);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
    ctx.restore();
  }

  function drawImageCover(ctx, img, x, y, w, h, shape) {
    ctx.save();
    const r = shape === "circle" ? Math.min(w, h) / 2 : shape === "rounded" ? Math.min(w, h) * 0.22 : Math.min(w, h) * 0.06;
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
      for (let y = 16; y < H; y += 30) {
        for (let x = 16; x < W; x += 30) {
          ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (pattern === "grid") {
      ctx.strokeStyle = rgba(ink, 0.055);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 42) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (let y = 0; y <= H; y += 42) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFrame(ctx, W, H, pad, border, accent, ink, pattern) {
    const inset = Math.max(14, pad * 0.44);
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
      [[cOff, cOff, 1, 1], [W - cOff, cOff, -1, 1], [cOff, H - cOff, 1, -1], [W - cOff, H - cOff, -1, -1]].forEach(([x, y, dx, dy]) => {
        ctx.beginPath(); ctx.moveTo(x + dx * len, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * len); ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath(); ctx.arc(x + dx * 10, y + dy * 10, 4, 0, Math.PI * 2); ctx.fill();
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
    const fSize = Math.max(11, Math.round(12.5 * s));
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
      ctx.textAlign = "left";
      ctx.fillText(txt, x + padX, baselineY - h / 2 + Math.round(4 * s));
      ctx.restore();
    }
    return w;
  }

  function renderPoster(canvas, card, resScale) {
    const d = card.design;
    const col = d.colors;
    const sh = d.show;
    const shop = card.shop;
    const fFam = fontStack(d.font);
    const pad = d.padding;
    const isAuto = d.size === "auto";
    const isWide = d.size === "wide";
    const W = getBaseWidthForSize(d.size);
    const inset = d.border === "none" ? 16 : Math.max(14, pad * 0.44);
    const innerPad = Math.round(pad * 0.68) + (d.border === "double" ? 16 : d.border === "accent" ? 14 : 8);
    const contentX = inset + innerPad;
    const contentW = W - (inset + innerPad) * 2;

    const userScale = d.textScale / 100;
    const modeGapBase = d.fillMode === "compact" ? Math.max(0.74, d.rowGap * 0.8) : d.rowGap;
    const startScale = d.fillMode === "compact" ? userScale * 0.92 : userScale;
    const artId = sh.art ? (d.art || "none") : "none";
    const showArtHeader = artId !== "none" && (d.artPos === "both" || d.artPos === "header");
    const showArtBg = artId !== "none" && (d.artPos === "both" || d.artPos === "bg");
    const effLayout = (isWide && d.layout === "classic") ? "twocol" : d.layout;

    const logoImg = sh.logo ? getLoadedImage(card.logoDataUrl) : null;
    const qrImg = sh.qr ? getLoadedImage(card.qrDataUrl) : null;

    // Temporary context on the real canvas for measuring text accurately
    canvas.width = 400;
    canvas.height = 400;
    const mCtx = canvas.getContext("2d");

    function buildHeaderMetaRows(availW, metaSz) {
      const items = [];
      if (sh.meta) {
        if (shop.phone && shop.phone.trim()) items.push({ type: "phone", text: shop.phone.trim() });
        if (shop.hours && shop.hours.trim()) items.push({ type: "clock", text: shop.hours.trim() });
        if (shop.address && shop.address.trim()) items.push({ type: "pin", text: shop.address.trim() });
      }
      if (!items.length) return [];

      mCtx.font = `700 ${metaSz}px ${fFam}`;
      const iconSz = Math.round(metaSz * 1.08);
      const itemGap = 7;
      const sepW = 28;
      const measureIt = (it) => iconSz + itemGap + mCtx.measureText(it.text).width;

      const rows = [];
      let curRow = [];
      let curW = 0;
      items.forEach((it) => {
        const iw = measureIt(it);
        const addW = curRow.length ? sepW + iw : iw;
        if (curRow.length && curW + addW > availW) {
          rows.push({ items: curRow, width: curW });
          curRow = [it];
          curW = iw;
        } else {
          curRow.push(it);
          curW += addW;
        }
      });
      if (curRow.length) rows.push({ items: curRow, width: curW });
      return rows.slice(0, 2);
    }

    function drawRibbon(ctx, y, draw, s) {
      const text = sh.ribbon ? String(shop.ribbon || "").trim().toUpperCase() : "";
      if (!text) return 0;
      const rh = Math.round(42 * Math.min(1.18, s));
      if (draw) {
        ctx.save();
        ctx.fillStyle = col.accent;
        roundRectPath(ctx, contentX, y, contentW, rh, 10);
        ctx.fill();
        ctx.fillStyle = isDark(col.accent) ? "#fffaf5" : "#1c1917";
        const fSz = Math.round(17.5 * Math.min(1.14, s));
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
      return rh + 14;
    }

    function drawHeader(ctx, y, draw, s) {
      const hInk = isDark(col.header) ? "#fffaf5" : "#1c1917";
      const hSub = isDark(col.header) ? "rgba(255,250,245,0.82)" : "rgba(28,25,23,0.74)";
      const metaCol = isDark(col.header) ? "#fef3c7" : col.accent;
      const isLeft = d.headerAlign === "left";
      const showBadge = sh.logo;
      const badgeSz = showBadge ? Math.round((isWide ? 94 : d.size === "square" ? 96 : 106) * Math.min(1.1, s)) : 0;
      const hdrPadX = isWide ? 36 : 30;
      const hdrPadY = isWide ? 24 : (d.size === "square" ? 24 : 30);
      const flankReserve = (!isLeft && showArtHeader && contentW > 700) ? 140 : 0;
      const textAvailW = isLeft && showBadge
        ? contentW - hdrPadX * 2 - badgeSz - 24 - (showArtHeader ? 110 : 0)
        : contentW - hdrPadX * 2 - flankReserve * 2;

      const titleRaw = (shop.name || "MY SHOP NAME").trim();
      const titleTxt = d.font === "display" ? titleRaw.toUpperCase() : titleRaw;
      const titleSz = Math.round((isWide ? 48 : d.size === "square" ? 44 : 50) * Math.min(1.14, Math.max(0.9, s)));
      ctx.font = `900 ${titleSz}px ${fFam}`;
      const titleLines = wrapLines(ctx, titleTxt, Math.max(200, textAvailW)).slice(0, 2);
      const titleLH = Math.round(titleSz * 1.12);

      const tagTxt = (shop.tagline || "").trim();
      const tagSz = Math.round(19.5 * Math.min(1.1, Math.max(0.9, s)));
      ctx.font = `600 ${tagSz}px ${fFam}`;
      const tagLines = tagTxt ? wrapLines(ctx, tagTxt, Math.max(200, textAvailW)).slice(0, 2) : [];
      const tagLH = Math.round(tagSz * 1.28);

      const metaSz = Math.round(16.5 * Math.min(1.08, Math.max(0.9, s)));
      const metaRows = buildHeaderMetaRows(contentW - hdrPadX * 2, metaSz);
      const metaLH = Math.round(metaSz * 1.48);

      let textH = titleLines.length * titleLH;
      if (tagLines.length) textH += 8 + tagLines.length * tagLH;
      const topRowH = isLeft ? Math.max(textH, badgeSz) : ((showBadge ? badgeSz + 14 : 0) + textH);
      const totalH = hdrPadY * 2 + topRowH + (metaRows.length ? 16 + metaRows.length * metaLH : 0);

      if (draw) {
        ctx.save();
        ctx.fillStyle = col.header;
        roundRectPath(ctx, contentX, y, contentW, totalH, 18);
        ctx.fill();

        // Clip corner decorative trade artwork inside header
        if (showArtHeader) {
          ctx.save();
          roundRectPath(ctx, contentX, y, contentW, totalH, 18);
          ctx.clip();
          const emblemSz = Math.min(totalH * 0.72, isWide ? 148 : 132);
          const strokeClr = isDark(col.header) ? "#fef3c7" : col.ink;
          if (!isLeft) {
            drawTradeArtwork(ctx, artId, contentX + 76, y + totalH * 0.48, emblemSz, strokeClr, col.accent, 0.2, -12);
          }
          drawTradeArtwork(ctx, artId, contentX + contentW - 76, y + totalH * 0.48, emblemSz, strokeClr, col.accent, 0.22, 12);
          ctx.restore();
        }

        // Accent bottom strip
        ctx.fillStyle = col.accent;
        ctx.fillRect(contentX + 26, y + totalH - 6, contentW - 52, 6);

        let curY = y + hdrPadY;
        let tx = contentX + contentW / 2;

        function paintBadge(bx, by) {
          const rad = d.logoShape === "circle" ? badgeSz / 2 : d.logoShape === "rounded" ? badgeSz * 0.22 : badgeSz * 0.06;
          if (logoImg) {
            drawImageCover(ctx, logoImg, bx, by, badgeSz, badgeSz, d.logoShape);
            ctx.strokeStyle = col.accent;
            ctx.lineWidth = 4;
            roundRectPath(ctx, bx, by, badgeSz, badgeSz, rad);
            ctx.stroke();
          } else {
            ctx.save();
            ctx.fillStyle = rgba(col.accent, isDark(col.header) ? 0.2 : 0.14);
            ctx.strokeStyle = col.accent;
            ctx.lineWidth = 3.5;
            roundRectPath(ctx, bx, by, badgeSz, badgeSz, rad);
            ctx.fill();
            ctx.stroke();
            if (showArtHeader && artId !== "none") {
              drawTradeArtwork(ctx, artId, bx + badgeSz / 2, by + badgeSz / 2, badgeSz * 0.72, hInk, col.accent, 1, 0);
            } else {
              ctx.fillStyle = hInk;
              ctx.font = `900 ${Math.round(badgeSz * 0.42)}px ${fFam}`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(shopInitials(shop.name), bx + badgeSz / 2, by + badgeSz / 2 + 1);
            }
            ctx.restore();
          }
        }

        if (isLeft) {
          if (showBadge) {
            paintBadge(contentX + hdrPadX, curY + Math.max(0, (topRowH - badgeSz) / 2));
            tx = contentX + hdrPadX + badgeSz + 24;
          } else tx = contentX + hdrPadX;
          curY = y + hdrPadY + Math.max(0, (topRowH - textH) / 2);
          ctx.textAlign = "left";
        } else {
          if (showBadge) {
            paintBadge(contentX + (contentW - badgeSz) / 2, curY);
            curY += badgeSz + 14;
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

        // Vector-icon meta contact bar (zero emojis!)
        if (metaRows.length) {
          let my = y + hdrPadY + topRowH + 16;
          ctx.strokeStyle = isDark(col.header) ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.12)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(contentX + hdrPadX, my - 8);
          ctx.lineTo(contentX + contentW - hdrPadX, my - 8);
          ctx.stroke();

          ctx.font = `700 ${metaSz}px ${fFam}`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          const iconSz = Math.round(metaSz * 1.08);
          const itemGap = 7;

          metaRows.forEach((row) => {
            let rx = contentX + (contentW - row.width) / 2;
            const cy = my + metaLH * 0.45;
            row.items.forEach((it, idx) => {
              if (idx > 0) {
                ctx.fillStyle = rgba(metaCol, 0.55);
                ctx.beginPath(); ctx.arc(rx + 14, cy, 2.5, 0, Math.PI * 2); ctx.fill();
                rx += 28;
              }
              drawMetaIcon(ctx, it.type, rx + iconSz / 2, cy, iconSz, col.accent);
              rx += iconSz + itemGap;
              ctx.fillStyle = metaCol;
              ctx.fillText(it.text, rx, cy + 0.5);
              rx += ctx.measureText(it.text).width;
            });
            my += metaLH;
          });
        }
        ctx.restore();
      }
      return totalH;
    }

    function measureOrDrawFooter(ctx, yBottom, draw, s) {
      const hasQr = sh.qr && Boolean(qrImg);
      const hasUpi = sh.qr && Boolean(shop.upi && shop.upi.trim());
      const hasPhone = sh.meta && Boolean(shop.phone && shop.phone.trim());
      const hasFooterTxt = sh.footer && Boolean(shop.footer && shop.footer.trim());
      if (!hasQr && !hasUpi && !hasFooterTxt) return 0;

      const useBand = sh.footerBand;
      const qrBoxSz = hasQr ? Math.round((isWide ? 104 : d.size === "square" ? 110 : 126) * Math.min(1.05, Math.max(0.88, s))) : 0;
      const qrCapH = hasQr ? 22 : 0;
      const innerPadX = useBand ? 22 : 6;
      const innerPadY = useBand ? 18 : 14;
      const leftAvailW = hasQr ? contentW - qrBoxSz - innerPadX * 2 - 28 : contentW - innerPadX * 2;

      const footSz = Math.round(16 * Math.min(1.08, Math.max(0.9, s)));
      ctx.font = `600 ${footSz}px ${fFam}`;
      const footLines = hasFooterTxt ? wrapLines(ctx, shop.footer.trim(), leftAvailW).slice(0, 3) : [];
      const pillsRowH = (hasUpi || (hasPhone && useBand && !hasQr)) ? 38 : 0;
      const leftH = pillsRowH + (footLines.length ? footLines.length * Math.round(footSz * 1.38) + 4 : 0);
      const rightH = hasQr ? qrBoxSz + qrCapH + 10 : 0;
      const innerH = Math.max(leftH, rightH, 38);
      const totalH = innerPadY * 2 + innerH;

      if (draw) {
        const topY = yBottom - totalH;
        ctx.save();
        if (useBand) {
          ctx.fillStyle = isDark(col.bg) ? rgba("#ffffff", 0.06) : rgba(col.header, 0.055);
          ctx.strokeStyle = rgba(col.accent, 0.28);
          ctx.lineWidth = 1.6;
          roundRectPath(ctx, contentX, topY, contentW, totalH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = col.accent;
          ctx.fillRect(contentX + 20, topY, contentW - 40, 4);
        } else {
          ctx.strokeStyle = rgba(col.ink, 0.16);
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(contentX, topY); ctx.lineTo(contentX + contentW, topY); ctx.stroke();
        }

        const cy = topY + innerPadY + (innerH - leftH) / 2;
        let ly = cy;
        ctx.textBaseline = "top";

        if (pillsRowH) {
          const pills = [];
          if (hasUpi) pills.push({ type: "upi", text: `UPI: ${shop.upi.trim()}` });
          if (hasPhone && useBand && !hasQr) pills.push({ type: "phone", text: shop.phone.trim() });
          ctx.font = `800 16.5px ${fFam}`;
          const pWidths = pills.map((p) => ctx.measureText(p.text).width + (p.type === "phone" ? 44 : 26));
          const totPW = pWidths.reduce((a, b) => a + b, 0) + Math.max(0, pills.length - 1) * 10;
          let px = hasQr ? contentX + innerPadX : contentX + (contentW - totPW) / 2;

          pills.forEach((p, i) => {
            const pw = pWidths[i];
            ctx.fillStyle = p.type === "upi" ? rgba(col.accent, 0.14) : rgba(col.header, 0.1);
            ctx.strokeStyle = p.type === "upi" ? rgba(col.accent, 0.5) : rgba(col.ink, 0.22);
            ctx.lineWidth = 1.6;
            roundRectPath(ctx, px, ly, pw, 32, 999);
            ctx.fill(); ctx.stroke();
            ctx.fillStyle = col.ink;
            ctx.textBaseline = "middle";
            if (p.type === "phone") {
              drawMetaIcon(ctx, "phone", px + 18, ly + 16, 15, col.accent);
              ctx.textAlign = "left";
              ctx.fillText(p.text, px + 31, ly + 17);
            } else {
              ctx.textAlign = "center";
              ctx.fillText(p.text, px + pw / 2, ly + 17);
            }
            px += pw + 10;
          });
          ly += 42;
        }

        if (footLines.length) {
          ctx.textAlign = hasQr ? "left" : "center";
          ctx.textBaseline = "top";
          ctx.fillStyle = rgba(col.ink, 0.78);
          ctx.font = `600 ${footSz}px ${fFam}`;
          const tx = hasQr ? contentX + innerPadX : contentX + contentW / 2;
          footLines.forEach((ln) => { ctx.fillText(ln, tx, ly); ly += Math.round(footSz * 1.38); });
        }

        if (hasQr) {
          const qx = contentX + contentW - innerPadX - qrBoxSz - 4;
          const qy = topY + innerPadY + Math.max(0, (innerH - rightH) / 2) + 4;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = rgba(col.ink, 0.22);
          ctx.lineWidth = 2;
          roundRectPath(ctx, qx - 6, qy - 6, qrBoxSz + 12, qrBoxSz + 12, 11);
          ctx.fill(); ctx.stroke();
          ctx.drawImage(qrImg, qx, qy, qrBoxSz, qrBoxSz);
          ctx.fillStyle = col.accent;
          ctx.font = `800 12.5px ${fFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText((shop.qrLabel || "Scan to Pay").slice(0, 26), qx + qrBoxSz / 2, qy + qrBoxSz + 10);
        }
        ctx.restore();
      }
      return totalH;
    }

    function drawCatHeader(ctx, cat, x, y, w, s, draw) {
      const hSz = Math.round(23 * s);
      const subSz = Math.round(13.5 * s);
      const barH = Math.round(sh.catBar ? 43 * s : 34 * s);
      const hasNote = Boolean(cat.note && cat.note.trim());
      if (draw) {
        ctx.save();
        if (sh.catBar) {
          ctx.fillStyle = col.accent;
          roundRectPath(ctx, x, y, w, barH, Math.round(9 * s));
          ctx.fill();
          ctx.fillStyle = isDark(col.accent) ? "#fffaf5" : "#1c1917";
          ctx.font = `900 ${hSz}px ${fFam}`;
          ctx.textBaseline = "middle";
          ctx.textAlign = "left";
          ctx.fillText((cat.name || "Section").toUpperCase(), x + Math.round(15 * s), y + barH / 2 + 1);
          if (hasNote && w > 380) {
            ctx.font = `600 ${subSz}px ${fFam}`;
            ctx.textAlign = "right";
            ctx.globalAlpha = 0.92;
            ctx.fillText(cat.note.trim().slice(0, 32), x + w - Math.round(14 * s), y + barH / 2 + 1);
          }
        } else {
          ctx.fillStyle = col.accent;
          ctx.font = `900 ${hSz}px ${fFam}`;
          ctx.textBaseline = "top";
          ctx.textAlign = "left";
          ctx.fillText((cat.name || "Section").toUpperCase(), x, y + Math.round(4 * s));
          ctx.strokeStyle = col.accent;
          ctx.lineWidth = Math.max(2, 3 * s);
          ctx.beginPath(); ctx.moveTo(x, y + barH - 2); ctx.lineTo(x + w, y + barH - 2); ctx.stroke();
        }
        ctx.restore();
      }
      return barH + Math.round(10 * s);
    }

    function renderClassicCatItems(ctx, items, x, y, w, s, gMult, draw) {
      let cy = y;
      const nmSz = Math.round(21.5 * s);
      const prSz = Math.round(22.5 * s);
      const mrpSz = Math.round(14.5 * s);
      const dsSz = Math.round(15 * s);
      const unitSz = Math.round(14 * s);
      const rowPad = Math.round(12 * s * gMult);

      items.forEach((it, idx) => {
        const prTxt = formatPrice(it.price, shop.currency);
        ctx.font = `900 ${prSz}px ${fFam}`;
        const prW = ctx.measureText(prTxt).width;
        const unitTxt = sh.units && it.unit ? ` / ${it.unit}` : "";
        ctx.font = `600 ${unitSz}px ${fFam}`;
        const unitW = unitTxt ? ctx.measureText(unitTxt).width : 0;
        const mrpTxt = sh.mrp && it.mrp ? formatPrice(it.mrp, shop.currency) : "";
        ctx.font = `600 ${mrpSz}px ${fFam}`;
        const mrpW = mrpTxt ? ctx.measureText(mrpTxt).width + 10 : 0;
        const rightReserve = prW + unitW + mrpW + 22;

        const tagW = sh.tags && it.tag ? drawTagPill(ctx, it.tag, 0, 0, s, col.accent, fFam, false) + 9 : 0;
        ctx.font = `800 ${nmSz}px ${fFam}`;
        const nameMax = Math.max(80, w - rightReserve - tagW);
        const nameLines = wrapLines(ctx, it.name, nameMax).slice(0, 2);
        const nameLH = Math.round(nmSz * 1.18);
        const descLines = sh.desc && it.desc ? wrapLines(ctx, it.desc, Math.max(100, w - rightReserve * 0.65)).slice(0, 2) : [];
        const descLH = Math.round(dsSz * 1.26);
        const itemH = nameLines.length * nameLH + (descLines.length ? descLines.length * descLH + Math.round(3 * s) : 0);

        if (draw) {
          ctx.save();
          ctx.textBaseline = "top";
          ctx.textAlign = "left";
          ctx.fillStyle = col.ink;
          ctx.font = `800 ${nmSz}px ${fFam}`;
          nameLines.forEach((ln, li) => ctx.fillText(ln, x + 4, cy + li * nameLH));

          const firstLineW = ctx.measureText(nameLines[0] || "").width;
          if (sh.tags && it.tag) {
            drawTagPill(ctx, it.tag, x + 4 + firstLineW + 9, cy + Math.round(nmSz * 0.88), s, col.accent, fFam, true);
          }

          let rx = x + w - 4;
          ctx.textAlign = "right";
          if (unitTxt) {
            ctx.fillStyle = rgba(col.ink, 0.65);
            ctx.font = `600 ${unitSz}px ${fFam}`;
            ctx.fillText(unitTxt, rx, cy + Math.round((prSz - unitSz) * 0.7));
            rx -= unitW;
          }
          ctx.fillStyle = col.accent;
          ctx.font = `900 ${prSz}px ${fFam}`;
          ctx.fillText(prTxt, rx, cy - 1);
          rx -= prW;

          if (mrpTxt) {
            rx -= 10;
            ctx.fillStyle = rgba(col.ink, 0.5);
            ctx.font = `600 ${mrpSz}px ${fFam}`;
            ctx.fillText(mrpTxt, rx, cy + Math.round((prSz - mrpSz) * 0.65));
            const mw = ctx.measureText(mrpTxt).width;
            const ly = cy + Math.round(prSz * 0.55);
            ctx.strokeStyle = rgba(col.ink, 0.52);
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(rx - mw - 2, ly); ctx.lineTo(rx + 2, ly); ctx.stroke();
            rx -= mw + 6;
          }

          drawDottedLeader(ctx, x + 4 + firstLineW + (sh.tags && it.tag ? tagW + 6 : 12), rx - 12, cy + Math.round(nmSz * 0.72), rgba(col.ink, 0.25));

          if (descLines.length) {
            ctx.textAlign = "left";
            ctx.fillStyle = rgba(col.ink, 0.72);
            ctx.font = `600 ${dsSz}px ${fFam}`;
            let dy = cy + nameLines.length * nameLH + Math.round(3 * s);
            descLines.forEach((ln) => { ctx.fillText(ln, x + 4, dy); dy += descLH; });
          }

          if (idx < items.length - 1) {
            ctx.strokeStyle = rgba(col.ink, 0.12);
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(x + 4, cy + itemH + Math.round(rowPad * 0.52));
            ctx.lineTo(x + w - 4, cy + itemH + Math.round(rowPad * 0.52));
            ctx.stroke();
          }
          ctx.restore();
        }
        cy += itemH + (idx < items.length - 1 ? rowPad : Math.round(6 * s));
      });
      return cy - y;
    }

    function renderCardsCatItems(ctx, items, x, y, w, s, gMult, draw) {
      const cols = isWide ? 3 : 2;
      const gX = Math.round(14 * s);
      const gY = Math.round(14 * s * gMult);
      const cardW = (w - gX * (cols - 1)) / cols;
      const padC = Math.round(14 * s);
      const nmSz = Math.round(19.5 * s);
      const prSz = Math.round(21.5 * s);
      const mrpSz = Math.round(13.5 * s);
      const dsSz = Math.round(14 * s);
      const unitSz = Math.round(13 * s);
      let cy = y;

      for (let i = 0; i < items.length; i += cols) {
        const pair = items.slice(i, i + cols);
        let rowH = 0;
        const meta = pair.map((it) => {
          ctx.font = `800 ${nmSz}px ${fFam}`;
          const nameLines = wrapLines(ctx, it.name, cardW - padC * 2).slice(0, 2);
          ctx.font = `600 ${dsSz}px ${fFam}`;
          const descLines = sh.desc && it.desc ? wrapLines(ctx, it.desc, cardW - padC * 2).slice(0, 2) : [];
          const hasTag = sh.tags && Boolean(it.tag);
          const h = padC * 2 + (hasTag ? Math.round(22 * s) : 0) + nameLines.length * Math.round(nmSz * 1.18) + (descLines.length ? descLines.length * Math.round(dsSz * 1.24) + 4 : 0) + Math.round(33 * s);
          if (h > rowH) rowH = h;
          return { it, nameLines, descLines, hasTag };
        });

        if (draw) {
          meta.forEach((m, ci) => {
            const cx = x + ci * (cardW + gX);
            ctx.save();
            ctx.fillStyle = isDark(col.bg) ? rgba("#ffffff", 0.065) : "#ffffff";
            ctx.strokeStyle = rgba(col.accent, 0.34);
            ctx.lineWidth = 2;
            roundRectPath(ctx, cx, cy, cardW, rowH, Math.round(12 * s));
            ctx.fill(); ctx.stroke();

            let iy = cy + padC;
            if (m.hasTag) {
              drawTagPill(ctx, m.it.tag, cx + padC, iy + Math.round(15 * s), s * 0.9, col.accent, fFam, true);
              iy += Math.round(22 * s);
            }
            ctx.textAlign = "left";
            ctx.textBaseline = "top";
            ctx.fillStyle = col.ink;
            ctx.font = `800 ${nmSz}px ${fFam}`;
            m.nameLines.forEach((ln) => { ctx.fillText(ln, cx + padC, iy); iy += Math.round(nmSz * 1.18); });

            if (m.descLines.length) {
              iy += 3;
              ctx.fillStyle = rgba(col.ink, 0.72);
              ctx.font = `600 ${dsSz}px ${fFam}`;
              m.descLines.forEach((ln) => { ctx.fillText(ln, cx + padC, iy); iy += Math.round(dsSz * 1.24); });
            }

            const py = cy + rowH - padC - Math.round(prSz);
            ctx.fillStyle = col.accent;
            ctx.font = `900 ${prSz}px ${fFam}`;
            const prTxt = formatPrice(m.it.price, shop.currency);
            ctx.fillText(prTxt, cx + padC, py);
            const pw = ctx.measureText(prTxt).width;
            if (sh.units && m.it.unit) {
              ctx.fillStyle = rgba(col.ink, 0.65);
              ctx.font = `600 ${unitSz}px ${fFam}`;
              ctx.fillText(` / ${m.it.unit}`, cx + padC + pw, py + Math.round((prSz - unitSz) * 0.7));
            }
            if (sh.mrp && m.it.mrp) {
              const mrpTxt = formatPrice(m.it.mrp, shop.currency);
              ctx.textAlign = "right";
              ctx.fillStyle = rgba(col.ink, 0.5);
              ctx.font = `600 ${mrpSz}px ${fFam}`;
              ctx.fillText(mrpTxt, cx + cardW - padC, py + Math.round((prSz - mrpSz) * 0.66));
              const mw = ctx.measureText(mrpTxt).width;
              const ly = py + Math.round(prSz * 0.54);
              ctx.strokeStyle = rgba(col.ink, 0.52);
              ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.moveTo(cx + cardW - padC - mw - 2, ly); ctx.lineTo(cx + cardW - padC + 2, ly); ctx.stroke();
            }
            ctx.restore();
          });
        }
        cy += rowH + (i + cols < items.length ? gY : Math.round(6 * s));
      }
      return cy - y;
    }

    function renderTableCatItems(ctx, items, x, y, w, s, gMult, draw) {
      let cy = y;
      const headH = Math.round(33 * s);
      const nmSz = Math.round(20.5 * s);
      const prSz = Math.round(21.5 * s);
      const mrpSz = Math.round(14 * s);
      const dsSz = Math.round(14.5 * s);
      const unitSz = Math.round(13.5 * s);
      const padV = Math.round(11 * s * gMult);

      if (draw) {
        ctx.save();
        ctx.fillStyle = rgba(col.ink, 0.1);
        ctx.fillRect(x, cy, w, headH);
        ctx.fillStyle = col.ink;
        ctx.font = `900 ${Math.round(13 * s)}px ${fFam}`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        ctx.fillText("ITEM / SERVICE", x + 14, cy + headH / 2 + 1);
        ctx.textAlign = "right";
        ctx.fillText("RATE", x + w - 14, cy + headH / 2 + 1);
        ctx.restore();
      }
      cy += headH;

      items.forEach((it, idx) => {
        const rightW = Math.round(205 * s);
        ctx.font = `800 ${nmSz}px ${fFam}`;
        const tagW = sh.tags && it.tag ? drawTagPill(ctx, it.tag, 0, 0, s * 0.92, col.accent, fFam, false) + 9 : 0;
        const nameLines = wrapLines(ctx, it.name, Math.max(80, w - rightW - tagW - 28)).slice(0, 2);
        const descLines = sh.desc && it.desc ? wrapLines(ctx, it.desc, Math.max(80, w - rightW - 28)).slice(0, 2) : [];
        const innerH = nameLines.length * Math.round(nmSz * 1.18) + (descLines.length ? descLines.length * Math.round(dsSz * 1.24) + 3 : 0);
        const rowH = innerH + padV * 2;

        if (draw) {
          ctx.save();
          if (idx % 2 === 1) {
            ctx.fillStyle = isDark(col.bg) ? rgba("#ffffff", 0.055) : rgba(col.ink, 0.045);
            ctx.fillRect(x, cy, w, rowH);
          }
          ctx.strokeStyle = rgba(col.ink, 0.16);
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.moveTo(x, cy + rowH); ctx.lineTo(x + w, cy + rowH); ctx.stroke();

          ctx.textBaseline = "top";
          ctx.textAlign = "left";
          ctx.fillStyle = col.ink;
          ctx.font = `800 ${nmSz}px ${fFam}`;
          let iy = cy + padV;
          nameLines.forEach((ln) => { ctx.fillText(ln, x + 14, iy); iy += Math.round(nmSz * 1.18); });
          if (sh.tags && it.tag) {
            const fw = ctx.measureText(nameLines[0] || "").width;
            drawTagPill(ctx, it.tag, x + 14 + fw + 9, cy + padV + Math.round(nmSz * 0.85), s * 0.92, col.accent, fFam, true);
          }
          if (descLines.length) {
            ctx.fillStyle = rgba(col.ink, 0.72);
            ctx.font = `600 ${dsSz}px ${fFam}`;
            descLines.forEach((ln) => { ctx.fillText(ln, x + 14, iy + 2); iy += Math.round(dsSz * 1.24); });
          }

          let rx = x + w - 14;
          const py = cy + Math.round((rowH - prSz) / 2) - 1;
          ctx.textAlign = "right";
          if (sh.units && it.unit) {
            ctx.fillStyle = rgba(col.ink, 0.65);
            ctx.font = `600 ${unitSz}px ${fFam}`;
            const ut = ` / ${it.unit}`;
            ctx.fillText(ut, rx, py + Math.round((prSz - unitSz) * 0.7));
            rx -= ctx.measureText(ut).width;
          }
          ctx.fillStyle = col.accent;
          ctx.font = `900 ${prSz}px ${fFam}`;
          const pt = formatPrice(it.price, shop.currency);
          ctx.fillText(pt, rx, py);
          rx -= ctx.measureText(pt).width;
          if (sh.mrp && it.mrp) {
            rx -= 10;
            const mt = formatPrice(it.mrp, shop.currency);
            ctx.fillStyle = rgba(col.ink, 0.5);
            ctx.font = `600 ${mrpSz}px ${fFam}`;
            ctx.fillText(mt, rx, py + Math.round((prSz - mrpSz) * 0.65));
            const mw = ctx.measureText(mt).width;
            ctx.strokeStyle = rgba(col.ink, 0.52);
            ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(rx - mw - 2, py + Math.round(prSz * 0.55)); ctx.lineTo(rx + 2, py + Math.round(prSz * 0.55)); ctx.stroke();
          }
          ctx.restore();
        }
        cy += rowH;
      });
      return cy - y;
    }

    function measureOrDrawBody(ctx, startY, s, gMult, catGapPx, draw) {
      const cats = card.categories.filter((c) => c.items.length > 0 || c.name.trim());
      if (!cats.length) {
        if (draw) {
          ctx.save();
          ctx.fillStyle = rgba(col.ink, 0.48);
          ctx.font = `700 ${Math.round(24 * s)}px ${fFam}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "top";
          ctx.fillText("Add items in Edit tab to build your Rate Card", contentX + contentW / 2, startY + 50);
          ctx.restore();
        }
        return 120;
      }

      if (effLayout === "twocol") {
        const colGap = Math.round(30 * s);
        const colW = (contentW - colGap) / 2;
        const colY = [startY, startY];
        cats.forEach((cat) => {
          const ci = colY[0] <= colY[1] ? 0 : 1;
          const x = contentX + ci * (colW + colGap);
          colY[ci] += drawCatHeader(ctx, cat, x, colY[ci], colW, s * 0.94, draw);
          colY[ci] += renderClassicCatItems(ctx, cat.items, x, colY[ci], colW, s * 0.94, gMult, draw);
          colY[ci] += catGapPx;
        });
        return Math.max(colY[0], colY[1]) - startY - catGapPx;
      }

      let cy = startY;
      cats.forEach((cat, idx) => {
        cy += drawCatHeader(ctx, cat, contentX, cy, contentW, s, draw);
        if (effLayout === "cards") cy += renderCardsCatItems(ctx, cat.items, contentX, cy, contentW, s, gMult, draw);
        else if (effLayout === "table") cy += renderTableCatItems(ctx, cat.items, contentX, cy, contentW, s, gMult, draw);
        else cy += renderClassicCatItems(ctx, cat.items, contentX, cy, contentW, s, gMult, draw);
        if (idx < cats.length - 1) cy += catGapPx;
      });
      return cy - startY;
    }

    // ---------- SMART MEASURE & AUTO-FIT / SMART-FILL ----------
    let yTop = inset + innerPad;
    let fitScale = startScale;
    let gMult = modeGapBase;
    let catGap = Math.round(22 * fitScale * gMult);
    let ribbonH = drawRibbon(mCtx, yTop, false, fitScale);
    let headerH = drawHeader(mCtx, yTop + ribbonH, false, fitScale);
    let footerH = measureOrDrawFooter(mCtx, 1000, false, fitScale);
    let H = getFixedHeightForSize(d.size);
    let bodyStartY = yTop + ribbonH + headerH + 24;
    let bodyH = measureOrDrawBody(mCtx, bodyStartY, fitScale, gMult, catGap, false);

    if (isAuto) {
      // Exact content-fitted height (zero wasted blank space!)
      let totalNeeded = yTop + ribbonH + headerH + 24 + bodyH + (footerH ? 24 + footerH : 0) + inset + innerPad;
      if (totalNeeded > 2600) {
        for (let pass = 0; pass < 14 && totalNeeded > 2600 && fitScale > 0.5; pass++) {
          fitScale = Math.max(0.5, fitScale * 0.91);
          catGap = Math.round(20 * fitScale * gMult);
          ribbonH = drawRibbon(mCtx, yTop, false, fitScale);
          headerH = drawHeader(mCtx, yTop + ribbonH, false, fitScale);
          footerH = measureOrDrawFooter(mCtx, 1000, false, fitScale);
          bodyH = measureOrDrawBody(mCtx, yTop + ribbonH + headerH + 22, fitScale, gMult, catGap, false);
          totalNeeded = yTop + ribbonH + headerH + 22 + bodyH + (footerH ? 22 + footerH : 0) + inset + innerPad;
        }
      }
      H = Math.max(680, Math.ceil(totalNeeded));
      bodyStartY = yTop + ribbonH + headerH + 24;
    } else {
      const bodyMaxH = Math.max(120, H - inset - innerPad - (footerH ? footerH + 20 : 0) - bodyStartY);

      // Step down if overflowing
      for (let pass = 0; pass < 18 && bodyH > bodyMaxH && fitScale > 0.44; pass++) {
        fitScale = Math.max(0.44, fitScale * 0.91);
        catGap = Math.round(20 * fitScale * gMult);
        bodyH = measureOrDrawBody(mCtx, bodyStartY, fitScale, gMult, catGap, false);
      }

      // SMART FILL: scale up text & breathing room when spare space remains!
      if (d.fillMode === "smart" && bodyH < bodyMaxH * 0.86) {
        const maxScale = Math.min(1.52, userScale * 1.48);
        for (let pass = 0; pass < 14 && fitScale < maxScale; pass++) {
          const tryScale = Math.min(maxScale, fitScale * 1.07);
          const tryGap = Math.min(1.65, gMult * 1.05);
          const tryCatGap = Math.round(24 * tryScale * tryGap);
          const hTest = measureOrDrawBody(mCtx, bodyStartY, tryScale, tryGap, tryCatGap, false);
          if (hTest <= bodyMaxH * 0.95) {
            fitScale = tryScale;
            gMult = tryGap;
            catGap = tryCatGap;
            bodyH = hTest;
          } else break;
        }
        // Center body softly if still some space left
        const leftover = bodyMaxH - bodyH;
        if (leftover > 20) bodyStartY += Math.round(leftover * 0.36);
      }
    }

    // ---------- FINAL HIGH-RES PAINT ----------
    lastRenderedAspect = W / H;
    const dpr = Math.max(1, Number(resScale) || 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background + pattern
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);
    drawPattern(ctx, W, H, d.pattern, col.ink);

    // Subtle background corner trade artwork watermarks
    if (showArtBg) {
      ctx.save();
      roundRectPath(ctx, inset, inset, W - inset * 2, H - inset * 2, 16);
      ctx.clip();
      const wmAlpha = Math.max(0.04, Math.min(0.32, (d.artOpacity || 14) / 100));
      const wmCol = isDark(col.bg) ? col.accent : col.ink;
      const bigSz = Math.round(Math.min(W, H) * (isWide ? 0.36 : 0.34));
      drawTradeArtwork(ctx, artId, W - inset - bigSz * 0.38, H - inset - (footerH || 40) - bigSz * 0.32, bigSz, wmCol, col.accent, wmAlpha, -12);
      drawTradeArtwork(ctx, artId, inset + bigSz * 0.34, bodyStartY + bigSz * 0.28, bigSz * 0.72, wmCol, col.accent, wmAlpha * 0.72, 14);
      ctx.restore();
    }

    // Chrome, body, footer & frame
    drawFrame(ctx, W, H, pad, d.border, col.accent, col.ink, d.pattern);
    drawRibbon(ctx, yTop, true, fitScale);
    drawHeader(ctx, yTop + ribbonH, true, fitScale);
    measureOrDrawBody(ctx, bodyStartY, fitScale, gMult, catGap, true);
    measureOrDrawFooter(ctx, H - inset - innerPad, true, fitScale);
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
    const availW = Math.max(220, scroller.clientWidth - 28);
    const availH = Math.max(260, scroller.clientHeight - 36);
    let fitW = Math.min(availW, store.card.design.size === "wide" ? 860 : 620);
    if (window.innerWidth >= 960 && fitW / lastRenderedAspect > availH) {
      fitW = Math.max(220, Math.floor(availH * lastRenderedAspect));
    }
    const finalW = zoomMode === "fit" ? fitW : Math.round(Math.max(180, Math.min(1040, fitW * zoomMode)));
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
        <div class="tpl-icon" style="background:${t.color};"><svg class="ico sm" viewBox="0 0 24 24"><use href="#${t.icon}"/></svg></div>
        <div style="min-width:0;"><strong>${escHtml(t.label)}</strong><small>${escHtml(t.sub)}</small></div>
      </button>
    `).join("");
  }

  function renderArtGrid() {
    const active = store.card.design.art || "none";
    $("artGrid").innerHTML = ARTWORKS.map((a) => `
      <button type="button" class="tpl-card${active === a.id ? " active" : ""}" data-art="${escHtml(a.id)}">
        <div class="tpl-icon" style="background:${a.color};"><svg class="ico sm" viewBox="0 0 24 24"><use href="#${a.icon}"/></svg></div>
        <div style="min-width:0;"><strong>${escHtml(a.label)}</strong><small>${escHtml(a.sub)}</small></div>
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
    document.querySelectorAll("#fillModeGroup [data-fill]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-fill") === d.fillMode));
    document.querySelectorAll("#exportFillGroup [data-exp-fill]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-exp-fill") === d.fillMode));
    document.querySelectorAll("#artPlacementGroup [data-artpos]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-artpos") === d.artPos));
    $("rngArtOpacity").value = String(d.artOpacity);
    $("lblArtOpacityVal").textContent = `${d.artOpacity}%`;

    renderArtGrid();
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
    $("togRibbon").checked = s.ribbon; $("togLogo").checked = s.logo; $("togArt").checked = s.art;
    $("togDesc").checked = s.desc; $("togMrp").checked = s.mrp; $("togTags").checked = s.tags;
    $("togUnits").checked = s.units; $("togMeta").checked = s.meta; $("togQr").checked = s.qr;
    $("togFooter").checked = s.footer; $("togCatBar").checked = s.catBar; $("togFooterBand").checked = s.footerBand;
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
            <div class="cat-title-wrap"><strong>${escHtml(cat.name)}</strong><span class="cat-count">${cat.items.length}</span></div>
            <div class="cat-head-btns">
              <button type="button" class="btn btn-icon xs" data-act="cat-up" ${ci === 0 ? "disabled" : ""} aria-label="Move section up"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-up"/></svg></button>
              <button type="button" class="btn btn-icon xs" data-act="cat-down" ${ci === cats.length - 1 ? "disabled" : ""} aria-label="Move section down"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-down"/></svg></button>
              <button type="button" class="btn btn-icon xs" data-act="cat-edit" aria-label="Rename section"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-edit"/></svg></button>
              <button type="button" class="btn btn-danger btn-icon xs" data-act="cat-del" aria-label="Delete section"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-trash"/></svg></button>
            </div>
          </div>
          <div class="item-rows">${itemsHtml}</div>
          <button type="button" class="cat-foot-add" data-act="add-item"><svg class="ico xs" viewBox="0 0 24 24"><use href="#i-plus"/></svg> Add Item to ${escHtml(cat.name)}</button>
        </div>
      `;
    }).join("");
  }

  function renderSavedGrid() {
    const wrap = $("savedGrid");
    if (!store.saved.length) {
      wrap.innerHTML = `<div class="empty-mini">No saved shop cards yet. Tap <strong>Preview → Save Current Design</strong> to store your first card.</div>`;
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
    saveStore(); closeModal("catModal"); renderCategoriesList(); scheduleRender();
  }

  function syncTagPicker() {
    document.querySelectorAll("#itTagPicker .tag-opt").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tag") === draftItemTag);
    });
  }

  function openItemModal(catId, itemId) {
    if (!store.card.categories.length) {
      store.card.categories.push({ id: makeId("cat"), name: "Main Items", note: "", items: [] });
      saveStore(); renderCategoriesList();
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
      id: itemId || makeId("it"), name, price: round2(price),
      mrp: Number.isFinite(mrpVal) && mrpVal > 0 ? round2(mrpVal) : "",
      unit: $("itUnit").value.trim(), desc: $("itDesc").value.trim(), tag: draftItemTag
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
    saveStore(); closeModal("itemModal"); renderCategoriesList(); scheduleRender();
  }

  function handleDeleteItem() {
    const cat = store.card.categories.find((c) => c.id === $("itEditCatId").value);
    if (!cat) return;
    cat.items = cat.items.filter((x) => x.id !== $("itEditItemId").value);
    saveStore(); closeModal("itemModal"); renderCategoriesList(); scheduleRender();
    showToast("Item deleted.");
  }

  function openBulkModal() {
    const sel = $("bulkTargetCat");
    sel.innerHTML = store.card.categories.map((c) => `<option value="${escHtml(c.id)}">${escHtml(c.name)}</option>`).join("")
      + `<option value="__new__">+ Create New Section</option>`;
    if (!store.card.categories.length) { sel.value = "__new__"; $("bulkNewCatWrap").style.display = "flex"; }
    else { sel.value = store.card.categories[0].id; $("bulkNewCatWrap").style.display = "none"; }
    $("bulkNewCatName").value = "";
    openModal("bulkModal");
    setTimeout(() => $("bulkTextarea").focus(), 90);
  }

  function parseBulkLine(raw) {
    let line = String(raw || "").trim().replace(/^(\d+[.)]\s+|[-•*]\s+)/, "").trim();
    if (!line) return null;
    let mrp = "";
    line = line.replace(/[\(\[]\s*mrp\s*[:=-]?\s*[₹$€£]?\s*(\d+(?:\.\d+)?)\s*[\)\]]/i, (_, m) => { mrp = String(round2(m)); return " "; }).trim();
    const m = line.match(/^(.*?)\s*(?:[-–—:|]|,\s*|\s{2,})\s*(?:₹|\$|€|£|rs\.?|inr)?\s*(\d+(?:\.\d+)?)(?:\s*\/\s*([^\-–—|]+?))?(?:\s*[-–—|]\s*(.+))?$/i);
    if (m) {
      return { id: makeId("it"), name: m[1].trim().slice(0, 60) || "Item", price: round2(m[2]), mrp: mrp ? round2(mrp) : "", unit: (m[3] || "").trim().slice(0, 16), desc: (m[4] || "").trim().slice(0, 90), tag: "" };
    }
    const m2 = line.match(/^(.*?)\s+(?:₹|\$|€|£|rs\.?)\s*(\d+(?:\.\d+)?)(?:\s*\/\s*(\S+))?$/i);
    if (m2) {
      return { id: makeId("it"), name: m2[1].trim().slice(0, 60) || "Item", price: round2(m2[2]), mrp: mrp ? round2(mrp) : "", unit: (m2[3] || "").trim().slice(0, 16), desc: "", tag: "" };
    }
    return { id: makeId("it"), name: line.slice(0, 60), price: 0, mrp: mrp ? round2(mrp) : "", unit: "", desc: "", tag: "" };
  }

  function handleBulkImport() {
    const parsed = ($("bulkTextarea").value || "").split(/\r?\n/).map(parseBulkLine).filter(Boolean);
    if (!parsed.length) { showToast("Paste at least one item line."); return; }
    let cat = null;
    if ($("bulkTargetCat").value === "__new__" || !store.card.categories.length) {
      cat = { id: makeId("cat"), name: $("bulkNewCatName").value.trim() || "Imported Items", note: "", items: [] };
      store.card.categories.push(cat);
    } else {
      cat = store.card.categories.find((c) => c.id === $("bulkTargetCat").value) || store.card.categories[0];
    }
    cat.items.push(...parsed);
    $("bulkTextarea").value = "";
    saveStore(); closeModal("bulkModal"); renderCategoriesList(); scheduleRender();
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
    const isLand = store.card.design.size === "wide";
    let dynStyle = document.getElementById("rcDynPageSize");
    if (!dynStyle) {
      dynStyle = document.createElement("style");
      dynStyle.id = "rcDynPageSize";
      document.head.appendChild(dynStyle);
    }
    dynStyle.textContent = `@media print { @page { size: A4 ${isLand ? "landscape" : "portrait"}; margin: 5mm; } }`;

    const off = buildExportCanvas(2);
    const dataUrl = off.toDataURL("image/png");
    const img = $("printPosterImg");
    const trigger = () => { img.onload = null; setTimeout(() => window.print(), 90); };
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
          await navigator.share({ files: [file], title: store.card.shop.name || "RateCard Menu", text: `${store.card.shop.name || "Shop"} — Price List` });
          return;
        } catch (err) { if (err && err.name === "AbortError") return; }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileName;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("PNG downloaded — attach it on WhatsApp!");
    }, "image/png");
  }

  function buildMenuText() {
    const s = store.card.shop;
    const cur = s.currency || "₹";
    const lines = [`*${(s.name || "Rate Card").toUpperCase()}*`];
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
    saveStore(); renderSavedGrid(); showToast("Saved to My Shops!");
  }

  function exportAllJson() {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `ratecard-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url); showToast("JSON backup downloaded!");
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
        saveStore(); syncAll(); showToast("Backup restored!");
      } catch (_) { showToast("Invalid RateCard JSON backup."); }
    };
    reader.readAsText(file);
  }

  /* ---------- INIT ---------- */
  function init() {
    const splash = $("appSplash");
    if (splash) {
      setTimeout(() => splash.classList.add("hide"), 620);
      setTimeout(() => { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 1180);
    }

    try { history.replaceState({ app: "rc", tab: "edit" }, ""); } catch (_) {}
    window.addEventListener("popstate", (e) => {
      if (ignoreNextPop) { ignoreNextPop = false; return; }
      if (modalStack.length > 0) { closeModal(modalStack[modalStack.length - 1], true); return; }
      if (e.state && e.state.tab) switchTab(e.state.tab, true);
      else if (activeTab !== "edit") switchTab("edit", true);
    });

    let uiTheme = "light", lang = "en";
    try { uiTheme = localStorage.getItem(UI_THEME_KEY) || "light"; lang = localStorage.getItem(LANG_KEY) || "en"; } catch (_) {}
    applyUiTheme(uiTheme);
    applyLanguage(lang);

    renderTemplatesGrid();
    syncAll();

    on($("topBrandBtn"), "click", () => switchTab("edit"));
    on($("langSelect"), "change", (e) => applyLanguage(e.target.value));
    on($("themeToggleBtn"), "click", () => applyUiTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    on($("topQuickPngBtn"), "click", downloadPng);

    document.querySelectorAll(".rc-tab[data-tab]").forEach((b) => on(b, "click", () => switchTab(b.getAttribute("data-tab"))));
    document.querySelectorAll(".ed-card-head.toggle[data-toggle-card]").forEach((h) => on(h, "click", () => h.closest(".ed-card").classList.toggle("collapsed")));

    on($("tplGrid"), "click", (e) => {
      const btn = e.target.closest("[data-tpl]");
      if (!btn) return;
      const tpl = TEMPLATES.find((t) => t.id === btn.getAttribute("data-tpl"));
      if (!tpl) return;
      if (countTotalItems() > 0 && !confirm(`Load "${tpl.label}" template? Save to My Shops first if you want to keep the current card.`)) return;
      const keepSize = store.card.design.size;
      const next = buildCardFromTemplate(tpl);
      next.design.size = keepSize;
      store.card = next; store.activeId = next.id;
      saveStore(); syncAll();
      $("tplCard").classList.add("collapsed");
      showToast(`"${tpl.label}" + artwork loaded!`);
    });

    [
      ["shopName", "name"], ["shopTagline", "tagline"], ["shopRibbon", "ribbon"],
      ["shopPhone", "phone"], ["shopCurrency", "currency"], ["shopAddress", "address"],
      ["shopHours", "hours"], ["shopUpi", "upi"], ["shopFooter", "footer"], ["qrLabel", "qrLabel"]
    ].forEach(([id, key]) => {
      on($(id), key === "currency" ? "change" : "input", (e) => {
        store.card.shop[key] = e.target.value;
        saveStore();
        if (key === "currency") renderCategoriesList();
        scheduleRender();
      });
    });

    on($("logoUploadBtn"), "click", () => $("logoFileInput").click());
    on($("logoFileInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      compressUploadedImage(f, 300, false, (url) => { store.card.logoDataUrl = url; saveStore(); syncShopForm(); scheduleRender(); showToast("Shop logo added!"); });
      e.target.value = "";
    });
    on($("logoClearBtn"), "click", () => { store.card.logoDataUrl = ""; saveStore(); syncShopForm(); scheduleRender(); showToast("Logo removed."); });

    on($("qrUploadBtn"), "click", () => $("qrFileInput").click());
    on($("qrFileInput"), "change", (e) => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      compressUploadedImage(f, 380, true, (url) => { store.card.qrDataUrl = url; saveStore(); syncShopForm(); scheduleRender(); showToast("QR image added!"); });
      e.target.value = "";
    });
    on($("qrClearBtn"), "click", () => { store.card.qrDataUrl = ""; saveStore(); syncShopForm(); scheduleRender(); showToast("QR removed."); });

    on($("addCatBtn"), "click", () => openCatModal(null));
    on($("openBulkBtn"), "click", openBulkModal);
    on($("clearItemsBtn"), "click", () => {
      if (!store.card.categories.length) return;
      if (!confirm("Clear all sections and items from this card?")) return;
      store.card.categories = []; saveStore(); renderCategoriesList(); scheduleRender(); showToast("All items cleared.");
    });

    on($("catList"), "click", (e) => {
      const actBtn = e.target.closest("[data-act]"); if (!actBtn) return;
      const act = actBtn.getAttribute("data-act");
      const catEl = actBtn.closest(".cat-block"); if (!catEl) return;
      const catId = catEl.getAttribute("data-cat-id");
      const ci = store.card.categories.findIndex((c) => c.id === catId); if (ci < 0) return;
      const cat = store.card.categories[ci];

      if (act === "cat-up" && ci > 0) [store.card.categories[ci - 1], store.card.categories[ci]] = [store.card.categories[ci], store.card.categories[ci - 1]];
      else if (act === "cat-down" && ci < store.card.categories.length - 1) [store.card.categories[ci + 1], store.card.categories[ci]] = [store.card.categories[ci], store.card.categories[ci + 1]];
      else if (act === "cat-edit") { openCatModal(catId); return; }
      else if (act === "cat-del") { if (!confirm(`Delete "${cat.name}" and its ${cat.items.length} item(s)?`)) return; store.card.categories.splice(ci, 1); }
      else if (act === "add-item") { openItemModal(catId, null); return; }
      else {
        const rowEl = actBtn.closest(".item-row"); if (!rowEl) return;
        const itemId = rowEl.getAttribute("data-item-id");
        const ii = cat.items.findIndex((x) => x.id === itemId); if (ii < 0) return;
        if (act === "edit-item") { openItemModal(catId, itemId); return; }
        else if (act === "it-up" && ii > 0) [cat.items[ii - 1], cat.items[ii]] = [cat.items[ii], cat.items[ii - 1]];
        else if (act === "it-down" && ii < cat.items.length - 1) [cat.items[ii + 1], cat.items[ii]] = [cat.items[ii], cat.items[ii + 1]];
        else if (act === "it-dup") { cat.items.splice(ii + 1, 0, { ...cat.items[ii], id: makeId("it"), name: `${cat.items[ii].name} Copy`.slice(0, 60) }); showToast("Item duplicated!"); }
      }
      saveStore(); renderCategoriesList(); scheduleRender();
    });

    // Poster Size & Fill Controls
    const setSize = (sz) => { store.card.design.size = sz; saveStore(); syncDesignControls(); scheduleRender(); };
    on($("designSizeGroup"), "click", (e) => { const b = e.target.closest("[data-size]"); if (b) setSize(b.getAttribute("data-size")); });
    on($("stageSizeGroup"), "click", (e) => { const b = e.target.closest("[data-stage-size]"); if (b) setSize(b.getAttribute("data-stage-size")); });

    const setFill = (mode) => { store.card.design.fillMode = mode; saveStore(); syncDesignControls(); scheduleRender(); };
    on($("fillModeGroup"), "click", (e) => { const b = e.target.closest("[data-fill]"); if (b) setFill(b.getAttribute("data-fill")); });
    on($("exportFillGroup"), "click", (e) => { const b = e.target.closest("[data-exp-fill]"); if (b) setFill(b.getAttribute("data-exp-fill")); });

    // Trade Artwork Controls
    on($("artGrid"), "click", (e) => {
      const b = e.target.closest("[data-art]"); if (!b) return;
      store.card.design.art = b.getAttribute("data-art");
      store.card.design.show.art = store.card.design.art !== "none";
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("artPlacementGroup"), "click", (e) => {
      const b = e.target.closest("[data-artpos]"); if (!b) return;
      store.card.design.artPos = b.getAttribute("data-artpos");
      saveStore(); syncDesignControls(); scheduleRender();
    });
    on($("rngArtOpacity"), "input", (e) => {
      store.card.design.artOpacity = Number(e.target.value);
      $("lblArtOpacityVal").textContent = `${e.target.value}%`;
      saveStore(); scheduleRender();
    });

    on($("themeGrid"), "click", (e) => {
      const b = e.target.closest("[data-theme-id]"); if (!b) return;
      const th = findTheme(b.getAttribute("data-theme-id"));
      store.card.design.themeId = th.id;
      store.card.design.colors = { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink };
      saveStore(); syncDesignControls(); scheduleRender();
    });
    [["clrBg", "bg"], ["clrHeader", "header"], ["clrAccent", "accent"], ["clrInk", "ink"]].forEach(([id, key]) => {
      on($(id), "input", (e) => { store.card.design.colors[key] = e.target.value; saveStore(); scheduleRender(); });
    });
    on($("resetThemeClrBtn"), "click", () => {
      const th = findTheme(store.card.design.themeId);
      store.card.design.colors = { bg: th.bg, header: th.header, accent: th.accent, ink: th.ink };
      saveStore(); syncDesignControls(); scheduleRender(); showToast("Theme colors restored.");
    });

    on($("layoutGrid"), "click", (e) => { const b = e.target.closest("[data-layout]"); if (b) { store.card.design.layout = b.getAttribute("data-layout"); saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("fontGroup"), "click", (e) => { const b = e.target.closest("[data-font]"); if (b) { store.card.design.font = b.getAttribute("data-font"); saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("alignGroup"), "click", (e) => { const b = e.target.closest("[data-align]"); if (b) { store.card.design.headerAlign = b.getAttribute("data-align"); saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("logoShapeGroup"), "click", (e) => { const b = e.target.closest("[data-logoshape]"); if (b) { store.card.design.logoShape = b.getAttribute("data-logoshape"); saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("borderGroup"), "click", (e) => { const b = e.target.closest("[data-border]"); if (b) { store.card.design.border = b.getAttribute("data-border"); saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("patternGroup"), "click", (e) => { const b = e.target.closest("[data-pattern]"); if (b) { store.card.design.pattern = b.getAttribute("data-pattern"); saveStore(); syncDesignControls(); scheduleRender(); } });

    on($("rngScale"), "input", (e) => { store.card.design.textScale = Number(e.target.value); $("lblScaleVal").textContent = `${e.target.value}%`; saveStore(); scheduleRender(); });
    on($("rngPad"), "input", (e) => { store.card.design.padding = Number(e.target.value); $("lblPadVal").textContent = `${e.target.value}px`; saveStore(); scheduleRender(); });
    on($("rngGap"), "input", (e) => { store.card.design.rowGap = Number(e.target.value); $("lblGapVal").textContent = `${Number(e.target.value).toFixed(1)}x`; saveStore(); scheduleRender(); });

    [
      ["togRibbon", "ribbon"], ["togLogo", "logo"], ["togArt", "art"], ["togDesc", "desc"],
      ["togMrp", "mrp"], ["togTags", "tags"], ["togUnits", "units"], ["togMeta", "meta"],
      ["togQr", "qr"], ["togFooter", "footer"], ["togCatBar", "catBar"], ["togFooterBand", "footerBand"]
    ].forEach(([id, key]) => {
      on($(id), "change", (e) => { store.card.design.show[key] = e.target.checked; saveStore(); scheduleRender(); });
    });

    on($("zoomInBtn"), "click", () => { zoomMode = zoomMode === "fit" ? 1.2 : Math.min(1.8, round2(zoomMode + 0.15)); applyStageZoom(); });
    on($("zoomOutBtn"), "click", () => { zoomMode = zoomMode === "fit" ? 0.85 : Math.max(0.55, round2(zoomMode - 0.15)); applyStageZoom(); });
    on($("zoomFitBtn"), "click", () => { zoomMode = "fit"; applyStageZoom(); });
    let resizeT = 0;
    window.addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(applyStageZoom, 120); });

    on($("qualityGroup"), "click", (e) => { const b = e.target.closest("[data-quality]"); if (b) { store.card.design.quality = Number(b.getAttribute("data-quality")) === 2 ? 2 : 1.5; saveStore(); syncDesignControls(); scheduleRender(); } });
    on($("expPngBtn"), "click", downloadPng);
    on($("expPrintBtn"), "click", printA4);
    on($("expShareImgBtn"), "click", sharePosterImage);
    on($("expWaTextBtn"), "click", () => { const txt = buildMenuText(); copyTextSafe(txt); window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, "_blank", "noopener"); });
    on($("expCopyTextBtn"), "click", () => copyTextSafe(buildMenuText()).then(() => showToast("Menu text copied!")));
    on($("expSaveCardBtn"), "click", saveCurrentCardToList);

    on($("newBlankCardBtn"), "click", () => {
      const fresh = buildCardFromTemplate(TEMPLATES[TEMPLATES.length - 1]);
      store.card = fresh; store.activeId = fresh.id;
      saveStore(); syncAll(); switchTab("edit"); showToast("Started a fresh card!");
    });
    on($("savedGrid"), "click", (e) => {
      const btn = e.target.closest("[data-sv-act]"); if (!btn) return;
      const cardEl = btn.closest(".saved-card");
      const id = cardEl && cardEl.getAttribute("data-saved-id");
      const idx = store.saved.findIndex((x) => x.id === id); if (idx < 0) return;
      const act = btn.getAttribute("data-sv-act");
      if (act === "load") { store.card = deepClone(store.saved[idx]); store.activeId = store.card.id; saveStore(); syncAll(); switchTab("edit"); showToast("Card loaded!"); }
      else if (act === "dup") {
        const dup = deepClone(store.saved[idx]); dup.id = makeId("card"); dup.updatedAt = Date.now(); dup.shop.name = `${dup.shop.name || "Shop"} Copy`.slice(0, 50);
        store.saved.unshift(dup); saveStore(); renderSavedGrid(); showToast("Card duplicated!");
      } else if (act === "del") {
        if (!confirm(`Delete saved card "${store.saved[idx].shop.name || "Untitled"}"?`)) return;
        store.saved.splice(idx, 1); saveStore(); renderSavedGrid(); showToast("Saved card deleted.");
      }
    });

    on($("bkExportJsonBtn"), "click", exportAllJson);
    on($("bkImportJsonBtn"), "click", () => $("bkRestoreInput").click());
    on($("bkRestoreInput"), "change", (e) => { const f = e.target.files && e.target.files[0]; if (f) importAllJson(f); e.target.value = ""; });
    on($("bkShareAppBtn"), "click", () => {
      const shareData = { title: "RateCard — Free Shop Menu & Price List Studio", text: "Design clean HD menus, salon rate lists & price posters with custom trade artwork — zero watermark.", url: "https://sahilansari-ui.github.io/ratecard/" };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else copyTextSafe(`${shareData.text}\n${shareData.url}`).then(() => showToast("App link copied!"));
    });
    on($("bkResetAllBtn"), "click", () => {
      if (!confirm("Reset RateCard studio to default sample cafe? Saved shop cards will be cleared.")) return;
      const fresh = buildCardFromTemplate(TEMPLATES[0]);
      store = { activeId: fresh.id, card: fresh, saved: [deepClone(fresh)] };
      saveStore(); syncAll(); switchTab("edit", true); showToast("Studio reset.");
    });

    on($("catForm"), "submit", handleSaveCat);
    on($("catCloseBtn"), "click", () => closeModal("catModal"));
    on($("catCancelBtn"), "click", () => closeModal("catModal"));

    on($("itTagPicker"), "click", (e) => { const b = e.target.closest("[data-tag]"); if (b) { draftItemTag = b.getAttribute("data-tag"); syncTagPicker(); } });
    on($("itemForm"), "submit", handleSaveItem);
    on($("itDeleteBtn"), "click", handleDeleteItem);
    on($("itCloseBtn"), "click", () => closeModal("itemModal"));
    on($("itCancelBtn"), "click", () => closeModal("itemModal"));

    on($("bulkTargetCat"), "change", (e) => { $("bulkNewCatWrap").style.display = e.target.value === "__new__" ? "flex" : "none"; });
    on($("bulkExampleBtn"), "click", () => { $("bulkTextarea").value = "Masala Chai - 15 / cup - Fresh ginger\nCold Coffee - 60 (MRP 80)\nBun Maska - 30 - Toasted butter\nVeg Sandwich - 65 / plate"; });
    on($("bulkSubmitBtn"), "click", handleBulkImport);
    on($("bulkCloseBtn"), "click", () => closeModal("bulkModal"));
    on($("bulkCancelBtn"), "click", () => closeModal("bulkModal"));

    document.querySelectorAll(".rc-modal-backdrop").forEach((bd) => on(bd, "click", (e) => { if (e.target === bd) closeModal(bd.id); }));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modalStack.length > 0) closeModal(modalStack[modalStack.length - 1]); });

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault(); deferredInstallPrompt = e; $("installAppBtn").style.display = "inline-flex";
    });
    on($("installAppBtn"), "click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null; $("installAppBtn").style.display = "none";
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js")
        .then((reg) => { if (reg && reg.update) reg.update().catch(() => {}); })
        .catch(() => {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
