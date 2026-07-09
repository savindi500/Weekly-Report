import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // Beautiful popup library

export default function Login({ changePage, onLoginSuccess }) {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8000/auth/login",
        formData,
      );
      const user = response.data.user;

      // Successful 3D Popup Alert
      await Swal.fire({
        title: "Welcome Back!",
        text: "Login was completely successful.",
        icon: "success",
        confirmButtonColor: "#1e3a8a", // Dark blue button
        timer: 2000,
      });

      onLoginSuccess(user);
      if (user.role === "Manager") {
        changePage("dashboard");
      } else {
        changePage("report");
      }
    } catch (err) {
      let errorMsg = "Invalid email or password";
      if (
        err.response?.data?.detail &&
        typeof err.response.data.detail === "string"
      ) {
        errorMsg = err.response.data.detail;
      }

      // Beautiful Error Popup
      Swal.fire({
        title: "Login Failed",
        text: errorMsg,
        icon: "error",
        confirmButtonColor: "#1e3a8a",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 font-sans p-4">
      {/* 3D Container with Realistic Deep Box Shadows */}
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-200 overflow-hidden transform transition-transform duration-300">
        {/* Left Column: Login Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2 text-center md:text-left">
            Sign In
          </h2>
          <p className="text-sm text-slate-500 mb-8 text-center md:text-left">
            Enter your credentials to access your tracking panel.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
                required
                className="p-3.5 border border-slate-300 rounded-xl text-base shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
              />
            </div>

            <div className="flex flex-col">
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
                className="p-3.5 border border-slate-300 rounded-xl text-base shadow-inner bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all"
              />
            </div>

            {/* Dark Blue 3D Beveled Button (Presses Down on Click) */}
            <button
              type="submit"
              className="p-3.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl text-base border-b-4 border-blue-950 active:border-b-0 active:translate-y-[4px] transition-all duration-100 shadow-md cursor-pointer mt-2"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-sm text-slate-600 text-center md:text-left">
            Don't have an account?{" "}
            <span
              onClick={() => changePage("register")}
              className="text-blue-900 cursor-pointer underline font-bold hover:text-blue-700"
            >
              Register here
            </span>
          </p>
        </div>

        {/* Right Column: Modern 3D Design Image */}
        <div className="hidden md:block w-1/2 relative bg-slate-900">
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop"
            alt="3D Abstract Geometry Workspace"
            className="w-full h-full object-cover opacity-90"
          />
          {/* Subtle Color Overlay over Image */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
}
