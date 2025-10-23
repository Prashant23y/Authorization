const express = require("express");
const jwt = require("jsonwebtoken");
const passport = require("passport");

const router = express.Router();

// Start GitHub OAuth flow
router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

// GitHub callback route
router.get(
  "/github/callback",
  passport.authenticate("github", { failureRedirect: "/login/failed" }),
  (req, res) => {
    const user = req.user;

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Return token as JSON
    res.json({
      message: "Login successful via GitHub",
      token,
      user: {
        username: user.username,
        email: user.email,
        avatar_url: user.avatar_url,
      },
    });
  }
);

// ✅ Login failure route
router.get("/login/failed", (req, res) => {
  res.status(401).json({ message: "GitHub login failed" });
});

module.exports = router;
