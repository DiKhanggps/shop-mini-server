import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import { idParamSchema, productQuerySchema, productSchema } from "../validators/product.schema.js";

const router = Router();

// Kiểm tra query string trước khi tìm kiếm/phân trang
router.get("/", validate(productQuerySchema, "query"), productController.getAll);

// Kiểm tra :id là số nguyên dương trước khi xem chi tiết
router.get("/:id", validate(idParamSchema, "params"), productController.getById);

// Kiểm tra req.body trước khi thêm mới sản phẩm
router.post("/", validate(productSchema), productController.create);

// Kiểm tra đồng thời cả :id trên URL và dữ liệu cập nhật trong req.body
router.put("/:id", validate(idParamSchema, "params"), validate(productSchema), productController.update);

// Kiểm tra :id trước khi xóa sản phẩm
router.delete("/:id", validate(idParamSchema, "params"), productController.remove);

export default router;