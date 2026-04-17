import { Response } from "express";
import { AuthenticatedRequest } from "../../shared/interfaces/user.interface";
import { Permission, RoleBasedPermission } from "./permission.model";
import { formatResponse } from "../../shared/utils/formatRes";
import Logger from "../../shared/utils/logUtils";
import constants from "../../shared/constant/constants";
import helper from "../../shared/utils/permissionHelpers";
import {
   IRoleBasedPermission,
   IPermission
} from "../../shared/interfaces/permission.interface";

const roleBasedPermissionController = {
  create: async (req: any, res: Response) => {
    try {
      const { ...requestData } = req.body as IRoleBasedPermission;
      const userId = req?.user?.id
      const result = await RoleBasedPermission.create({
        ...requestData,
        createdBy: userId,
      });

      return formatResponse(res, 201, true, 'Permission Module Created', result);
    } catch (error) {
      Logger.error('Permission Module Creation error:', error);
      return formatResponse(
        res,
        500,
        false,
        'Failed to Create Permission Module',
        error
      );
    }
  },
  getAll: async (req: any, res: Response) => {
    try {
      const {
        limit = '20',
        page = '1',
        ipdOpd,
        search,
        roles,
        ...rest
      } = req.query;
      const limittt = Math.max(parseInt(limit, 10), 1);
      const currentPage = Math.max(parseInt(page, 10), 1);
      const skip = (currentPage - 1) * limittt;
      const hospital = req?.user?.hospital || null

      const query: any = {};
      if (hospital) { 
        query.hospital = hospital;
      }
      Object.keys(rest).forEach((key) => {
        query[key] = rest[key];
      });
  
      const totalData = await RoleBasedPermission.countDocuments(query);
      const result = await RoleBasedPermission.find(query)
        .sort('-createdAt')
        .skip(skip)
        .limit(limittt);

      const response = {
        data: result,
        pagination: {
          total: totalData,
          page: currentPage,
          limit: limittt || totalData,
          pages: limittt ? Math.ceil(totalData / limittt) : 1,
        },
      };

      return formatResponse(res, 200, true, 'Permission Module fetched', response);
    } catch (error) {
      Logger.error('Permission Module fetch error:', error);
      return formatResponse(
        res,
        500,
        false,
        'Failed to fetch Permission Module',
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await RoleBasedPermission.findById(req.params.id)

      if (!result)
        return formatResponse(res, 404, false, 'Permission Module not found');

      return formatResponse(res, 200, true, 'Permission Module fetched', result);
    } catch (error) {
      Logger.error('Permission Module fetch error:', error);
      return formatResponse(
        res,
        500,
        false,
        'Failed to fetch Permission Module',
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const { ...updateData } = req.body;

      const oldData = await RoleBasedPermission.findById(req.params.id);
      if (!oldData) {
        formatResponse(res, 404, false, 'Permission Module not found ...');
        return;
      }
      const result = await RoleBasedPermission.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, 'Permission Module not updated');

      return formatResponse(res, 200, true, 'Permission Module updated', result);
    } catch (error) {
      Logger.error('Permission Module update error:', error);
      return formatResponse(
        res,
        500,
        false,
        'Failed to update Permission Module',
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const ids: string[] = Array.isArray(id) ? id : JSON.parse(id || '[]');

      if (!Array.isArray(ids) || ids.length === 0) {
        return formatResponse(
          res,
          400,
          false,
          'No valid IDs provided for deletion.'
        );
      }

      const deletionResults = await Promise.all(
        ids.map(async (categoryId) => {
          try {
            const category = await RoleBasedPermission.findById(categoryId);
            if (!category) {
              console.warn(`Permission Module ID ${categoryId} not found.`);
              return null;
            }
            await category.deleteOne();
            return categoryId;
          } catch (err) {
            Logger.warn(
              `Failed to delete category with ID ${categoryId}:`,
              err
            );
            return null;
          }
        })
      );
      const successfulDeletions = deletionResults.filter(Boolean);
      return formatResponse(
        res,
        200,
        true,
        `Successfully deleted ${successfulDeletions.length} item(s).`
      );
    } catch (error) {
      Logger.error('Bulk deletion failed:', error);
      return formatResponse(
        res,
        500,
        false,
        'An error occurred during deletion.'
      );
    }
  },
};

const createPermission = async (userId:string, data: IPermission) => {
  const { ...otherFields } = data;
  return Permission.create({
    userId,
    ...otherFields
  });
};

const permissionController = {
  getAll: async (req: AuthenticatedRequest, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const [permissions, total] = await Promise.all([
        Permission.find()
          .skip((page - 1) * limit)
          .limit(limit)
          .populate("user", "email commonInfo role")
          .lean()
          .exec(),
        Permission.countDocuments(),
      ]);
      // Decode permissions
      const decodedPermissions =
        helper.decodePermissionObject(permissions);

      return formatResponse(
        res,
        200,
        true,
        "Permissions retrieved successfully",
        {
          data:decodedPermissions,
          pagination: {
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalItems: total,
            itemsPerPage: limit,
          },
        }
      );
    } catch (error) {
      Logger.error("Error in getAllPermissions:", error);
      return formatResponse(res, 500, false, "Error retrieving permissions");
    }
  },
  getById: async (req: AuthenticatedRequest, res: Response) => {
    try {
      //UserId
      const { id } = req.params;
      if (!constants.objectIdRegex.test(id)) {
        return formatResponse(res, 400, false, "Invalid user ID format");
      }
      const permission = await Permission.find({ user: id })
        .populate("user", "email commonInfo role")
        .lean()
        .exec();
      if (!permission || permission.length === 0) {
        return formatResponse(res, 404, false, "Permission not found");
      }
      const decodedPermission = helper.decodePermissionObject(permission);
      return formatResponse(
        res,
        200,
        true,
        "Permission retrieved successfully",
        decodedPermission
      );
    } catch (error) {
      Logger.error("Error in getPermissionById:", error);
      return formatResponse(
        res,
        500,
        false,
        "Error retrieving permission",
        error
      );
    }
  },
  update: async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      if (!constants.objectIdRegex.test(id)) {
        return formatResponse(res, 400, false, "Invalid user ID format");
      }
      const validatedData = (req.body);
      // Get existing permission document
      const existingPermission = await Permission.findOne({ user: id });
      if (!existingPermission) {
        return formatResponse(res, 404, false, "Permission not found");
      }

      // Create a map of existing modules for easier lookup
      const existingModulesMap = new Map(
        existingPermission.module.map((module) => [module.name, module])
      );

      const updatedModules = validatedData.module.map((newModule: any) => {
        const existingModule = existingModulesMap.get(newModule.name);

        const processedModule: any = {
          name: newModule.name,
          permissionKey: newModule.permissionKey,
          permissions: Array.isArray(newModule.permissions)
            ? helper.convertPermissionsToBitmask(newModule.permissions)
            : existingModule?.permissions || 0,
        };

        // Handle submodules
        if (newModule.subModule) {
          const existingSubModulesMap = new Map(
            existingModule?.subModule?.map((sub) => [sub.name, sub]) || []
          );

          // Process each submodule in the update request
          const updatedSubModules = newModule.subModule.map((newSub: any) => {
            const existingSubModule = existingSubModulesMap.get(newSub.name);

            return {
              name: newSub.name,
              permissionKey: newSub.permissionKey,
              permissions: Array.isArray(newSub.permissions)
                ? helper.convertPermissionsToBitmask(newSub.permissions)
                : existingSubModule?.permissions || 0,
            };
          });

          // Preserve existing submodules that aren't being updated
          if (existingModule?.subModule) {
            existingModule.subModule.forEach((existingSub) => {
              if (
                !updatedSubModules.find((sub:any) => sub.name === existingSub.name)
                
              ) {
                updatedSubModules.push(existingSub);
              }
            });
          }

          processedModule.subModule = updatedSubModules;
        } else if (existingModule?.subModule) {
          processedModule.subModule = existingModule.subModule;
        } else {
          processedModule.subModule = [];
        }

        return processedModule;
      });

      // Preserve existing modules that aren't being updated
      existingPermission.module.forEach((existingMod) => {
        if (!updatedModules.find((m: any) => m.name === existingMod.name)) {
          updatedModules.push(existingMod);
        }
      });

      // Update the permission document
      const updatedPermission = await Permission.findOneAndUpdate(
        { user: id },
        { $set: { module: updatedModules } },
        {
          new: true,
          lean: true,
        }
      ).populate("user", "name email");

      return formatResponse(
        res,
        200,
        true,
        "Permission updated successfully",
        updatedPermission
      );
    } catch (error) {
      Logger.error("Error in updatePermission:", error);
      return formatResponse(
        res,
        500,
        false,
        "Error updating permission",
        error
      );
    }
  }
};

export {
  createPermission,
  permissionController, 
  roleBasedPermissionController
};