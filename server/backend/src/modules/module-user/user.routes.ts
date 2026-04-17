import { Router } from 'express';
import authMiddleware from '../../shared/middleware/auth.middleware';
import createControllerRoute from '../../shared/utils/createControllerRoute';
import { userController } from './user.controller';
import constants from '../../shared/constant/constants';

import { checkPermission } from '../../shared/middleware/permission.middleware';
const { PERMISSIONMODULES, PERMISSIONSUBMODULES } = constants;

const router = Router();
const userRouter = createControllerRoute('/user', userController, {
  getAll: [authMiddleware.authenticate],
  getById: [authMiddleware.authenticate],
  create: [],
  getMyProfile: [authMiddleware.authenticate],
  update: [authMiddleware.authenticate],
  delete: [authMiddleware.authenticate],
});
router.post(
  '/change-password',
  authMiddleware.authenticate,
  userController.changePassword
);
router.post('/login', userController.login);
router.post('/forgot-password', userController.forgotPassword);
router.post('/verifyOTP/:token', userController.verifyOTP as any);
router.post(
  '/reset-password',
  authMiddleware.authenticate,
  userController.resetPassword as any
);

router.use(userRouter);

export default router;
