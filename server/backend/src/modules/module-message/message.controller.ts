import Logger from "../../shared/utils/logUtils";
import { MessageModel, ConversationModel } from "./message.model";
import { formatResponse } from "../../shared/utils/formatRes";
import { Response } from "express";
import { getReceiverSocketId, io } from "../../shared/utils/socket";
import { User } from "../module-user/user.model";
import {admin} from "../../config/firebaseAdmin";

const groupChatController = {
    create: async (req: any, res: Response) => {
        try {
            const { groupName, type, participants } = req.body;
            const creatorId = req?.user?.id;
            if (!participants.includes(creatorId)) {
                participants.push(creatorId);
            }

            const newGroupConversation = await ConversationModel.create({
                participants,
                isGroup: true,
                groupName,
                groupAvatar: req.body.groupAvatar || null,
                admin: creatorId,
                messages: [],
                createdBy: creatorId,
                updatedBy: creatorId,
            });

            // Create a system message announcing the group creation
            const systemMessage = await MessageModel.create({
                senderId: creatorId,
                conversationId: newGroupConversation._id,
                type,
                message: `${req.user.commonInfo?.personalInfo?.fullName || 'User'} created this group`,
                createdBy: creatorId,
            });

            // Add the system message to the conversation
            newGroupConversation.messages.push(systemMessage._id as any);
            await newGroupConversation.save();

            // Notify all participants via socket
             for (const participantId of participants) {
                if (participantId !== creatorId) {
                    const socketId = getReceiverSocketId(participantId);
                    if (socketId) {
                        io.to(socketId).emit("newGroupCreated", {
                            conversation: newGroupConversation,
                            message: systemMessage
                        });
                    }

                    // Send push notification to each participant
                    try {
                        const participant = await User.findById(participantId).select('FCMToken commonInfo');
                        if (participant?.FCMToken) {
                            const creatorName = req.user.commonInfo?.personalInfo?.fullName || 'Someone';

                            const message = {
                                notification: {
                                    title: `New Group: ${groupName}`,
                                    body: `${creatorName} added you to a group chat`,
                                },
                                data: {
                                    conversationId: newGroupConversation._id.toString(),
                                    messageId: systemMessage._id.toString(),
                                    type: 'group_created',
                                    senderId: creatorId,
                                    click_action: 'FLUTTER_NOTIFICATION_CLICK',
                                },
                                token: participant.FCMToken,
                            };

                            await admin.messaging().send(message);
                        }
                    } catch (fcmError) {
                        Logger.error("Firebase notification error:", fcmError);
                    }
                }
            }

            return formatResponse(
                res,
                201,
                true,
                "Group created successfully",
                newGroupConversation
            );
        } catch (error) {
            Logger.error("Group creation error:", error);
            return formatResponse(res, 500, false, "Failed to create group", error);
        }
    },
    addParticipants: async (req: any, res: Response) => {
        try {
            const { conversationId,type,  participants } = req.body;
            const userId = req.user.id;

            const conversation = await ConversationModel.findById(conversationId);
            if (!conversation) {
                return formatResponse(res, 404, false, "Group not found");
            }

            // Check if user is admin
            if (!conversation.admin.equals(userId)) {
                return formatResponse(res, 403, false, "Only group admin can add participants");
            }

            // Filter out participants that are already in the group
            const newParticipants = participants.filter(
                (p: any) => !conversation.participants.includes(p)
            );

            if (newParticipants.length === 0) {
                return formatResponse(res, 400, false, "All users are already in the group");
            }

            // Add new participants
            conversation.participants = [...conversation.participants, ...newParticipants];
            await conversation.save();

            // Create a system message
            const systemMessage = await MessageModel.create({
                senderId: userId,
                conversationId: conversationId,
                type,
                message: `${req.user.commonInfo?.personalInfo?.fullName || 'User'} added ${newParticipants.length} participant(s) to the group`,
                createdBy: userId,
            });

            conversation.messages.push(systemMessage._id as any);
            await conversation.save();

            // Notify all participants
            for (const participantId of conversation.participants) {
                const socketId = getReceiverSocketId(participantId.toString());
                if (socketId) {
                    io.to(socketId).emit("participantsAdded", {
                        conversationId,
                        newParticipants,
                        message: systemMessage
                    });
                }

                // Send push notification to new participants
                if (newParticipants.includes(participantId.toString())) {
                    try {
                        const participant = await User.findById(participantId).select('FCMToken commonInfo');
                        if (participant?.FCMToken) {
                            const message = {
                                notification: {
                                    title: `Added to ${conversation.groupName}`,
                                    body: `${req.user.commonInfo?.personalInfo?.fullName || 'Someone'} added you to this group`,
                                },
                                data: {
                                    conversationId: conversation._id.toString(),
                                    messageId: systemMessage._id.toString(),
                                    type: 'added_to_group',
                                    senderId: userId,
                                    click_action: 'FLUTTER_NOTIFICATION_CLICK',
                                },
                                token: participant.FCMToken,
                            };

                            await admin.messaging().send(message);
                        }
                    } catch (fcmError) {
                        Logger.error("Firebase notification error:", fcmError);
                    }
                }
            }

            return formatResponse(
                res,
                200,
                true,
                "Participants added successfully",
                { conversation, addedParticipants: newParticipants }
            );
        } catch (error) {
            Logger.error("Add participants error:", error);
            return formatResponse(res, 500, false, "Failed to add participants", error);
        }
    },
    removeParticipant: async (req: any, res: Response) => {
        try {
            const { conversationId, participantId } = req.body;
            const userId = req.user.id;

            const conversation = await ConversationModel.findById(conversationId);
            if (!conversation) {
                return formatResponse(res, 404, false, "Group not found");
            }

            // Check if user is admin or removing themselves
            if (!conversation.admin.equals(userId) && userId !== participantId) {
                return formatResponse(res, 403, false, "Only group admin can remove other participants");
            }

            // Special handling for admin leaving
            if (conversation.admin.equals(participantId)) {
                // If admin is leaving, assign a new admin
                if (conversation.participants.length > 1) {
                    // Find the next participant who's not the current admin
                    const newAdmin = conversation.participants.find(
                        (p: any) => !p.equals(participantId)
                    );

                    if(newAdmin) {
                        conversation.admin = newAdmin;
                    }
                } else {
                    // If admin is the last person, delete the group
                    await ConversationModel.findByIdAndDelete(conversationId);
                    return formatResponse(res, 200, true, "Group deleted as last member left");
                }
            }

            // Remove the participant
            conversation.participants = conversation.participants.filter(
                (p: any) => !p.equals(participantId)
            );
            await conversation.save();

            // Create system message
            const removedUser = await User.findById(participantId).select('commonInfo');
            const removedUserName = removedUser?.commonInfo?.personalInfo?.fullName || 'User';

            const messageText = userId === participantId
                ? `${removedUserName} left the group`
                : `${req.user.commonInfo?.personalInfo?.fullName || 'User'} removed ${removedUserName}`;

            const systemMessage = await MessageModel.create({
                senderId: userId,
                conversationId: conversationId,
                type: "text",
                message: messageText,
                createdBy: userId,
            });

            conversation.messages.push(systemMessage._id as any);
            await conversation.save();

            // Notify participants
            conversation.participants.forEach((participantId: any) => {
                const socketId = getReceiverSocketId(participantId.toString());
                if (socketId) {
                    io.to(socketId).emit("participantRemoved", {
                        conversationId,
                        removedParticipantId: participantId,
                        message: systemMessage
                    });
                }
            });

            return formatResponse(
                res,
                200,
                true,
                "Participant removed successfully",
                { conversation }
            );
        } catch (error) {
            Logger.error("Remove participant error:", error);
            return formatResponse(res, 500, false, "Failed to remove participant", error);
        }
    },
    update: async (req: any, res: Response) => {
        try {
            const { conversationId } = req.params;
            const { groupName, groupAvatar } = req.body;
            const userId = req.user.id;

            const conversation = await ConversationModel.findById(conversationId);
            if (!conversation) {
                return formatResponse(res, 404, false, "Group not found");
            }

            // Check if user is admin
            if (!conversation.admin.equals(userId)) {
                return formatResponse(res, 403, false, "Only group admin can update group info");
            }

            // Track what changed
            const changes = [];

            if (groupName && groupName !== conversation.groupName) {
                changes.push(`name to "${groupName}"`);
                conversation.groupName = groupName;
            }

            if (groupAvatar && groupAvatar !== conversation.groupAvatar) {
                changes.push("profile picture");
                conversation.groupAvatar = groupAvatar;
            }

            conversation.updatedBy = userId;
            await conversation.save();

            // Create system message if anything changed
            if (changes.length > 0) {
                const systemMessage = await MessageModel.create({
                    senderId: userId,
                    conversationId: conversationId,
                    type: "text",
                    message: `${req.user.commonInfo?.personalInfo?.fullName || 'User'} changed group ${changes.join(" and ")}`,
                    createdBy: userId,
                });

                conversation.messages.push(systemMessage._id as any);
                await conversation.save();

                // Notify participants
                conversation.participants.forEach((participantId: any) => {
                    if (!participantId.equals(userId)) {
                        const socketId = getReceiverSocketId(participantId.toString());
                        if (socketId) {
                            io.to(socketId).emit("groupInfoUpdated", {
                                conversationId,
                                updates: { groupName, groupAvatar },
                                message: systemMessage
                            });
                        }
                    }
                });
            }

            return formatResponse(
                res,
                200,
                true,
                "Group information updated successfully",
                conversation
            );
        } catch (error) {
            Logger.error("Update group info error:", error);
            return formatResponse(res, 500, false, "Failed to update group info", error);
        }
    },
    getAll: async (req: any, res: Response) => {
        try {
            const userId = req.user.id;
            const { limit = "20", page = "1" } = req.query;

            const limitValue = Math.max(parseInt(limit, 10), 1);
            const currentPage = Math.max(parseInt(page, 10), 1);
            const skip = (currentPage - 1) * limitValue;

            // Find all group conversations where user is a participant
            const totalGroups = await ConversationModel.countDocuments({
                participants: userId,
                isGroup: true
            });

            const groups = await ConversationModel.find({
                participants: userId,
                isGroup: true
            })
                .populate('participants', 'commonInfo.personalInfo.fullName identityInformation.profileImage')
                .populate('admin', 'commonInfo.personalInfo.fullName ')
                .populate({
                    path: 'messages',
                    options: { sort: { createdAt: -1 }, limit: 1 } // Get latest message
                })
                .sort({ updatedAt: -1 })
                .skip(skip)
                .limit(limitValue);

            return formatResponse(res, 200, true, "Groups fetched successfully", {
                data:groups,
                pagination: {
                    total: totalGroups,
                    page: currentPage,
                    limit: limitValue,
                    pages: Math.ceil(totalGroups / limitValue),
                },
            });
        } catch (error) {
            Logger.error("Get groups error:", error);
            return formatResponse(res, 500, false, "Failed to fetch groups", error);
        }
    },
    delete: async (req: any, res: Response) => {
        const { id } = req.params;
        const deletedGroup = await ConversationModel.findByIdAndDelete(id);
        if (!deletedGroup) {
            return formatResponse(res, 404, false, "Group not found");
        }
        return formatResponse(res, 200, true, "Group deleted");
    }
};


