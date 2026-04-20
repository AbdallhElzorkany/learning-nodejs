const AppError = require("../utils/AppError.js");
const { ERROR } = require("../utils/HttpStatus.js");

function allowToRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      const error = new AppError(
        "You are not authorized to perform this action",
        ERROR,
        403,
      );
      return next(error);
    }
    next();
  };
}

module.exports = allowToRoles;