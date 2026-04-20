const { ERROR } = require("./HttpStatus.js");

class AppError extends Error {
  constructor(
    message,
    status = ERROR,
    statusCode = 500,
    data = null,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.status = status;
    this.data = data;
  }
}

module.exports = AppError;
