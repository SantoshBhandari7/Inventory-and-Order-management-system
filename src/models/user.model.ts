import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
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
  phone:{
    type:Number,
    required:true
  }
});
