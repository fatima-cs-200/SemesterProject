// Runs when no route matches
export const notFound = (req, res) => {
    res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// One place that turns any error into a clean JSON response
// (Express 5 sends errors from async handlers here automatically)
export const errorHandler = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    let status = err.statusCode || err.status || 500;
    let message = err.message || "Server error.";
    let errors;

    if (err.type === "entity.parse.failed") {
        status = 400;
        message = "Invalid JSON in request body.";
    } else if (err.name === "ValidationError") {
        status = 400;
        message = "Validation failed.";
        errors = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
    } else if (err.name === "CastError") {
        status = 400;
        message = `Invalid value for ${err.path}.`;
    } else if (err.code === 11000) {
        status = 409;
        message = `${Object.keys(err.keyValue || {})[0] || "Value"} already exists.`;
    } else if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
        status = 401;
        message = "Invalid or expired token.";
    }

    if (status >= 500) {
        console.error(err);
        if (process.env.NODE_ENV === "production") message = "Internal server error.";
    }

    res.status(status).json({ message, ...(errors && { errors }) });
};
