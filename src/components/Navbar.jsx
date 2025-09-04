import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMobileMenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent md:bg-transparent bg-black/50 md:bg-none">
        {/* Logo */}
        <img src={assets.logo} alt="Logo" className="h-10" />

        {/* Nav Links (Desktop) */}
        <ul className="hidden md:flex gap-6 md:gap-10 text-sm md:text-base font-medium">
          <li>
            <a
              href="#Header"
              className="cursor-pointer hover:text-gray-400 text-white"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#About"
              className="cursor-pointer hover:text-gray-400 text-white"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#Projects"
              className="cursor-pointer hover:text-gray-400 text-white"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#Testimonials"
              className="cursor-pointer hover:text-gray-400 text-white"
            >
              Testimonials
            </a>
          </li>
        </ul>

        {/* Button (Desktop) */}
        <button className="hidden md:block text-black font-medium bg-white rounded-full py-2 px-6">
          Sign Up
        </button>

        {/* Hamburger Menu (Mobile) */}
        <img
          onClick={() => setShowMobileMenu(true)}
          src={assets.menu_icon}
          className="md:hidden w-7 cursor-pointer"
          alt="menu"
        />
      </div>

      {/* ------------------- Mobile Menu ------------------- */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 bg-white z-50 transition-transform duration-300 ease-in-out ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6 cursor-pointer">
          <img
            onClick={() => setShowMobileMenu(false)}
            src={assets.cross_icon}
            className="w-6"
            alt="close"
          />
        </div>

        {/* Mobile Links */}
        <ul className="flex flex-col items-center gap-5 mt-5 px-5 text-lg font-medium">
          <a
            onClick={() => setShowMobileMenu(false)}
            href="#Header"
            className="px-4 py-2 inline-block"
          >
            Home
          </a>
          <a
            onClick={() => setShowMobileMenu(false)}
            href="#About"
            className="px-4 py-2 inline-block"
          >
            About
          </a>
          <a
            onClick={() => setShowMobileMenu(false)}
            href="#Projects"
            className="px-4 py-2 inline-block"
          >
            Projects
          </a>
          <a
            onClick={() => setShowMobileMenu(false)}
            href="#Testimonials"
            className="px-4 py-2 inline-block"
          >
            Testimonials
          </a>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
