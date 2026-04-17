import React, { useState, useRef } from "react";
import {
  Card, CardHeader, CardBody, CardFooter,
  Typography, Input, Textarea,
} from "@material-tailwind/react";
import * as Yup from "yup";
import { Form, FormikProvider, useFormik } from "formik";
import FileUpload from "@/components/UploadFiles";

import ActionButton from "@/components/ActionButton";
import { useCreatePropety, useUpdatePropety } from "@/Server-action/api/property";

const AddProperty = ({ onClose, editData }) => {
  const createProperty = useCreatePropety();
  const updateProperty = useUpdatePropety();

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
  });

  const initialValues = {
    title: editData?.title || "",
    price: editData?.price || "",
    description: editData?.description || "",
    images: editData?.images || [],
  };

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      const convertToBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result);
          reader.onerror = (error) => reject(error);
        });

      const base64Images = await Promise.all(
        (values.images || []).map((file) =>
          file instanceof File ? convertToBase64(file) : file
        )
      );

      const payload = {
        ...values,
        images: base64Images,
      };

      if (editData?._id) {
        await updateProperty.mutateAsync({
          _id: editData._id,
          entityData: payload,
        });
      } else {
        await createProperty.mutateAsync(payload);
      }
      onClose();
    }
  });

  const { handleSubmit, values, handleChange, setFieldValue } = formik;

  return (
    <div className="p-4">
      <FormikProvider value={formik}>
        <Form onSubmit={handleSubmit}>
          <Card className="mx-auto w-full max-w-[90rem]">

            {/* HEADER */}
            <CardHeader floated={false} shadow={false}>
              <Typography variant="h4">
                {editData ? "Edit Property" : "Add Property"}
              </Typography>
            </CardHeader>

            {/* BODY */}
            <CardBody className="flex flex-col gap-4 max-h-[75vh] overflow-y-auto">

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Title"
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                  error={!!(formik.touched.title && formik.errors.title)}
                />
                <Input
                  label="Price"
                  type="text"
                  name="price"
                  value={values.price}
                  onChange={handleChange}
                />
              </div>
              <div>
                <Textarea
                  label="Content Details"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  className="min-h-[200px]"
                />
              </div>
              <FileUpload
                multiple
                value={values.images}
                onChange={(files) => setFieldValue("images", files)}
              />
            </CardBody>
            <CardFooter className="flex justify-end gap-2 pt-0">
              <ActionButton
                onCancel={onClose}
                onSubmit={handleSubmit}
                submitButtonName={editData ? "Update" : "Submit"}
              />
            </CardFooter>
          </Card>
        </Form>
      </FormikProvider>
    </div>
  );
};

export default AddProperty