// services/auth/auth.service.js

import bcrypt from "bcryptjs";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/generateToken.js";

import { findUserByEmail } from "../../repositories/users/auth.repositry.js";

import OTPModel from "../../models/otps/otp.model.js";

import { generateOTP } from "../../utils/generateOtp.js";

import { sendMail } from "../../utils/emailService.js";

export const loginService = async (
  email,
  password
) => {
  const user =
    await findUserByEmail(email);

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {
    throw new Error("Invalid Password");
  }

  // Generate OTP
  const otp = generateOTP();

  await OTPModel.create({
    email,
    otp,
  });

  await sendMail({
    to: email,
    subject: "Login OTP",
    html: `<h2>Your OTP is ${otp}</h2>`,
  });

  return {
    message: "OTP sent successfully",
    email,
  };
};

export const verifyOtpService = async (
  email,
  otp
) => {
  const otpData =
    await OTPModel.findOne({
      email,
      otp,
    });

  if (!otpData) {
    throw new Error("Invalid OTP");
  }

  const user =
    await findUserByEmail(email);

  const accessToken =
    generateAccessToken(user);

  const refreshToken =
    generateRefreshToken(user);

  user.refreshToken = refreshToken;

  await user.save();

  return {
    accessToken,
    refreshToken,
    isFirstTimeUser:
      user.isFirstTimeUser,
    role: user.role,
  };
};