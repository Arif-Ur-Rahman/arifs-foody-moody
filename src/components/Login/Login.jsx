// Login.js

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[350px] overflow-hidden rounded-[10px] bg-cover bg-center bg-no-repeat py-6 text-center text-white shadow-[5px_20px_50px_#000]"
        style={{
          backgroundImage:
            "url(\"https://doc-08-2c-docs.googleusercontent.com/docs/securesc/68c90smiglihng9534mvqmq1946dmis5/fo0picsp1nhiucmc0l25s29respgpr4j/1631524275000/03522360960922298374/03522360960922298374/1Sx0jhdpEpnNIydS4rnN4kHSJtU1EyWka?e=view&authuser=0&nonce=gcrocepgbb17m&user=03522360960922298374&hash=tfhgbs86ka6divo3llbvp93mg4csvb38\")",
        }}
      >
        <h2 className="mb-5 text-center text-[32px] sm:text-[40px]">Login</h2>
        <div className="mb-5">
          <input
            type="email"
            id="email"
            placeholder="Email"
            required=""
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mx-auto my-5 h-10 w-4/5 rounded-[5px] border-none bg-[#e0dede] p-3 text-black outline-none"
          />
        </div>
        <div className="mb-5">
          <input
            type="password"
            placeholder="Password"
            required=""
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mx-auto my-5 h-10 w-4/5 rounded-[5px] border-none bg-[#e0dede] p-3 text-black outline-none"
          />
        </div>
        <button
          type="submit"
          className="mx-auto mb-2.5 mt-[30px] block h-10 w-4/5 cursor-pointer rounded-[5px] border-none bg-[#53358c] text-base font-bold text-white outline-none transition-colors duration-200 ease-in hover:bg-[#733ade]"
        >
          Login
        </button>
        <h5>Don't Have Account?</h5>
        <h5>
          Click To{" "}
          <span>
            <Link to="/signup" className="text-[rgb(3,249,3)]">
              SignUp
            </Link>
          </span>
        </h5>
      </form>
    </div>
  );
};

export default Login;
