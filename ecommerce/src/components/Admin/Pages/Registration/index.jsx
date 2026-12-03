import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoEye, IoEyeOffSharp } from "react-icons/io5";

function AdminRegistration() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    // Demo only: connect to your backend API.
    alert("Registration form submitted!");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-md p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-red-600 min-h-[450px] flex flex-col items-center justify-center text-center text-white px-8 py-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join ClassyShop!
            </h2>

            <p className="text-lg md:text-2xl leading-relaxed">
              Create your administrator account and manage your products,
              customers, orders, and categories from one place.
            </p>

            <span className="mt-7 font-bold tracking-widest text-sm">
              YOUR STORE. YOUR CONTROL. YOUR BUSINESS.
            </span>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center px-5 md:px-16 py-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Admin Registration
              </h2>

              <p className="text-gray-500 mt-2">
                Create your administrator account to get started.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="mb-5">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-gray-100 rounded-xl px-4 py-4 outline-none border border-transparent focus:border-red-500 transition"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Admin Email"
                  className="w-full bg-gray-100 rounded-xl px-4 py-4 outline-none border border-transparent focus:border-red-500 transition"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-5">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="w-full bg-gray-100 rounded-xl px-4 py-4 pr-12 outline-none border border-transparent focus:border-red-500 transition"
                    required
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
              <div className="mb-6">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full bg-gray-100 rounded-xl px-4 py-4 pr-12 outline-none border border-transparent focus:border-red-500 transition"
                    required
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

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold text-lg transition duration-200"
              >
                Create Admin Account
              </button>

              {/* Login Link */}
              <div className="text-center mt-6 text-gray-600 text-sm">
                <span>Already have an admin account? </span>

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

export default AdminRegistration;
