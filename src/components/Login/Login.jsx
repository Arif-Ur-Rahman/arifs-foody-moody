import React, { useState } from "react";
import { Link } from "react-router-dom";

import Footer from "../../container/Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Reveal from "../Reveal/Reveal";
import SubHeading from "../SubHeading/SubHeading";

// The same field styling the chef booking and gift forms use, so every form on
// the site reads the same. These replace a hotlinked Google Docs background
// image — a signed URL carrying a nonce and a 2021 timestamp, which had long
// since stopped resolving and was fetched from a third party on every visit.
const LABEL =
  "p__opensans mb-[5px] mt-4 block font-medium normal-case text-crimson";
const FIELD =
  "w-full rounded-[5px] border border-white/15 bg-[#1a1a1a] p-2.5 font-opensans text-base text-white placeholder:text-graymuted transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60 max-[768px]:text-sm";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // There is no auth backend wired up to this form yet. The password is
    // deliberately not logged — the previous version printed it to the console
    // on every submit.
    console.log("Login attempt for:", email);
  };

  return (
    <>
      <Navbar />

      <main className="app__bg section__padding flex min-h-[70vh] w-full items-center justify-center">
        <Reveal
          variant="up"
          className="mx-auto w-full max-w-[460px] rounded-[10px] border border-golden/25 bg-richblack/95 p-[30px] py-10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)] max-[768px]:max-w-[90%] max-[768px]:p-5"
        >
          <SubHeading title="welcome back" />
          <h1 className="mb-2 font-cormorant text-[28px] font-bold capitalize tracking-[0.04em] text-golden sm:text-[36px]">
            Login
          </h1>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={FIELD}
              required
            />

            <label htmlFor="password" className={LABEL}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={FIELD}
              required
            />

            <button type="submit" className="btn__foody mt-8 w-full">
              Login
            </button>
          </form>

          <p className="mt-8 text-center font-opensans text-sm text-graymuted">
            Don't have an account?{" "}
            <Link
              to="/SignUp"
              className="font-bold text-golden underline-offset-4 transition-colors duration-300 hover:text-white hover:underline"
            >
              Sign up
            </Link>
          </p>
        </Reveal>
      </main>

      <Footer />
    </>
  );
};

export default Login;
