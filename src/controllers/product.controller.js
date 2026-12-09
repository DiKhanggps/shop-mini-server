import { products, generateId } from "../data/products.js";

// 1. Lấy danh sách sản phẩm & lọc theo từ khóa / danh mục
// URL: GET /api/products?keyword=thun&category=Thời trang
export function getAll(req, res) {
  // Lấy tham số truy vấn (query string) trên URL; mặc định keyword là chuỗi rỗng
  const { keyword = "", category } = req.query;
  const kw = keyword.toLowerCase();

  // Lọc sản phẩm có tên chứa từ khóa (không phân biệt hoa thường) và khớp danh mục (nếu có truyền)
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// 2. Lấy chi tiết 1 sản phẩm theo ID
// URL: GET /api/products/:id
export function getById(req, res) {
  // Tham số trên URL (req.params.id) luôn là kiểu chuỗi (string), cần ép kiểu sang Number để so sánh
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// 3. Thêm sản phẩm mới
// URL: POST /api/products
export function create(req, res) {
  // Lấy dữ liệu JSON từ body request (nhờ middleware express.json() ở app.js)
  const { name, price, category, stock = 0 } = req.body;

  // Kiểm tra dữ liệu đầu vào (validation); sai định dạng trả về lỗi 400 Bad Request
  if (!name || typeof price !== "number" || price < 0 || !category) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }

  // Tạo object sản phẩm mới, thêm vào mảng và trả về mã 201 (Created)
  const product = { id: generateId(), name, price, category, stock };
  products.push(product);
  res.status(201).json(product);
}

// 4. Cập nhật thông tin sản phẩm theo ID
// URL: PUT /api/products/:id
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  // Giữ lại các trường cũ, ghi đè các trường mới từ req.body, nhưng khóa cứng id cũ để tránh bị sửa nhầm
  products[index] = { ...products[index], ...req.body, id: products[index].id };
  res.json(products[index]);
}

// 5. Xóa sản phẩm theo ID
// URL: DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  // Xóa 1 phần tử tại vị trí index và trả về mã 204 (No Content - thành công nhưng không có body trả về)
  products.splice(index, 1);
  res.status(204).end();
}