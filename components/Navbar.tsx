"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo-new.png"
            alt="Azad Social Welfare Foundation"
            width={50}
            height={50}
            className="rounded-full"
          />

        <div className="flex flex-col">
  <h1 className="text-xl md:text-3xl font-extrabold tracking-wide text-green-700">
    ASW Foundation
  </h1>

  <p className="text-[10px] md:text-xs italic text-gray-500">
    Azad Social Welfare Foundation
  </p>
</div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-6 font-medium">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#impact">Impact</a>
          <a href="#gallery">Gallery</a>
          <a href="#volunteer">Volunteer</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Desktop Donate Button */}
        <div className="hidden lg:block">
          <a href="#donate">
            <button className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition">
              Donate
            </button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl text-green-700"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t shadow-md">
          <div className="flex flex-col p-4 gap-4">

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#impact">Impact</a>
            <a href="#gallery">Gallery</a>
            <a href="#volunteer">Volunteer</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#contact">Contact</a>

            <a href="#donate">
              <button className="w-full bg-green-700 text-white py-3 rounded-lg">
                Donate
              </button>
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}