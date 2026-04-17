import { useCreateUser } from "@/Server-action/api/auth";
import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FrontendRoutes } from "@/routes/Frontend";
import DropdownField from "@/components/Dropdown";

export function SignUp() {
  const [formData, setFormData] = useState({
    fullName: "",
    contact: "",
    email: "",
    gender: "",
    city: "",
    country: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const { mutateAsync: createUser } = useCreateUser();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const payload = {
        fullName: formData.fullName,
        contact: Number(formData.contact),
        email: formData.email,
        gender: formData.gender,
        password: formData.password,
        address: {
          city: formData.city,
          country: formData.country,
        },
      };

      const response = await createUser(payload);
      if (response?.data?.success) {
        toast.success("Registration Successful!");
        navigate(FrontendRoutes.LOGIN);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error creating user");
    }
  };

  return (
    <section className="m-8 flex">
      <div className="w-2/5 h-full hidden lg:block">
        <img
          src="/img/pattern.png"
          className="h-full w-full object-cover rounded-3xl"
        />
      </div>
      <div className="w-full lg:w-3/5 flex flex-col items-center justify-center">
        <div className="text-center">
          <Typography variant="h2" className="font-bold mb-4">
            Join Us Today
          </Typography>
        </div>
        <form
          className="mt-8 mb-1 mx-auto w-80 max-w-screen-lg lg:w-1/2"
          onSubmit={handleRegister}
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Full Name
              </Typography>
              <Input
                size="lg"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter Full Name"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Contact Number
              </Typography>
              <Input
                size="lg"
                name="contact"
                type="number"
                value={formData.contact}
                onChange={handleInputChange}
                placeholder="9800000000"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>
            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Email
              </Typography>
              <Input
                size="lg"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@mail.com"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Gender
              </Typography>
              <DropdownField
                size="lg"
                name="gender"
                options={[
                  { label: "Male", value: "MALE" },
                  { label: "Female", value: "FEMALE" },
                  { label: "Other", value: "OTHER" },
                ]}
                value={formData.gender}
                onChange={(value) => handleInputChange({ target: { name: "gender", value } })}
                placeholder="Select Gender"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                City
              </Typography>
              <Input
                size="lg"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Enter City"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Country
              </Typography>
              <Input
                size="lg"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                placeholder="Enter Country"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Password
              </Typography>
              <Input
                size="lg"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter Password"
                type="password"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>

            <div className="flex flex-col gap-3">
              <Typography
                variant="small"
                color="blue-gray"
                className="-mb-3 font-medium"
              >
                Confirm Password
              </Typography>
              <Input
                size="lg"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Confirm Password"
                type="password"
                className="!border-t-blue-gray-200 focus:!border-t-gray-900"
                labelProps={{ className: "before:content-none after:content-none" }}
                required
              />
            </div>
          </div>

          <Checkbox
            required
            label={
              <Typography
                variant="small"
                color="gray"
                className="flex items-center justify-start font-medium"
              >
                I agree the&nbsp;
                <a
                  href="#"
                  className="font-normal text-black transition-colors hover:text-gray-900 underline"
                >
                  Terms and Conditions
                </a>
              </Typography>
            }
            containerProps={{ className: "-ml-2.5" }}
          />
          <Button type="submit" className="mt-2" fullWidth>
            Register Now
          </Button>

          <Typography
            variant="paragraph"
            className="text-center text-blue-gray-500 font-medium mt-4"
          >
            Already have an account?
            <Link to={FrontendRoutes.LOGIN} className="text-gray-900 ml-1">
              Sign in
            </Link>
          </Typography>
        </form>
      </div>
    </section>
  );
}

export default SignUp;
