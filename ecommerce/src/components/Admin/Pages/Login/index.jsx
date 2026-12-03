import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoEye, IoEyeOffSharp } from "react-icons/io5";
import { AdminSidebarContext } from "../../../../App";

function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setisAdminlogin } = useContext(AdminSidebarContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo credentials only.
    // Replace with backend authentication.
    if (email === "admin@gmail.com" && password === "admin123") {
      setisAdminlogin(true);
      navigate("/admin/dashboard");
    } else {
      alert("Invalid admin email or password!");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-5">
      <div className="w-full max-w-7xl bg-white shadow-lg rounded-md p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Side */}
          <div className="bg-red-600 min-h-[450px] flex flex-col items-center justify-center text-center text-white px-8 py-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Welcome Back!
            </h2>

            <p className="text-lg md:text-2xl leading-relaxed">
              Welcome to the ClassyShop Admin Panel. Manage your products,
              customers, orders, and categories from one place.
            </p>

            <span className="mt-7 font-bold tracking-widest text-sm">
              YOUR STORE. YOUR CONTROL. YOUR BUSINESS.
            </span>
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center px-5 md:px-16 py-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800">Admin Login</h2>

              <p className="text-gray-500 mt-2">
                Sign in to access your admin dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin}>
              {/* Email */}
              <div className="mb-6">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Email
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

              {/* Password */}
              <div className="mb-6">
                <label className="block text-gray-800 uppercase text-sm font-medium mb-3">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Admin Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              {/* Remember Me */}
              <div className="flex items-center justify-between gap-3 mb-8 flex-wrap">
                <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 accent-red-600" />
                  <span className="text-sm">Remember Me</span>
                </label>

                <Link
                  to="/admin/forgot-password"
                  className="text-sm text-gray-700 hover:text-red-600"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 font-semibold text-lg transition duration-200"
              >
                Login
              </button>
              <div className="login-register">
                <span>Don't have an account?</span>
                <Link to="/admin/registration">Register</Link>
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

export default AdminLogin;
