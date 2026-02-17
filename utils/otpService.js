exports.verifyOTP = asyncHandler(async (req, res) => {
  const { mobile, otp, name } = req.body;

  const user = await User.findOne({ mobile });

  if (!user || user.otp !== otp) {
    res.status(400);
    throw new Error("Invalid OTP");
  }

  user.isVerified = true;
  if (name) user.name = name;

  await user.save();

  res.status(200).json({
    success: true,
    token: generateToken(user._id),
    user,
  });
});
