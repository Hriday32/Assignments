import { Request, Response } from 'express';
import { FilterQuery } from 'mongoose';
import { IUser, AuthenticatedRequest } from '../../shared/interfaces/user.interface';
import { User } from './user.model';
import { formatResponse } from '../../shared/utils/formatRes';
import {
  hashPassword,
  generateVerificationCode,
  generateToken,
} from '../../shared/utils/auth';
import bcrypt from 'bcrypt';
import constants from '../../shared/constant/constants';
import Logger from '../../shared/utils/logUtils';
import {
  sendUserCreationEmail,
  sendVerificationEmail,
} from '../../shared/utils/nodeMailer';
import crypto from 'crypto';
import { createUserPermissions } from '../../shared/utils/createPermission';
import { createNotification } from '../module-notification/notification.controller';
import { Permission } from '../module-permission/permission.model';
import jwt from 'jsonwebtoken';
import helper from '../../shared/utils/permissionHelpers';

const buildQuery = (query: any): any => {
  const {
    page = 1,
    limit = 10,
    role,
    multiroles,
    isActive,
    search,
    startDate,
    endDate,
    ...rest
  } = query;

  const filter: FilterQuery<IUser> = {};

  if (role) filter.role = role;
  filter.isArchived = false;

  if (isActive !== undefined) filter.isActive = isActive;
  if (startDate && endDate) {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0); 

    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); 

    filter.updatedAt = {
      $gte: start,
      $lte: end,
    };
  }

  const parsedRoles = Array.isArray(multiroles)
    ? multiroles
    : JSON.parse(multiroles || '[]');

  if (parsedRoles) {
    if (Array.isArray(parsedRoles) && parsedRoles.length) {
      if (parsedRoles.length) {
        filter['role'] = { $in: parsedRoles };
      }
    } else if (typeof parsedRoles === 'string' && parsedRoles.trim() !== '') {
      filter['role'] = parsedRoles.trim();
    }
  }


  if (search) {
    filter.$or = [
      { email: { $regex: search, $options: 'i' } },
      { fullName: { $regex: search, $options: 'i' } },
      { gender: { $regex: search, $options: 'i' } },
      { "address.location": { $regex: search, $options: 'i' } },
      { "address.city": { $regex: search, $options: 'i' } },
      { "address.state": { $regex: search, $options: 'i' } },
    ];
  }

  Object.keys(rest).forEach((key) => {
    filter[key] = rest[key];
  });

  return {
    filter,
    options: {
      skip: (Number(page) - 1) * Number(limit),
      limit: Number(limit),
    },
  };
};

export const updateUserHandler = async (data: IUser, userId: any) => {
  try {
    const { email, ...updateData } = data;
    const user = await User.findById(userId);
    if (!user) {
      console.error('User not found');
      return null;
    }
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
          new: true,
        }
    );
    return updatedUser;
  } catch (error) {
    console.error('Update Failed', error);
    return null;
  }
};

