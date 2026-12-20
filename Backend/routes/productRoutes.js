import express from "express";
import { adminOnly, protect } from "../middleware/auth.js";

import {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from "../controllers/Product/add_product.js";
import { validateBody, validateObjectId } from "../middleware/validate.js";
import { createProductSchema, updateProductSchema } from "../validators/productValidator.js";

const router = express.Router();

router.post("/", protect, adminOnly, validateBody(createProductSchema), addProduct);
router.get("/", getAllProducts);
router.get("/:id", validateObjectId(), getProductById);
router.put("/:id", protect, adminOnly, validateObjectId(), validateBody(updateProductSchema), updateProduct);
router.delete("/:id", protect, adminOnly, validateObjectId(), deleteProduct);

export default router;
