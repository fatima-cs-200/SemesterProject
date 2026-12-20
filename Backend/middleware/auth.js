import jwt from "jsonwebtoken";
import User from "../model/User.js";

export const ROLES = { USER: "User", ADMIN: "Admin" };

// Requires a valid "Authorization: Bearer <token>" header and loads the user
export const protect = async (req, res, next) => {
    const header = req.headers.authorization || "";

    if (!header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Please log in to continue." });
    }

    let payload;
    try {
        payload = jwt.verify(header.slice(7).trim(), process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ message: "Your session has expired. Please log in again." });
    }

    const user = await User.findById(payload.id);

    if (!user || !user.isActive) {
        return res.status(401).json({ message: "Account not found or disabled." });
    }

    req.user = user;
    next();
};

// Use after protect: only admins may continue
export const adminOnly = (req, res, next) => {
    if (req.user?.role === ROLES.ADMIN) return next();
    return res.status(403).json({ message: "Admin access only." });
};

// Use after protect: a user may only act on their own account (admins on any)
export const selfOrAdmin = (req, res, next) => {
    if (req.user.role === ROLES.ADMIN || req.user._id.toString() === req.params.id) return next();
    return res.status(403).json({ message: "You do not have access to this account." });
};

// Use after protect on create routes: the owner is always the logged-in user,
// so nobody can create a cart, order or review in someone else's name
export const setOwner = (field = "user") => (req, res, next) => {
    req.body = req.body || {};
    const adminProvided = req.user.role === ROLES.ADMIN && req.body[field];
    if (!adminProvided) req.body[field] = req.user._id;
    next();
};

// Use after protect on /:id routes: only the owner (or an admin) may continue
export const ownerOrAdmin = (Model, field = "user") => async (req, res, next) => {
    const doc = await Model.findById(req.params.id).select(field);

    if (!doc) return res.status(404).json({ message: "Not found." });

    const isAdmin = req.user.role === ROLES.ADMIN;
    const isOwner = doc[field] && doc[field].toString() === req.user._id.toString();

    if (!isOwner && !isAdmin) {
        return res.status(403).json({ message: "You do not have access to this resource." });
    }

    // A normal user cannot hand their document to someone else
    if (!isAdmin && req.body) delete req.body[field];

    next();
};
