const { validationResult } = require("express-validator");
const CourseModel = require("../models/courses.model.js");
const HTTPStatus = require("../utils/HttpStatus.js");
const asyncWrapper = require("../middlewares/asyncWrapper.middleware.js");
const AppError = require("../utils/AppError.js");
const getCourses = asyncWrapper(async (req, res, next) => {
  const { query } = req;
  const limit = parseInt(query.limit) || 4;
  const page = parseInt(query.page) || 1;
  const skip = (page - 1) * limit;

  const courses = await CourseModel.find({}, { __v: false })
    .limit(limit)
    .skip(skip);

  if (courses.length === 0) {
    const error = new AppError("No courses found", HTTPStatus.ERROR, 404);
    return next(error);
  }
  res.json({ status: HTTPStatus.SUCCESS, data: { courses } });
});

const getCourse = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Invalid input", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }
  const courseId = req.params.courseId;

  const course = await CourseModel.findById(courseId, { __v: false });
  if (!course) {
    const error = new AppError("Course not found", HTTPStatus.ERROR, 404);
    return next(error);
  }
  res.json({
    status: HTTPStatus.SUCCESS,
    data: { course },
  });
});

const addCourse = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Invalid input", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }

  const course = new CourseModel(req.body);
  await course.save();

  res.status(201).json({
    status: HTTPStatus.SUCCESS,
    data: { course },
  });
});

const updateCourse = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Invalid input", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }
  const courseId = req.params.courseId;
  const body = req.body;

  const course = await CourseModel.findByIdAndUpdate(courseId, body);
  console.log(course);
  if (!course) {
    const error = new AppError("Course not found", HTTPStatus.ERROR, 404);
    return next(error);
  }
  res.json({
    status: HTTPStatus.SUCCESS,
    data: { course: { ...course.toObject(), ...body } },
  });
});

const deleteCourse = asyncWrapper(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError("Invalid input", HTTPStatus.FAIL, 400, {
      errors: errors.array(),
    });
    return next(error);
  }

  const courseId = req.params.courseId;

  const course = await CourseModel.findByIdAndDelete(courseId);
  console.log(course);
  if (!course) {
    const error = new AppError("Course not found", HTTPStatus.ERROR, 404);
    return next(error);
  }
  res.json({ status: HTTPStatus.SUCCESS, data: null });
});

module.exports = {
  getCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
