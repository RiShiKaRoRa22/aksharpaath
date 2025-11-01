"use client";
import React, { useState } from "react";
import { GraduationCap } from "lucide-react";
import { useAuth } from "../context/AuthProvider.js";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [studentName, setStudentName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // ✅ Read environment variables (for admin)
  const adminName = process.env.NEXT_PUBLIC_ADMIN_NAME;
  const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

 const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  console.log("Entered:", studentName, password);
  console.log("Admin env:", adminName, adminPassword);

  try {
    // ✅ Admin check
    if (studentName === adminName && password === adminPassword) {
      console.log("✅ Admin login successful");
      localStorage.setItem("role", "admin");
      document.cookie = "role=admin; path=/";
      router.push("/admin");
      return;
    }

    // ✅ Student login
    const result = await login(studentName, password);
    console.log("Login result:", result);

    if (!result.success) {
      setError(result.error);
    } else {
      console.log("✅ Student login successful");
      localStorage.setItem("role", "student");
      document.cookie = "role=student; path=/";
      router.push("/dashboard");
    }
  } catch (err) {
    console.error("Login Error:", err);
    setError("Something went wrong. Please try again.");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex">
        {/* Left Section */}
        <div className="w-full md:w-1/2 p-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/AksharpaathLogo.png"
                alt="Aksharpaath Logo"
                className="w-24 h-32 mt-2"
              />
              <h1 className="text-3xl font-bold text-gray-800 ml-2">
                AksharPaath
              </h1>
            </div>
            <h2 className="text-4xl font-bold text-pink-800">Welcome Back!</h2>
          </div>

          <div className="text-3xl font-bold text-gray-800 text-center mb-5">
            LOGIN
          </div>

          <form onSubmit={handleLogin}>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-3 rounded-lg font-medium hover:from-pink-600 hover:to-pink-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
          </form>

          <div className="text-center mt-4">
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-pink-500 transition-colors"
            >
              Forgot Password?
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 items-center justify-center text-white p-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Unlock Your Potential</h2>
            <p className="text-lg mb-8 opacity-90">
              Join a community of learners and educators dedicated to shaping
              the future.
            </p>
            <div className="flex justify-center">
              <div className="w-24 h-24 border-4 border-white border-opacity-30 rounded-2xl flex items-center justify-center">
                <GraduationCap size={40} className="text-white opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
