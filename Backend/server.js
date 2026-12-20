// dotenv must load first, before any other file reads process.env
import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";
import { checkEnv } from "./config/env.js";

checkEnv();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
