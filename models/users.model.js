const { Schema, model } = require("mongoose");
const roles = require("../utils/Roles.js");

const userSchema = new Schema({
  fullname: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    unique: true,
    validate: [
      function (v) {
        return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
      },
      "Please enter a valid email",
    ],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  role: {
    type: String,
    enum: [roles.USER, roles.ADMIN],
    default: roles.USER,
  },
  address: { type: String, required: [true, "Address is required"] },
  phone: { type: String, required: [true, "Phone is required"] },
  avatar: { type: String, default: "uploads/jinx.gif" },
  createdAt: { type: Date, default: Date.now },
});

const UserModel = model("User", userSchema);

module.exports = UserModel;
