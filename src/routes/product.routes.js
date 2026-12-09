import { Router } from "express";
import * as productController from "../controllers/product.controller.js";

const router = Router();

// Định nghĩa các route con (phần tiếp nối sau tiền tố "/api/products" đã gắn ở src/app.js)
router.get("/", productController.getAll);          // GET    /api/products
router.get("/:id", productController.getById);      // GET    /api/products/1
router.post("/", productController.create);         // POST   /api/products
router.put("/:id", productController.update);       // PUT    /api/products/1
router.delete("/:id", productController.remove);    // DELETE /api/products/1

export default router;