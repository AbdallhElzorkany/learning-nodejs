const { Router } = require("express");
const {
  getCourses,
  getCourse,
  addCourse,
  deleteCourse,
  updateCourse,
} = require("../controllers/courses.controller.js");
const {
  courseIdMiddleware,
  coursesMiddlewares,
} = require("../middlewares/courses.middleware.js");
const verifyToken = require("../middlewares/verifyToken.middleware.js");
const allowToRoles = require("../middlewares/allowToRole.middleware.js");

const coursesRouter = Router();

coursesRouter
  .route("/")
  .get(getCourses)
  .post(verifyToken, allowToRoles("admin"), coursesMiddlewares, addCourse);

coursesRouter
  .route("/:courseId")
  .get(courseIdMiddleware, getCourse)
  .patch(verifyToken, allowToRoles("admin"), courseIdMiddleware, updateCourse)
  .delete(verifyToken, allowToRoles("admin"), courseIdMiddleware, deleteCourse);

module.exports = coursesRouter;
