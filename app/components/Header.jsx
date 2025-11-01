"use client";
import React from "react";
import { useAuth } from "../context/AuthProvider.js";

export default function Header() {
  const { student, admin } = useAuth(); // ✅ get admin state too

  const displayName = admin
    ? "Admin"
    : student
    ? student.StudentName
    : "Guest";

  return (
    <div className="absolute top-0 w-full h-20 bg-white shadow-md flex items-center px-6">
      {/* Left side: Logo */}
      <div className="flex flex-row items-center space-x-3">
        <img
          src="/AksharpaathLogo.png"
          alt="Aksharpaath Logo"
          className="w-20 h-20 object-contain"
        />
        <h1 className="font-roboto text-2xl font-bold text-black">
          AksharPaath
        </h1>
      </div>

      {/* Right side: Greeting */}
      <div className="flex flex-row items-center ml-auto space-x-3">
        <h2 className="font-roboto text-xl font-semibold text-black">
          Hello, {displayName}
        </h2>
        <img
          src="/profile.png"
          alt="Profile"
          className="w-12 h-12 rounded-full"
        />
      </div>
    </div>
  );
}
