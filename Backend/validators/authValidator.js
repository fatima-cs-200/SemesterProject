import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address"));

// bcrypt only uses the first 72 bytes, so longer passwords are rejected
const password = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters")
    .regex(/[A-Za-z]/, "Password must contain a letter")
    .regex(/\d/, "Password must contain a number");

export const registerSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
    email,
    password,
    gender: z.enum(["Male", "Female", "Other"]).optional(),
});

export const loginSchema = z.object({
    email,
    password: z.string().min(1, "Password is required"),
});

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: password,
});

const tagList = z.array(z.string().trim().toLowerCase().min(1).max(30)).max(15);

const preferencesSchema = z.object({
    styles: tagList,
    colors: tagList,
    occasions: tagList,
    budgetMin: z.number().min(0).max(1_000_000),
    budgetMax: z.number().min(0).max(1_000_000),
    sizes: z.object({
        top: z.string().trim().max(10),
        bottom: z.string().trim().max(10),
        shoes: z.string().trim().max(10),
    }).partial(),
}).partial().refine(
    (p) => p.budgetMin === undefined || p.budgetMax === undefined || p.budgetMin <= p.budgetMax,
    "Minimum budget cannot be higher than maximum budget"
);

// Role, password and email cannot be changed here
export const updateProfileSchema = z.object({
    name: z.string().trim().min(2).max(60),
    gender: z.enum(["Male", "Female", "Other"]),
    profileImage: z.union([z.url(), z.literal("")]),
    preferences: preferencesSchema,
    onboardingCompleted: z.boolean(),
}).partial().refine((data) => Object.keys(data).length > 0, "Provide at least one field to update.");
