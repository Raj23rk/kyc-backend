const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { submitKYC, getKYC, updateKYCStatus } = require("../controllers/kycController");

// Test route
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "KYC route working ",
  });
});

// Get current user's KYC
router.get("/me", protect, getKYC);

// Submit or update KYC
router.post("/submit", protect, submitKYC);

// Admin route to approve/reject KYC
router.put("/status/:id", protect,updateKYCStatus);

module.exports = router;
