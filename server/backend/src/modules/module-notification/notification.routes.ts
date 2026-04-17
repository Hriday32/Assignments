import { Router } from "express";

import {notificationController} from "./notification.controller";
import authMiddleware from "../../shared/middleware/auth.middleware";
import createControllerRoutes from "../../shared/utils/createControllerRoute";
import constants from "../../shared/constant/constants";
import { checkPermission } from "../../shared/middleware/permission.middleware";
const { PERMISSIONMODULES, PERMISSIONSUBMODULES } = constants;
const router = Router();

const combinedRoute = createControllerRoutes("/notification", notificationController, {
  getAll: [authMiddleware.authenticate],
  getById: [authMiddleware.authenticate],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});
router.use(combinedRoute);

export default router;