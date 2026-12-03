import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function AdminForgetPassword() {
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo only: connect to your backend API.
    alert("If this email is registered, a password reset link will be sent.");

    navigate("/admin/verify-otp");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-md p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-red-600 min-h-[450px] flex flex-col items-center justify-center text-center text-white px-8 py-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Forgot Password?
            </h2>

            <p className="text-lg md:text-2xl leading-relaxed">
              Don't worry! It happens. Enter your registered administrator email
              address and we'll help you reset your password.
            </p>

            <span className="mt-7 font-bold tracking-widest text-sm">
              YOUR STORE. YOUR CONTROL. YOUR BUSINESS.
            </span>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center px-5 md:px-16 py-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Reset Your Password
              </h2>

              <p className="text-gray-500 mt-2">
                Enter your registered admin email to receive a reset link.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-7">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Admin Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-100 rounded-xl px-4 py-4 outline-none border border-transparent focus:border-red-500 transition"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold text-lg transition duration-200"
              >
                Send Reset Link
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

export default AdminForgetPassword;
