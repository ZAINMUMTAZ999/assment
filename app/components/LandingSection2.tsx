"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import landingImg2 from "../assets/landing/landing2.jpg";

export const LandingSection2 = () => {
  const text = "MEMBERSHIP";
  const description =
    "Membership apartment details vary, but generally refer to joining a housing society or platform (like FGEHA, Landing, HomeExchange, Blueground) for benefits such as exclusive access, discounted furnished stays, facilitated payments, community services (gym, pool, security), or simplified, flexible rentals without traditional security deposits, often involving an application, fee, and adherence to community rules. Details cover costs (fees, rent), amenities (pool, gym, security), rules (parking, maintenance), and digital tools for managing payments and complaints. ";

  return (
    <section className="relative w-full min-h-screen">
      {/* Background Image */}
      <Image
        src={landingImg2}
        alt="landing"
        fill
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Animated Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        {/* Heading */}
     <motion.h1 className="text-5xl md:text-6xl lg:text-8xl font-serif font-extrabold tracking-widest text-[#D4AF37] uppercase flex flex-wrap justify-end">
  {text.split(" ").map((word, i) => (
    <motion.span
      key={i}
      className="mx-2 inline-flex flex-col items-end"
      initial={{ x: i % 2 === 0 ? -300 : 300, opacity: 0 }}
      animate={{
        x: [i % 2 === 0 ? -300 : 300, 0, i % 2 === 0 ? -300 : 300],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <hr className="border-t-2 border-[#D4AF37] w-full mb-1" />
      {word}
    </motion.span>
  ))}
</motion.h1>


        {/* Description */}
        <motion.p
          className="mt-6 max-w-3xl text-white/80 text-sm sm:text-base md:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 0], y: [20, 0, 20] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5, // slight delay after heading animation starts
          }}
        >
          {description}
        </motion.p>
          <div className="flex flex-row text-[#D4AF37] gap-x-7 mt-12 animate-bounce items-center">
            <div className="group relative cursor-pointer overflow-hidden px-2 py-1 rounded-md">
              <p className="relative z-10  font-medium transition-colors duration-300 text-white group-hover:text-black">
                SUBSCRIBE
              </p>
              <div className="absolute bottom-0 left-0 w-full bg-[#D4AF37] h-0 transition-all duration-300 ease-out group-hover:h-full"></div>
            </div>
          </div>
      </div>
    </section>
  );
};
