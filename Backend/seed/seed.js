// Fills the database with realistic sample categories and products.
//   npm run seed          adds or updates the sample products (safe to run again)
//   npm run seed:reset    deletes ALL products first, then seeds
import "dotenv/config";
import mongoose from "mongoose";

import Category from "../model/Category.js";
import Product from "../model/Product.js";
import { CATEGORIES, buildProducts } from "./seedData.js";

if (process.env.NODE_ENV === "production") {
    console.error("Refusing to seed when NODE_ENV=production.");
    process.exit(1);
}

if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is not set. Check Backend/.env");
    process.exit(1);
}

const reset = process.argv.includes("--reset");

const run = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to ${mongoose.connection.name}`);

    if (reset) {
        const { deletedCount } = await Product.deleteMany({});
        console.log(`Reset: removed ${deletedCount} existing products.`);
    }

    // Categories (created only if missing)
    const categoryIds = {};
    for (const category of CATEGORIES) {
        const doc = await Category.findOneAndUpdate(
            { name: category.name },
            { $setOnInsert: category },
            { upsert: true, returnDocument: "after" }
        );
        categoryIds[category.name] = doc._id;
    }
    console.log(`Categories ready: ${Object.keys(categoryIds).length}`);

    // Products (matched by name, so running twice does not create duplicates)
    const products = buildProducts(categoryIds);
    const result = await Product.bulkWrite(
        products.map((product) => ({
            updateOne: {
                filter: { name: product.name },
                update: { $set: product },
                upsert: true,
                setDefaultsOnInsert: true,
            },
        }))
    );

    console.log(`Products: ${result.upsertedCount} created, ${result.modifiedCount} updated, ${products.length} total in seed.`);

    const bySlot = {};
    products.forEach((p) => { bySlot[p.slot] = (bySlot[p.slot] || 0) + 1; });
    console.log("By slot:", bySlot);

    await mongoose.disconnect();
};

run().catch(async (error) => {
    console.error("Seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
});
