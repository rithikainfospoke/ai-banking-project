// routes/auth.routes.js

import express from "express";

import {
  login,
  verifyOTP,
} from "../controller/user/auth.controller.js";

import { verifyToken } from "../middlerwares/auth.middleware.js";

import { authorizeRoles } from "../middlerwares/roleMiddleware.js";

const authRouter = express.Router();

authRouter.post("/login", login);

authRouter.post("/verify-otp", verifyOTP);

// ADMIN ROUTE
authRouter.get(
  "/admin-dashboard",
  verifyToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.json({
      message:
        "Welcome Admin",
    });
  }
);

// USER ROUTE
authRouter.get(
  "/user-dashboard",
  verifyToken,
  authorizeRoles(
    "USER",
    "ADMIN"
  ),
  (req, res) => {
    res.json({
      message:
        "Welcome User",
    });
  }
);

export default authRouter;