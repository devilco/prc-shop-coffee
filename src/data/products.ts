export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  themeColor: string;
  gradient: string;
  accentColor: string;
  /** Path under /public where frame images live (optional — used for canvas scrubber) */
  folderPath?: string;
  /** Total number of canvas frames (optional) */
  frameCount?: number;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageUrl: string; imageAlt: string };
  freshnessSection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    processingParams: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
}

export const products: Product[] = [
  {
    id: "coffee",
    name: "The Perfect Brew",
    subName: "For Every Moment.",
    price: "$24.99",
    description: "Single Origin · Artisan Roasted · Small Batch",
    themeColor: "#C8A27A",
    accentColor: "#D4A96A",
    gradient: "linear-gradient(135deg, #1a0f05 0%, #2d1a0a 50%, #1a0f05 100%)",
    /** Canvas frame sequence lives at /images/coffee */
    folderPath: "/images/coffee",
    frameCount: 240,
    features: ["Single Origin", "Light Roast", "Floral Aroma"],
    stats: [
      { label: "Origin", val: "Ethiopia" },
      { label: "Roast", val: "Light" },
      { label: "Altitude", val: "2000m+" },
    ],
    section1: { title: "Ethiopian Yirgacheffe.", subtitle: "The birthplace of coffee." },
    section2: { title: "Floral & citrus brilliance.", subtitle: "Hand-selected beans grown at high altitude." },
    section3: { title: "Artisan light roast.", subtitle: "Precision roasted to preserve delicate complexity." },
    section4: { title: "Pure single origin.", subtitle: "From one farm. One terroir. One cup." },
    detailsSection: {
      title: "Elevated Terroir",
      description:
        "Sourced from the highlands of Ethiopia, these beans develop complex floral aromas and bright citrus acidity. Carefully roasted in small batches for maximum clarity and expression. Every cup tells the story of the land.",
      imageUrl:
        "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Ethiopian Coffee Beans",
    },
    freshnessSection: {
      title: "Roasted Fresh, Delivered Fast",
      description:
        "Every bag is roasted to order and sealed immediately to preserve aromatics. No bulk roasting. No warehouse aging. Just peak freshness in every bag.",
    },
    buyNowSection: {
      price: "$24.99",
      unit: "per 250g bag",
      processingParams: ["Small Batch Roasted", "Ethically Sourced", "Freshly Packed"],
      deliveryPromise: "Roasted within 24 hours of shipping.",
      returnPolicy: "Love your brew or receive a replacement.",
    },
  },
  {
    id: "espresso",
    name: "Midnight Espresso Blend",

    subName: "Bold. Intense. Signature.",
    price: "$19.99",
    description: "Signature Blend · Dark Roast · Rich Crema",
    themeColor: "#8B6355",
    accentColor: "#A0796A",
    gradient: "linear-gradient(135deg, #0d0705 0%, #1c100c 50%, #0d0705 100%)",
    features: ["Dark Roast", "High Body", "Rich Crema"],
    stats: [
      { label: "Roast", val: "Dark" },
      { label: "Intensity", val: "9/10" },
      { label: "Blend", val: "Signature" },
    ],
    section1: { title: "Midnight Espresso.", subtitle: "Engineered for intensity." },
    section2: { title: "Deep chocolate body.", subtitle: "Crafted for espresso perfection." },
    section3: { title: "Precision roasted.", subtitle: "Maximum crema. Maximum depth." },
    section4: { title: "Signature house blend.", subtitle: "Three origins. One perfect harmony." },
    detailsSection: {
      title: "Mastercrafted Blend",
      description:
        "A carefully balanced blend of three origins designed to produce bold crema and rich chocolate undertones — perfect for espresso machines and moka pots. The blend that defines PRC.",
      imageUrl:
        "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Espresso Beans",
    },
    freshnessSection: {
      title: "Peak Extraction Ready",
      description:
        "Roasted to maximize extraction efficiency while preserving the oils essential for crema formation. Degassed and sealed at the optimal rest period.",
    },
    buyNowSection: {
      price: "$19.99",
      unit: "per 250g bag",
      processingParams: ["Dark Roasted", "Fresh Packed", "Crema Optimized"],
      deliveryPromise: "Fast shipping in aroma-sealed packaging.",
      returnPolicy: "Satisfaction guaranteed.",
    },
  },
  {
    id: "coldbrew",
    name: "Cold Brew Reserve",
    subName: "Smooth. Balanced. Refined.",
    price: "$22.50",
    description: "Medium Roast · Low Acidity · Specialty Grade",
    themeColor: "#6D7F8C",
    accentColor: "#7E9BAA",
    gradient: "linear-gradient(135deg, #060d10 0%, #0f1e24 50%, #060d10 100%)",
    features: ["Medium Roast", "Low Acidity", "Specialty Grade"],
    stats: [
      { label: "Roast", val: "Medium" },
      { label: "Acidity", val: "Low" },
      { label: "Process", val: "Washed" },
    ],
    section1: { title: "Cold Brew Reserve.", subtitle: "Crafted for smoothness." },
    section2: { title: "Balanced profile.", subtitle: "Low acidity for long steeping." },
    section3: { title: "Specialty selected beans.", subtitle: "Optimized for 18-hour extraction." },
    section4: { title: "Cold perfection.", subtitle: "Patience rewarded in every sip." },
    detailsSection: {
      title: "Designed for Cold Extraction",
      description:
        "Specially selected beans roasted to medium depth to ensure smooth cold brew with chocolate and nut undertones. Cupped and calibrated for consistent results every steep.",
      imageUrl:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop",
      imageAlt: "Cold Brew Coffee",
    },
    freshnessSection: {
      title: "Precision Roasting",
      description:
        "Every batch is cupped and calibrated to maintain consistent flavor in cold extraction methods. Nitrogen-flushed for maximum shelf life.",
    },
    buyNowSection: {
      price: "$22.50",
      unit: "per 250g bag",
      processingParams: ["Medium Roast", "Low Acidity", "Cold Brew Optimized"],
      deliveryPromise: "Shipped in nitrogen-flushed bags.",
      returnPolicy: "Freshness guaranteed.",
    },
  },
];
