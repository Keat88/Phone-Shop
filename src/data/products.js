const img = (id) =>
  `https://images.unsplash.com/${id}?w=600&auto=format&fit=crop&q=70`;

export const products = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro",
    brand: "Apple",
    category: "Smartphones",
    price: 999,
    oldPrice: 1099,
    rating: 5,
    reviews: 128,
    image: img("photo-1695048133142-1a20484d2569"),
    stock: 14,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-09-22",
    description:
      "Forged in titanium with the A17 Pro chip, a pro-grade camera system, and the customizable Action button. The most powerful iPhone ever built.",
    specs: ["6.1\" Super Retina XDR", "A17 Pro chip", "48MP main camera", "256GB storage", "Titanium design"],
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 1199,
    oldPrice: 1299,
    rating: 5,
    reviews: 99,
    image: img("photo-1610945265064-0e34e5519bbf"),
    stock: 9,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-01-31",
    description:
      "Galaxy AI is here. A built-in S Pen, 200MP camera, and titanium frame make the S24 Ultra the ultimate productivity flagship.",
    specs: ["6.8\" QHD+ AMOLED 120Hz", "Snapdragon 8 Gen 3", "200MP quad camera", "512GB storage", "Built-in S Pen"],
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    brand: "Apple",
    category: "Tablets",
    price: 1099,
    oldPrice: null,
    rating: 5,
    reviews: 64,
    image: img("photo-1544244015-0df4b3ffc6b0"),
    stock: 11,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-05-15",
    description:
      "Supercharged by M2 with a stunning Liquid Retina XDR display. Pro performance for creators, designers, and multitaskers.",
    specs: ["12.9\" Liquid Retina XDR", "Apple M2 chip", "ProMotion 120Hz", "Apple Pencil support", "Wi-Fi 6E"],
  },
  {
    id: 4,
    name: "Apple Watch Series 9",
    brand: "Apple",
    category: "Smartwatches",
    price: 399,
    oldPrice: 429,
    rating: 4,
    reviews: 82,
    image: img("photo-1523275335684-37898b6baf30"),
    stock: 22,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-09-22",
    description:
      "Smarter, brighter, mightier. The S9 chip enables Double Tap, on-device Siri, and a display that reaches 2000 nits.",
    specs: ["45mm aluminum case", "S9 SiP", "Always-On Retina", "Blood oxygen sensor", "Water resistant 50m"],
  },
  {
    id: 5,
    name: "AirPods Pro (2nd Gen)",
    brand: "Apple",
    category: "Accessories",
    price: 249,
    oldPrice: null,
    rating: 5,
    reviews: 210,
    image: img("photo-1600294037681-c80b4cb5b434"),
    stock: 35,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-09-22",
    description:
      "Rebuilt from the sound up. 2x more Active Noise Cancellation, Adaptive Audio, and personalized spatial sound.",
    specs: ["H2 chip", "Active Noise Cancellation", "USB-C MagSafe case", "6h listening time", "IP54 dust & water resistant"],
  },
  {
    id: 6,
    name: "65W Fast Wall Charger",
    brand: "Anker",
    category: "Chargers",
    price: 49,
    oldPrice: 59,
    rating: 4,
    reviews: 45,
    image: img("photo-1583863788434-e58a36330cf0"),
    stock: 60,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-03-10",
    description:
      "Compact GaN II technology delivers 65W of power — enough to fast-charge phones, tablets, and most laptops.",
    specs: ["65W USB-C PD", "GaN II technology", "Foldable plug", "Universal compatibility", "18-month warranty"],
  },
  {
    id: 7,
    name: "OnePlus 12R 5G",
    brand: "OnePlus",
    category: "Smartphones",
    price: 549,
    oldPrice: 599,
    rating: 4,
    reviews: 75,
    image: img("photo-1598327105666-5b89351aff97"),
    stock: 18,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-02-06",
    description:
      "Flagship speed without the flagship price. 100W SUPERVOOC charging and a silky 120Hz ProXDR display.",
    specs: ["6.78\" ProXDR 120Hz", "Snapdragon 8 Gen 2", "5500mAh battery", "100W SUPERVOOC", "16GB RAM"],
  },
  {
    id: 8,
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    category: "Smartphones",
    price: 899,
    oldPrice: null,
    rating: 5,
    reviews: 80,
    image: img("photo-1511707171634-5f897ff02aa9"),
    stock: 7,
    isNew: true,
    isBestSeller: false,
    dateAdded: "2026-02-25",
    description:
      "Co-engineered with Leica. A 1-inch sensor and variable aperture bring true optical craftsmanship to mobile photography.",
    specs: ["6.73\" LTPO AMOLED", "Snapdragon 8 Gen 3", "Leica quad camera", "1-inch main sensor", "90W HyperCharge"],
  },
  {
    id: 9,
    name: "Google Pixel 8 Pro",
    brand: "Google",
    category: "Smartphones",
    price: 799,
    oldPrice: 899,
    rating: 4,
    reviews: 45,
    image: img("photo-1592750475338-74b7b21085ab"),
    stock: 0,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-10-12",
    description:
      "The best of Google AI in a pro-level camera. Magic Editor, Best Take, and 7 years of OS updates.",
    specs: ["6.7\" Super Actua 120Hz", "Google Tensor G3", "50MP triple camera", "7 years of updates", "IP68 rated"],
  },
  {
    id: 10,
    name: "Samsung Galaxy Z Flip 5",
    brand: "Samsung",
    category: "Smartphones",
    price: 999,
    oldPrice: null,
    rating: 4,
    reviews: 58,
    image: img("photo-1512499617640-c74ae3a79d37"),
    stock: 6,
    isNew: true,
    isBestSeller: false,
    dateAdded: "2026-01-18",
    description:
      "Pocket-sized personality. The largest Flex Window yet lets you do more without ever opening your phone.",
    specs: ["3.4\" Flex Window", "6.7\" foldable AMOLED", "Snapdragon 8 Gen 2", "Flex Mode camera", "IPX8 water resistant"],
  },
  {
    id: 11,
    name: "Nothing Phone (2)",
    brand: "Nothing",
    category: "Smartphones",
    price: 599,
    oldPrice: 699,
    rating: 4,
    reviews: 37,
    image: img("photo-1572569511254-d8f925fe2cbb"),
    stock: 12,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-07-17",
    description:
      "Come to the bright side. The new Glyph Interface lights up notifications, charging, and timers in a way only Nothing can.",
    specs: ["6.7\" LTPO OLED 120Hz", "Snapdragon 8+ Gen 1", "Glyph Interface", "50MP dual camera", "Nothing OS 2.0"],
  },
  {
    id: 12,
    name: "Samsung Galaxy Tab S9",
    brand: "Samsung",
    category: "Tablets",
    price: 799,
    oldPrice: 849,
    rating: 4,
    reviews: 52,
    image: img("photo-1561154464-82e9adf32764"),
    stock: 10,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-08-11",
    description:
      "The thinnest Galaxy Tab ever, with a Dynamic AMOLED 2X display and an S Pen included in the box.",
    specs: ["11\" Dynamic AMOLED 2X", "Snapdragon 8 Gen 2", "S Pen included", "IP68 rated", "8400mAh battery"],
  },
  {
    id: 13,
    name: "iPad Air (5th Gen)",
    brand: "Apple",
    category: "Tablets",
    price: 599,
    oldPrice: null,
    rating: 5,
    reviews: 91,
    image: img("photo-1544244015-0df4b3ffc6b0"),
    stock: 16,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-03-18",
    description:
      "Light. Bright. Full of might. M1 performance in five gorgeous colors with support for Apple Pencil and Magic Keyboard.",
    specs: ["10.9\" Liquid Retina", "Apple M1 chip", "12MP Ultra Wide front", "Touch ID", "USB-C"],
  },
  {
    id: 14,
    name: "Samsung Galaxy Watch 6",
    brand: "Samsung",
    category: "Smartwatches",
    price: 299,
    oldPrice: 329,
    rating: 4,
    reviews: 66,
    image: img("photo-1546868871-7041f2a55e12"),
    stock: 25,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-08-11",
    description:
      "Know your health inside out. Advanced sleep coaching, body composition, and heart-rate insights on a bigger screen.",
    specs: ["44mm armor aluminum", "Exynos W930", "Sapphire crystal", "Sleep coaching", "5ATM + IP68"],
  },
  {
    id: 15,
    name: "Garmin Venu 3",
    brand: "Garmin",
    category: "Smartwatches",
    price: 449,
    oldPrice: null,
    rating: 5,
    reviews: 41,
    image: img("photo-1508685096489-7aacd43bd3b1"),
    stock: 8,
    isNew: true,
    isBestSeller: false,
    dateAdded: "2026-03-02",
    description:
      "A brilliant AMOLED smartwatch with up to 14 days of battery, advanced sleep tracking, and built-in speaker & mic.",
    specs: ["1.4\" AMOLED display", "14-day battery life", "Body Battery energy", "Wheelchair mode", "GPS + GLONASS"],
  },
  {
    id: 16,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Accessories",
    price: 399,
    oldPrice: 449,
    rating: 5,
    reviews: 187,
    image: img("photo-1583394838336-acd977736f90"),
    stock: 19,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-05-20",
    description:
      "Industry-leading noise cancellation with eight microphones and Auto NC Optimizer. 30 hours of uninterrupted listening.",
    specs: ["30h battery life", "8-mic ANC system", "LDAC Hi-Res audio", "Multipoint connection", "Speak-to-Chat"],
  },
  {
    id: 17,
    name: "JBL Flip 6 Speaker",
    brand: "JBL",
    category: "Accessories",
    price: 129,
    oldPrice: null,
    rating: 4,
    reviews: 143,
    image: img("photo-1608043152269-423dbba4e7e1"),
    stock: 40,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-04-08",
    description:
      "Bold JBL Original Pro Sound in a rugged, waterproof package. PartyBoost pairs multiple speakers for bigger sound.",
    specs: ["12h playtime", "IP67 waterproof", "PartyBoost pairing", "Bluetooth 5.1", "USB-C charging"],
  },
  {
    id: 18,
    name: "Anker PowerCore 20000mAh",
    brand: "Anker",
    category: "Accessories",
    price: 59,
    oldPrice: 69,
    rating: 5,
    reviews: 230,
    image: img("photo-1609091839311-d5365f9ff1c5"),
    stock: 55,
    isNew: false,
    isBestSeller: true,
    dateAdded: "2025-02-14",
    description:
      "Charge phones up to 5 times with 20000mAh of portable power and PowerIQ fast charging across two USB ports.",
    specs: ["20000mAh capacity", "PowerIQ fast charge", "Dual USB output", "MultiProtect safety", "Travel-friendly"],
  },
  {
    id: 19,
    name: "MagSafe Wireless Charger",
    brand: "Apple",
    category: "Chargers",
    price: 39,
    oldPrice: null,
    rating: 4,
    reviews: 88,
    image: img("photo-1615526675159-e248c3021d3f"),
    stock: 48,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-06-01",
    description:
      "Perfectly aligned magnets snap onto iPhone for effortless wireless charging up to 15W.",
    specs: ["15W MagSafe charging", "Qi compatible", "1m integrated cable", "USB-C connector", "LED alignment indicator"],
  },
  {
    id: 20,
    name: "100W USB-C GaN Charger",
    brand: "Anker",
    category: "Chargers",
    price: 79,
    oldPrice: 99,
    rating: 5,
    reviews: 64,
    image: img("photo-1583863788434-e58a36330cf0"),
    stock: 30,
    isNew: true,
    isBestSeller: false,
    dateAdded: "2026-02-10",
    description:
      "One charger for everything. 100W across three ports powers your laptop, phone, and earbuds simultaneously.",
    specs: ["100W total output", "2x USB-C + USB-A", "GaNPrime technology", "ActiveShield 2.0", "Compact foldable design"],
  },
  {
    id: 21,
    name: "iPhone 15 Silicone Case",
    brand: "Apple",
    category: "Cases & Covers",
    price: 29,
    oldPrice: 49,
    rating: 4,
    reviews: 156,
    image: img("photo-1601593378579-2d93e2501d54"),
    stock: 70,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-09-22",
    description:
      "Silky soft-touch silicone with microfiber lining protects your iPhone while MagSafe magnets keep charging effortless.",
    specs: ["MagSafe compatible", "Soft microfiber lining", "Scratch-resistant", "Precision fit", "Wireless charging ready"],
  },
  {
    id: 22,
    name: "Galaxy S24 Clear Case",
    brand: "Samsung",
    category: "Cases & Covers",
    price: 19,
    oldPrice: null,
    rating: 4,
    reviews: 92,
    image: img("photo-1601593378579-2d93e2501d54"),
    stock: 0,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-01-31",
    description:
      "Show off your Galaxy's original color with crystal-clear, anti-yellowing protection and raised camera edges.",
    specs: ["Anti-yellowing coating", "Raised bezels", "Military-grade drop test", "Slim 1.2mm profile", "Wireless charging ready"],
  },
  {
    id: 23,
    name: "iPad Pro Leather Folio",
    brand: "Apple",
    category: "Cases & Covers",
    price: 89,
    oldPrice: 109,
    rating: 5,
    reviews: 34,
    image: img("photo-1544244015-0df4b3ffc6b0"),
    stock: 13,
    isNew: false,
    isBestSeller: false,
    dateAdded: "2025-05-15",
    description:
      "Premium leather folio with auto wake/sleep, multiple viewing angles, and a dedicated Apple Pencil holder.",
    specs: ["Genuine leather", "Auto wake/sleep", "Pencil holder", "Multi-angle stand", "Full-edge protection"],
  },
  {
    id: 24,
    name: "AirPods Max",
    brand: "Apple",
    category: "Accessories",
    price: 549,
    oldPrice: null,
    rating: 4,
    reviews: 73,
    image: img("photo-1618366712010-f4ae9c647dcb"),
    stock: 5,
    isNew: true,
    isBestSeller: false,
    dateAdded: "2026-03-15",
    description:
      "High-fidelity audio meets industry-leading ANC. Computational audio with a breathable knit-mesh canopy for all-day comfort.",
    specs: ["Apple H1 chip (x2)", "Active Noise Cancellation", "Spatial Audio", "20h battery life", "Digital Crown control"],
  },
];

