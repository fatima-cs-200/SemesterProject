import {
    SLOTS, FORMALITY, SEASONS, COLOR_FAMILIES, COLOR_TEMPERATURES, METAL_TONES, GENDERS,
} from "../validators/productValidator.js";

// Which category each slot belongs to
export const CATEGORY_BY_SLOT = {
    top: "Tops",
    bottom: "Bottoms",
    dress: "Dresses",
    outerwear: "Outerwear",
    shoes: "Shoes",
    jewellery: "Jewellery",
    bag: "Bags",
    accessory: "Accessories",
};

export const CATEGORIES = Object.values(CATEGORY_BY_SLOT).map((name) => ({
    name,
    description: `${name} collection`,
}));

// colour name -> [hex, colour family]
const COLORS = {
    White: ["#f5f5f5", "white"],
    Black: ["#1a1a1a", "black"],
    Grey: ["#8e8e8e", "grey"],
    Navy: ["#1f2a44", "navy"],
    "Sky Blue": ["#87b5e0", "blue"],
    "Denim Blue": ["#4a6fa5", "blue"],
    "Sage Green": ["#9caf88", "green"],
    Olive: ["#6b7040", "green"],
    Beige: ["#d8c3a5", "beige"],
    Camel: ["#c19a6b", "brown"],
    Brown: ["#6b4423", "brown"],
    Burgundy: ["#6d1a36", "red"],
    "Blush Pink": ["#e8b4b8", "pink"],
    Mustard: ["#d4a017", "yellow"],
    Gold: ["#c9a227", "gold"],
    Silver: ["#c0c0c0", "silver"],
    "Rose Gold": ["#b76e79", "gold"],
};

// Simple colour-temperature rule used as a feature for the outfit model
const FAMILY_TEMPERATURE = {
    black: "neutral", white: "neutral", grey: "neutral", navy: "neutral", multi: "neutral",
    beige: "warm", brown: "warm", red: "warm", pink: "warm", yellow: "warm", orange: "warm", gold: "warm",
    blue: "cool", green: "cool", purple: "cool", silver: "cool",
};

const METAL_BY_COLOR = { Gold: "gold", Silver: "silver", "Rose Gold": "rose-gold" };

const BRANDS = ["Maison Noor", "Urban Thread", "Atelier Lune", "Northline", "Studio Vela", "Casa Ora"];
const ALL_SEASONS = ["spring", "summer", "autumn", "winter"];

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL"];
const SIZES_BY_SLOT = {
    top: CLOTHING_SIZES,
    bottom: CLOTHING_SIZES,
    dress: CLOTHING_SIZES,
    outerwear: CLOTHING_SIZES,
    shoes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    jewellery: ["One Size"],
    bag: ["One Size"],
    accessory: ["One Size"],
};

