const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

/* -------------------- Middleware -------------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- Routes -------------------- */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/wallet", require("./routes/walletRoutes"));
app.use("/api/kyc", require("./routes/kycRoutes"));

/* -------------------- Health Route -------------------- */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Wallet Auth KYC API Running 🚀",
  });
});

/* -------------------- Global Error Handler -------------------- */
app.use((err, req, res, next) => {
  res.status(res.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error",
  });
});

module.exports = app;
