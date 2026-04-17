import { Icon } from "@iconify/react/dist/iconify.js";
import React, { JSX, memo } from "react";


const Header = memo(
  ({
    onSearch,
    onAddClick,
    title,
    hideHeader = false,
    FilterSection,
    custombuttontitle,
    children,
  }) => {
    return (
      <div>
        {!hideHeader && (
          <div className="flex items-center  w-full justify-between p-4 bg-white rounded-md shadow-sm">
            <div className="flex items-center gap-4">
              {onSearch && (
                <div className="relative flex items-center w-full sm:w-[14rem] md:w-[16rem] lg:w-[16rem]">
                  <input
                    type="text"
                    placeholder={"Search name id"}
                    onChange={(e) => onSearch && onSearch(e.target.value)}
                    className="w-full py-[6px] pl-3 text-sm border rounded-sm focus:outline-none  "
                  />
                </div>
              )}
              {FilterSection && <FilterSection />}
            </div>
            <div className="flex gap-4 items-center">
              {(title || custombuttontitle) && (
                <button
                  className="px-4 py-2 text-sm text-white transition rounded-md bg-primary text-nowrap"
                  onClick={onAddClick}
                >
                  {custombuttontitle || `Add ${title}`}
                </button>
              )}
              {children}
            </div>
          </div>
        )}
      </div>
    );
  }
);

export default Header;
