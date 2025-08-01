import React from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-pink-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold animate-bounce">Welcome to UDEVS</h1>
      <p className="mt-4 text-lg">University Registration Portal</p>
      <button 
        onClick={() => navigate("/register")}
        className="mt-6 px-6 py-3 bg-white text-purple-600 font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform">
        Go to Registration Form
      </button>
    </div>
  );
}
