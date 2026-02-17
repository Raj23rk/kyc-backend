const mongoose = require("mongoose");

const kycSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    dob: { type: Date, required: true },
    documentType: { type: String, required: true }, // e.g., "PAN", "Aadhaar"
    documentUrl: { type: String, required: true }, // file URL or storage path
    status: { 
      type: String, 
      enum: ["PENDING", "APPROVED", "REJECTED"], 
      default: "PENDING" 
    },
    verificationResponse: { type: Object }, // store UDAI API response if needed
  },
  { timestamps: true }
);

module.exports = mongoose.model("KYC", kycSchema);
