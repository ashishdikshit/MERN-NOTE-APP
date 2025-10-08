import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const toggleShowPassword =()=>{setIsShowPassword(!isShowPassword)}
  return (
    <div className="flex items-center bg-transparent border-[1.5px] px-5 rounded mb-3">
      <input
        className="w-full text-sm bg-transparent py-3 outline-none rounded"
        value={value}
        onChange={onChange}
        type={isShowPassword ? "text" : "password"}
        placeholder={placeholder || "Password"}
      />

      {isShowPassword ? (
        <FaRegEye
          size={22}
          className="text-slate-400 cursor-pointer"
        //   onClick={() => setIsShowPassword(false)} or we can write this way using arrow function  onClick={() => toggleShowPassword()}
        onClick={toggleShowPassword}
        />
      ) : (
        <FaRegEyeSlash
          size={22}
          className="text-slate-400 cursor-pointer"
        //   onClick={() => setIsShowPassword(true)} or   onClick={() => toggleShowPassword()}
        onClick={toggleShowPassword}
        />
      )}
    </div>
  );
};

export default PasswordInput;
