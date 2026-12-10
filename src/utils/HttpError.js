// Lỗi có kèm mã HTTP, ném ra ở model/controller, errorHandler sẽ bắt và trả JSON về cho client
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}