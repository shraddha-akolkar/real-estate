import React from "react";
import Navbar from "./Navbar";
import headerImg from "../assets/header_img.png"; // ✅ import the image
import { motion } from "motion/react";

const Header = () => {
  return (
    <div
      id="Header"
      className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
      style={{ backgroundImage: `url(${headerImg})` }} // ✅ use imported image
    >
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        transition={{ duration: 1.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white"
      >
        <h2 className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20">
          Explore Homes That Fit Your Dremas
        </h2>

        <div className="space-x-6 mt-16">
          <a
            href="#Projects"
            className="border-2 border-white px-8 py-3 rounded hover:bg-blue-400"
          >
            Projects
          </a>
          <a
            href="#Contact"
            className=" border-2 border-transparent bg-blue-500 px-8 py-3 rounded hover:border-white hover:bg-transparent transition text-white"
          >
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Header;
