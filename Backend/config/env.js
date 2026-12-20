// Checks environment variables once at startup so problems show up immediately,
// not later as confusing errors.
const REQUIRED = ["MONGO_URI", "JWT_SECRET"];

export const checkEnv = () => {
    const missing = REQUIRED.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        console.error(`Missing required environment variables: ${missing.join(", ")}`);
        console.error("Create Backend/.env (see .env.example) and restart.");
        process.exit(1);
    }

    if (process.env.JWT_SECRET.length < 16) {
        console.error("JWT_SECRET is too short. Use at least 16 random characters.");
        process.exit(1);
    }
};
