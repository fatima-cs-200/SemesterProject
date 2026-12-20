const OBJECT_ID = /^[a-f\d]{24}$/i;

const formatIssues = (issues) =>
    issues.map((issue) => ({ field: issue.path.join("."), message: issue.message }));

// Checks req.body against a Zod schema.
// Unknown fields are removed, so users cannot sneak extra data into the database.
export const validateBody = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed.",
            errors: formatIssues(result.error.issues),
        });
    }

    req.body = result.data;
    next();
};

// Rejects malformed ids (like /api/products/abc) before they reach the database
export const validateObjectId = (param = "id") => (req, res, next) => {
    if (!OBJECT_ID.test(req.params[param] || "")) {
        return res.status(400).json({ message: `Invalid ${param}.` });
    }
    next();
};
