"use client" 
import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState('Student');
  const [activeTab, setActiveTab] = useState('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full flex">
        {/* Left Panel - Login Form */}
        <div className="w-full md:w-1/2 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center mr-2">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">AksharPaath</h1>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h2>
            <p className="text-gray-600">Please select your role to continue.</p>
          </div>

          {/* Role Selection */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              onClick={() => setActiveRole('Student')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                activeRole === 'Student'
                  ? 'bg-white text-pink-500 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => setActiveRole('Teacher')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                activeRole === 'Teacher'
                  ? 'bg-white text-pink-500 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Teacher
            </button>
          </div>

          {/* Login/Signup Toggle */}
          <div className="flex mb-6">
            <button
              onClick={() => setActiveTab('Login')}
              className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'Login'
                  ? 'text-pink-500 border-b-2 border-pink-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('Signup')}
              className={`flex-1 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'Signup'
                  ? 'text-pink-500 border-b-2 border-pink-500'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Signup
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Email or Phone"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                console.log('Login attempted:', { email, password, role: activeRole });
              }}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-3 rounded-lg font-medium hover:from-pink-600 hover:to-pink-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Login
            </button>
          </div>

          <div className="text-center mt-4">
            <a href="#" className="text-sm text-gray-500 hover:text-pink-500 transition-colors">
              Forgot Password?
            </a>
          </div>
        </div>

        {/* Right Panel - Gradient Background */}
        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 items-center justify-center text-white p-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Unlock Your Potential</h2>
            <p className="text-lg mb-8 opacity-90">
              Join a community of learners and educators dedicated to shaping the future.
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