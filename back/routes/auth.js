const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const secret = process.env.SECRET;

const createToken = (_id) => {
  return jwt.sign({ _id }, secret, { expiresIn: "3d" });
};

router.post("/signin", async (req, res) => {
  let { email, password } = req.body;

  try {
    const user = await User.login(email, password);
    const token = createToken(user._id);
    res
      .status(200)
      .json({ email, id: user._id, token, message: "success : signed in" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post("/signup", async (req, res) => {
  let { email, password } = req.body;

  try {
    const user = await User.signup(email, password);
    const token = createToken(user._id);
    res
      .status(200)
      .json({ email, token, id: user._id, message: "success : signed in" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