const messageController = {
  create: async (req: any, res: Response) => {
    try {
      const data = req.body as any;
      const {type, callDetails, conversationId, ...requestBody} = data;
      const {receiverId} = req.params;
      const senderId = req.user.id;

      // Handle different message creation scenarios
      let conversation;

      if (conversationId) {
        // If conversationId is provided, use existing conversation (could be group or direct)
        conversation = await ConversationModel.findById(conversationId);

        if (!conversation) {
          return formatResponse(res, 404, false, "Conversation not found");
        }

        // Verify sender is a participant
        if (!conversation.participants.some((p: any) => p.toString() === senderId.toString())) {
          return formatResponse(res, 403, false, "You are not a participant in this conversation");
        }
      } else if (receiverId) {
        // For direct message with receiverId
        conversation = await ConversationModel.findOne({
          participants: {$all: [senderId, receiverId]},
          isGroup: false
        });

        if (!conversation) {
          conversation = await ConversationModel.create({
            participants: [senderId, receiverId],
            isGroup: false,
            messages: [],
            createdBy: senderId,
            updatedBy: senderId,
          });
        }
      } else {
        return formatResponse(res, 400, false, "Either conversationId or receiverId is required");
      }

      // Create new message
      const newMessage = await MessageModel.create({
        ...requestBody,
        senderId,
        type,
        receiverId: conversation.isGroup ? undefined : receiverId,
        conversationId: conversation._id,
        callDetails: type !== "text" ? callDetails : undefined,
        createdBy: senderId,
        // For group chats, initialize seenBy with the sender
        ...(conversation.isGroup && {seenBy: [senderId]}),
      });

      if (newMessage) {
        conversation.messages.push(newMessage._id.toString());
      }

      if (type === "audio" || type === "video") {
        conversation.callStatus = "ONGOING";
      }

      conversation.updatedBy = senderId;
      conversation.updatedAt = new Date();
      await Promise.all([conversation.save(), newMessage.save()]);

      // Socket.io notification
      if (conversation.isGroup) {
        // For group chats, notify all participants except sender
        conversation.participants.forEach((participantId: any) => {
          if (participantId.toString() !== senderId.toString()) {
            const receiverSocketId = getReceiverSocketId(participantId.toString());
            if (receiverSocketId) {
              io.to(receiverSocketId).emit("newMessage", {
                ...newMessage.toObject(),
                conversation: conversation._id
              });
            }
          }
        });
      } else {
        // For direct messages
        const receiverSocketId = getReceiverSocketId(receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("newMessage", newMessage);
        }
      }

      // Firebase notification
      try {
        // Get sender's name
        const sender = await User.findById(senderId).select('commonInfo');
        const senderName = sender?.commonInfo?.personalInfo?.fullName || 'Someone';

        // Determine notification body based on message type
        let notificationBody = '';
          notificationBody = requestBody.message?.length > 30
              ? `${requestBody.message.substring(0, 30)}...`
              : requestBody.message;

        const messageData = {
          conversationId: conversation._id.toString(),
          messageId: newMessage._id.toString(),
          senderId: senderId.toString(),
          isGroup: conversation.isGroup ? 'true' : 'false', // Convert to string as Firebase data must be strings
          receiverId: receiverId.toString(),
          type: newMessage.type,
        };

        // For group chat
        if (conversation.isGroup) {
          // Get and notify all participants except sender
          const receiversPromises = conversation.participants
              .filter((p: any) => p.toString() !== senderId.toString())
              .map(async (participantId: any) => {
                const receiver = await User.findById(participantId).select('FCMToken');
                if (receiver?.FCMToken) {
                  const title = conversation.groupName || "Group Chat";
                  const message = {
                    notification: {
                      title: `${title}: ${senderName}`,
                      body: notificationBody,
                    },
                    data: messageData,
                    token: receiver.FCMToken,
                  };
                  return admin.messaging().send(message).catch(err => {
                    Logger.error(`Failed to send notification to ${participantId}:`, err);
                    return null;
                  });
                }
                return null;
              });

          await Promise.all(receiversPromises);
        }
        // For direct message
        else if (receiverId) {
          const receiver = await User.findById(receiverId).select('FCMToken');
          if (receiver?.FCMToken) {
            const message = {
              notification: {
                title: senderName,
                body: notificationBody,
              },
              data: messageData,
              token: receiver.FCMToken,
            };
            console.log(message)
            await admin.messaging().send(message);
          }
        }
      } catch (fcmError) {
        Logger.error("Firebase notification error:", fcmError);
      }

      return formatResponse(res, 201, true, "Message sent", newMessage);
    } catch (error) {
      Logger.error("Message creation error:", error);
      return formatResponse(res, 500, false, "Failed to create message", error);
    }
  },
  updateCallStatus: async (req: any, res: Response) => {
    try {
      const {conversationId, status, duration} = req.body;

      const conversation = await ConversationModel.findById(conversationId);
      if (!conversation) {
        return formatResponse(res, 404, false, "Conversation not found");
      }

      if (status === "ENDED") {
        conversation.callStatus = "INACTIVE";
        await conversation.save();
      }

      const lastMessage = await MessageModel.findOne({conversationId})
          .sort({createdAt: -1})
          .limit(1);

      if (lastMessage && lastMessage.type !== "text") {
        lastMessage.callDetails = {duration, status};
        await lastMessage.save();
      }

      return formatResponse(res, 200, true, "Call status updated");
    } catch (error) {
      Logger.error("Call status update error:", error);
      return formatResponse(res, 500, false, "Failed to update call status", error);
    }
  },
  getAll: async (req: any, res: Response) => {
    try {
      const {limit = "20", page = "1", conversationId, search,userToChatId, ...rest} = req.query;
      const senderId = req.user.id;
      const limitValue = Math.max(parseInt(limit, 10), 1);
      const currentPage = Math.max(parseInt(page, 10), 1);
      const skip = (currentPage - 1) * limitValue;

      const query: any = {};

      if (conversationId) {
        query.conversationId = conversationId;
      }

      Object.keys(rest).forEach((key) => {
        query[key] = rest[key];
      });

      if (search) {
        query.$or = [{message: {$regex: search, $options: "i"}}];
      }
      if(senderId) {
        query.senderId = senderId;
      }
      if(userToChatId){
        query.receiverId = userToChatId;
      }
      const totalData = await MessageModel.countDocuments(query);
      const messages = await MessageModel.find(query)
          .populate('senderId')
          .sort("-createdAt")
          .skip(skip)
          .limit(limitValue);
      return formatResponse(res, 200, true, "Messages fetched", {
        data:messages,
        pagination: {
          total: totalData,
          page: currentPage,
          limit: limitValue || totalData,
          pages: limitValue ? Math.ceil(totalData / limitValue) : 1,
        },
      });
    } catch (error) {
      Logger.error("Messages fetch error:", error);
      return formatResponse(res, 500, false, "Failed to fetch messages", error);
    }
  },
  getConversation: async (req: any, res: Response) => {
    try {
      const {userId, conversationId} = req.query
      const currentUserId = req.user.id;

      let conversation;

      if (conversationId) {
        // Get specific conversation by ID
        conversation = await ConversationModel.findById(conversationId)
            .populate({
              path: 'messages',
              options: {sort: {createdAt: 1}},
            })
            .populate('participants')
            .exec();
        if(!conversation) {
          return formatResponse(res, 404, false, "Conversation not found");
        }
        // Verify user is a participant
        if (!conversation.participants.some((p: any) => p._id.toString() === currentUserId)) {
          return formatResponse(res, 403, false, "You are not a participant in this conversation");
        }
      } else if (userId) {
        // Find direct conversation between two users
        conversation = await ConversationModel.findOne({
          participants: {$all: [currentUserId, userId]},
          isGroup: false
        })
            .populate({
              path: 'messages',
              options: {sort: {createdAt: 1}},
            })
            .populate('participants')
            .exec();
      } else {
        return formatResponse(res, 400, false, "Either userId or conversationId is required");
      }

      if (!conversation) {
        return formatResponse(res, 200, true, "No conversation found", null);
      }

      // Mark all unread messages as read for current user
      if (conversation.isGroup) {
        // For group chats, update seenBy array for messages not seen by current user
        const unseenMessages = await MessageModel.find({
          conversationId: conversation._id,
          senderId: {$ne: currentUserId},
          seenBy: {$nin: [currentUserId]}
        });

        const updatePromises = unseenMessages.map(msg => {
          msg.seenBy.push(currentUserId);
          return msg.save();
        });

        await Promise.all(updatePromises);
      } else {
        // For direct chats, mark messages as seen
        await MessageModel.updateMany(
            {
              conversationId: conversation._id,
              senderId: {$ne: currentUserId},
              seen: false
            },
            {
              $set: {
                seen: true,
                seenAt: new Date()
              }
            }
        );
      }

      return formatResponse(res, 200, true, "Conversation retrieved successfully", conversation);
    } catch (error) {
      Logger.error("Error retrieving conversation:", error);
      return formatResponse(res, 500, false, "Failed to retrieve conversation", error);
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");

      const deletionPromises = multiId.map(async (id) => {
        const message = await MessageModel.findById(id);
        if (!message) return null;
        return message.deleteOne();
      });

      const results = await Promise.all(deletionPromises);
      return formatResponse(res, 200, true, `Deleted ${results.filter(Boolean).length} messages`);
    } catch (error) {
      Logger.error("Deletion error:", error);
      return formatResponse(res, 500, false, "Failed to delete messages");
    }
  },
}

export { groupChatController, messageController };