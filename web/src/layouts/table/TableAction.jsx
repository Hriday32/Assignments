import React from 'react'
import {
  EyeIcon,
  TrashIcon,
  PencilSquareIcon,
  PrinterIcon,
} from "@heroicons/react/24/solid";


const TableAction = ({
  onShow,
  onEdit,
  onDelete,
  // onSwitch,
  onPrint,
  // onPay,
  // onSwitch,
}) => {
  return (
    <div className='flex relative items-center justify-center gap-2 w-full min-w-fit'>
      {onShow && (
   <div className="cursor-pointer border border-gray-200 rounded-sm p-1"
         onClick={(e) => {
         e.stopPropagation();
         onShow();
        }}
    >
      <EyeIcon className="h-4 w-4 text-blue-gray-700" />
     </div>
      )}
      {onEdit && (
        <div className="cursor-pointer border border-gray-200 rounded-sm p-1"
         onClick={(e) => {
         e.stopPropagation();
         onEdit();
        }}
    >
      <PencilSquareIcon className="h-4 w-4 text-blue-gray-700" />
     </div>
      )}

      {onDelete && (
        <div className="cursor-pointer border border-gray-200 rounded-sm p-1"
         onClick={(e) => {
         e.stopPropagation();
         onDelete();
        }}
    >
      <TrashIcon className="h-4 w-4 text-blue-gray-700" />
     </div>
      )}
      {onPrint && (
        <div className="cursor-pointer border border-gray-200 rounded-sm p-1"
         onClick={(e) => {
         e.stopPropagation();
         onPrint();
        }}
    >
      <PrinterIcon className="h-4 w-4 text-blue-gray-700" />
     </div>
      )}
 
</div>

  )
}

export default TableAction