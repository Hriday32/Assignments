import { Router } from "express";
import createControllerRoutes from "../../shared/utils/createControllerRoute";
import {permissionController, roleBasedPermissionController} from "./permission.controller";
import authMiddleware from "../../shared/middleware/auth.middleware";
import constants from "../../shared/constant/constants";
import { checkPermission } from "../../shared/middleware/permission.middleware";
const { PERMISSIONMODULES, PERMISSIONSUBMODULES } = constants;

const router = Router();

const roleBasedPermissionRoute = createControllerRoutes("/role-based-permission", roleBasedPermissionController, {
  getAll: [authMiddleware.authenticate],
  getById: [authMiddleware.authenticate],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const userBasedPermissionRoute = createControllerRoutes("/userpermission",permissionController,{
     create:[authMiddleware.authenticate],
     update:[authMiddleware.authenticate],
     getById:[authMiddleware.authenticate],
 })

router.use(roleBasedPermissionRoute);
router.use(userBasedPermissionRoute);
export default router;