const userController = {
  login: async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return formatResponse(res, 400, false, "Email/Phone and password are required.");
    }
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username);
    const isPhone = /^\d{7,15}$/.test(username); 

    if (!isEmail && !isPhone) {
      return formatResponse(res, 400, false, "Invalid email or phone number.");
    }

    const query = isEmail
      ? { email: username.toLowerCase() }
      : { contact: Number(username) };
    const user = await User.findOne(query).lean();
    if (!user) {
      return formatResponse(res, 400, false, "User not found.");
    }

    if (!user.isActive) {
      return formatResponse(
        res,
        403,
        false,
        "User not active. Please contact administrator."
      );
    }

    if (!user.password) {
      return formatResponse(res, 400, false, "Password not set for this account.");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return formatResponse(res, 401, false, "Invalid credentials.");
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email || null,
        phone: user?.contact || null,
        role: user?.role,
        isSuperAdmin: user.role === constants.USERROLE.SUPERADMIN,
      },
      constants.JWT_SECRET,
      { expiresIn: "15d" }
    );

    const permissions = await Permission.find({ user: user._id }).lean();

    return formatResponse(res, 200, true, "Login successful.", {
      token,
      user: {
        id: user._id,
        fullName: user?.fullName || null,
        role: user?.role,
        email: user?.email || null,
        phone: user?.contact || null,
        profileImage: user?.profileImage || null,
      },
      permissions: helper.decodePermissionObject(permissions)?.[0]?.module ?? [],
    });
    } catch (error) {
      Logger.error("Login error:", error);
      return formatResponse(res, 500, false, "Error logging in.");
    }
  },
  create: async (req: any, res: Response) => {
    try {
      const data = req.body as IUser;
      const { ...requestData } = data;
      const userId = req?.user?.id;
      const existingUser = await User.findOne({ email: requestData.email });
      if (existingUser) {
        return formatResponse(res, 400, false, 'User already exists');
      }
      const gender = requestData?.gender?.trim()?.toUpperCase() || 'MALE';
      const namePrefix = requestData?.fullName?.substring(0, 3).toUpperCase();
      const genderCode = gender?.charAt(0);
      const generateDeviceId = (prefix: string) =>
        `${prefix}${namePrefix}${genderCode}`;

      const hashedPassword = requestData?.password
        ? await hashPassword(requestData?.password)
        : await hashPassword('defaultPassword');
      const deviceId = generateDeviceId('E');
      const user = await User.create({
        ...requestData,
        password: hashedPassword,
        isActive: true,
        userId:deviceId,
        createdBy: userId,
      });

      if (user._id) {
        await createUserPermissions(user._id.toString(), user.role);
      }
      
      // await sendUserCreationEmail({
      //   fullName: user?.fullName || 'Unknown',
      //   email: user.email,
      //   organizationNam: 'E-Siksha',
      //   password: requestData.password || 'defaultPassword',
      // });

      return formatResponse(res, 200, true, 'User registered', user);
    } catch (error) {
      Logger.error('Registration error:', error);
      return formatResponse(res, 500, false, 'Registration failed', error);
    }
  },
  changePassword: async (req: any, res: Response) => {
    try {
      const user = await User.findOne({ email: req?.body?.email });
      const userId = req?.user?.id;
      if (!user) {
        return formatResponse(res, 404, false, 'User not found');
      }
      if (!req.body.password || !req.body.oldPassword) {
        return formatResponse(res, 400, false, 'Password is required');
      }

      if (!user.password) {
        return formatResponse(res, 400, false, 'User password is missing');
      }

      const isPasswordValid = bcrypt.compare(
        req.body.oldPassword,
        user.password
      );

      const notificationData: any = {
        // date: updatedUser?.updatedAt,
        user: user ? user._id : null,
        type: constants.NotificationType.PASSWORDCHANGE,
        // concernedUser1: requestData?.doctor,
      };
      await createNotification(notificationData, userId);

      if (!isPasswordValid) {
        return formatResponse(res, 400, false, 'Old password is incorrect');
      }
      user.password = bcrypt.hashSync(req.body.password, 10);
      await user.save();
      return formatResponse(res, 200, true, 'Password changed successfully');
    } catch (error) {
      return formatResponse(res, 500, false, 'Error changing password', error);
    }
  },
  forgotPassword: async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) {
        formatResponse(res, 400, false, 'Email is required');
        return;
      }
      const user = await User.findOne({ email });
      if (!user) {
        formatResponse(res, 400, false, 'User not found');
        return;
      }
      // Generate verification code for email verification
      const verificationToken = generateVerificationCode();
      const resetToken = crypto.randomBytes(40).toString('hex');
      // Set both tokens with expiry
      user.verificationToken = verificationToken;
      user.verificationTokenExpiresAt = new Date(
        Date.now() + 24 * 60 * 60 * 1000
      ); // 24 hours
      user.resetPasswordToken = resetToken;
      user.resetPasswordTokenExpiresAt = new Date(
        Date.now() + 48 * 60 * 60 * 1000
      );
      await user.save();
      await sendVerificationEmail(email, verificationToken);
      formatResponse(res, 200, true, 'Email sent successfully');
      return;
    } catch (error) {
      console.error(error);
      formatResponse(res, 500, false, 'Internal server error', error);
      return;
    }
  },
  verifyOTP: async (req: Request, res: Response) => {
    try {
      const { token } = req.params;
      const user = await User.findOne({
        verificationToken: token,
        verificationTokenExpiresAt: { $gt: Date.now() },
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired reset token, or email not verified',
        });
      }

      user.verificationToken = undefined;
      const jwtToken = generateToken(user);
      return res.status(200).json({
        success: true,
        message: 'Token Verified successfully.',
        data: jwtToken,
      });
    } catch (error) {
      console.error(error);
      formatResponse(res, 500, false, 'Internal server error', error);
      return;
    }
  },
  resetPassword: async (req: any, res: Response) => {
    try {
      const { newPassword } = req.body;
      const userId = req.user?.id;
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const user = await User.findByIdAndUpdate(userId, {
        password: hashedPassword,
      });
      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired reset token, or email not verified',
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Password reset successfully.',
      });
    } catch (error) {
      console.error(error);
      formatResponse(res, 500, false, 'Internal server error', error);
      return;
    }
  },
  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.query;
      if (!id) {
        return formatResponse(res, 400, false, 'No user IDs provided');
      }
      const multiId: string[] = Array.isArray(id)
        ? id
        : JSON.parse((id as string) || '[]');

      if (multiId.length === 0) {
        return formatResponse(res, 400, false, 'Empty user ID list');
      }

      const submissionPromises = multiId.map(async (userId) => {
        const user = await User.findById(userId);
        if (!user) {
          Logger.warn(`User not found: ${userId}`);
          return null;
        }
        try {
          await User.findByIdAndDelete(userId);
          return user;
        } catch (archiveError) {
          Logger.error(
            `Archive/deletion failed for user ${userId}:`,
            archiveError
          );
          return null;
        }
      });
      
      const results = await Promise.all(submissionPromises);
      const archivedCount = results.filter(Boolean).length;

      return formatResponse(
        res,
        archivedCount > 0 ? 200 : 404,
        archivedCount > 0,
        `Archived ${archivedCount} out of ${multiId.length} users`
      );
    } catch (error) {
      Logger.error('Bulk deletion error:', error);
      return formatResponse(res, 500, false, 'Failed to delete users');
    }
  },
  getAll: async (req: AuthenticatedRequest, res: Response) => {
    try {
      const queryObj = { ...req.query };
      delete queryObj.documents;
      const { filter, options } = buildQuery(queryObj);

      if (!req.user?.isSuperAdmin) {
        if (filter.role) {
          filter.role = filter.role;
        }
        filter.$and = [{ role: { $ne: constants.USERROLE.SUPERADMIN } }];
      }

      const skip = req.query.page ? options.skip : 0;
      const limit = req.query.limit ? options.limit : 0;

      let query = User.find(filter)
        .select('-password')
        .sort('-createdAt')
        .lean();

      if (limit > 0) {
        query = query.skip(skip).limit(limit);
      }

      const users = await query;
      const total = await User.countDocuments(filter);

      formatResponse(res, 200, true, 'Users fetched successfully', {
        data:users,
        pagination: {
          total,
          page: Number(req.query.page) || 1,
          limit: limit || total,
          pages: limit ? Math.ceil(total / limit) : 1,
        },
      });
    } catch (error) {
      formatResponse(res, 500, false, 'Error fetching users', error);
    }
  },
  getById: async (req: Request, res: Response) => {
    try {
      const user = await User.findById(req.params.id)
        .select('-password')
        .populate('updatedBy', 'name email');

      if (!user) {
        return formatResponse(res, 404, false, 'User not found');
      }

      formatResponse(res, 200, true, 'User fetched successfully', user);
    } catch (error) {
      formatResponse(res, 500, false, 'Error fetching user', error);
    }
  },
  getMyProfile: async (req: any, res: Response) => {
    try {
      const userId = req?.user?.id;
      if (!userId) {
         return formatResponse(res, 404, false, "User Id is required");
      }
      const user = await User.findById(userId).select("-password");
      if (!user) {
         return formatResponse(res, 404, false, "User not found");
      }
      return formatResponse(
      res,
      200,
      true,
      "User information fetched successfully",
      user
    );
    } catch (error) {
      Logger.error("Error retrieving profile:", error);
      return formatResponse(res, 500, false, "User not found...", error);
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const data = req.body as IUser;
      const userId = req.params.id;
      if (!userId) {
        return formatResponse(res, 404, false, 'User Id is required');
      }
      const updatedUser = await updateUserHandler(data, userId);
      return formatResponse(
        res,
        200,
        true,
        'User updated successfully',
        updatedUser
      );
    } catch (error) {
      Logger.error('Update error:', error);
      return formatResponse(res, 500, false, 'Update failed', error);
    }
  },
};


export {
  userController
}