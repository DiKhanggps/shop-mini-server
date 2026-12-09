USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'), ('Điện tử'), ('Gia dụng'), ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic',          150000, 'https://placehold.co/400x300?text=Ao+thun',        'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.',         12, 1),
  ('Quần jean slim',         420000, 'https://placehold.co/400x300?text=Quan+jean',      'Quần jean co giãn nhẹ, ống đứng ôm vừa.',                          5, 1),
  ('Tai nghe Bluetooth',     690000, 'https://placehold.co/400x300?text=Tai+nghe',       'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.',                    0, 2),
  ('Áo khoác gió nhẹ',       380000, 'https://placehold.co/400x300?text=Ao+khoac',       'Áo khoác 2 lớp chống gió nhẹ, phù hợp mặc hằng ngày.',              8, 1),
  ('Bàn phím cơ không dây',  890000, 'https://placehold.co/400x300?text=Ban+phim',       'Bàn phím cơ layout 75%, kết nối Bluetooth và USB-C.',               6, 2),
  ('Chuột không dây êm ái',  320000, 'https://placehold.co/400x300?text=Chuot',          'Chuột công thái học giảm tiếng ồn click, pin sạc tiện lợi.',       15, 2),
  ('Đèn bàn học chống cận',  290000, 'https://placehold.co/400x300?text=Den+ban',        'Đèn LED 3 chế độ ánh sáng dịu mắt, gập gọn tiết kiệm diện tích.',  10, 3),
  ('Bình giữ nhiệt inox',    210000, 'https://placehold.co/400x300?text=Binh+giu+nhiet', 'Bình inox 304 dung tích 500ml, giữ nhiệt nóng lạnh đến 12 giờ.',     20, 3),
  ('Máy khuếch tán tinh dầu',550000, 'https://placehold.co/400x300?text=May+tinh+dau',   'Tạo sương siêu âm mịn, hẹn giờ tắt tự động, đèn ngủ ấm.',            7, 3),
  ('Túi tote vải canvas',    140000, 'https://placehold.co/400x300?text=Tui+tote',       'Túi vải bố dày dặn, có ngăn phụ bên trong đựng vừa laptop 14 inch.',18, 4),
  ('Mũ lưỡi trai cotton',    160000, 'https://placehold.co/400x300?text=Mu+luoi+trai',   'Chất liệu kaki cotton thoáng khí, khóa điều chỉnh phía sau.',      14, 4),
  ('Ví da nam',              280000, 'https://placehold.co/400x300?text=Vi+da',          'Ví da bò thật, nhiều ngăn đựng thẻ.',                               9, 4);