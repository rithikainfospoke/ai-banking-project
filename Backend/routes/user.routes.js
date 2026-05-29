
import express from "express";
import { createUserController } from "../controller/user/user.controller.js";
const userRouter = express.Router();

userRouter.post("/create", createUserController);

export default userRouter;