export const categories = [
  {
    id: 1,
    name: "Smartphones",
    image: img("photo-1511707171634-5f897ff02aa9"),
    tagline: "Flagship power",
  },
  {
    id: 2,
    name: "Tablets",
    image: img("photo-1544244015-0df4b3ffc6b0"),
    tagline: "Create anywhere",
  },
  {
    id: 3,
    name: "Smartwatches",
    image: img("photo-1523275335684-37898b6baf30"),
    tagline: "Health on wrist",
  },
  {
    id: 4,
    name: "Accessories",
    image: img("photo-1600294037681-c80b4cb5b434"),
    tagline: "Sound & power",
  },
  {
    id: 5,
    name: "Cases & Covers",
    image: img("photo-1601593378579-2d93e2501d54"),
    tagline: "Protect in style",
  },
  {
    id: 6,
    name: "Chargers",
    image: img("photo-1583863788434-e58a36330cf0"),
    tagline: "Fast & safe",
  },
];

export const brands = [...new Set(products.map((p) => p.brand))].sort();

export const maxPrice = Math.ceil(Math.max(...products.map((p) => p.price)) / 100) * 100;

export const testimonials = [
  {
    id: 1,
    name: "Sokha Chan",
    role: "Verified Buyer — iPhone 15 Pro",
    rating: 5,
    quote:
      "Ordered at night, delivered the next morning. The phone was sealed, genuine, and the warranty registered instantly. Best tech buying experience I've had.",
  },
  {
    id: 2,
    name: "Dara Kim",
    role: "Verified Buyer — Galaxy S24 Ultra",
    rating: 5,
    quote:
      "The trade-in process was surprisingly smooth. They quoted my old phone online, matched the price in store, and I walked out with the S24 Ultra in 20 minutes.",
  },
  {
    id: 3,
    name: "Lina Prak",
    role: "Verified Buyer — AirPods Pro",
    rating: 4,
    quote:
      "Customer support actually knows their products. They helped me pick between two earbuds over chat and even set up the warranty for me. Highly recommended.",
  },
];

