import { Router } from "express";
import {
  propertyController, 
  favouriteController,
} from "./property.controller";
import authMiddleware from "../../shared/middleware/auth.middleware";
import createControllerRoutes from "../../shared/utils/createControllerRoute";
import constants from "../../shared/constant/constants";
import { checkPermission } from "../../shared/middleware/permission.middleware";
const { PERMISSIONMODULES, PERMISSIONSUBMODULES } = constants;
const router = Router();

const propertyRoute = createControllerRoutes("/property", propertyController, {
  getAll: [],
  getById: [],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const favouriteRoute = createControllerRoutes("/favourite", favouriteController, {
  getAll: [],
  getById: [],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});


router.use(propertyRoute);
router.use(favouriteRoute);

export default router;