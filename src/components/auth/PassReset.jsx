import React, { useState } from "react";
import { LuLeaf } from "react-icons/lu";
import { Link } from "react-router-dom"; // assuming you're using react-router
import { api, userCropazeApi } from "../../api/axios";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { FaTimes } from "react-icons/fa";

const PassReset = ({ setIsAuthModalOpen, setShowPasswordForm }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = () => {
    setIsAuthModalOpen(true);
    setShowPasswordForm(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { email, password };
    setLoading(true);
    try {
      const res = await userCropazeApi.post("/auth/reset-password/", data);
      toast.success("Password change successfully");
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-full flex items-center justify-center bg-none overflow-hidden">
      <div className="w-full max-w-md bg-white border overflow-hidden border-green-500 rounded-xl shadow-md p-8">
        <div className="flex flex-col items-center ">
           <div className="flex justify-end w-full">
            <button
                onClick={() =>  setShowPasswordForm(false)}
                className=" w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all duration-200 z-50"
              >
                <FaTimes/>
              </button>
          </div>
          <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <LuLeaf className="h-8 w-8 text-green-600" />
          </div>
         
          
          <h2 className="text-2xl font-bold text-green-600 text-center mb-6">
            Reset Your Password
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="w-full">
          <label
            htmlFor="email"
            className="block text-green-700 font-medium mb-2"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            autoComplete="false"
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter your email"
          />

          <label
            htmlFor="password"
            className="block text-green-700 font-medium mb-2"
          >
            New Password
          </label>
          <div className="relative w-full">
            <input
            id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="false"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />

            <button
              type="button"
              onClick={togglePassword}
              className="absolute inset-y-0 right-3 flex justify-end items-center text-gray-500 hover:text-gray-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button
            type="submit"
            className="mt-6 block w-full mx-auto bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            {loading ? (
              <div className="flex justify-center items-center gap-2">
                <Loader2 className="animate-spin" />
                please wait
              </div>
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>

        {/* 🔗 Add link to login or signup page */}
        <p className="mt-6 text-center text-sm text-green-700">
          Remembered your password?{" "}
          <button
            type="button"
            onClick={handleLogin}
            className="text-green-600 font-semibold hover:underline"
          >
            Go back to Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default PassReset;
