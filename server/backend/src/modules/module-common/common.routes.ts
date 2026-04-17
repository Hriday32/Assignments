import { Router } from "express";
import {
  bannerController, 
  aboutUsController,
  contactusController,
  newsLetterController,
  returnPolicyController
} from "./common.controller";
import authMiddleware from "../../shared/middleware/auth.middleware";
import createControllerRoutes from "../../shared/utils/createControllerRoute";
import constants from "../../shared/constant/constants";
import { checkPermission } from "../../shared/middleware/permission.middleware";
const { PERMISSIONMODULES, PERMISSIONSUBMODULES } = constants;
const router = Router();

const bannerRoute = createControllerRoutes("/banner", bannerController, {
  getAll: [],
  getById: [],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const aboutRoute = createControllerRoutes("/aboutus", aboutUsController, {
  getAll: [],
  getById: [],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const contactUsRoute = createControllerRoutes("/contactus", contactusController, {
  getAll: [authMiddleware.authenticate],
  getById: [authMiddleware.authenticate],
  create: [],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const returnPolicyRoute = createControllerRoutes("/return-policy", returnPolicyController, {
  getAll: [],
  getById: [authMiddleware.authenticate],
  create: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});

const neswletterRoute = createControllerRoutes("/newsletter", newsLetterController, {
  getAll: [authMiddleware.authenticate],
  getById: [authMiddleware.authenticate],
  create: [],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});


router.use(bannerRoute);
router.use(aboutRoute);
router.use(contactUsRoute);
router.use(neswletterRoute);
router.use(returnPolicyRoute);
export default router;