import { Types } from "mongoose";
import {IGeneralSystemFields} from "./systemInfo.interface"

export interface INotification extends IGeneralSystemFields {
  date: string;
  user: Types.ObjectId;
  concernedUser1: Types.ObjectId;
  title: string;
  body: string;
  key1?: string;
  key2?: string;
  key3?: string;
  data?: any;
  type: string;
  isRead: boolean;
}
