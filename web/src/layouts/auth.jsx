import { Routes, Route } from "react-router-dom";
import {
  ChartPieIcon,
  UserIcon,
  UserPlusIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/solid";
import { Navbar, Footer } from "@/widgets/layout";
import routes from "@/routes/routes";
import { FrontendRoutes } from "@/routes/Frontend";

export function Auth() {
  const navbarRoutes = [
    {
      name: "dashboard",
      path: FrontendRoutes.HOME,
      icon: ChartPieIcon,
    },
    {
      name: "profile",
      path: FrontendRoutes.PROFILE,
      icon: UserIcon,
    },
    {
      name: "sign up",
      path: "/auth/sign-up", // SignUp is not in FrontendRoutes currently
      icon: UserPlusIcon,
    },
    {
      name: "sign in",
      path: FrontendRoutes.LOGIN,
      icon: ArrowRightOnRectangleIcon,
    },
    {
      name: "forget password",
      path: FrontendRoutes.FORGOT,
      icon: UserPlusIcon,
    },
  ];

  return (
    <div className="relative min-h-screen w-full">
      <Routes>
        {routes.map(
          ({ layout, pages }) =>
            layout === "auth" &&
            pages.map(({ path, element }) => (
              <Route exact path={path} element={element} />
            ))
        )}
      </Routes>
    </div>
  );
}

Auth.displayName = "/src/layout/Auth.jsx";

export default Auth;
