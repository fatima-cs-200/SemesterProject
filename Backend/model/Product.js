import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Unisex"],
        default: "Unisex",
    },
    images: [{
        type: String,
    }],
    sizes: [{
        type: String,
    }],
    colors: [{
        type: String,
    }],
    stock: {
        type: Number,
        default: 0,
        min: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },

    // ---- Phase 3: fields used by the outfit and recommendation models ----
    brand: { type: String, trim: true },
    subcategory: { type: String, trim: true },
    slot: {
        type: String,
        enum: ["top", "bottom", "dress", "outerwear", "shoes", "jewellery", "bag", "accessory"],
    },
    discount: { type: Number, default: 0, min: 0, max: 90 },       // percent
    colorFamily: {
        type: String,
        enum: [
            "black", "white", "grey", "navy", "beige", "brown", "red", "pink", "yellow",
            "orange", "green", "blue", "purple", "gold", "silver", "multi",
        ],
    },
    dominantColor: { type: String },                                // hex, e.g. "#1a1a1a"
    colorTemperature: { type: String, enum: ["warm", "cool", "neutral"] },
    formality: { type: String, enum: ["casual", "smart-casual", "formal", "party"] },
    styleTags: [{ type: String, lowercase: true, trim: true }],
    occasionTags: [{ type: String, lowercase: true, trim: true }],
    seasonTags: [{ type: String, enum: ["spring", "summer", "autumn", "winter"] }],
    metalTone: { type: String, enum: ["gold", "silver", "rose-gold", "mixed"] }, // jewellery only

    // Updated by the review system in a later phase, never set by users
    avgRating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
}, {
    timestamps: true
});

// Indexes for the searches and filters we will use
productSchema.index({ name: "text", description: "text", brand: "text", styleTags: "text" });
productSchema.index({ category: 1, gender: 1 });
productSchema.index({ slot: 1, gender: 1, isActive: 1 });
productSchema.index({ price: 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
