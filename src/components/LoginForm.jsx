import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const LoginForm = ({setIsLoggedIn}) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate =useNavigate();

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }

  function submitHandler(event){
    event.preventDefault();
    setIsLoggedIn(true);
    toast.success("Logged In")
    navigate("/dashboard");
  }

  return (
   <form
  onSubmit={submitHandler}
  className="w-full max-w-md flex flex-col gap-4 login-form  rounded-sm shadow-lg"
>
  {/* Email */}
  <label className="flex flex-col gap-2">
    <p className="text-sm font-medium text-[#BEAFA5]">
      Email Address <sup className="text-red-500">*</sup>
    </p>

    <input
      required
      type="email"
      name="email"
      value={formData.email}
      onChange={changeHandler}
      placeholder="Enter Email ID"
      className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding"
    />
  </label>

  {/* Password */}
  <label className="flex flex-col gap-2">
    <p className="text-sm font-medium text-[#BEAFA5]">
      Password <sup className="text-red-500">*</sup>
    </p>

    <div className="relative">
      <input
        required
        type={showPassword ? "text" : "password"}
        name="password"
        value={formData.password}
        onChange={changeHandler}
        placeholder="Enter Password"
        className="w-full rounded-lg bg-[#484a4d] px-4 py-3 pr-12 text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding"
      />

      <span
        onClick={() => setShowPassword((prev) => !prev)}
        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-xl text-gray-400"
      >
        {showPassword ? (
          <AiOutlineEyeInvisible />
        ) : (
          <AiOutlineEye />
        )}
      </span>
    </div>

    <Link
      to="#"
      className="self-end text-xs text-blue-400 hover:text-blue-300"
    >
      Forgot Password?
    </Link>
  </label>

  {/* Button */}
  <button
    type="submit"
    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition duration-300 hover:bg-blue-700"
  >
    Log In
  </button>
</form>
  );
};

export default LoginForm;
