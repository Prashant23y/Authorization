const express = require("express");
const dotenv = require("dotenv");
const passport = require("passport");
const cookieSession = require("cookie-session");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
require("./config/passport");

dotenv.config();
const app = express();
app.use(express.json());

connectDB();

// Cookie Session for Passport
app.use(
  cookieSession({
    name: "github-session",
    keys: [process.env.COOKIE_SECRET || "secret"],
    maxAge: 24 * 60 * 60 * 1000,
  })
);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("GitHub Login with JWT API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
