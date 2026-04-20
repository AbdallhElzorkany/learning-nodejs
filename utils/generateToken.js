const jwt = require("jsonwebtoken");

const generateToken = (payload) => {
  const secretKey = process.env.SECRET_KEY;
  return jwt.sign(payload, secretKey, { expiresIn: "1m" });
};

module.exports = generateToken;
