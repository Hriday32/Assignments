import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useUpdateUser } from "./user";
import { apiClient } from "@/utils/ApiGateway";
import { DB, userRole } from "@/constant/constant";
import { toast } from "react-toastify";
import { createApiConfig } from "./config/Api-config";


export const useSignin = () => {
  const queryClient = useQueryClient();
  const { mutateAsync: updateUser } = useUpdateUser();

  return useMutation({
    mutationKey: ["login"],
    mutationFn: async (userData) => {
      const response = await apiClient.post('/login', userData, {
        headers: { 'Content-type': 'application/json' },
      });
      return response.data;
    },
    onSuccess: (data) => {

        localStorage.setItem('_UPLFMMATRIX', data?.data?.token);
        localStorage.setItem('user', JSON.stringify(data?.data?.user));
        queryClient.setQueryData(['permission'], data?.data?.permissions);

        toast.success('Signin Successful');
        
      queryClient.setQueryData(['auth'], {
        token: data.token,
        user: data.user,
      });
      queryClient.invalidateQueries({ queryKey: ['signin'] });
    }
  })
}

const userApi = createApiConfig(DB.USER, 'user',['user'])

export const useCreateUser = userApi.useCreate;

//forget password
const forgetPasswordApi = createApiConfig(DB.FORGOTPASSWORD, 'forgot-password');

export const useForgotPassword = forgetPasswordApi.useCreate;

//verify otp
export const useVerifyOtp = async ({ otp }) => {
  const response = await apiClient.post(`/${DB.VERIFYOTP}/${otp}`);
  return response;
};

//reset password
export const useResetPassword = async ({
  token,
  password,
}) => {
  const response = await apiClient.post(
    `/${DB.RESETPASSWORD}`,
    {
      newPassword: password,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response;
};
