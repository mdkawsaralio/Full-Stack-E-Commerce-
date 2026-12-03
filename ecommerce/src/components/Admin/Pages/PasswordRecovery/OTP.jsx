import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AdminVerifyOTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    // Demo only: replace with backend OTP verification.
    navigate("/admin/reset-password");
  };

  const handleResendOTP = () => {
    // Demo only: connect to your backend resend OTP API.
    alert("A new OTP request has been submitted.");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-md p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-red-600 min-h-[450px] flex flex-col items-center justify-center text-center text-white px-8 py-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Verify Your Email!
            </h2>

            <p className="text-lg md:text-2xl leading-relaxed">
              We've sent a verification code to your registered administrator
              email address. Verify your email to continue resetting your
              password.
            </p>

            <span className="mt-7 font-bold tracking-widest text-sm">
              YOUR STORE. YOUR CONTROL. YOUR BUSINESS.
            </span>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center px-5 md:px-16 py-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                OTP Verification
              </h2>

              <p className="text-gray-500 mt-2">
                Enter the 6-digit verification code sent to your email.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* OTP Input */}
              <div className="mb-7">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Verification Code
                </label>

                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  maxLength={6}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  className="w-full bg-gray-100 rounded-xl px-4 py-4 text-center text-2xl tracking-[12px] font-bold outline-none border border-transparent focus:border-red-500 transition"
                  required
                />
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold text-lg transition duration-200"
              >
                Verify OTP
              </button>

              {/* Resend OTP */}
              <div className="text-center mt-6 text-gray-600 text-sm">
                <span>Didn't receive the code? </span>

                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-red-600 font-semibold hover:underline"
                >
                  Resend OTP
                </button>
              </div>

              {/* Login Link */}
              <div className="text-center mt-5 text-gray-600 text-sm">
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

export default AdminVerifyOTP;
