import jwt from "jsonwebtoken";

// Creates the login token the frontend stores and sends back with every request
export const signToken = (userId) =>
    jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });
