import React, { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Dialog,
} from "@material-tailwind/react";
import get from "lodash/get";
import { useDeletePropety, useGetAllPropety } from "@/Server-action/api/property";
import AddProperty from "./component/addProperty";
import { HeartIcon } from "@heroicons/react/24/solid";
import {
  useCreatefavourite,
  useGetAllfavourite,
  useDeletefavourite,
} from "@/Server-action/api/property";

const getLocalUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
};

export const Property = () => {
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  // Read user once on mount
  const [localUser] = useState(() => getLocalUser()); // lazy init, runs once
  const userId = localUser?.id || localUser?._id;
  const userName = localUser?.name || localUser?.username || "User";

  const handleOpen = () => setOpen(!open);

  const { data, refetch } = useGetAllPropety();
  const { data: favData, refetch: refetchFav } = useGetAllfavourite();

  // Map: propertyId → favouriteDocId  (so we can delete by favourite _id)
  const [favMap, setFavMap] = useState({}); // { [propertyId]: favouriteDocId }

  const { mutateAsync: deleteProperty } = useDeletePropety();
  const { mutateAsync: createFavourite } = useCreatefavourite();
  const { mutateAsync: deleteFavourite } = useDeletefavourite();

  const PropertyList = get(data, "data.data", []);

  //   useEffect(() => {
  //     const list = get(favData, "data.data", []);

  //     const map = {};
  //     list.forEach((fav) => {
  //       const propertyId =
  //         typeof fav.property === "object"
  //           ? fav.property?._id
  //           : fav.property;

  //       const favUserId =
  //         typeof fav.user === "object" ? fav.user?._id : fav.user;

  //       if (propertyId && favUserId === userId) {
  //         map[propertyId] = fav._id; 
  //       }
  //     });

  //     setFavMap(map);
  //   }, [favData, userId]);

  const handleEdit = (item) => {
    setEditData(item);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    await deleteProperty({ id: JSON.stringify([id]) });
    refetch();
  };

  // const handleFavourite = async (propertyId) => {
  //   const isAlreadyFav = Boolean(favMap[propertyId]);
  //   const previousFavDocId = favMap[propertyId];

  //   if (isAlreadyFav) {
  //     setFavMap((prev) => {
  //       const updated = { ...prev };
  //       delete updated[propertyId];
  //       return updated;
  //     });
  //   } else {
  //     setFavMap((prev) => ({ ...prev, [propertyId]: "pending" }));
  //   }

  //   try {
  //     if (isAlreadyFav) {
  //       await deleteFavourite({ id: previousFavDocId });
  //     } else {
  //       const response = await createFavourite({
  //         user: userId,
  //         property: propertyId,
  //       });

  //       const newFavId =
  //         response?.data?.data?._id ||
  //         response?.data?._id ||
  //         response?._id;

  //       if (newFavId) {
  //         setFavMap((prev) => ({ ...prev, [propertyId]: newFavId }));
  //         return; 
  //       }
  //     }

  //     await refetchFav();
  //   } catch (error) {
  //     console.error("Favourite toggle failed:", error);

  //     if (isAlreadyFav) {
  //       setFavMap((prev) => ({ ...prev, [propertyId]: previousFavDocId }));
  //     } else {
  //       setFavMap((prev) => {
  //         const updated = { ...prev };
  //         delete updated[propertyId];
  //         return updated;
  //       });
  //     }
  //   }
  // };
  // ============================================================
  // HOW getAllFavourite WORKS TO SHOW INITIAL LIKED STATE
  // ============================================================

  // 1. On mount, useGetAllfavourite() fetches all favourites from server
  // 2. useEffect watches favData and builds favMap:
  //    favMap = { "propertyId_abc": "favouriteDocId_123", ... }
  //    - Key   = property._id  → used to check isFav on each card
  //    - Value = favourite._id → used to delete the favourite later
  // 3. Only includes favourites where fav.user === current userId
  //    so other users' favourites don't affect your heart icons

  useEffect(() => {
    if (!userId) return; // ✅ Don't build map without a valid userId

    const list = get(favData, "data.data", []);
    if (!list.length) {
      setFavMap({});
      return;
    }
    const map = {};
    list.forEach((fav) => {
      const propertyId =
        typeof fav.property === "object" ? fav.property?._id : fav.property;

      const favUserId =
        typeof fav.user === "object" ? fav.user?._id : fav.user;

      // ✅ Strict string comparison — both must be real values
      if (propertyId && favUserId && favUserId.toString() === userId.toString()) {
        map[propertyId] = fav._id;
      }
    });

    setFavMap(map);
  }, [favData, userId]);

  // ============================================================
  // HOW HEART CLICK WORKS
  // ============================================================

  const handleFavourite = async (propertyId) => {
    if (!userId) return; // ✅ safety guard

    const isAlreadyFav = Boolean(favMap[propertyId]);

    // Snapshot BEFORE any state change (closure would give stale value later)
    const previousFavDocId = favMap[propertyId];

    // ── OPTIMISTIC UPDATE ──────────────────────────────────────
    // Update UI instantly without waiting for API
    if (isAlreadyFav) {
      // Remove from map → heart turns grey immediately
      setFavMap((prev) => {
        const updated = { ...prev };
        delete updated[propertyId];
        return updated;
      });
    } else {
      // Add "pending" placeholder → heart turns red immediately
      setFavMap((prev) => ({ ...prev, [propertyId]: "pending" }));
    }

    try {
      if (isAlreadyFav) {
        // ── UN-FAVOURITE ─────────────────────────────────────────
        // Delete using favourite doc _id (not property _id)
        await deleteFavourite({ id: JSON.stringify([previousFavDocId]) });
        // ✅ Add return here too — no need to refetch after delete
        //    since we already removed it from map optimistically
        return;

      } else {
        // ── FAVOURITE ────────────────────────────────────────────
        // Create new favourite on server
        const response = await createFavourite({
          user: userId,
          property: propertyId,
        });

        // Extract the real favourite _id from response
        // (replaces the "pending" placeholder)
        const newFavId =
          response?.data?.data?._id ||
          response?.data?._id ||
          response?._id;

        if (newFavId) {
          // ✅ Update ONLY this property's entry with real _id
          // Other properties in favMap are untouched
          setFavMap((prev) => ({ ...prev, [propertyId]: newFavId }));
          return; // skip refetchFav — we already have correct state
        }


        // Fallback: if API response shape is unexpected, refetch to sync
        await refetchFav();
      }

    } catch (error) {
      console.error("Favourite toggle failed:", error);

      // ── ROLLBACK on error ─────────────────────────────────────
      if (isAlreadyFav) {
        // Restore the deleted entry
        setFavMap((prev) => ({ ...prev, [propertyId]: previousFavDocId }));
      } else {
        // Remove the pending entry
        setFavMap((prev) => {
          const updated = { ...prev };
          delete updated[propertyId];
          return updated;
        });
      }
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-10">
        <Typography variant="h6" className="text-gray-700">
          Welcome, <span className="font-bold text-black">{userName}</span>
        </Typography>

        <Button
          onClick={() => {
            setEditData(null);
            setOpen(true);
          }}
        >
          Add Property
        </Button>
      </div>

      {/* MODAL */}
      <Dialog open={open} handler={handleOpen} size="xl">
        <AddProperty
          editData={editData}
          onClose={() => {
            setOpen(false);
            setEditData(null);
            refetch();
          }}
        />
      </Dialog>

      {/* PROPERTY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PropertyList.map((item) => {
          const { title, price, description } = item;
          const isFav = Boolean(favMap[item._id]);
          const image =
            item?.images?.[0] || "https://via.placeholder.com/400";

          return (
            <Card key={item._id} className="shadow-lg mt-10">
              {/* IMAGE */}
              <CardHeader className="h-52">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </CardHeader>

              {/* BODY */}
              <CardBody>
                <Typography variant="h5">{title}</Typography>
                <Typography className="text-sm text-gray-500 mb-2">
                  {price}
                </Typography>
                <Typography
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {description}
                </Typography>
              </CardBody>

              <CardFooter className="flex justify-between mb-2">
                {/* HEART / FAVOURITE BUTTON */}
                <Button
                  size="sm"
                  variant={isFav ? "filled" : "outlined"}
                  color={isFav ? "red" : "gray"}
                  onClick={() => handleFavourite(item._id)}
                  title={isFav ? "Remove from favourites" : "Add to favourites"}
                >
                  <HeartIcon
                    className={`w-5 h-5 transition-colors duration-200 ${isFav ? "text-white" : "text-gray-400"
                      }`}
                  />
                </Button>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    color="blue"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    color="red"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </Button>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Property;