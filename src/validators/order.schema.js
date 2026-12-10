import { z } from "zod";

// Danh sách các trạng thái hợp lệ của đơn hàng (khớp với kiểu ENUM trong bảng orders của MySQL)
export const ORDER_STATUSES = ["pending", "confirmed", "shipping", "delivered", "cancelled"];

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
  phone: z.string().trim().regex(/^0\d{9}$/, "Số điện thoại gồm 10 số, bắt đầu bằng 0"),
  address: z.string().trim().min(5, "Địa chỉ quá ngắn").max(255),
  items: z
    .array(
      z.object({
        productId: z.coerce.number().int().positive(),
        quantity: z.coerce.number().int().min(1, "Số lượng tối thiểu là 1").max(99),
      })
    )
    .min(1, "Giỏ hàng đang trống"),
});

// 1. Quy tắc kiểm tra query ?status=... (cho phép bỏ trống để lấy tất cả đơn hàng)
export const orderQuerySchema = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
});

// 2. Quy tắc kiểm tra body khi cập nhật trạng thái đơn hàng
export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});