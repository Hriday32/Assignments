// import React, { useEffect, forwardRef } from "react";
// import clsx from "clsx";
// import {
//   Select,
//   Option,
//   Typography,
// } from "@material-tailwind/react";

// const DropdownField = forwardRef(
//   (
//     {
//       label,
//       placeholder,
//       options = [],
//       required = false,
//       touched,
//       error,
//       value,
//       name,
//       autoSelectSingle = false,
//       layout = "grid",
//       onChange,
//     },
//     ref
//   ) => {
//     // Auto select if only one option exists
//     useEffect(() => {
//       if (
//         autoSelectSingle &&
//         options.length === 1 &&
//         (!value || value === "")
//       ) {
//         onChange?.(options[0].value);
//       }
//     }, [options, autoSelectSingle, value, onChange]);

//     return (
//       <div
//         ref={ref}
//         className={clsx(
//           // layout === "grid" && "grid grid-cols-2 gap-2 items-center",
//           // layout === "inline" && "flex items-center gap-3"
//            "flex flex-col gap-1",
//           layout === "inline" && "flex-col",
//         )}
//       >
//         {label && (
//           <div className="flex items-center gap-1">
//             <Typography
//               variant="small"
//               className="font-medium capitalize text-gray-800"
//             >
//               {label}
//             </Typography>
//             {layout === "inline" && <span>:</span>}
//             {required && (
//               <span className="text-red-500 text-sm">*</span>
//             )}
//           </div>
//         )}

//         <div className="w-full">
//           <Select
//             label={placeholder || `Select ${label || ""}`}
//             value={value}
//             name={name}
//             error={!!error && touched}
//             onChange={(val) => onChange?.(val)}
//           >
//             {options.map((option) => (
//               <Option key={option.value} value={option.value}>
//                 {option.label}
//               </Option>
//             ))}
//           </Select>

//           {error && touched && (
//             <Typography
//               variant="small"
//               color="red"
//               className="mt-1"
//             >
//               {error}
//             </Typography>
//           )}
//         </div>
//       </div>
//     );
//   }
// );

// DropdownField.displayName = "DropdownField";

// export default DropdownField;

//-----------------------------------------//------------------------------------------

import React, { forwardRef } from "react";
import Select from "react-select";
import clsx from "clsx";


const DropdownField = forwardRef(
  (
    {
      label,
      placeholder,
      options = [],
      required = false,
      touched,
      error,
      value,
      name,
      layout = "grid",
      onChange,
    },
    ref
  ) => {
    // find selected option object
    const selectedOption =
      options.find((opt) => opt.value === value) || null;

    return (
      <div
        ref={ref}
        className={clsx(
          "flex flex-col gap-1",
          layout === "inline" && "flex-col"
        )}
      >
        {label && (
          <label className="text-sm font-medium text-gray-800">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <Select

          name={name}
          options={options}
          value={selectedOption}
          placeholder={placeholder || `Select ${label || ""}`}
          isSearchable={true}
          className="text-sm w-full border rounded"
          classNamePrefix="react-select"
          onChange={(selected) => onChange?.(selected ? selected.value : "")}
          // theme={(theme) => ({
          //   ...theme,
          //   borderRadius: 6,
          //   colors: {
          //     ...theme.colors,
          //     primary25: 'hotpink',
          //     primary: 'neutral60',
          //   },
          // })}
           styles={{
    control: (provided, state) => ({
      ...provided,
      borderRadius: '0.375rem', // rounded-md
      borderColor: state.isFocused ? '#6b7280' : '#d1d5db', // blue-500 focus, gray-300 default
      boxShadow: state.isFocused ? '0 0 0 1px #6b7280' : 'none',
      '&:hover': {
        borderColor: '#6b7280',
      },
      minHeight: '0.5rem',
    }),
    menu: (provided) => ({
      ...provided,
      borderRadius: '0.375rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused
        ? '#6b7280'
        : state.isSelected
        ? '#111827'
        : 'white',
      color: state.isSelected ? 'white' : 'black',
      '&:active': {
        backgroundColor: '#6b7280',
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#6b7280', 
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#111827', 
    }),
  }}
        />

        {error && touched && (
          <p className="text-red-500 text-xs mt-1">{error}</p>
        )}
      </div>
    );
  }
);

DropdownField.displayName = "DropdownField";

export default DropdownField;

// import React, { useState, useMemo, forwardRef } from "react";
// import clsx from "clsx";
// import {
//   Select,
//   Option,
//   Typography,
//   Input,
// } from "@material-tailwind/react";

// const DropdownField = forwardRef(
//   (
//     {
//       label,
//       placeholder,
//       options = [],
//       required = false,
//       touched,
//       error,
//       value,
//       name,
//       layout = "grid",
//       onChange,
//     },
//     ref
//   ) => {

//     return (
//       <div
//         ref={ref}
//         className={clsx("flex flex-col gap-2")}
//       >
//         {label && (
//           <Typography className="text-sm font-medium">
//             {label} {required && <span className="text-red-500">*</span>}
//           </Typography>
//         )}

//         <div className="outline-none flex flex-col rounded-md shadow-lg">
//           <Select
//             label={placeholder || `Select ${label || ""}`}
//             value={value || ""}
//             onChange={(val) => onChange?.(val)}
//             menuProps={{
//               className: "",
//             }}
//           >
//             {options.map((option) => (
//               <Option key={option.value} value={option.value}>
//                 {option.label}
//               </Option>
//             ))}
//           </Select>
//         </div>

//         {error && touched && (
//           <Typography color="red" className="text-xs">
//             {error}
//           </Typography>
//         )}
//       </div>
//     );
//   }
// );

// export default DropdownField;