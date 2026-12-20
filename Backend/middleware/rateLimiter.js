import rateLimit from "express-rate-limit";

const base = { standardHeaders: "draft-8", legacyHeaders: false };

// Whole API: generous, only stops runaway scripts
export const apiLimiter = rateLimit({
    ...base,
    windowMs: 15 * 60 * 1000,
    limit: 500,
    message: { message: "Too many requests. Please slow down." },
});

// Login: only FAILED attempts count, which blocks password guessing
export const loginLimiter = rateLimit({
    ...base,
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: { message: "Too many failed login attempts. Try again in 15 minutes." },
});

// Registration: stops mass account creation
export const registerLimiter = rateLimit({
    ...base,
    windowMs: 60 * 60 * 1000,
    limit: 20,
    message: { message: "Too many sign-ups from this connection. Try again later." },
});
