const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  githubId: { type: String, unique: true },
  username: String,
  email: String,
  avatar_url: String,
});

const User = mongoose.model("User", userSchema);
module.exports = User;
