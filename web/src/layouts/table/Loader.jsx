import React from "react";

const Loader = ({ loading = true, columnsLength = 5, rows = 3 }) => {
  if (!loading) return null;

  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="animate-pulse bg-white">
          {Array.from({ length: columnsLength }).map((_, colIndex) => (
            <td key={colIndex} className="px-4 py-3">
              <div className="h-4 w-full rounded-lg bg-blue-gray-200"></div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

export default Loader;
