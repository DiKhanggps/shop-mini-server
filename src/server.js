// Trong Node.js ES Module, đường dẫn import file cục bộ bắt buộc phải ghi rõ đuôi ".js"
import app from "./app.js";

// Lấy số cổng từ biến môi trường (.env); nếu chưa cấu hình thì mặc định dùng cổng 4000
const PORT = process.env.PORT || 4000;

// Mở cổng và bắt đầu lắng nghe các HTTP request gửi đến server
app.listen(PORT, () => {
  console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});