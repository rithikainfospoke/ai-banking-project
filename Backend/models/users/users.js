import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      minlength: 8,
      maxlength: 20,
      required: true,
    },

    refreshToken: {
      type: String,
      default: null,
    },

    role: {
      type: String,
      enum: ["ADMIN", "USER"],
      default: "USER", // default role
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },
    isFirstTimeUser: {
      type: Boolean,
      default: true,
    }
  },
  { timestamps: true }
);

// Indexes
userSchema.index({ userName: 1 });
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });

const UserModel = mongoose.model("User", userSchema);

export default UserModel;