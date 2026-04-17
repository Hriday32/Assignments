import jwt from "jsonwebtoken";
import { Response, NextFunction } from "express";
import constants from "../constant/constants";
import { formatResponse } from "../utils/formatRes";
import { IUser } from "../interfaces/user.interface";

const authenticate = (
  req: any,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    formatResponse(res, 401, false, "Authentication required.");
    return;
  }

  try {
    const decoded = jwt.verify(token, constants.JWT_SECRET) as Partial<IUser>;
    req.user = decoded;
    next();
  } catch (error) {
    res.status(403).json({
      message: "Invalid token.",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export default {
  authenticate,
};
