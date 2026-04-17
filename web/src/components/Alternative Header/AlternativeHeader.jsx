import React from 'react'
import { Icon } from "@iconify/react/dist/iconify.js";
import { Navigate } from 'react-router-dom';
import Header from '../Header';
// import { Button } from '@material-tailwind/react';
import Button from '../Button';

export const AlternativeHeader = ({
  headerTitle,
  onSearch,
  showBelow = true,
  toSearch,
  onContactNumber,
  onFilter,
  button,
  buttonText,
  buttonAction,
  setFilterValue,
  onSearchFunc,

}) => {

  // const handleButton = () => {
  //     buttonAction();
  // }
  return (
    <div className='flex flex-col w-full border-none'>
      <div className="flex items-center mb-2 mr-4">
        <Header listTitle={headerTitle} hideHeader={true} />
      </div>

      {showBelow && (
        <div className="px-2 w-full bg-white rounded-md">
          <div className="flex justify-between items-center flex-wrap xl:flex-nowrap gap-4 py-2">

            <div className="flex flex-wrap gap-x-4 ml-2 flex-1">

              {onSearch && (
                <div className="relative flex items-center w-full sm:w-[14rem] md:w-[16rem]">
                  <Icon
                    icon="iconoir:search"
                    width="18"
                    height="18"
                    className="absolute left-2"
                    style={{ color: "#676767" }}
                  />
                  <input
                    type="text"
                    placeholder={toSearch || "Search name"}
                    className="w-full py-[6px] px-2 pl-9 text-sm text-gray-500 border rounded-sm focus:outline-none"
                    onChange={(e) => onSearch?.(e.target.value)}
                  />
                </div>
              )}

              {onContactNumber && (
                <div className="relative flex items-center w-full sm:w-[14rem] md:w-[16rem]">
                  <Icon
                    icon="ion:call"
                    width="16"
                    height="16"
                    className="absolute left-2 text-gray-500"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="Contact Number"
                    className="w-full py-[6px] px-2 pl-8 text-sm text-gray-500 border rounded-sm focus:outline-none"
                    onChange={(e) => onSearchFunc?.(e.target.value)}
                    onKeyDown={(e) => {
                      const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
                      if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </div>
              )}
              {onFilter && setFilterValue && (
                <div className="relative flex items-center w-full sm:w-[10rem] md:w-[12rem]">
                  <Icon
                    icon="iconoir:filter"
                    width="16"
                    height="16"
                    className="absolute left-2"
                    style={{ color: "#676767" }}
                  />
                  <select
                    className="w-full py-[6px] px-2 pl-8 text-sm text-gray-500 border rounded-sm appearance-none focus:outline-none"
                    onChange={(e) => setFilterValue(e.target.value)}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Status
                    </option>
                    <option>Active</option>
                    <option>Absent</option>
                    <option>Present</option>
                  </select>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    className="absolute right-3"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      d="m8 10.207l3.854-3.853l-.707-.708L8 8.793L4.854 5.646l-.708.708z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </div>
            {button && (
              <div className="flex items-center mr-2">
                <Button
                variant="secondary"
                  title={buttonText}
                  onClick={buttonAction}
                    className="shadow-lg text-sm whitespace-nowrap"
                />
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  )
}
