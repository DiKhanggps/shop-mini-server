import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  orderQuerySchema,
  orderSchema,
  updateOrderStatusSchema,
} from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

const router = Router();

// Lọc danh sách đơn hàng theo trạng thái (?status=pending)
router.get("/", validate(orderQuerySchema, "query"), orderController.getAll);

// Xem chi tiết 1 đơn hàng
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);

// Tạo đơn hàng mới (trừ tồn kho)
router.post("/", validate(orderSchema), orderController.create);

// Đổi trạng thái đơn hàng (nếu chuyển sang cancelled sẽ cộng lại tồn kho)
router.patch(
  "/:id/status",
  validate(idParamSchema, "params"),
  validate(updateOrderStatusSchema),
  orderController.updateStatus
);

export default router;