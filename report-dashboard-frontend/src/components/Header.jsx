import React from "react";

export default function Header({ currentUser, onLogout }) {
  return (
    <header className="w-full bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left Side: App Logo / Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-3 h-3 bg-blue-900 rounded-full animate-pulse"></div>
          <h1 className="text-base font-extrabold text-slate-800 tracking-tight">
            AcademiGuard{" "}
            <span className="text-blue-900 font-medium text-xs">| Portal</span>
          </h1>
        </div>

        {/* Right Side: User Name and Logout Button aligned together */}
        <div className="flex items-center gap-4">
          {/* User Information Display */}
          <div className="flex flex-col items-end justify-center">
            <span className="text-sm font-bold text-slate-800 leading-tight">
              {currentUser?.name || "User"}
            </span>
            <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded mt-0.5 uppercase tracking-wider">
              {currentUser?.role || "Member"}
            </span>
          </div>

          {/* Divider Line */}
          <div className="h-8 w-[1px] bg-slate-200"></div>

          {/* Red 3D Logout Button - Fixed Layout */}
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl border-b-4 border-red-800 active:border-b-0 active:translate-y-[4px] transition-all duration-75 shadow-sm cursor-pointer flex items-center justify-center min-w-[75px]"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
