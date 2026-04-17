import { createApiConfig } from "./config/Api-config";


const property = createApiConfig("property", "property");

export const useGetAllPropety = property.useGetAll;
export const useGetPropetyById = property.useGetById;
export const useDeletePropety = property.useDeleteByQuery;
export const useUpdatePropety = property.useUpdate;
export const useCreatePropety = property.useCreate;

const favourite = createApiConfig("favourite", "favourite");

export const useGetAllfavourite = favourite.useGetAll;
export const useGetfavouriteById = favourite.useGetById;
export const useDeletefavourite = favourite.useDeleteByQuery;
export const useUpdatefavourite = favourite.useUpdate;
export const useCreatefavourite = favourite.useCreate;