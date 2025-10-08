import PasswordInput from "@/components/Inputs/PasswordInput";
import { signInFailure, signInSuccess } from "@/Redux/users/userSlice";
import { validateEmail } from "@/utils/helper";
import axios from "axios";
import React, { use, useState } from "react";
import { useDispatch } from "react-redux";
import { data, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      if (!validateEmail(email)) {
        setError("Please enter a valid email address");
        return;
      }

      if (!password) {
        setError("Please enter the password");
        return;
      }

      setError("");
      const response = await axios.post(
        "http://localhost:3000/api/auth/signin",
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (response.data.success == false) {
        toast.error(response.data.message);
        console.log(response.data);
        dispatch(signInFailure(data.message));
      }
      toast.success(response.data.message);
      dispatch(signInSuccess(response.data));
      navigate("/");
    } catch (error) {
      toast.error(error.message);
      dispatch(signInFailure(data.message));
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="w-96 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl px-8 py-10 border border-gray-100">
        <form onSubmit={handleLogin}>
          <h4 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Welcome Back
          </h4>

          <input
            type="text"
            placeholder="Email"
            className="w-full mb-4 px-4 py-3 text-sm rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent shadow-sm placeholder-gray-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <PasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-500 text-sm pb-2">{error}</p>}

          <button
            type="submit"
            className="w-full mt-4 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-md hover:scale-105 transition-all duration-300"
          >
            LOGIN
          </button>

          <p className="text-sm text-center mt-5 text-gray-600">
            Not registered yet?{" "}
            <Link
              to="/signup"
              className="font-medium text-blue-600 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
