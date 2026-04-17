import React, { useCallback } from "react";
import { Button, IconButton } from "@material-tailwind/react";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

const Pagination = ({
  totalPage = 1,
  currentPage = 1,
  onChange,
}) => {
  const changePage = useCallback(
    (page) => {
      if (page < 1 || page > totalPage || page === currentPage) return;
      onChange?.(page);
    },
    [currentPage, totalPage, onChange]
  );

  const renderPageButton = (page) => (
    <IconButton
      key={page}
      variant={currentPage === page ? "filled" : "text"}
      color="gray"
      onClick={() => changePage(page)}
      className="rounded-full"
    >
      {page}
    </IconButton>
  );

  return (
    <div className="flex items-center gap-4">
      {/* Previous */}
      <Button
        variant="text"
        className="flex items-center gap-2 rounded-full"
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Previous
      </Button>

      {/* Page Numbers */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPage }, (_, i) =>
          renderPageButton(i + 1)
        )}
      </div>

      {/* Next */}
      <Button
        variant="text"
        className="flex items-center gap-2 rounded-full"
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPage}
      >
        Next
        <ArrowRightIcon className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default Pagination;
