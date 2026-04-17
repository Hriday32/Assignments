import React, { useCallback, useState } from "react";
import {
  Card,
  CardBody,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import { XMarkIcon, ArrowUpTrayIcon } from "@heroicons/react/24/outline";

const FileUpload = ({ multiple = false, onChange, defaultImage = [] }) => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState(defaultImage);

  // const handleFileChange = useCallback(
  //   (e) => {
  //     const selectedFiles = Array.from(e.target.files || []);
  //     const newFiles = multiple ? [...files, ...selectedFiles] : selectedFiles;

  //     setFiles(newFiles);

  //     const newPreviews = selectedFiles.map((file) =>
  //       URL.createObjectURL(file)
  //     );

  //     setPreviews((prev) => {
  //       if (!multiple) {
  //         prev.forEach((p) => URL.revokeObjectURL(p));
  //         return newPreviews;
  //       }
  //       return [...prev, ...newPreviews];
  //     });

  //     if (onChange) onChange(newFiles);
  //   },
  //   [files, multiple, onChange]
  // );
  const handleFileChange = useCallback(
  (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    // ✅ Always create fresh array of File objects
    const newFiles = multiple
      ? [...selectedFiles] // don't merge with old state
      : selectedFiles;

    setFiles(newFiles);

    const newPreviews = selectedFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviews((prev) => {
      if (!multiple) {
        prev.forEach((p) => URL.revokeObjectURL(p));
        return newPreviews;
      }
      return [...prev, ...newPreviews];
    });

    // ✅ IMPORTANT: send ONLY fresh File objects
    if (onChange) onChange(newFiles);
  },
  [multiple, onChange]
);

  const removeFile = useCallback(
    (index) => {
      setFiles((prev) => {
        const updated = [...prev];
        updated.splice(index, 1);
        if (onChange) onChange(updated);
        return updated;
      });

      setPreviews((prev) => {
        const updated = [...prev];
        URL.revokeObjectURL(updated[index]);
        updated.splice(index, 1);
        return updated;
      });
    },
    [onChange]
  );

  return (
    <div className="w-full">
      {/* Upload Box */}
      <Card
        className="border-2 border-dashed border-gray-300 cursor-pointer hover:bg-gray-50"
        onClick={() => document.getElementById("file-upload")?.click()}
      >
        <CardBody className="flex flex-col items-center justify-center h-20 text-center">
          <ArrowUpTrayIcon className="h-4 w-4 text-blue-gray-500 mb-2" />

          <Typography variant="small" className="text-blue-gray-600">
            <span className="font-semibold">Click to upload</span> or drag & drop
          </Typography>

          <Typography variant="small" className="text-gray-500">
            {multiple ? "Upload multiple images" : "Upload single image"}
          </Typography>

          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept="image/*"
            multiple={multiple}
            onChange={handleFileChange}
          />
        </CardBody>
      </Card>

      {/* Preview Section */}
      {previews.length > 0 && (
        <div className="grid grid-cols-5 md:grid-cols-5 gap-4 mt-4">
          {previews.map((preview, index) => (
            <Card key={index} className="relative overflow-hidden">
              <img
                src={preview}
                alt={`Preview ${index + 1}`}
                className="h-32 w-full object-contain"
              />

              <IconButton
                size="sm"
                color="red"
                className="!absolute top-2 right-2 rounded-full"
                onClick={() => removeFile(index)}
              >
                <XMarkIcon className="h-4 w-4" />
              </IconButton>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