export const faqs = [
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit cards (Visa, MasterCard, American Express), ABA Pay, Wing, and secure online payment options.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard delivery typically takes 2-5 business days. Express same-day shipping is available in Phnom Penh at checkout.",
  },
  {
    question: "Are all products original with warranty?",
    answer:
      "Yes, 100% of our products are genuine and come with official brand manufacturer warranties.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 14-day hassle-free return policy for unused items in original packaging.",
  },
  {
    question: "How can I track my order status?",
    answer:
      "Once your order is shipped, you will receive an email with a tracking code to follow your package in real time.",
  },
  {
    question: "Do you offer installment or 0% financing plans?",
    answer:
      "Yes, we offer 0% interest installment plans for 3, 6, and 12 months with selected partner banks at checkout.",
  },
  {
    question: "Can I trade in my old phone for a discount?",
    answer:
      "Absolutely. Bring your device to any store or request an online quote, and its trade-in value is applied instantly to your new purchase.",
  },
  {
    question: "Do you repair devices that were not purchased here?",
    answer:
      "Yes, our certified technicians service all major brands, regardless of where the device was originally purchased.",
  },
];

export const formatPrice = (value) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const discountPercent = (product) =>
  product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

export const getProductById = (id) => products.find((p) => p.id === id);

export const getProductGallery = (product) => {
  const base = product.image.split("?")[0];
  return [
    `${base}?w=1000&auto=format&fit=crop&q=80`,
    `${base}?w=1000&auto=format&fit=crop&crop=entropy&q=80`,
    `${base}?w=1000&auto=format&fit=crop&crop=edges&q=80`,
  ];
};

export const getRelatedProducts = (product, limit = 4) => {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
};
