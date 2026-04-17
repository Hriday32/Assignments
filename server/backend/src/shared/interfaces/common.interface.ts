import { Types } from "mongoose";
import {IGeneralSystemFields} from "./systemInfo.interface"

export interface IBanner extends IGeneralSystemFields {
  title: string;
  image: string;
  description: string;
  link: string;
}

export interface IProperty extends IGeneralSystemFields {
  title: string;
  images: string[];
  description: string;
  price: number;
}


export interface IAboutUs extends IGeneralSystemFields {
  category: string;
  title: string;
  content: string;
  imageUrl?: string;
}

export interface IFavourite extends IGeneralSystemFields {
  property: Types.ObjectId;
  user: Types.ObjectId;
}

export interface INewsLetter extends IGeneralSystemFields {
  email: string;
}


export interface IContactus extends IGeneralSystemFields {
  email: string;
  name: string;
  address: string;
  contact: number;
  subject: string;
  message: string;
}

