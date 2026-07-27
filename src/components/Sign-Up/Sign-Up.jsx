import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "../../container/Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Reveal from "../Reveal/Reveal";
import SubHeading from "../SubHeading/SubHeading";

// Shared with the login, gift and chef-booking forms so every form on the site
// reads the same. These replace a hotlinked Google Docs background image — a
// signed URL carrying a nonce and a 2021 timestamp, fetched from a third party
// on every visit.
const LABEL =
  "p__opensans mb-[5px] mt-4 block font-medium normal-case text-crimson";
const FIELD =
  "w-full rounded-[5px] border border-white/15 bg-[#1a1a1a] p-2.5 font-opensans text-base text-white placeholder:text-graymuted transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60 max-[768px]:text-sm";
const ERROR = "mt-1 block font-opensans text-xs text-[#ff6b6b]";

// Create React App only exposes variables prefixed `REACT_APP_`, and the
// project's `.env` currently defines `SERVER_API_PORT` instead — so this is
// undefined at build time and the POST below used to go to the literal URL
// "undefined/api/auth/register/". Registration is blocked with a clear message
// rather than firing a request that cannot succeed.
const API_BASE = process.env.REACT_APP_SERVER_API_URL;

function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const [captchaValue, setCaptchaValue] = useState(null);

  const onSubmit = async (data) => {
    if (!captchaValue) {
      toast.error("Please complete the CAPTCHA");
      return;
    }

    if (!API_BASE) {
      console.error(
        "REACT_APP_SERVER_API_URL is not set — add it to .env (CRA ignores variables without the REACT_APP_ prefix)."
      );
      toast.error("Registration is unavailable: the server address isn't configured.");
      return;
    }

    const formData = new FormData();
    for (const key in data) {
      formData.append(key, data[key]);
    }

    try {
      await axios.post(`${API_BASE}/api/auth/register/`, formData);
      toast.success("Registration successfully");
      navigate("/login");
      reset();
    } catch (error) {
      console.error(error);
      // `toast` renders its argument as a React child, so handing it the raw
      // Error object threw "Objects are not valid as a React child" and the
      // user saw nothing at all.
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Registration failed. Please try again."
      );
    }
  };

  const handleCaptchaChange = (value) => {
    setCaptchaValue(value);
  };

  const validatePassword = (value) =>
    value === watch("password") || "Passwords do not match";

  return (
    <>
      <Navbar />

      <main className="app__bg section__padding flex w-full items-center justify-center">
        <Reveal
          variant="up"
          className="mx-auto w-full max-w-[520px] rounded-[10px] border border-golden/25 bg-richblack/95 p-[30px] py-10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)] max-[768px]:max-w-[90%] max-[768px]:p-5"
        >
          <SubHeading title="join the table" />
          <h1 className="mb-2 font-cormorant text-[28px] font-bold capitalize tracking-[0.04em] text-golden sm:text-[36px]">
            Create Account
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} method="post">
            <label htmlFor="username" className={LABEL}>
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Choose a username"
              className={FIELD}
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
              <span className={ERROR}>{errors.username.message}</span>
            )}

            <label htmlFor="name" className={LABEL}>
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              className={FIELD}
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && <span className={ERROR}>{errors.name.message}</span>}

            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={FIELD}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <span className={ERROR}>{errors.email.message}</span>
            )}

            <label htmlFor="password" className={LABEL}>
              Password
            </label>
            <input
              type="password"
              id="password"
              autoComplete="new-password"
              placeholder="Create a password"
              className={FIELD}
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
              <span className={ERROR}>{errors.password.message}</span>
            )}

            <label htmlFor="confirm_password" className={LABEL}>
              Confirm password
            </label>
            <input
              type="password"
              id="confirm_password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              className={FIELD}
              {...register("confirm_password", {
                required: "Confirm password is required",
                validate: validatePassword,
              })}
            />
            {errors.confirm_password && (
              <span className={ERROR}>{errors.confirm_password.message}</span>
            )}

            <label htmlFor="phone" className={LABEL}>
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              autoComplete="tel"
              placeholder="Enter your number"
              className={FIELD}
              {...register("phone", { required: "Phone number is required" })}
            />
            {errors.phone && (
              <span className={ERROR}>{errors.phone.message}</span>
            )}

            <label htmlFor="address" className={LABEL}>
              Address
            </label>
            <input
              type="text"
              id="address"
              autoComplete="street-address"
              placeholder="Where should we deliver?"
              className={FIELD}
              {...register("address", { required: "Address is required" })}
            />
            {errors.address && (
              <span className={ERROR}>{errors.address.message}</span>
            )}

            <label htmlFor="photo" className={LABEL}>
              Profile photo <span className="text-graymuted">(optional)</span>
            </label>
            <input
              type="file"
              id="photo"
              accept="image/*"
              className={`${FIELD} file:mr-3 file:rounded file:border-0 file:bg-golden/15 file:px-3 file:py-1 file:font-opensans file:text-sm file:text-golden`}
              {...register("photo")}
            />

            {/* The widget renders at a fixed 304px, wider than a 320px phone
                allows once padding is applied, so shrink it on small screens. */}
            <div className="mt-6 h-[78px] overflow-hidden">
              <div className="origin-top-left scale-[0.78] sm:scale-100">
                <ReCAPTCHA
                  sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
                  onChange={handleCaptchaChange}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn__foody mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating account…" : "Sign Up"}
            </button>
          </form>

          <p className="mt-8 text-center font-opensans text-sm text-graymuted">
            Already have an account?{" "}
            <Link
              to="/Login"
              className="font-bold text-golden underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
            >
              Login
            </Link>
          </p>
        </Reveal>
      </main>

      <Footer />
      <ToastContainer theme="dark" position="bottom-right" />
    </>
  );
}

export default SignUp;
