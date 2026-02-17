const asyncHandler = require("express-async-handler");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// -------------------- Send OTP --------------------
exports.sendOTP = asyncHandler(async (req, res) => {
  const { mobile } = req.body;

  if (!mobile) {
    res.status(400);
    throw new Error("Mobile number is required");
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  let user = await User.findOne({ mobile });

  if (!user) {
    // Create new user with OTP
    user = await User.create({ mobile, otp });
  } else {
    // Update existing user's OTP
    user.otp = otp;
    await user.save();
  }

  res.status(200).json({
    success: true,
    message: "OTP sent successfully",
  });
});

// -------------------- Verify OTP --------------------
exports.verifyOTP = asyncHandler(async (req, res) => {
  const { mobile, otp, name } = req.body;

  if (!mobile || !otp) {
    res.status(400);
    throw new Error("Mobile number and OTP are required");
  }

  // Find user by mobile
  const user = await User.findOne({ mobile });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Check OTP match
  if (user.otp.toString() !== otp.toString()) {
    res.status(400);
    throw new Error("Invalid OTP");
  }

  // Optionally update name if provided
  if (name && !user.name) {
    user.name = name;
  }

  // Clear OTP after verification
  user.otp = null;
  await user.save();

  // Generate JWT token
  const token = generateToken(user._id);

  res.status(200).json({
    success: true,
    message: "OTP verified successfully",
    token,
    user: {
      id: user._id,
      mobile: user.mobile,
      name: user.name,
    },
  });
});
