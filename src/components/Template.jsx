import React from "react";
import SignupForm from "./SignupForm";
import LoginForm from "./LoginForm";

const Template = ({ title, desc1, desc2, image, formType, setIsLoggedIn }) => {
  return (
    <div className="flex flex-row  justify-around  p-1 ">
      <div className="  w-[40%] H-[70%] items-center flex flex-col bg-[#282826] rounded-2xl p-1">
        <h1 className="font-bold text-center text-[#E6E6E6] text-[44px] font-[Trebuchet MS] tracking-Normal ">{title}</h1>
        <p className="font-medium text-center text-[#d7d0cc] text-[14px] flex flex-col">
          <span>{desc1}</span>
          <span>{desc2}</span>
        </p>
        {formType === "signup" ? (
          <SignupForm setIsLoggedIn={setIsLoggedIn} />
        ) : (
          <LoginForm setIsLoggedIn={setIsLoggedIn} />
        )}

        <div className="">
          <div></div>
          <p className="text-white">OR</p>
          <div></div>
        </div>

        <div>
            <button className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 w-66">
                <p>Sign in With Google</p>
            </button>
        </div>

      </div>

<div className="  H-[80%]">
    <img src={image}
    alt="img"
    width={500}
    height={500}
    loading="lazy"></img>
</div>

    </div>
  );
};

export default Template;
