const User = require("../models/User");

const optionalAuth = async (req, res, next) => {
  try {
    const userId = req.headers.userid;

    // 🔥 FIX: ignore invalid IDs
    if (!userId || userId === "undefined") {
      req.user = null;
      return next();
    }

    const user = await User.findById(userId);

    if (!user) {
      req.user = null;
      return next();
    }

    req.user = {
      id: user._id.toString()
    };

    next();

  } catch (err) {
    console.error("Auth error:", err.message);
    req.user = null;
    next();
  }
};

module.exports = optionalAuth;

// 🔒 Required Auth (protected routes)
const requireAuth = async (req, res, next) => {
  try {
    const userId = req.headers.userid;

    if (!userId) {
      return res.status(401).json({ message: "Login required" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({ message: "Invalid user" });
    }

    req.user = {
      id: user._id.toString()
    };

    next();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Auth error" });
  }
};

module.exports = {
  optionalAuth,
  requireAuth
};