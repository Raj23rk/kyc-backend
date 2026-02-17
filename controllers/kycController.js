const asyncHandler = require("express-async-handler");
const KYC = require("../models/KYC");

// Submit or update KYC
exports.submitKYC = asyncHandler(async (req, res) => {
  const { name, dob, documentType, documentUrl } = req.body;

  if (!name || !dob || !documentType || !documentUrl) {
    res.status(400);
    throw new Error("All KYC fields are required");
  }

  let kyc = await KYC.findOne({ user: req.user._id });

  if (!kyc) {
    kyc = await KYC.create({
      user: req.user._id,
      name,
      dob,
      documentType,
      documentUrl,
      status: "PENDING",
    });
  } else {
    kyc.name = name;
    kyc.dob = dob;
    kyc.documentType = documentType;
    kyc.documentUrl = documentUrl;
    kyc.status = "PENDING"; // reset status on resubmission
    await kyc.save();
  }

  res.status(200).json({
    success: true,
    message: "KYC submitted successfully",
    kyc,
  });
});

// Get current user's KYC status
exports.getKYC = asyncHandler(async (req, res) => {
  const kyc = await KYC.findOne({ user: req.user._id });

  if (!kyc) {
    return res.status(404).json({
      success: false,
      message: "KYC not submitted",
    });
  }

  res.status(200).json({
    success: true,
    kyc,
  });
});

// Admin route: approve/reject KYC
exports.updateKYCStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // "APPROVED" or "REJECTED"
  const kyc = await KYC.findById(req.params.id);

  if (!kyc) {
    res.status(404);
    throw new Error("KYC record not found");
  }

  kyc.status = status;
  await kyc.save();

  res.status(200).json({
    success: true,
    message: `KYC ${status.toLowerCase()} successfully`,
    kyc,
  });
});
