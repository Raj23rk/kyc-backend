const express = require("express");
const router = express.Router();
const { sendOTP, verifyOTP } = require("../controllers/authController"); 

// Test route (optional)
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Auth route working ",
  });
});

// POST /send-otp route
router.post("/send-otp", sendOTP);

// Verify OTP
router.post("/verify-otp", verifyOTP);


module.exports = router;
