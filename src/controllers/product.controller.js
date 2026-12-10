import * as Product from "../models/product.model.js";
import { HttpError } from "../utils/HttpError.js";

// Không cần bọc try/catch: Express 5 tự động bắt lỗi từ hàm async và đẩy sang errorHandler
export async function getAll(req, res) {
  // Lấy danh sách sản phẩm theo bộ lọc, sắp xếp và phân trang đã chuẩn hóa
  res.json(await Product.findAll(req.valid.query));
}

export async function getById(req, res) {
  const product = await Product.findById(req.valid.params.id);
  // Ném HttpError(404) để errorHandler trả về JSON lỗi chuẩn
  if (!product) throw new HttpError(404, "Không tìm thấy sản phẩm");
  res.json(product);
}

export async function create(req, res) {
  const product = await Product.create(req.valid.body);
  // Trả về mã 201 Created kèm thông tin sản phẩm vừa lưu vào MySQL
  res.status(201).json(product);
}

export async function update(req, res) {
  const product = await Product.update(req.valid.params.id, req.valid.body);
  if (!product) throw new HttpError(404, "Không tìm thấy sản phẩm");
  res.json(product);
}

export async function remove(req, res) {
  const deleted = await Product.remove(req.valid.params.id);
  if (!deleted) throw new HttpError(404, "Không tìm thấy sản phẩm");
  // Trả về mã 204 No Content (xóa thành công, không kèm nội dung phản hồi)
  res.status(204).end();
}