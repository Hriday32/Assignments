import { Navigate } from "react-router-dom";
import { FrontendRoutes } from "./Frontend";
import { SignIn } from "@/pages/auth";
import { useAuth } from "@/hook/useAuth";

export const ProtectedLoginPage = () =>{
  const {data: authData} =useAuth();
  if(authData){
    return<Navigate to  = {FrontendRoutes.HOME} replace/>;
  }
  return<SignIn/>
}