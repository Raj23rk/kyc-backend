const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  mobile: { type: String, unique: true },
  otp: String,
  isVerified: { type: Boolean, default: false },
  kycStatus: { type: String, default: "PENDING" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
