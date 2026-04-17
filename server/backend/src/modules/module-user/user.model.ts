import mongoose, { Schema, Model } from "mongoose";
import {
  IDocument,
  IUser,
} from "../../shared/interfaces/user.interface";
import constants from "../../shared/constant/constants";


const documentsList = new Schema<IDocument>(
  {
    documentType: { type: String, required:false },
    documentNumber: { type: String, required:false },
    documentImages: [{ type: String, required:false }]
  }
);

const UserSchema = new Schema<IUser>({
  email: {type: String, required: true, unique: true, trim: true, lowercase: true},
  password: { type: String, required: false },
  fullName: { type: String, required:false },
  address:{
    location: { type: String, required:false },
    city: { type: String, required:false },
    state: { type: String, required:false },
    },
  gender: { type: String, enum:constants.GENDERENUM, default:"MALE", required:false },
  contact: { type: Number, required: false },
  userId: { type: String, required: false },
  profileImage: { type: String, required: false },
  documentList:[documentsList],
  role: {
    type: String,
    required: true,
    enum:constants.ROLEENUM,
    default:"TEACHER"
  },
  FCMToken: { type: String, required: false },
 
  isSuperAdmin: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: true },
  isActive: { type: Boolean, default: true },
  isArchived: { type: Boolean, default: false },
  loginAttempts: { type: Number },
  lockUntil: { type: Number },
  passwordChangedAt: { type: Date },
  emailChangedAt: { type: Date },
  verificationToken:{ type: String, required:false },
  verificationTokenExpiresAt: { type: Date, required:false },
  resetPasswordToken: { type: String, required:false },
  resetPasswordTokenExpiresAt: { type: Date, required:false },
  
  createdBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
  updatedBy: { type: Schema.Types.ObjectId, ref: constants.DB.USER },
},
{
  timestamps: true,
}
);

UserSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const User: Model<IUser> = mongoose.model<IUser>(
  constants.DB.USER,
  UserSchema
);

export const ArchivedUser: Model<IUser> = mongoose.model<IUser>(
  `Archived_${constants.DB.USER}`,
  UserSchema
);
