import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        select: false,          // never returned by queries unless asked for with .select("+password")
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
    },
    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User",
    },
    profileImage: {
        type: String,
        default: "",
    },

    // ---- Phase 4: style preferences (used for cold-start recommendations) ----
    preferences: {
        styles: [{ type: String, lowercase: true, trim: true }],
        colors: [{ type: String, lowercase: true, trim: true }],
        occasions: [{ type: String, lowercase: true, trim: true }],
        budgetMin: { type: Number, min: 0 },
        budgetMax: { type: Number, min: 0 },
        sizes: {
            top: { type: String, trim: true },
            bottom: { type: String, trim: true },
            shoes: { type: String, trim: true },
        },
    },
    onboardingCompleted: {
        type: Boolean,
        default: false,
    },
    isActive: {
        type: Boolean,
        default: true,          // admins can disable an account instead of deleting it
    },
}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;
