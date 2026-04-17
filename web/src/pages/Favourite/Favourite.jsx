import React, { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import get from "lodash/get";
import { HeartIcon } from "@heroicons/react/24/solid";
import {
  useGetAllfavourite,
  useDeletefavourite,
  useGetAllPropety,
} from "@/Server-action/api/property";

// Helper to safely read logged-in user from localStorage
const getLocalUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
};

export const Favourite = () => {
  const [localUser] = useState(() => getLocalUser());
  const userId = localUser?.id || localUser?._id;

  const { data: favData, refetch: refetchFav } = useGetAllfavourite();
  const { data: propData } = useGetAllPropety();

  const { mutateAsync: deleteFavourite } = useDeletefavourite();

  // Build a map of propertyId -> property details from the property list
  const propertyList = get(propData, "data.data", []);
  const propMap = {};
  propertyList.forEach((p) => {
    propMap[p._id] = p;
  });

  // Build favourite list filtered to current user, joining with property details
  const rawFavs = get(favData, "data.data", []);

  const favouriteList = rawFavs
    .filter((fav) => {
      const favUserId =
        typeof fav.user === "object" ? fav.user?._id : fav.user;
      return favUserId && userId && favUserId.toString() === userId.toString();
    })
    .map((fav) => {
      const propertyId =
        typeof fav.property === "object" ? fav.property?._id : fav.property;
      const property = propMap[propertyId] || fav.property || {};
      return {
        favId: fav._id,
        property,
      };
    });

  const handleUnfavourite = async (favId) => {
    await deleteFavourite({ id: JSON.stringify([favId]) });
    refetchFav();
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-10">
        <Typography variant="h6" className="text-gray-700">
          My Favourites{" "}
          <span className="font-bold text-black">({favouriteList.length})</span>
        </Typography>
      </div>

      {favouriteList.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-400">
          <HeartIcon className="w-16 h-16 mb-4 text-gray-200" />
          <Typography variant="h6">No favourites yet</Typography>
          <Typography className="text-sm">
            Go to Properties and click the heart icon to save listings.
          </Typography>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {favouriteList.map(({ favId, property }) => {
          const { title, price, description, images } = property;
          const image = images?.[0] || "https://via.placeholder.com/400";

          return (
            <Card key={favId} className="shadow-lg mt-10">
              {/* IMAGE */}
              <CardHeader className="h-52">
                <img
                  src={image}
                  alt={title || "Property"}
                  className="h-full w-full object-cover"
                />
              </CardHeader>

              {/* BODY */}
              <CardBody>
                <Typography variant="h5">{title || "—"}</Typography>
                <Typography className="text-sm text-gray-500 mb-2">
                  ${price ?? "—"}
                </Typography>
                <Typography
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {description || "No description available."}
                </Typography>
              </CardBody>

              <CardFooter className="flex justify-between mb-2">
                {/* UNFAVOURITE BUTTON */}
                <Button
                  size="sm"
                  variant="filled"
                  color="red"
                  onClick={() => handleUnfavourite(favId)}
                  title="Remove from favourites"
                >
                  <HeartIcon className="w-5 h-5 text-white" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Favourite;