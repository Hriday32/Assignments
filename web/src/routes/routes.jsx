

import {
  HomeIcon,
  UserCircleIcon,
  InformationCircleIcon,
  UserGroupIcon,
  UsersIcon,
  PaintBrushIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import { Home, Profile, Notifications } from "@/pages/dashboard";
import { FrontendRoutes } from "./Frontend";
import Property from "@/pages/property/Property";
import Favourite from "@/pages/Favourite/Favourite";

const icon = {
  className: "w-5 h-5 text-inherit",
};

export const routes = [
  {
    layout: "dashboard",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "dashboard",
        path: FrontendRoutes.HOME,     
        element: <Home />,
      },
        {
        icon: <UserGroupIcon {...icon} />,
        name: "Property",
        path: FrontendRoutes.PROPERTY,      
        element: <Property />,
      },
        {
        icon: <UserGroupIcon {...icon} />,
        name: "Favourite",
        path: FrontendRoutes.FAVOURITE,      
        element: <Favourite />,
      },
      {
        icon: <UserCircleIcon {...icon} />,
        name: "Profile",
        path: FrontendRoutes.PROFILE,      
        element: <Profile />,
      },
      {
        icon: <InformationCircleIcon {...icon} />,
        name: "Notifications",
        path: FrontendRoutes.NOTIFICATIONS, 
        element: <Notifications />,
      },

      // ── Disabled routes (uncomment to re-enable) ──────────
      // {
      //   icon: <TableCellsIcon {...icon} />,
      //   name: "tables",
      //   path: "/tables",
      //   element: <Tables />,
      // },
    ],
  },

  // ── Auth pages section REMOVED ────────────────────────────
  // Login, Forgot Password and Verification are registered in
  // main.jsx (with AuthRoute guard) and are NOT part of the
  // sidebar/dashboard navigation.
];

export default routes;
