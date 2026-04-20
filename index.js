const { setServers } = require("node:dns/promises");
const { config } = require("dotenv");
const express = require("express");

const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const coursesRouter = require("./routes/courses.route.js");
const usersRouter = require("./routes/users.route.js");
const notFound = require("./controllers/not-found.controller.js");
const { ERROR } = require("./utils/HttpStatus.js");
setServers(["8.8.4.4", "8.8.8.8"]);
config();
const app = express();
const url = process.env.MONGO_SERVER;
mongoose
  .connect(url, {
    dbName: "learning-node",
  })
  .then(() => console.log("mongodb server connected"))
  .catch((e) => console.log(e));
const port = 5000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/courses", coursesRouter);
app.use("/api/users", usersRouter);
app.all("{*splat}", notFound);
app.use((error, req, res, next) => {
  return res.status(error.statusCode || 500).json({
    status: error.status || ERROR,
    message: error.message,
    code: error.statusCode || 500,
    data: error.data || null,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
