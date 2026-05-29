// repositories/auth/auth.repository.js

import UserModel from "../../models/users/users.js";

export const findUserByEmail = async (
  email
) => {
  return await UserModel.findOne({
    email,
  });
};

export const updateRefreshToken =
  async (userId, refreshToken) => {
    return await UserModel.findByIdAndUpdate(
      userId,
      {
        refreshToken,
      }
    );
  };