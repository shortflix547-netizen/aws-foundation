"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
   <section
  id="home"
  className="relative text-white overflow-hidden"
>
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/images/environment-bg.jpg')",
    }}
  />

  <div className="absolute inset-0 bg-black/50" />
     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
        <motion.div
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.8 }}
className="inline-block mb-6 px-5 py-2 bg-green-600/80 backdrop-blur-md border border-green-300 rounded-full text-sm font-semibold shadow-lg"

>

🌱 Azad Social Welfare Foundation
</motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
        >
          Transforming Lives,
          <br />
          Building Futures
        </motion.h1>
        
<motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1.7 }}
  className="mt-4 text-sm sm:text-base md:text-lg max-w-4xl mx-auto text-yellow-200 font-medium"
>
  Empowering rural communities through livelihood development,
  women empowerment, health, education, and sustainable rural
  development.
</motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
         className="mt-6 text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-green-100"
        >
          Join us in empowering communities through education,
          healthcare, livelihood opportunities and sustainable
          development.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        >
          
          <a href="#donate">
  <button className="bg-white text-green-700 w-full sm:w-auto px-8 py-4 rounded-xl font-bold shadow-lg hover:scale-105 transition">
    Donate Now
  </button>
</a>

          <a href="#volunteer">
  <button className="border-2 border-white w-full sm:w-auto px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition">
    Become a Volunteer
  </button>
</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
          className="mt-12"
        >
          <Image
            src="/images/heros.jpg"
            alt="NGO Hero"
            width={1200}
            height={700}
          className="w-full h-auto rounded-3xl shadow-2xl mx-auto hover:scale-[1.02] transition duration-500"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}