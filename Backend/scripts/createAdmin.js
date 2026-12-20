// Creates (or promotes) an admin account.
//   npm run create-admin -- "Your Name" you@email.com YourPassword1
import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../model/User.js";

const [name, rawEmail, password] = process.argv.slice(2);

if (!name || !rawEmail || !password) {
    console.error('Usage: npm run create-admin -- "Name" email password');
    process.exit(1);
}

if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    console.error("Password must be at least 8 characters with a letter and a number.");
    process.exit(1);
}

const email = rawEmail.trim().toLowerCase();

const run = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    const existing = await User.findOne({ email });

    if (existing) {
        existing.role = "Admin";
        existing.isActive = true;
        await existing.save();
        console.log(`${email} already existed. Promoted to Admin (password unchanged).`);
    } else {
        await User.create({
            name,
            email,
            role: "Admin",
            password: await bcrypt.hash(password, 12),
        });
        console.log(`Admin created: ${email}`);
    }

    await mongoose.disconnect();
};

run().catch(async (error) => {
    console.error("Failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
});
