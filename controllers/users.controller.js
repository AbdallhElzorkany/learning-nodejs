const { validationResult } = require("express-validator");
const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const AppError = require("../utils/AppError.js");
const HTTPStatus = require("../utils/HttpStatus.js");
const UserModel = require("../models/users.model.js");
const { hash, compare } = require("bcryptjs");
const generateToken = require("../utils/generateToken.js");

const register = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Validation failed", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }

  const { fullname, email, password, address, phone } = req.body;
  const { file } = req;
  if (!file) {
    const error = new AppError("Avatar is required", HTTPStatus.ERROR, 400);
    return next(error);
  }
  const user = await UserModel.findOne({ email });
  if (user) {
    const error = new AppError("Email already exists", HTTPStatus.ERROR, 409);
    return next(error);
  }
  const hashedPassword = await hash(password, 10);
  const newUser = new UserModel({
    fullname,
    email,
    password: hashedPassword,
    address,
    phone,
    avatar: `${process.env.URL}/uploads/${file.filename}`,
  });
  await newUser.save();
  const payload = {
    _id: newUser._id,
    email,
    fullname,
    role: newUser.role,
    address,
    phone,
    avatar: newUser.avatar,
    createdAt: newUser.createdAt,
  };
  const token = generateToken(payload);
  return res.status(201).json({
    status: HTTPStatus.SUCCESS,
    data: {
      user: payload,
      token,
    },
  });
});

const login = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Validation failed", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }
  const { email, password } = req.body;
  const user = await UserModel.findOne({ email }, { __v: 0 });
  if (!user) {
    const error = new AppError("User not found", HTTPStatus.ERROR, 404);
    return next(error);
  }

  const isPasswordValid = await compare(password, user.password);
  if (!isPasswordValid) {
    const error = new AppError(
      "Email or password is incorrect",
      HTTPStatus.ERROR,
      401,
    );
    return next(error);
  }
  const payload = {
    _id: user._id,
    email: user.email,
    fullname: user.fullname,
    role: user.role,
    address: user.address,
    phone: user.phone,
    avatar: user.avatar,
    createdAt: user.createdAt,
  };
  const token = generateToken(payload);
  return res.status(200).json({
    status: HTTPStatus.SUCCESS,
    data: {
      user: payload,
      token,
    },
  });
});

module.exports = { register, login };
