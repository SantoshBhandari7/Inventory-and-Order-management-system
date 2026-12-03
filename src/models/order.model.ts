import mongoose from "mongoose";
import { Status } from "../@types/enum.types";

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Types.ObjectId,
      ref: "user",
      required: true,
    },
    wholesaler: {
      type: mongoose.Types.ObjectId,
      ref: "user",
      required: true,
    },
    products: [
      {
        product: {
          type: mongoose.Types.ObjectId,
          ref: "product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      //   enum: [
      //     "PENDING",
      //     "CONFIRMED",
      //     "PROCESSING",
      //     "SHIPPED",
      //     "DELIVERED",
      //     "CANCELLED",
      //   ],
      //   default:"PENDING"
      enum: Object.values(Status),
      default: Status.PENDING,
    },
  },
  { timestamps: true },
);

const Order = mongoose.model("order", orderSchema);
export default Order;
