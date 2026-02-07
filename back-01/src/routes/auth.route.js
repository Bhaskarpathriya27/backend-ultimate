const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const authRouter = express.Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const isEmailAlreadyExist = await userModel.findOne({ email });

  if (isEmailAlreadyExist) {
    return res.status(409).json({
      message: "User Already Exist with this email address!",
    });
  }

  const user = await userModel.create({
    email,
    password,
    name,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("jwt_token", token);

  res.status(201).json({
    message: "User Created",
    user: user,
    token,
  });
});

module.exports = authRouter;
