import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoEye, IoEyeOffSharp } from "react-icons/io5";
import { toast } from "react-toastify";

function AdminResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters!");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    // Demo only: connect this to your backend password-reset API.
    toast.success("Password changed successfully!");

    setTimeout(() => {
      navigate("/admin");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-md p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-red-600 min-h-[450px] flex flex-col items-center justify-center text-center text-white px-8 py-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Create New Password!
            </h2>

            <p className="text-lg md:text-2xl leading-relaxed">
              Choose a strong password to protect your ClassyShop administrator
              account. Keep your account secure with a unique password.
            </p>

            <span className="mt-7 font-bold tracking-widest text-sm">
              YOUR STORE. YOUR CONTROL. YOUR BUSINESS.
            </span>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center px-5 md:px-16 py-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Reset Password
              </h2>

              <p className="text-gray-500 mt-2">
                Enter your new password below.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* New Password */}
              <div className="mb-6">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  New Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                    className="w-full bg-gray-100 rounded-xl px-4 py-4 pr-12 outline-none border border-transparent focus:border-red-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-xl"
                  >
                    {showPassword ? <IoEyeOffSharp /> : <IoEye />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-7">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    minLength={8}
                    required
                    className="w-full bg-gray-100 rounded-xl px-4 py-4 pr-12 outline-none border border-transparent focus:border-red-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-xl"
                  >
                    {showConfirmPassword ? <IoEyeOffSharp /> : <IoEye />}
                  </button>
                </div>
              </div>

              {/* Reset Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold text-lg transition duration-200"
              >
                Reset Password
              </button>

              {/* Login Link */}
              <div className="text-center mt-6 text-gray-600 text-sm">
                <span>Remember your password? </span>

                <Link
                  to="/admin"
                  className="text-red-600 font-semibold hover:underline"
                >
                  Login
                </Link>
              </div>
            </form>

            <p className="text-center text-gray-500 mt-8 text-sm">
              Authorized personnel only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminResetPassword;
