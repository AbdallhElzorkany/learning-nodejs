const { ERROR } = require("../utils/HttpStatus.js");

function notFound(req, res, next) {
  return res.status(404).send({ status: ERROR, message: "Route not found" });
}

module.exports = notFound;
