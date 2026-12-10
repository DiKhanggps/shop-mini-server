// Bắt các đường dẫn không tồn tại
export function notFound(req, res) {
  res.status(404).json({ message: `Không tìm thấy ${req.method} ${req.originalUrl}` });
}

// Middleware xử lý lỗi tập trung (bắt buộc đủ 4 tham số để Express nhận diện)
// Express 5 tự động chuyển các lỗi bị ném ra trong hàm async tới đây
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Lỗi khóa ngoại khi thêm/sửa tham chiếu tới ID không tồn tại (ví dụ: categoryId không có trong bảng categories)
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ message: "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)" });
  }

  // Lỗi khóa ngoại khi xóa bản ghi đang được bảng khác tham chiếu tới (ví dụ: sản phẩm đã nằm trong đơn hàng)
  if (err.code === "ER_ROW_IS_REFERENCED_2") {
    return res.status(409).json({ message: "Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)" });
  }

  // Lỗi trùng lặp dữ liệu ở các cột có ràng buộc UNIQUE
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ message: "Dữ liệu bị trùng" });
  }

  // Trả về mã lỗi từ HttpError (404, 409...) hoặc mặc định 500 nếu là lỗi hệ thống không lường trước
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? "Lỗi máy chủ, vui lòng thử lại sau" : err.message,
  });
}