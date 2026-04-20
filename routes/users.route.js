const { Router } = require("express");
const { login, register } = require("../controllers/users.controller.js");
const {
  loginMiddleware,
  registerMiddleware,
} = require("../middlewares/users.middleware.js");
const AppError = require("../utils/AppError.js");
const { FAIL } = require("../utils/HttpStatus.js");
const multer = require("multer");

const deskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = file.mimetype.split("/")[1];
    const name = req.body.email.split("@")[0];
    const fileName = `avatar-${name}.${ext}`;
    cb(null, fileName);
  },
});
const fileFilter = (req, file, cb) => {
  const fileType = file.mimetype.split("/")[0];
  if (fileType === "image") {
    cb(null, true);
  } else {
    const error = new AppError("Avatar must be image", FAIL, 400);
    cb(error, false);
  }
};

const upload = multer({
  storage: deskStorage,
  fileFilter: fileFilter,
});
const usersRouter = Router();

usersRouter.post(
  "/register",
  upload.single("avatar"),
  registerMiddleware,
  register,
);
usersRouter.post("/login", loginMiddleware, login);

module.exports = usersRouter;
