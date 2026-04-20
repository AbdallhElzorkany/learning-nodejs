const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError.js");
const HttpStatus = require("../utils/HttpStatus.js");
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  const secretKey = process.env.SECRET_KEY;
  if (!token) {
    const error = new AppError("Token is required", HttpStatus.FAIL, 401);
    return next(error);
  }

  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
  } catch (err) {
    const error = new AppError("Invalid token", HttpStatus.ERROR, 401);
    return next(error);
  }
  next();
};

module.exports = verifyToken;
