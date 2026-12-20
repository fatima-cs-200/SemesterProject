// Checks environment variables once at startup so problems show up immediately,
// not later as confusing errors.
const REQUIRED = ["MONGO_URI"];
const RECOMMENDED = ["JWT_SECRET"]; // needed from Phase 4 (authentication)

export const checkEnv = () => {
    const missing = REQUIRED.filter((key) => !process.env[key]);

    if (missing.length > 0) {
        console.error(`Missing required environment variables: ${missing.join(", ")}`);
        console.error("Create Backend/.env (see .env.example) and restart.");
        process.exit(1);
    }

    RECOMMENDED.filter((key) => !process.env[key]).forEach((key) => {
        console.warn(`Warning: ${key} is not set. It will be required from Phase 4.`);
    });
};
