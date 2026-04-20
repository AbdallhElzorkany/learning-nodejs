const { body, param } = require("express-validator");

const coursesMiddlewares = [
  body("title")
    .notEmpty()
    .withMessage("title is required")
    .isLength({ min: 2 })
    .withMessage("title must be at least 2 characters"),
  body("description").notEmpty().withMessage("description is required"),
  body("price")
    .notEmpty()
    .withMessage("price is required")
    .isNumeric()
    .withMessage("price must be number"),
];

const courseIdMiddleware = [
  param("courseId")
    .notEmpty({ ignore_whitespace: true })
    .withMessage("courseId is required"),
];

module.exports = { coursesMiddlewares, courseIdMiddleware };
