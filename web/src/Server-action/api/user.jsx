import { DB } from "@/constant/constant";
import { createApiConfig } from "./config/Api-config";


const userApi = createApiConfig(DB.USER,"user",[
  "user"
]);

//Export the hooks with the specific names.

export const useGetUser = userApi.useGetAll;
export const useGetUserById = userApi.useGetById;
export const useDeleteUser = userApi.useDeleteByQuery;
export const useUpdateUser = userApi.useUpdate;
export const useCreateUser = userApi.useCreate;

const changePassword = createApiConfig("change-password","change-password");
export const useChangePassword = changePassword.useCreate;