import Logger from "../../shared/utils/logUtils";
import { BannerModel, AboutUsModel, ContactUsModel, NewsletterModel,  ReturnPolicyModel } from "./commom.model";
import { formatResponse } from "../../shared/utils/formatRes";
import { Response } from "express";
import { IBanner, IAboutUs, IContactus, INewsLetter  } from "../../shared/interfaces/common.interface";

const bannerController = {
  create: async (req: any, res: Response) => {
    try {
      const data = req.body as IBanner;
      const {  ...requestData } = data;
      const result = await BannerModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Banner Created",
        result
      );
    } catch (error) {
      Logger.error("Banner Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Banner",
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
      const totalData = await BannerModel.countDocuments(query);
      const result = await BannerModel.find(query)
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
        "Banner fetched",
        response
      );
    } catch (error) {
      Logger.error("Banner fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Banner",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await BannerModel.findById(
        req.params.id
      )
      if (!result)
        return formatResponse(res, 404, false, "Banner not found");
      return formatResponse(
        res,
        200,
        true,
        "Banner fetched",
        result
      );
    } catch (error) {
      Logger.error("Banner fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Banner",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await BannerModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Banner Not Found");
          return;
        }
   
      const result = await BannerModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Banner not found");

      return formatResponse(
        res,
        200,
        true,
        "Banner updated",
        result
      );
    } catch (error) {
      Logger.error("Banner update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Banner",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await BannerModel.findById(id);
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

const aboutUsController = {
  create: async (req: any, res: Response) => {
    try {
      const {  ...requestData } =req.body as IAboutUs;
      const result = await AboutUsModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "About Us Created",
        result
      );
    } catch (error) {
      Logger.error("About Us Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create About Us",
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
      const totalData = await AboutUsModel.countDocuments(query);
      const result = await AboutUsModel.find(query)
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
        "About Us fetched",
        response
      );
    } catch (error) {
      Logger.error("About Us fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch About Us",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await AboutUsModel.findById(
        req.params.id
      )
      if (!result)
        return formatResponse(res, 404, false, "About Us not found");

      return formatResponse(
        res,
        200,
        true,
        "About Us fetched",
        result
      );
    } catch (error) {
      Logger.error("About Us fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch About Us",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await AboutUsModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "About Us Not Found");
          return;
        }
   
      const result = await AboutUsModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "About Us not found");

      return formatResponse(
        res,
        200,
        true,
        "About Us updated",
        result
      );
    } catch (error) {
      Logger.error("About Us update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update About Us",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await AboutUsModel.findById(id);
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

const returnPolicyController = {
  create: async (req: any, res: Response) => {
    try {
      const {  ...requestData } =req.body as IAboutUs;
      const result = await ReturnPolicyModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Return Policy Created",
        result
      );
    } catch (error) {
      Logger.error("Return Policy Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Return Policy",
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
      const totalData = await ReturnPolicyModel.countDocuments(query);
      const result = await ReturnPolicyModel.find(query)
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
        "Return Policy fetched",
        response
      );
    } catch (error) {
      Logger.error("Return Policy fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Return Policy",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await ReturnPolicyModel.findById(
        req.params.id
      )

      if (!result)
        return formatResponse(res, 404, false, "Return Policy not found");

      return formatResponse(
        res,
        200,
        true,
        "Return Policy fetched",
        result
      );
    } catch (error) {
      Logger.error("Return Policy fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Return Policy",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await ReturnPolicyModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Return Policy Not Found");
          return;
        }
   
      const result = await ReturnPolicyModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Return Policy not found");

      return formatResponse(
        res,
        200,
        true,
        "Return Policy updated",
        result
      );
    } catch (error) {
      Logger.error("Return Policy update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Return Policy",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await ReturnPolicyModel.findById(id);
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

const newsLetterController = {
  create: async (req: any, res: Response) => {
    try {
      const {  ...requestData } =req?.body as INewsLetter;
      const result = await NewsletterModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Newsletter Created",
        result
      );
    } catch (error) {
      Logger.error("Newsletter Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Newsletter",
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
      const totalData = await NewsletterModel.countDocuments(query);
      const result = await NewsletterModel.find(query)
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
        "Newsletter fetched",
        response
      );
    } catch (error) {
      Logger.error("Newsletter fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Newsletter",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await NewsletterModel.findById(
        req.params.id
      )

      if (!result)
        return formatResponse(res, 404, false, "Newsletter not found");

      return formatResponse(
        res,
        200,
        true,
        "Newsletter fetched",
        result
      );
    } catch (error) {
      Logger.error("Newsletter fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Newsletter",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await NewsletterModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Newsletter Not Found");
          return;
        }
   
      const result = await NewsletterModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Newsletter not found");

      return formatResponse(
        res,
        200,
        true,
        "Newsletter updated",
        result
      );
    } catch (error) {
      Logger.error("Newsletter update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Newsletter",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await NewsletterModel.findById(id);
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

const contactusController = {
  create: async (req: any, res: Response) => {
    try {
      const {  ...requestData } =req?.body as IContactus;

      const result = await ContactUsModel.create({
        ...requestData,
        createdBy: req.user?.id,
      });
      return formatResponse(
        res,
        201,
        true,
        "Contact Us Created",
        result
      );
    } catch (error) {
      Logger.error("Contact Us Creation error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to Create Contact Us",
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
      const totalData = await ContactUsModel.countDocuments(query);
      const result = await ContactUsModel.find(query)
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
        "Contact Us fetched",
        response
      );
    } catch (error) {
      Logger.error("Contact Us fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Contact Us",
        error
      );
    }
  },
  getById: async (req: any, res: Response) => {
    try {
      const result = await ContactUsModel.findById(
        req.params.id
      )

      if (!result)
        return formatResponse(res, 404, false, "Contact Us not found");

      return formatResponse(
        res,
        200,
        true,
        "Contact Us fetched",
        result
      );
    } catch (error) {
      Logger.error("Contact Us fetch error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to fetch Contact Us",
        error
      );
    }
  },
  update: async (req: any, res: Response) => {
    try {
      const {  ...updateData } = req.body;

        const oldData = await ContactUsModel.findById(req.params.id);
        if (!oldData) {
          formatResponse(res, 404, false, "Contact Us Not Found");
          return;
        }
   
      const result = await ContactUsModel.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
        }
      );

      if (!result)
        return formatResponse(res, 404, false, "Contact Us not found");

      return formatResponse(
        res,
        200,
        true,
        "Contact Us updated",
        result
      );
    } catch (error) {
      Logger.error("Contact Us update error:", error);
      return formatResponse(
        res,
        500,
        false,
        "Failed to update Contact Us",
        error
      );
    }
  },
  delete: async (req: any, res: Response) => {
    try {
      const { id } = req.query;
      const multiId: string[] = Array.isArray(id) ? id : JSON.parse(id || "[]");
      const submissionPromises = multiId.map(async (id) => {
        const res = await ContactUsModel.findById(id);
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
  bannerController, 
  contactusController,  
  newsLetterController, 
  returnPolicyController, 
  aboutUsController  
};
