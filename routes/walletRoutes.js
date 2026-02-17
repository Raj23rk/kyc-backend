const express = require("express");
const router = express.Router();
const {
  addMoney,
  withdrawMoney,
  getTransactions,
} = require("../controllers/walletController");
const { protect } = require("../middleware/authMiddleware");

// Test route
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Wallet route working ✅",
  });
});

// Add money to wallet
router.post("/add", protect, addMoney);

// Withdraw money from wallet
router.post("/withdraw", protect, withdrawMoney);

// Get wallet transactions
router.get("/transactions", protect, getTransactions);

module.exports = router;
