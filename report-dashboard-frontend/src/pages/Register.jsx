import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // Beautiful popups

export default function Register({ changePage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Team Member",
  });

  // Track if fields have been typed into
  const [touched, setTouched] = useState({ email: false, password: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  // Live validation checks
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPasswordValid = formData.password.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent submission if local rules fail
    if (!isEmailValid || !isPasswordValid) {
      Swal.fire({
        title: "Validation Error",
        text: "Please clear the errors on the form first.",
        icon: "warning",
        confirmButtonColor: "#1e3a8a",
      });
      return;
    }

    try {
      await axios.post("http://localhost:8000/auth/register", formData);

      await Swal.fire({
        title: "Account Created!",
        text: "Registration successful! Please login.",
        icon: "success",
        confirmButtonColor: "#1e3a8a",
        timer: 2000,
      });

      changePage("login");
    } catch (err) {
      let clearMessage = "Registration failed.";
      if (err.response?.data?.detail) {
        if (Array.isArray(err.response.data.detail)) {
          clearMessage = err.response.data.detail[0].msg;
        } else if (typeof err.response.data.detail === "string") {
          clearMessage = err.response.data.detail;
        }
      }

      Swal.fire({
        title: "Registration Failed",
        text: clearMessage,
        icon: "error",
        confirmButtonColor: "#1e3a8a",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 font-sans p-4">
      {/* 3D Deep Shadow Container */}
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-200 overflow-hidden">
        {/* Left Column: Modern 3D Design Image */}
        <div className="hidden md:block w-1/2 relative bg-slate-900">
          <img
            src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1965&auto=format&fit=crop"
            alt="3D Abstract Geometry Design"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 to-transparent pointer-events-none"></div>
        </div>

        {/* Right Column: Registration Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2 text-center md:text-left">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 mb-6 text-center md:text-left">
            Get registered to start tracking tasks.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Full Name */}
            <div className="flex flex-col">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="p-3 border border-slate-300 rounded-xl text-base shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
              />
            </div>

            {/* Email Field + Live Indicator */}
            <div className="flex flex-col">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                required
                className={`p-3 border rounded-xl text-base shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.email && !isEmailValid
                    ? "border-red-500"
                    : "border-slate-300"
                }`}
              />
              {formData.email && (
                <span
                  className={`text-xs font-bold mt-1 ml-1 ${isEmailValid ? "text-green-600" : "text-red-500"}`}
                >
                  {isEmailValid
                    ? "✓ Valid email structure"
                    : "✗ Enter a valid email address (must include @ and .)"}
                </span>
              )}
            </div>

            {/* Password Field + Live Indicator */}
            <div className="flex flex-col">
              <input
                type="password"
                name="password"
                placeholder="Password (Min 6 characters)"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur("password")}
                required
                className={`p-3 border rounded-xl text-base shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all ${
                  touched.password && !isPasswordValid
                    ? "border-red-500"
                    : "border-slate-300"
                }`}
              />
              {formData.password && (
                <span
                  className={`text-xs font-bold mt-1 ml-1 ${isPasswordValid ? "text-green-600" : "text-red-500"}`}
                >
                  {isPasswordValid
                    ? "✓ Password meets character count"
                    : `✗ Too short! Needs ${6 - formData.password.length} more characters`}
                </span>
              )}
            </div>

            {/* Account Role Selector */}
            <div className="flex flex-col">
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="p-3 border border-slate-300 rounded-xl text-base bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
              >
                <option value="Team Member">Team Member</option>
                <option value="Manager">Manager</option>
              </select>
            </div>

            {/* Dark Blue Beveled 3D Button */}
            <button
              type="submit"
              className="p-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl text-base border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all duration-100 shadow-md cursor-pointer mt-2"
            >
              Register Account
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600 text-center md:text-left">
            Already have an account?{" "}
            <span
              onClick={() => changePage("login")}
              className="text-blue-900 cursor-pointer underline font-bold hover:text-blue-700"
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
