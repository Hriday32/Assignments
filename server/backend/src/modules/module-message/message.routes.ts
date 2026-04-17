import { Router } from "express";
import { messageController, groupChatController } from "./message.controller";
import authMiddleware from "../../shared/middleware/auth.middleware";
import createControllerRoutes from "../../shared/utils/createControllerRoute";
import {processNestedFiles, processFilesMiddleware} from "../../shared/utils/fileHandler1";
import {upload} from "../../shared/utils/multer";

const router = Router();

const commonRoutes = createControllerRoutes("/message", messageController, {
  getAll: [authMiddleware.authenticate],
});

router.use(commonRoutes);

router.delete("/message", authMiddleware.authenticate, messageController.delete);
router.post("/message/:receiverId", authMiddleware.authenticate,upload.any(),processNestedFiles, messageController.create);
router.patch("/message/call-status", authMiddleware.authenticate, messageController.updateCallStatus);
router.get('/conversation',authMiddleware.authenticate,messageController.getConversation)


const GroupRouter = createControllerRoutes('/group',groupChatController,{
    create:[authMiddleware.authenticate,upload.any(),processFilesMiddleware],
    getAll:[authMiddleware.authenticate],
    update:[authMiddleware.authenticate,upload.any(),processFilesMiddleware],
    delete:[authMiddleware.authenticate],
})

router.use(GroupRouter);
router.post('/participants',authMiddleware.authenticate,upload.any(),processFilesMiddleware,groupChatController.addParticipants)
router.delete('/participants',authMiddleware.authenticate,groupChatController.removeParticipant)




export default router;