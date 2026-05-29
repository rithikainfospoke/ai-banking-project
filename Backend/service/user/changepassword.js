// services/auth/changePassword.js

import bcrypt from "bcrypt";

import UserModel from "../../models/user.model.js";

export const changePasswordService =
  async (
    userId,
    oldPassword,
    newPassword
  ) => {
    const user =
      await UserModel.findById(userId);

    const isMatch =
      await bcrypt.compare(
        oldPassword,
        user.password
      );

    if (!isMatch) {
      throw new Error(
        "Old password incorrect"
      );
    }

    user.password = await bcrypt.hash(
      newPassword,
      10
    );

    user.isFirstTimeUser = false;

    await user.save();

    return true;
  };