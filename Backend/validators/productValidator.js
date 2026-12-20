import { z } from "zod";

// Allowed values, shared with the seed data and (later) the ML service
export const SLOTS = ["top", "bottom", "dress", "outerwear", "shoes", "jewellery", "bag", "accessory"];
export const FORMALITY = ["casual", "smart-casual", "formal", "party"];
export const SEASONS = ["spring", "summer", "autumn", "winter"];
export const COLOR_FAMILIES = [
    "black", "white", "grey", "navy", "beige", "brown", "red", "pink", "yellow",
    "orange", "green", "blue", "purple", "gold", "silver", "multi",
];
export const COLOR_TEMPERATURES = ["warm", "cool", "neutral"];
export const METAL_TONES = ["gold", "silver", "rose-gold", "mixed"];
export const GENDERS = ["Male", "Female", "Unisex"];

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Must be a valid id");
const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i, "Must be a hex color like #1a1a1a");
const tags = z.array(z.string().trim().toLowerCase().min(1).max(30)).max(20);

const productFields = z.object({
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().min(5).max(2000),
    price: z.number().positive().max(1_000_000),
    category: objectId,
    gender: z.enum(GENDERS),
    images: z.array(z.url()).max(10),
    sizes: z.array(z.string().trim().min(1).max(10)).max(20),
    colors: z.array(z.string().trim().min(1).max(30)).max(20),
    stock: z.number().int().min(0).max(100000),
    isActive: z.boolean(),

    // Fields used by the outfit and recommendation models
    brand: z.string().trim().max(60),
    subcategory: z.string().trim().max(60),
    slot: z.enum(SLOTS),
    discount: z.number().min(0).max(90),
    colorFamily: z.enum(COLOR_FAMILIES),
    dominantColor: hexColor,
    colorTemperature: z.enum(COLOR_TEMPERATURES),
    formality: z.enum(FORMALITY),
    styleTags: tags,
    occasionTags: tags,
    seasonTags: z.array(z.enum(SEASONS)).max(4),
    metalTone: z.enum(METAL_TONES),
});

// Creating a product: these four are required, everything else is optional
export const createProductSchema = productFields
    .partial()
    .required({ name: true, description: true, price: true, category: true });

// Updating a product: any field, but at least one
export const updateProductSchema = productFields
    .partial()
    .refine((data) => Object.keys(data).length > 0, "Provide at least one field to update.");
