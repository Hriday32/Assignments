import React from "react";
import { Typography } from "@material-tailwind/react";
import Loader from "./Loader";

const TableBody = ({ columns, rows, loading, onRowClick }) => {
  return (
    <tbody>
      {!loading ? (
        <>
          {rows?.length > 0 ? (
            rows.map((item, index) => (
              <tr
                key={index}
                onClick={() => onRowClick?.(item)}
                className="hover:bg-blue-gray-50 cursor-pointer"
              >
                {columns.map((column) => {
                  const isAction =
                    column.title?.toString().toLowerCase() === "action";

                  return (
                    <td
                      key={column.key}
                      className={`border-b border-blue-gray-50 px-4 py-2 text-sm ${
                        isAction ? "text-center" : "text-left"
                      }`}
                    >
                      {column.render ? (
                        column.render({
                          row: item,
                          index: index + 1,
                        })
                      ) : (
                        <Typography
                          variant="small"
                          color="blue-gray"
                          className="font-normal capitalize"
                        >
                          {item[column.key]}
                        </Typography>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="py-12 text-center"
              >
                <div className="flex flex-col items-center gap-2">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="font-medium opacity-70"
                  >
                    No Items Found
                  </Typography>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="opacity-50"
                  >
                    You do not have any items yet.
                  </Typography>
                </div>
              </td>
            </tr>
          )}
        </>
      ) : (
        <Loader
          loading={loading}
          columnsLength={columns?.length}
        />
      )}
    </tbody>
  );
};

export default TableBody;
