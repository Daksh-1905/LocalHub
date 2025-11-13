const User = require("../models/UserModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const connectedUsers = require("../server");

const loginController = async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    // console.log(existingUser);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordMatched = await bcrypt.compare(
      req.body.password,
      existingUser.password
    );
    if (!passwordMatched) {
      return res.status(403).json({ message: "Password didn't match" });
    }
    const token = jwt.sign(
      {
        // email: req.body.email,
        role: existingUser.role,
        _id: existingUser._id,
        firstName: existingUser.firstName,
        lastName: existingUser.lastName,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.cookie("authCookie", token, {
      maxAge: 3600000,
      httpOnly: false,
      path: "/",
    });

    console.log("Log in successfully");
    return res.status(200).json({
      message: "User logged in successfully",
      role: existingUser.role,
      _id: existingUser._id,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const registerController = async (req, res) => {
  try {
    const { email, password, firstName, lastName, role } = req.body;
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return res.status(403).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = new User({
      email: email,
      password: hash,
      firstName: firstName,
      lastName: lastName,
      role: role,
    });

    await newUser.save();
    return res.status(200).json({ message: "User registered Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server error" });
  }
};

const logoutController = async (req, res) => {
  try {
    res.clearCookie("authCookie", { path: "/" });
    return res.status(200).json({ message: "Logout Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { loginController, registerController, logoutController };
