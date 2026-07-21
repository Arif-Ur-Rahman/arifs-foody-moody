import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const [captchaValue, setCaptchaValue] = useState(null);

  const onSubmit = async (data) => {
    if (!captchaValue) {
      toast.error("Please complete the CAPTCHA");
      return;
    }

    const formData = new FormData();
    for (const key in data) {
      formData.append(key, data[key]);
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_SERVER_API_URL}/api/auth/register/`,
        formData
      );
      toast.success("Registration successfully");
      navigate("/login");
      reset();
    } catch (error) {
      console.error(error);
      toast.error(error);
    }
  };

  const handleCaptchaChange = (value) => {
    console.log("Captcha value:", value);
    setCaptchaValue(value);
  };

  const validatePassword = (value) => {
    return value === watch("password") || "Passwords do not match";
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] p-4">
      <ToastContainer />
      <div className="w-full">
        <div
          className="mx-auto w-full max-w-[380px] rounded-[10px] bg-cover bg-center bg-no-repeat p-4 text-white shadow-[5px_20px_50px_#000] sm:p-5"
          style={{
            backgroundImage:
              "url(\"https://doc-08-2c-docs.googleusercontent.com/docs/securesc/68c90smiglihng9534mvqmq1946dmis5/fo0picsp1nhiucmc0l25s29respgpr4j/1631524275000/03522360960922298374/03522360960922298374/1Sx0jhdpEpnNIydS4rnN4kHSJtU1EyWka?e=view&authuser=0&nonce=gcrocepgbb17m&user=03522360960922298374&hash=tfhgbs86ka6divo3llbvp93mg4csvb38\")",
          }}
        >
          <h2 className="mb-5 text-center text-[30px] sm:text-[40px]">Create Account</h2>
          <form onSubmit={handleSubmit(onSubmit)} method="post">
            <div className="mb-5">
              <input
                type="text"
                id="username"
                placeholder="UserName"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("username", {
                  required: "UserName is required",
                  pattern: {
                    value:
                      /^[a-zA-Z0-9]+([a-zA-Z0-9](_|-| )[a-zA-Z0-9])*[a-zA-Z0-9]+$/,
                    message: "Invalid UserName",
                  },
                })}
              />
              {errors.username && (
                <span className="text-[red]">{errors.username.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="text"
                id="name"
                placeholder="Name"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <span className="text-[red]">{errors.name.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="email"
                id="email"
                placeholder="Email"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <span className="text-[red]">{errors.email.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                type="password"
                id="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Password must be more than 4 characters",
                  },
                  maxLength: {
                    value: 12,
                    message: "Password cannot exceed 12 characters",
                  },
                })}
              />
              {errors.password && (
                <span className="text-[red]">{errors.password.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="password"
                id="confirm_password"
                placeholder="Confirm Password"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("confirm_password", {
                  required: "Confirm password is required",
                  validate: validatePassword,
                })}
              />
              {errors.confirm_password && (
                <span className="text-[red]">
                  {errors.confirm_password.message}
                </span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="text"
                id="phone"
                placeholder="Phone"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("phone", { required: "Phone number is required" })}
              />
              {errors.phone && (
                <span className="text-[red]">{errors.phone.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="text"
                id="address"
                placeholder="Address"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("address", { required: "Address is required" })}
              />
              {errors.address && (
                <span className="text-[red]">{errors.address.message}</span>
              )}
            </div>
            <div className="mb-5">
              <input
                type="file"
                name="photo"
                id="photo"
                accept="image/*"
                className="h-10 w-full rounded-[5px] border-none bg-[#e0dede] p-[5px] text-black outline-none"
                {...register("photo")}
              />
            </div>

            {/* The widget renders at a fixed 304px, wider than a 320px phone
                allows once padding is applied, so shrink it on small screens. */}
            <div className="h-[78px] overflow-hidden">
              <div className="origin-top-left scale-[0.78] sm:scale-100">
                <ReCAPTCHA
                  sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
                  onChange={handleCaptchaChange}
                />
              </div>
            </div>
            <button
              type="submit"
              className="mx-auto mb-2.5 mt-[30px] block h-10 w-4/5 cursor-pointer rounded-[5px] border-none bg-[#53358c] text-base font-bold text-white outline-none transition-colors duration-200 ease-in hover:bg-[#733ade]"
            >
              Sign Up
            </button>
          </form>
          <h5>Already Have An Account?</h5>
          <h5>
            Click To{" "}
            <span>
              <Link to="/login" className="text-[rgb(3,249,3)]">
                Login
              </Link>
            </span>
          </h5>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
