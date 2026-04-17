import Logger from "../../shared/utils/logUtils";
import { FavouriteModel, PropertyModel, } from "./property.model";
import { formatResponse } from "../../shared/utils/formatRes";
import { Response } from "express";
import { IFavourite, IProperty  } from "../../shared/interfaces/common.interface";

const propertyController = {
  create: async (req: any, res: Response) => {
    try {
      const data = req.body as IProperty;
      const {  ...requestData } = data;
      const result = await PropertyModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Property Created",
        result
      );
    } catch (error) {
      Logger.error("Property Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Property",
        error
      );
    }
  },
  getAll: async (req: any, res: Response) => {
    try {
      const { limit = "20", page = "1", search, ...rest } = req.query;
      const limittt = Math.max(parseInt(limit, 10), 1); 
      const currentPage = Math.max(parseInt(page, 10), 1); 
      const skip = (currentPage - 1) * limittt;       
      
      const query: any = {};
      Object.keys(rest).forEach((key) => {
        query[key] = rest[key];
      });
      const totalData = await PropertyModel.countDocuments(query);
      const result = await PropertyModel.find(query)
        .sort("-createdAt")
        .skip(skip)
        .limit(limittt);

        const response = {
          data: result,
          pagination: {
            total:totalData,
            page: currentPage,
            limit: limittt || totalData,
            pages: limittt ? Math.ceil(totalData / limittt) : 1,
          },
        };

      return formatResponse(
        res,
        200,
        true,
        "Property fetched",
        response
      );
    } catch (error) {
      Logger.error("Property fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Property",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await PropertyModel.findById(
        req.params.id
      )
      if (!result)
        return formatResponse(res, 404, false, "Property not found");
      return formatResponse(
        res,
        200,
        true,
        "Property fetched",
        result
      );
    } catch (error) {
      Logger.error("Property fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Property",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await PropertyModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Property Not Found");
          return;
        }
   
      const result = await PropertyModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Property not found");

      return formatResponse(
        res,
        200,
        true,
        "Property updated",
        result
      );
    } catch (error) {
      Logger.error("Property update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Property",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await PropertyModel.findById(id);
        if (!res) {
          console.warn(`ID ${id} not found.`);
          return null; 
        }
        return res.deleteOne();
      });
  
      const results = await Promise.all(submissionPromises);
      return formatResponse(res, 200, true, `You have Deleted ${results.filter(Boolean).length} data`);
  
    } catch (error) {
      Logger.error("Deletion error:", error);
      return formatResponse(res, 500, false, "Failed to delete");
    }
  }, 
};

const favouriteController = {
  create: async (req: any, res: Response) => {
    try {
      const {  ...requestData } =req.body as IFavourite;
      const result = await FavouriteModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Favourite Created",
        result
      );
    } catch (error) {
      Logger.error("Favourite Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Favourite",
        error
      );
    }
  },
  getAll: async (req: any, res: Response) => {
    try {
      const { limit = "20", page = "1", search, ...rest } = req.query;
      const limittt = Math.max(parseInt(limit, 10), 1); 
      const currentPage = Math.max(parseInt(page, 10), 1); 
      const skip = (currentPage - 1) * limittt;       
      
      const query: any = {};
      Object.keys(rest).forEach((key) => {
        query[key] = rest[key];
      });
      const totalData = await FavouriteModel.countDocuments(query);
      const result = await FavouriteModel.find(query)
        .sort("-createdAt")
        .skip(skip)
        .limit(limittt);

        const response = {
          data: result,
          pagination: {
            total:totalData,
            page: currentPage,
            limit: limittt || totalData,
            pages: limittt ? Math.ceil(totalData / limittt) : 1,
          },
        };

      return formatResponse(
        res,
        200,
        true,
        "Favourite fetched",
        response
      );
    } catch (error) {
      Logger.error("Favourite fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Favourite",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await FavouriteModel.findById(
        req.params.id
      )
      if (!result)
        return formatResponse(res, 404, false, "Favourite not found");

      return formatResponse(
        res,
        200,
        true,
        "Favourite fetched",
        result
      );
    } catch (error) {
      Logger.error("Favourite fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Favourite",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await FavouriteModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Favourite Not Found");
          return;
        }
   
      const result = await FavouriteModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Favourite not found");

      return formatResponse(
        res,
        200,
        true,
        "Favourite updated",
        result
      );
    } catch (error) {
      Logger.error("Favourite update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Favourite",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await FavouriteModel.findById(id);
        if (!res) {
          console.warn(`ID ${id} not found.`);
          return null; 
        }
        return res.deleteOne();
      });
  
      const results = await Promise.all(submissionPromises);
      return formatResponse(res, 200, true, `You have Deleted ${results.filter(Boolean).length} data`);
  
    } catch (error) {
      Logger.error("Deletion error:", error);
      return formatResponse(res, 500, false, "Failed to delete");
    }
  }, 
};


export { 
  propertyController, 
  favouriteController  
};
