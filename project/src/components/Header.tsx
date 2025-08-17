import React from "react";
import { Sparkles } from "lucide-react";

export const Header: React.FC = () => {
  return (
    <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      {/* Navbar container */}
      <nav className="flex items-center px-10 py-4 rounded-full shadow-lg border border-gray-200 bg-white">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-pink-600" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent">
            HAIR COACTION
          </h1>
        </div>

        {/* Center Links */}
        <div className="flex items-center space-x-8 ml-10">
          {["Problem", "Vision", "Solution", "Team"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-700 font-medium text-base hover:text-pink-600 transition"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA Button with extra spacing */}
        <div className="ml-auto">
          <button className="px-6 py-2.5 rounded-full text-white font-semibold text-base bg-gradient-to-r from-pink-500 to-orange-400 hover:scale-105 transition shadow-md">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
};

        