
import {
  loginService,
  verifyOtpService,
} from "../../service/user/auth.service.js";

export const login = async (
  req,
  res
) => {
  try {
    const { email, password } =
      req.body;

    const data = await loginService(
      email,
      password
    );

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const verifyOTP = async (
  req,
  res
) => {
  try {
    const { email, otp } = req.body;

    const data =
      await verifyOtpService(
        email,
        otp
      );

    // FIRST TIME USER
    if (data.isFirstTimeUser) {
      return res.status(203).json({
        success: true,
        message:
          "Please Change Password",
        data,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login Successful",
      data,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};