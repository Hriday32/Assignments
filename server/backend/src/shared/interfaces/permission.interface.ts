import { Document, Types } from "mongoose";
import { IUser } from "./user.interface";

export type Module = {
  name: string;
  permissionKey: number;
  permissions: number;
  subModule: ISubmodule[];
};

export type ISubmodule = {
  name: string;
  permissionKey: number;
  permissions: number;
};
export interface IMap {
  [key: string]: string[];
}
export interface IPermission extends Document {
  user: Partial<IUser> | Types.ObjectId;
  module: Module[];
  subModule: ISubmodule[];
  permissions: number;
}
export interface IRoleBasedPermission extends Document {
  role: string;
  module: Module[];
  subModule: ISubmodule[];
  permissions: number;
}