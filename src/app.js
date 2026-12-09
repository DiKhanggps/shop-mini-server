import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes.js";

// Khởi tạo đối tượng ứng dụng Express
const app = express();

// 1. Middleware dùng chung
// Cho phép front-end (chạy ở cổng khác như Vite 5173) gửi request sang API mà không bị trình duyệt chặn (CORS)
app.use(cors());

// Tự động phân tích (parse) dữ liệu JSON từ phần thân request (body) và gán vào biến req.body
app.use(express.json());

// 2. Endpoint kiểm tra trạng thái server (Health Check)
// Dùng để xác nhận server đang hoạt động bình thường và trả về thời gian hiện tại theo chuẩn ISO
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 3. Gắn nhóm route quản lý sản phẩm
// Mọi request bắt đầu bằng "/api/products" sẽ được chuyển tiếp vào productRoutes xử lý
app.use("/api/products", productRoutes);

// 4. Middleware xử lý lỗi 404 (Not Found)
// Chạy cuối cùng nếu request không khớp với bất kỳ route nào đã khai báo phía trên
app.use((req, res) => {
  res.status(404).json({
    message: `Không tìm thấy ${req.method} ${req.originalUrl}`,
  });
});

// Xuất app để file server.js sử dụng (và tiện cho việc viết unit test sau này)
export default app;