// Each template becomes one product per colour
const TEMPLATES = [
    // ---- Tops ----
    { name: "Cotton Crew T-Shirt", slot: "top", sub: "T-Shirts", gender: "Unisex", price: 18, formality: "casual",
      style: ["basic", "minimal"], occasion: ["everyday", "travel"], season: ALL_SEASONS,
      colors: ["White", "Black", "Navy"], desc: "Soft everyday cotton tee with a clean crew neckline." },
    { name: "Oxford Button-Down Shirt", slot: "top", sub: "Shirts", gender: "Male", price: 42, formality: "smart-casual",
      style: ["classic", "preppy"], occasion: ["office", "dinner"], season: ["spring", "autumn"],
      colors: ["White", "Sky Blue"], desc: "Crisp oxford cotton shirt that works with or without a blazer." },
    { name: "Satin Blouse", slot: "top", sub: "Blouses", gender: "Female", price: 55, formality: "smart-casual",
      style: ["elegant", "feminine"], occasion: ["office", "dinner", "wedding"], season: ["spring", "summer", "autumn"],
      colors: ["Blush Pink", "Beige", "Black"], desc: "Fluid satin blouse with a soft drape and subtle sheen." },
    { name: "Ribbed Knit Sweater", slot: "top", sub: "Sweaters", gender: "Unisex", price: 48, formality: "casual",
      style: ["cozy", "minimal"], occasion: ["everyday", "weekend"], season: ["autumn", "winter"],
      colors: ["Camel", "Grey", "Burgundy"], desc: "Warm ribbed knit with a relaxed fit." },
    { name: "Linen Camp Shirt", slot: "top", sub: "Shirts", gender: "Male", price: 38, formality: "casual",
      style: ["relaxed", "resort"], occasion: ["vacation", "weekend"], season: ["summer"],
      colors: ["Beige", "Olive"], desc: "Breathable linen shirt with an open collar for hot days." },

    // ---- Bottoms ----
    { name: "Slim Fit Chinos", slot: "bottom", sub: "Chinos", gender: "Male", price: 45, formality: "smart-casual",
      style: ["classic"], occasion: ["office", "weekend"], season: ["spring", "summer", "autumn"],
      colors: ["Beige", "Navy", "Olive"], desc: "Stretch cotton chinos with a tapered, tidy leg." },
    { name: "High-Rise Straight Jeans", slot: "bottom", sub: "Jeans", gender: "Female", price: 52, formality: "casual",
      style: ["denim", "everyday"], occasion: ["everyday", "weekend"], season: ALL_SEASONS,
      colors: ["Denim Blue", "Black"], desc: "High-rise jeans with a clean straight leg." },
    { name: "Pleated Midi Skirt", slot: "bottom", sub: "Skirts", gender: "Female", price: 46, formality: "smart-casual",
      style: ["feminine", "elegant"], occasion: ["office", "dinner"], season: ["spring", "summer", "autumn"],
      colors: ["Sage Green", "Black", "Blush Pink"], desc: "Flowing pleated midi skirt that moves beautifully." },
    { name: "Tailored Trousers", slot: "bottom", sub: "Trousers", gender: "Unisex", price: 58, formality: "formal",
      style: ["classic", "minimal"], occasion: ["office", "formal"], season: ALL_SEASONS,
      colors: ["Black", "Grey", "Camel"], desc: "Sharp tailored trousers with a clean front crease." },

    // ---- Dresses ----
    { name: "Wrap Midi Dress", slot: "dress", sub: "Midi Dresses", gender: "Female", price: 78, formality: "smart-casual",
      style: ["feminine", "elegant"], occasion: ["dinner", "wedding", "party"], season: ["spring", "summer"],
      colors: ["Burgundy", "Navy", "Sage Green"], desc: "Flattering wrap dress with a tie waist and flowing skirt." },
    { name: "Satin Slip Dress", slot: "dress", sub: "Evening Dresses", gender: "Female", price: 85, formality: "party",
      style: ["elegant", "evening"], occasion: ["party", "wedding"], season: ALL_SEASONS,
      colors: ["Black", "Burgundy"], desc: "Bias-cut satin slip dress with thin straps." },

    // ---- Outerwear ----
    { name: "Tailored Blazer", slot: "outerwear", sub: "Blazers", gender: "Unisex", price: 95, formality: "formal",
      style: ["classic", "sharp"], occasion: ["office", "formal", "dinner"], season: ["spring", "autumn"],
      colors: ["Black", "Navy", "Camel"], desc: "Structured single-breasted blazer with a modern fit." },
    { name: "Denim Jacket", slot: "outerwear", sub: "Jackets", gender: "Unisex", price: 70, formality: "casual",
      style: ["denim", "street"], occasion: ["everyday", "weekend"], season: ["spring", "autumn"],
      colors: ["Denim Blue", "Black"], desc: "Classic denim jacket that layers over anything." },
    { name: "Wool Overcoat", slot: "outerwear", sub: "Coats", gender: "Unisex", price: 140, formality: "formal",
      style: ["classic", "winter"], occasion: ["office", "dinner"], season: ["winter"],
      colors: ["Camel", "Grey"], desc: "Warm wool-blend overcoat with a long, clean line." },

    // ---- Shoes ----
    { name: "Leather Sneakers", slot: "shoes", sub: "Sneakers", gender: "Unisex", price: 75, formality: "casual",
      style: ["minimal", "street"], occasion: ["everyday", "travel"], season: ALL_SEASONS,
      colors: ["White", "Black"], desc: "Minimal leather sneakers with a cushioned sole." },
    { name: "Leather Loafers", slot: "shoes", sub: "Loafers", gender: "Male", price: 90, formality: "smart-casual",
      style: ["classic", "preppy"], occasion: ["office", "dinner"], season: ALL_SEASONS,
      colors: ["Brown", "Black"], desc: "Polished leather loafers for work and dinners." },
    { name: "Block Heel Pumps", slot: "shoes", sub: "Heels", gender: "Female", price: 85, formality: "formal",
      style: ["elegant", "classic"], occasion: ["office", "party", "wedding"], season: ALL_SEASONS,
      colors: ["Black", "Beige", "Burgundy"], desc: "Comfortable block heel pumps with a pointed toe." },
    { name: "Chelsea Boots", slot: "shoes", sub: "Boots", gender: "Unisex", price: 110, formality: "smart-casual",
      style: ["classic", "street"], occasion: ["everyday", "dinner"], season: ["autumn", "winter"],
      colors: ["Black", "Brown"], desc: "Sleek leather Chelsea boots with elastic side panels." },
    { name: "Strappy Flat Sandals", slot: "shoes", sub: "Sandals", gender: "Female", price: 40, formality: "casual",
      style: ["relaxed", "resort"], occasion: ["vacation", "weekend"], season: ["summer"],
      colors: ["Beige", "Gold"], desc: "Lightweight flat sandals with adjustable straps." },

    // ---- Jewellery ----
    { name: "Pearl Drop Earrings", slot: "jewellery", sub: "Earrings", gender: "Female", price: 35, formality: "formal",
      style: ["elegant", "classic"], occasion: ["wedding", "dinner", "office"], season: ALL_SEASONS,
      colors: ["Gold", "Silver"], desc: "Freshwater-style pearl drops on a polished setting." },
    { name: "Minimal Chain Necklace", slot: "jewellery", sub: "Necklaces", gender: "Unisex", price: 30, formality: "casual",
      style: ["minimal"], occasion: ["everyday", "office"], season: ALL_SEASONS,
      colors: ["Gold", "Silver", "Rose Gold"], desc: "Fine chain necklace that layers or stands alone." },
    { name: "Statement Cuff Bracelet", slot: "jewellery", sub: "Bracelets", gender: "Female", price: 45, formality: "party",
      style: ["bold", "evening"], occasion: ["party", "wedding"], season: ALL_SEASONS,
      colors: ["Gold", "Silver"], desc: "Wide polished cuff that lifts a simple outfit." },
    { name: "Classic Analog Watch", slot: "jewellery", sub: "Watches", gender: "Unisex", price: 120, formality: "smart-casual",
      style: ["classic", "minimal"], occasion: ["office", "everyday"], season: ALL_SEASONS,
      colors: ["Silver", "Gold", "Rose Gold"], desc: "Slim analog watch with a clean dial and metal case." },

    // ---- Bags and accessories ----
    { name: "Leather Tote Bag", slot: "bag", sub: "Totes", gender: "Female", price: 98, formality: "smart-casual",
      style: ["classic", "minimal"], occasion: ["office", "everyday"], season: ALL_SEASONS,
      colors: ["Black", "Camel", "Burgundy"], desc: "Roomy structured tote that fits a laptop." },
    { name: "Mini Crossbody Bag", slot: "bag", sub: "Crossbody", gender: "Female", price: 60, formality: "casual",
      style: ["minimal", "street"], occasion: ["everyday", "party"], season: ALL_SEASONS,
      colors: ["Black", "Blush Pink"], desc: "Compact crossbody with an adjustable strap." },
    { name: "Canvas Backpack", slot: "bag", sub: "Backpacks", gender: "Unisex", price: 55, formality: "casual",
      style: ["street", "practical"], occasion: ["travel", "everyday"], season: ALL_SEASONS,
      colors: ["Olive", "Black"], desc: "Durable canvas backpack with padded straps." },
    { name: "Silk Scarf", slot: "accessory", sub: "Scarves", gender: "Female", price: 28, formality: "smart-casual",
      style: ["elegant"], occasion: ["office", "dinner"], season: ["spring", "autumn"],
      colors: ["Mustard", "Navy"], desc: "Lightweight silk scarf to wear at the neck or on a bag." },
    { name: "Leather Belt", slot: "accessory", sub: "Belts", gender: "Male", price: 32, formality: "smart-casual",
      style: ["classic"], occasion: ["office"], season: ALL_SEASONS,
      colors: ["Brown", "Black"], desc: "Full-grain leather belt with a brushed buckle." },
];

