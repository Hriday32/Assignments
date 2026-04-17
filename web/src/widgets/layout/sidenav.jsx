import PropTypes from "prop-types";
import { Link, NavLink } from "react-router-dom";
import { XMarkIcon, ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import {
  Button,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import { useMaterialTailwindController, setOpenSidenav } from "@/context";
import { useState } from "react";

export function Sidenav({ routes }) {
  const [controller, dispatch] = useMaterialTailwindController();
  const { sidenavColor, sidenavType, openSidenav } = controller;

  // ✅ dropdown state
  const [openDropdown, setOpenDropdown] = useState([]);

  const toggleDropdown = (id) => {
    setOpenDropdown((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const sidenavTypes = {
    dark: "bg-gradient-to-br from-gray-800 to-gray-900",
    white: "bg-white shadow-sm",
    transparent: "bg-transparent",
  };

  return (
    <aside
      className={`${sidenavTypes[sidenavType]} ${openSidenav ? "translate-x-0" : "-translate-x-80"
        } fixed m-2 inset-0 z-50 my-4 ml-2 h-[calc(100vh-32px)] w-52 rounded-xl transition-transform duration-300 xl:translate-x-0 border border-blue-gray-100`}
    >
      {/* Header */}
      <div className="relative">
        <Link to="/dashboard" className="py-6 px-8 text-center">
          <Typography
            variant="h6"
            color={sidenavType === "dark" ? "white" : "blue-gray"}
          >
            Property
          </Typography>
        </Link>

        <IconButton
          variant="text"
          color="white"
          size="sm"
          ripple={false}
          className="absolute right-0 top-0 xl:hidden"
          onClick={() => setOpenSidenav(dispatch, false)}
        >
          <XMarkIcon className="h-5 w-5 text-white" />
        </IconButton>
      </div>

      {/* Sidebar Items */}
      <div className="mx-4">
        {routes?.routes?.map((route, index) => {
          const isOpen = openDropdown.includes(route.id);

          return (
            <ul key={route.id || index} className="mb-2 flex flex-col gap-1">

              {/* 🔹 Parent with Children (Dropdown) */}
              {route.children ? (
                <li>
                  {/* 🔹 Parent Button */}
                  {(() => {
                    const isChildActive = route.children?.some((child) =>
                      location.pathname.startsWith(child.path)
                    );

                    return (
                      <Button
                        size="sm"
                        variant={isChildActive ? "gradient" : "text"}
                        color={
                          isChildActive
                            ? sidenavColor
                            : sidenavType === "dark"
                              ? "white"
                              : "blue-gray"
                        }
                        className="flex items-center justify-between gap-2 px-4 capitalize"
                        fullWidth
                        onClick={() => toggleDropdown(route.id)}
                      >
                        <div className="flex items-center gap-2">
                          {route.icon}
                          <Typography className="capitalize">
                            {route.title}
                          </Typography>
                        </div>

                        {isOpen ? (
                          <ChevronDownIcon className="h-4 w-4 transition-transform duration-200" />
                        ) : (
                          <ChevronRightIcon className="h-4 w-4 transition-transform duration-200" />
                        )}
                      </Button>
                    );
                  })()}

                  {/* 🔽 Children */}
                  {isOpen && (
                    <ul className="ml-6 mt-1 flex flex-col gap-1">
                      {route.children.map((child) => (
                        <li key={child.id}>
                          <NavLink to={child.path}>
                            {({ isActive }) => (
                              <Button
                                size="sm"
                                variant={isActive ? "gradient" : "text"}
                                color={
                                  isActive
                                    ? sidenavColor
                                    : sidenavType === "dark"
                                      ? "white"
                                      : "blue-gray"
                                }
                                className="flex items-center gap-2 px-4 capitalize"
                                fullWidth
                              >
                                <Typography className="text-sm">
                                  {child.title}
                                </Typography>
                              </Button>
                            )}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                /* 🔹 Normal Route */
                route.path && (
                  <li>
                    <NavLink to={route.path}>
                      {({ isActive }) => (
                        <Button
                          size="sm"
                          variant={isActive ? "gradient" : "text"}
                          color={
                            isActive
                              ? sidenavColor
                              : sidenavType === "dark"
                                ? "white"
                                : "blue-gray"
                          }
                          className="flex items-center gap-2 px-4 capitalize"
                          fullWidth
                        >
                          {route.icon}
                          <Typography className="capitalize">
                            {route.title}
                          </Typography>
                        </Button>
                      )}
                    </NavLink>
                  </li>
                )
              )
              }
            </ul>
          );
        })}
      </div>
    </aside>
  );
}

Sidenav.propTypes = {
  routes: PropTypes.object.isRequired,
};

export default Sidenav;