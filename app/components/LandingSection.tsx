"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import landingImg from "../assets/landing/landingImg.jpg";

export const LandingSection = () => {
  const text = "HALO DUBAI";
  const description =
    "Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline. At its foot lies Dubai Fountain, with jets and lights choreographed to music. On artificial islands just offshore is Atlantis, The Palm, a resort with water and marine-animal parks.";

  return (
    <section className="relative w-full min-h-screen">
      {/* Background Image */}
      <Image
        src={landingImg}
        alt="landing"
        fill
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Animated Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold tracking-wide text-[#D4AF37] uppercase flex flex-wrap justify-center"
        >
          {text.split(" ").map((word, i) => (
            <motion.span
              key={i}
              className="mx-2"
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
      </div>
    </section>
  );
};
