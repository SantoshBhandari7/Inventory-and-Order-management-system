import mongoose from "mongoose";
import { Role } from "../@types/enum.types";

export const userSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: [true, "fullname is required"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "password us required"],
    },
    phone: {
      type: Number,
      required: true,
    },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.CUSTOMER,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("user", userSchema);
export default User;
