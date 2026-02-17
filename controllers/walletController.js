const asyncHandler = require("express-async-handler"); 
const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");

// Add money to wallet
exports.addMoney = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error("Invalid amount");
  }

  let wallet = await Wallet.findOne({ user: req.user._id });

  if (!wallet) {
    wallet = await Wallet.create({ user: req.user._id });
  }

  wallet.balance += amount;
  await wallet.save();

  await Transaction.create({
    user: req.user._id,
    type: "CREDIT",
    amount,
  });

  res.status(200).json({
    success: true,
    balance: wallet.balance,
  });
});

// Withdraw money
exports.withdrawMoney = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  const wallet = await Wallet.findOne({ user: req.user._id });

  if (!wallet || wallet.balance < amount) {
    res.status(400);
    throw new Error("Insufficient balance");
  }

  wallet.balance -= amount;
  await wallet.save();

  await Transaction.create({
    user: req.user._id,
    type: "DEBIT",
    amount,
  });

  res.status(200).json({
    success: true,
    balance: wallet.balance,
  });
});

// Get all transactions
exports.getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    transactions,
  });
});
