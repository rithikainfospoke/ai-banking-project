import mongoose from "mongoose";
import UserModel from "../../models/users/users.js";
export const findUserByEmailOrUserName = async (
  email,
  userName
) => {
  return await UserModel.findOne({
    $or: [{ email }, { userName }],
  });
};

export const createUserRepository = async (data) => {
  return await UserModel.create(data);
};