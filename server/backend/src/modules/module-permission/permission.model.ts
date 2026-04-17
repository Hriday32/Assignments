import mongoose, { Schema } from "mongoose";
import constants from "../../shared/constant/constants";
import { IPermission, IRoleBasedPermission } from "../../shared/interfaces/permission.interface";

const { PERMISSION_LEVELS } = constants;

const SubmoduleSchema = new Schema(
  {
    name: {
      type: String,
      required: false, 
      default: "Default Sub-Module",
    },
    permissionKey: {
      type: Number,
      required: true,
    },
    permissions: {
      type: Number,
      required: true,
      validate: {
        validator: (value: number) => value >= 0 && value <= 15, 
        message: "Invalid permission value",
      },
      default: PERMISSION_LEVELS.NONE,
    },
  },
  { _id: false }
);

const ModuleSchema = new Schema(
  {
    name: {
      type: String,
      required: false, 
      default: "Default Module",
    },
    permissionKey: {
      type: Number,
      enum: Object.values(constants.PERMISSIONMODULES),
      required: true,
    },
    permissions: {
      type: Number,
      required: true,
      validate: {
        validator: (value: number) => value >= 0 && value <= 15,
        message: "Invalid permission value",
      },
      default: PERMISSION_LEVELS.NONE,
    },
    subModule: [SubmoduleSchema],
  },
  { _id: false }
);

const roleBasedPermissionSchema = new Schema({
  module: [ModuleSchema],
  role:{
      type: String,
      required: true, 
  },
});

const userPermissionSchema = new Schema({
  module: [ModuleSchema],
  user: {
    type: Schema.Types.ObjectId,
    ref: constants.DB.USER,
    required: true,
  },
});

export const Permission = mongoose.model<IPermission>(
  constants.DB.USERPERMISSION,
  userPermissionSchema
);

export const RoleBasedPermission = mongoose.model<IRoleBasedPermission>(
  constants.DB.ROLEBASEDPERMISSION,
  roleBasedPermissionSchema
);