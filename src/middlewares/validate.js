// Middleware kiểm tra dữ liệu đầu vào bằng schema zod
// source nhận 1 trong 3 nguồn dữ liệu: "body" | "query" | "params"
export const validate = (schema, source = "body") => (req, res, next) => {
  const result = schema.safeParse(req[source]);

  // Nếu dữ liệu sai quy tắc, trả ngay mã 400 kèm danh sách lỗi từng trường
  if (!result.success) {
    return res.status(400).json({
      message: "Dữ liệu không hợp lệ",
      errors: result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
    });
  }

  // Express 5 đặt req.query ở chế độ chỉ đọc (read-only), nên lưu dữ liệu đã chuẩn hóa vào req.valid
  req.valid = { ...req.valid, [source]: result.data };
  next();
};