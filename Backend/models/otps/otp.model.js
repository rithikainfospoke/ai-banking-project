// models/otp.model.js

import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    email: String,

    otp: String,

    expiresAt: {
      type: Date,
      expires: 300,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const OTPModel = mongoose.model(
  "OTP",
  otpSchema
);

export default OTPModel;