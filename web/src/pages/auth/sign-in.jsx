import { useSignin } from "@/Server-action/api/auth";
import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";
import { get } from "lodash";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FrontendRoutes } from "@/routes/Frontend";

export function SignIn() {


  const [showPassword, setShowPassword] = useState(false);
  const [username, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const { mutateAsync: signin } = useSignin();

  const handleSignin = async () => {
    try {
      const response = await signin({ username, password });

      const role = get(response, 'data.user.role');

      if (['SUPERADMIN', 'ADMIN', 'TEACHER'].includes(role)) {
        navigate('/');
      } else if (['STUDENT'].includes(role)) {
        navigate('/');
      }

    } catch (error) {
      toast.error('Error occurred');
    }
  };

  return (
    <section className="m-8 flex gap-4">
      <div className="w-full lg:w-3/5 mt-24">
        <div className="text-center">
          <Typography variant="h2" className="font-bold mb-4">Sign In</Typography>
          <Typography variant="paragraph" color="blue-gray" className="text-lg font-normal">Enter your email and password to Sign In.</Typography>
        </div>
        <form className="mt-8 mb-2 mx-auto w-80 max-w-screen-lg lg:w-1/2"
          onSubmit={(e) => {
            e.preventDefault();
            handleSignin();
          }}
        >
          <div className="mb-1 flex flex-col gap-2">
            <Typography variant="small" color="blue-gray" className="font-medium">
              Your email
            </Typography>
            <Input
              id="username"
              size="lg"
              type="email"
              placeholder="name@mail.com"
              className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
              value={username}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Typography variant="small" color="blue-gray" className="font-medium">
              Password
            </Typography>
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              size="lg"
              placeholder="********"
              className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" className="mt-2" fullWidth>
            Sign In
          </Button>


          <Typography variant="paragraph" className="text-center text-blue-gray-500 font-medium mt-4">
            Not registered?
            <Link to={FrontendRoutes.SIGNUP} className="text-gray-900 ml-1">Create account</Link>
          </Typography>
        </form>

      </div>
      <div className="w-2/5 h-full hidden lg:block">
        <img
          src="/img/pattern.png"
          className="h-full w-full object-cover rounded-3xl"
        />
      </div>

    </section>
  );
}

export default SignIn;
