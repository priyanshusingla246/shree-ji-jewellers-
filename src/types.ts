export interface Product {
  id: string;
  name: string;
  description: string;
  hindiName: string;
  startingRange: string;
  category: "solitaires" | "masterpieces";
  imageSeed: string; // for consistent placeholders if needed
}

export interface ShopPolicy {
  title: string;
  description: string;
  iconName: string;
}

export interface GoldPatraExquisiteDetail {
  title: string;
  descriptionText: string;
  hindiText: string;
}

export const EXQUISITE_DETAILS: GoldPatraExquisiteDetail[] = [
  {
    title: "Dual-Side Ultimate Touch",
    descriptionText: "No simple polish, no gold-water spray. Fully genuine, thick sheet of real 24 Karat Gold, hand-pressed onto a resilient heart. Your skin only touches pure, hypoallergenic 24K gold.",
    hindiText: "कोई पॉलिश नहीं, कोई पानी नहीं, पूरी असली परत। पूरे 24 कैरेट सोने की परत जो आपकी त्वचा को छुएगी।"
  },
  {
    title: "Unyielding Everyday Durability",
    descriptionText: "Enjoy complete freedom of wear. Engineered to resist water, harsh soaps, perfumes, and perspiration. Perfect for daily wear as your primary elegance statement.",
    hindiText: "डेली जब मर्ज़ी डालो; पानी लगे, साबुन लगे, पसीना आये - कोई दिक्कत नहीं।"
  },
  {
    title: "Free Free Pan-India Insured Shipping",
    descriptionText: "Each royal box is shipped completely free of charge across India, safely packaged in a secure luxury box with active tracking and delivery verification.",
    hindiText: "पूरे भारत में मुफ़्त सुरक्षित शिपिंग। हर पार्सल पूरी सुरक्षा के साथ आपके घर तक।"
  }
];

export const CATEGORIES = {
  solitaires: {
    title: "Royal Solitaires & Ornaments",
    sub: "Delicate creations handcrafted for elite style and daily grace",
    priceRange: "₹4,500 - ₹7,500",
  },
  masterpieces: {
    title: "Imperial Masterpieces",
    sub: "Grand statement jewelry of unmatched majesty and royal beauty",
    priceRange: "₹19,500 - ₹25,000",
  }
};

export const PRODUCTS: Product[] = [
  // Solitaires category
  {
    id: "baliyan",
    name: "Ladies Baliyan (Pair)",
    hindiName: "लेडीज वालियां जोड़ी",
    description: "Classic circular hollow hoops layered with pure 24K gold patra. Designed with precision to radiate rich heritage shimmer on daily wear.",
    startingRange: "₹4,500 - ₹7,500",
    category: "solitaires",
    imageSeed: "baliyan"
  },
  {
    id: "jhumki",
    name: "Ladies Jhumki (Pair)",
    hindiName: "लेडीज झुमकी जोड़ी",
    description: "Ornate traditional dome earrings featuring mesmerizing hollow-crafted visual patterns and delightful dangling pearls that catch the warm light.",
    startingRange: "₹4,500 - ₹7,500",
    category: "solitaires",
    imageSeed: "jhumki"
  },
  {
    id: "ring",
    name: "Ladies Ring",
    hindiName: "लेडीज अंगूठी",
    description: "Majestic crowning rings featuring complex geometric custom filigree and broad royal motifs, fully comfort-fitted for everyday elegance.",
    startingRange: "₹4,500 - ₹7,500",
    category: "solitaires",
    imageSeed: "ring"
  },
  {
    id: "earring",
    name: "Ladies Earring Pair",
    hindiName: "लेडीज टॉप्स जोड़ी",
    description: "Stately studs and delicate droplet earrings designed to be lightweight, yet display full high-polish pure gold surfaces.",
    startingRange: "₹4,500 - ₹7,500",
    category: "solitaires",
    imageSeed: "earring"
  },

  // Masterpieces category
  {
    id: "chain",
    name: "Ladies Chain",
    hindiName: "लेडीज चेन",
    description: "Extremely strong, flat interlocking links with a high-gloss finish. Specially reinforced to endure daily water contact without wear.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "chain"
  },
  {
    id: "kangan",
    name: "Ladies Pair Kangan",
    hindiName: "लेडीज कंगन जोड़ी",
    description: "Authentic heavy wrist bangles layered in thick 24K gold sheet with a robust internal core. Classic royal texture detailing.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "kangan"
  },
  {
    id: "neckset",
    name: "Ladies Neckset",
    hindiName: "लेडीज नैकसेट",
    description: "A gorgeous premium necklace of delicate proportions, curated directly to grace key celebratory moments with imperial shine.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "neckset"
  },
  {
    id: "chainset",
    name: "Ladies Chain Set",
    hindiName: "लेडीज चेन सेट",
    description: "Premium unified chain, beautifully connected with a masterfully crafted central pendant, plus matching pair of royal gold patra earrings.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "chainset"
  },
  {
    id: "mangalsutra",
    name: "Ladies Mangalsutra",
    hindiName: "लेडीज मंगलसूत्र",
    description: "Sacred black-beaded alignment seamlessly merged with traditional 24-karat gold patra centerpiece charms.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "mangalsutra"
  },
  {
    id: "chaukar",
    name: "Ladies Chaukar Set",
    hindiName: "लेडीज चौकर सेट",
    description: "Broad, regal choker band neck-piece sitting majestically high on the neck, exhibiting stunning gold plate artistry.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "chaukar"
  },
  {
    id: "ranihaar",
    name: "Ladies Ranihaar",
    hindiName: "लेडीज रानीहार",
    description: "The crown jewel of our boutique: a spectacular, multi-tier long necklace designed to fit queens. Exquisite heavy traditional look.",
    startingRange: "₹19,500 - ₹25,000",
    category: "masterpieces",
    imageSeed: "ranihaar"
  }
];

export const SHOP_POLICIES: ShopPolicy[] = [
  {
    title: "GST Bill Guarantee",
    description: "Every single purchase is accompanied by a highly guaranteed, transparent official GST bill reflecting correct metal descriptions.",
    iconName: "ReceiptCheck"
  },
  {
    title: "Strict No Exchange Without Bill",
    description: "To prioritize authenticity, we only process eligible exchanges strictly upon representation of the original purchase invoice.",
    iconName: "FileX2"
  },
  {
    title: "No Cash Returns",
    description: "We work strictly on exchange value frameworks. Absolutely no liquid cash refunds will be authorized under any circumstances.",
    iconName: "Banknote"
  },
  {
    title: "50% Exchange Value in 5 Years",
    description: "We stand behind our Gold Patra! Bring your item within 5 years of purchase with the bill to receive a full 50% exchange value credit.",
    iconName: "Coins"
  },
  {
    title: "Gold Patra Exchange Consistency",
    description: "Our special gold patra pieces are exchangeable exclusively against another brand new Gold Patra item from our collection.",
    iconName: "Shuffle"
  },
  {
    title: "Wearability Only (No Loan Purpose)",
    description: "This jewelry is explicitly produced as high-fashion ornaments. It cannot be pledged for gold bank loans or collateral financial services.",
    iconName: "AlertTriangle"
  }
];
