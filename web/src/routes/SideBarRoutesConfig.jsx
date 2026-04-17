
import {
  HomeIcon,
  UserCircleIcon,
  InformationCircleIcon,
  UserGroupIcon,
  BuildingOffice2Icon,
  HeartIcon
} from "@heroicons/react/24/solid";
import { FrontendRoutes } from "./Frontend"; 
import { Home, Notifications, Profile } from "@/pages/dashboard";
import Property from "@/pages/property/Property";
import Favourite from "@/pages/Favourite/Favourite";


const icon = {
  className: "w-5 h-5 text-inherit",
};

export const SidebarDashboardRoutes = {
  title: "Dashboard",
  routes: [
    {
      id: 10001,
      path: FrontendRoutes.HOME,
      title: "Dashboard",
      icon: <HomeIcon {...icon} />,
      element: <Home />,
    },
    {
      id: 10003,
      path: FrontendRoutes.PROPERTY,
      title: "Property",
      icon: <  BuildingOffice2Icon {...icon} />,
      element: <Property />,
    },
        {
      id: 10003,
      path: FrontendRoutes.FAVOURITE,
      title: "Favourite",
      icon: <HeartIcon {...icon} />,
      element: <Favourite />,
    },
 
    // {
    //   id: 10006,
    //   path: FrontendRoutes.PROFILE,
    //   title: "Profile",
    //   icon: <UserCircleIcon {...icon} />,
    //   element: <Profile />,
    // },
    // {
    //   id: 10007,
    //   path: FrontendRoutes.NOTIFICATIONS,
    //   title: "Notifications",
    //   icon:<InformationCircleIcon {...icon} />,
    //   element: <Notifications />,
    // },
  ],
};