import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  Phone,
  Mail,
  Home,
  Menu,
  X,
} from "lucide-react";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "About Us", path: "/about" },
    { name: "Admissions", path: "/admissions" },
    
    { name: "Facilities", path: "/facilities" },
    { name: "Activities", path: "/activities" },
    
    { name: "Franchise", path: "/franchise" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="hidden md:block border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-end gap-6 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-pink-500" />
            <span>7054511371</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone size={14} className="text-pink-500" />
            <span>9026457962</span>
          </div>

          <div className="flex items-center gap-2">
            <Mail size={14} className="text-pink-500" />
            <span>doralandpreschool@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="bg-white border border-pink-100 rounded-full shadow-lg px-5 py-3 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Doraland Preschool"
              className="h-14 w-14 object-contain"
            />

            <div>
              <h1 className="text-2xl lg:text-3xl font-extrabold text-pink-500 leading-none">
                Doraland
              </h1>

              <p className="text-blue-600 font-bold">
                Pre-School
              </p>

              <p className="text-xs text-yellow-500 font-medium hidden sm:block">
                Where Little Dreams Learn to Fly
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              to="/"
              className="bg-pink-500 text-white p-3 rounded-full shadow-md hover:bg-pink-600 transition"
            >
              <Home size={18} />
            </Link>

            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="font-medium text-gray-800 hover:text-pink-500 transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-pink-500"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-3 bg-white rounded-3xl shadow-lg border border-pink-100 p-5">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="font-medium text-pink-500"
              >
                Home
              </Link>

              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="font-medium text-gray-700 hover:text-pink-500 transition"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}