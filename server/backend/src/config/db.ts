import mongoose from "mongoose";
import Logger from "../shared/utils/logUtils";
import constants from "../shared/constant/constants";

export const connectDB = async () => {
  try {
    if(!constants.URI) {
      Logger.error("Empty URI")
    }
    await mongoose.connect(constants.URI, { serverSelectionTimeoutMS: 5000 });
    Logger.info("Database connected successfully");
  } catch (error) {
    Logger.error(`Database connection failed: The MongoDB server blocked the connection. If you are using MongoDB Atlas, this means your IP is NOT whitelisted. Please go to MongoDB Atlas Dashboard -> Security -> Network Access -> Add IP Address.`, error);
    process.exit(1);
  }
};
