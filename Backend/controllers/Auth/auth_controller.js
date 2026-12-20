import bcrypt from "bcryptjs";
import User from "../../model/User.js";
import { signToken } from "../../utils/token.js";

const SALT_ROUNDS = 12;

// Used when the email is unknown, so a wrong email takes as long as a wrong password
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", SALT_ROUNDS);

const publicUser = (user) => {
    const obj = user.toObject();
    delete obj.password;
    return obj;
};

// POST /api/auth/register
export const register = async (req, res) => {
    const { name, email, password, gender } = req.body;

    if (await User.exists({ email })) {
        return res.status(409).json({ message: "An account with this email already exists." });
    }

    // Only these fields are accepted. The role is always "User".
    const user = await User.create({
        name,
        email,
        gender,
        password: await bcrypt.hash(password, SALT_ROUNDS),
    });

    return res.status(201).json({
        message: "Account created successfully.",
        token: signToken(user._id),
        user: publicUser(user),
    });
};

// POST /api/auth/login
export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    const passwordOk = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);

    if (!user || !passwordOk) {
        return res.status(401).json({ message: "Invalid email or password." });
    }

    if (!user.isActive) {
        return res.status(403).json({ message: "This account has been disabled." });
    }

    return res.status(200).json({
        message: "Logged in successfully.",
        token: signToken(user._id),
        user: publicUser(user),
    });
};

// GET /api/auth/me
export const getMe = async (req, res) => {
    return res.status(200).json({ user: req.user });
};

// PUT /api/auth/me
export const updateMe = async (req, res) => {
    const { preferences, ...rest } = req.body;
    const update = { ...rest };

    if (preferences) {
        // Merge with what is saved, so sending only "styles" keeps the other preferences
        const current = req.user.preferences ? req.user.preferences.toObject() : {};
        update.preferences = {
            ...current,
            ...preferences,
            sizes: { ...(current.sizes || {}), ...(preferences.sizes || {}) },
        };
    }

    req.user.set(update);
    await req.user.save();

    return res.status(200).json({ message: "Profile updated successfully.", user: req.user });
};

// PUT /api/auth/password
export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");

    if (!(await bcrypt.compare(currentPassword, user.password))) {
        return res.status(400).json({ message: "Current password is incorrect." });
    }

    user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await user.save();

    return res.status(200).json({ message: "Password changed successfully." });
};
