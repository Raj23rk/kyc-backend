# Wallet + KYC Backend

A Node.js + Express backend for Wallet management and KYC verification with OTP-based authentication.

---

## Features

- **Auth**
  - Register & login via mobile number and OTP
  - JWT authentication
- **Wallet**
  - Add money
  - Withdraw money
  - Transaction history (passbook)
- **KYC**
  - Submit KYC with document upload
  - Check KYC status
  - Admin approve/reject KYC

---

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT authentication
- Multer for file uploads
- dotenv for environment variables

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd wallet-kyc-backend


Install dependencies:
npm install


.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/walletDB
JWT_SECRET=supersecretkey

Start the server:
npm run dev


wallet-kyc-backend/
├─ controllers/
│  ├─ authController.js
│  ├─ walletController.js
│  └─ kycController.js
├─ middleware/
│  └─ authMiddleware.js
├─ models/
│  ├─ User.js
│  ├─ Wallet.js
│  ├─ Transaction.js
│  └─ KYC.js
├─ routes/
│  ├─ authRoutes.js
│  ├─ walletRoutes.js
│  └─ kycRoutes.js
├─ uploads/
│  └─ kyc/          
├─ app.js
├─ server.js
├─ package.json
└─ .env
