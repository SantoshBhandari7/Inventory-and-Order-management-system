import mongoose from "mongoose";

export const ConnectDB = (DB_URI: string) => {
  mongoose
    .connect(DB_URI)
    .then(() => {
      console.log("Database connect successfully");
    })
    .catch((error) => {
      console.log("Database connection failed");
      console.log(error);
    });
};
