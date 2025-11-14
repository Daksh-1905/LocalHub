const jwt = require("jsonwebtoken");

const tokenVerification = async (req, res, next) => {
  try {
    const token = req.cookies && req.cookies.authCookie;
    if (!token) {
      return res.status(401).json({ success: false, message: "Unauthenticated" });
    }
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired token" });
    }
    req.user = decoded;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const roleVerification = async (req, res, next) => {
  try {
    if (req.user.role === "customer") {
      return res
        .status(401)
        .json({
          success: false,
          message: "Unauthorized, customer access denied",
        });
    }
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { tokenVerification, roleVerification };