// Small seeded random generator, so every run creates the same data
const mulberry32 = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Placeholder image in the product's own colour (replace with real photos later)
const placeholderImage = (name, hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const textColor = 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "1a1a1a" : "ffffff";
    const text = encodeURIComponent(name).replace(/%20/g, "+");
    return `https://placehold.co/600x800/${hex.slice(1)}/${textColor}?text=${text}`;
};

// categoryIds: { Tops: ObjectId, Bottoms: ObjectId, ... }
export const buildProducts = (categoryIds, seed = 2026) => {
    const random = mulberry32(seed);
    const products = [];
    let index = 0;

    for (const t of TEMPLATES) {
        for (const colorName of t.colors) {
            const [hex, family] = COLORS[colorName];
            const name = `${colorName} ${t.name}`;

            products.push({
                name,
                description: `${t.desc} Shown in ${colorName.toLowerCase()}.`,
                price: t.price,
                category: categoryIds[CATEGORY_BY_SLOT[t.slot]],
                gender: t.gender,
                images: [placeholderImage(name, hex)],
                sizes: SIZES_BY_SLOT[t.slot],
                colors: [colorName],
                stock: random() < 0.06 ? 0 : 5 + Math.floor(random() * 45),
                isActive: true,
                brand: BRANDS[index % BRANDS.length],
                subcategory: t.sub,
                slot: t.slot,
                discount: random() < 0.22 ? [10, 15, 20, 25][Math.floor(random() * 4)] : 0,
                colorFamily: family,
                dominantColor: hex,
                colorTemperature: FAMILY_TEMPERATURE[family],
                formality: t.formality,
                styleTags: t.style,
                occasionTags: t.occasion,
                seasonTags: t.season,
                ...(t.slot === "jewellery" && { metalTone: METAL_BY_COLOR[colorName] }),
            });
            index += 1;
        }
    }

    return products;
};

// Exported so tests can check the data uses only allowed values
export const ALLOWED = { SLOTS, FORMALITY, SEASONS, COLOR_FAMILIES, COLOR_TEMPERATURES, METAL_TONES, GENDERS };
