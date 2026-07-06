import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const SignupForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    emailAddress: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    toast.success("SignIN Sucessfully!!");
    navigate("/dashboard");
  }

  const [accountType, setAccountType] = useState("student");

  return (
    <div>
      <div className="flex justify-center account-toggle ">
        <button
          type="button"
          className={accountType === "student" ? "active" : ""}
          onClick={() => setAccountType("student")}
        >
          Student
        </button>

        <button
          type="button"
          className={accountType === "instructor" ? "active" : ""}
          onClick={() => setAccountType("instructor")}
        >
          Instructor
        </button>
      </div>

      <form
        onSubmit={submitHandler}
        className=" w-95 flex flex-col gap-5 p-1  rounded-sm shadow-lg"
      >
        <div className="flex flex-row gap-4">
          <label className="flex flex-col gap-1">
            <p className="text-sm font-medium text-[#BEAFA5]">
              First Name<sup className="text-red-500">*</sup>
            </p>
            <input
              required
              type="text"
              name="firstName"
              onChange={changeHandler}
              placeholder="Enter First Name"
              value={formData.firstName}
              className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding-s"
            />
          </label>
          <label className="flex flex-col gap-1">
            <p className="text-sm font-medium text-[#BEAFA5]">
              Last Name<sup className="text-red-500">*</sup>
            </p>
            <input
              required
              type="text"
              name="lastName"
              onChange={changeHandler}
              placeholder="Enter Last Name"
              value={formData.lastName}
              className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding-s"
            />
          </label>
        </div>

        <div>
          <label className="flex flex-col gap-1">
            <p className="text-sm font-medium text-[#BEAFA5]">
              Email Address<sup className="text-red-500">*</sup>
            </p>
            <input
              required
              name="emailaddress"
              type="email"
              onChange={changeHandler}
              placeholder="Enter Email Address"
              value={formData.emailAddress}
              className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding-s"
            />
          </label>
        </div>

        <div className="flex flex-row gap-4">
          <label className="flex flex-col gap-1">
            <p className="text-sm font-medium text-[#BEAFA5]">
              Create Password<sup className="text-red-500">*</sup>
            </p>
            <input
              required
              name="password"
              type={showPassword ? "text" : "password"}
              onChange={changeHandler}
              placeholder="Enter password"
              value={formData.password}
              className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding-s"
            />
            <span
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-283 top-114 -translate-y-1/2 cursor-pointer text-xl text-blue-400"
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </label>
          <label className="flex flex-col gap-1">
            <p className="text-sm font-medium text-[#BEAFA5]">
              Confirm Password<sup className="text-red-500">*</sup>
            </p>
            <input
              required
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              onChange={changeHandler}
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              className="w-full rounded-lg bg-[#484a4d]  text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-blue-500 input-padding-s"
            />
            <span
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-237 top-114 -translate-y-1/2 cursor-pointer text-xl text-blue-400"
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition duration-300 hover:bg-blue-700"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignupForm;
