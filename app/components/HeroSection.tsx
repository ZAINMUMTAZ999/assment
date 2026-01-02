"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import hero1 from "../assets/hero1.webp";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.webp";
import hero4 from "../assets/heror4.jpg";

const heroImages = [hero1, hero2, hero3, hero4];

export const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showLine, setShowLine] = useState(false);
  const [blurBackground, setBlurBackground] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLine(true);
      setBlurBackground(true);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % heroImages.length);
        setShowLine(false);
        setBlurBackground(false);
      }, 1500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen -mt-18.25 overflow-hidden">
      {/* Animated Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
          style={{
            filter: blurBackground ? "blur(10px)" : "blur(0px)",
            transition: "filter 0.3s ease-in-out",
          }}
        >
          <Image
            src={heroImages[currentIndex]}
            alt={`Hero ${currentIndex + 1}`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/30 to-black/50"></div>
        </motion.div>
      </AnimatePresence>

    {showLine && (

<motion.div
  initial={{ x: "-120vw", y: "-120vh" }}   // TOP-LEFT
  animate={{ x: "120vw", y: "120vh" }}    // BOTTOM-RIGHT
  transition={{ duration: 1.5, ease: "easeInOut" }}
  className="absolute top-0 left-0 z-30 pointer-events-none"
  style={{
    width: "300vw",
    height: "300vh",
    background: "linear-gradient(90deg, transparent 0%, rgba(238,218,228,0.15) 25%, rgba(238,218,228,0.3) 50%, rgba(238,218,228,0.15) 75%, transparent 100%)",


    clipPath: "polygon(100% 0, 99% 0, 0 100%, 0 100%)",
    WebkitClipPath: "polygon(100% 0, 99% 0, 0 100%, 0 100%)",
    transform: "rotate(-45deg)",
    filter: "blur(20px) saturate(200%)",

    boxShadow: `
      0 0 50px rgba(238,218,228,0.9),
      0 0 100px rgba(238,218,228,0.7),
      0 0 200px rgba(238,218,228,0.45),
      0 0 300px rgba(238,218,228,0.25)
    `,
  }}
/>


)}


      {/* Content */}
      <div className="relative z-10 h-screen flex items-center justify-center pt-18.25">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Main Heading */}
          {["Find Your Luxury", "HOTEL DUBAI", "DOWNTOWN BUILDINGS", "APARTMENTS PROPERTY"].map(
            (text, index) =>
              currentIndex === index && (
                <motion.h1
                  key={index}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-extrabold text-white tracking-wider leading-snug drop-shadow-lg uppercase mb-6 flex flex-wrap justify-center"
                  style={{ textShadow: "0 4px 20px rgba(0, 0, 0, 0.5)" }}
                >
                  {text.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      className="whitespace-nowrap mx-1"
                      initial={{ x: i % 2 === 0 ? -200 : 200, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>
              )
          )}


   <motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1, delay: 0.5 }}
  className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3 sm:gap-4"
>
  {/* Facebook */}
  <a
    href="#"
    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-yellow-600/50 flex items-center justify-center text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-300 backdrop-blur-sm bg-black/20"
  >
   <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
</svg>
  </a>

  {/* Instagram */}
  <a
    href="#"
    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-yellow-600/50 flex items-center justify-center text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-300 backdrop-blur-sm bg-black/20"
  >
  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 448 512">
  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9S160.5 370.8 224.1 370.8 339 319.5 339 255.9 287.7 141 224.1 141zm0 189c-41.1 0-74.6-33.5-74.6-74.6s33.5-74.6 74.6-74.6 74.6 33.5 74.6 74.6-33.5 74.6-74.6 74.6zm146.4-194.3c0 14.9-12.1 27-27 27s-27-12.1-27-27 12.1-27 27-27 27 12.1 27 27zm76.1 27.2c-.1-55.2-44.8-99.9-100-100H100.5C45.3 63.9.6 108.6.5 163.8v184.3c.1 55.2 44.8 99.9 100 100h246c55.2-.1 99.9-44.8 100-100V163.8zM398.8 348c0 35-28.5 63.5-63.5 63.5H112.7c-35 0-63.5-28.5-63.5-63.5V163.9c0-35 28.5-63.5 63.5-63.5h222.6c35 0 63.5 28.5 63.5 63.5v184.1z"/>
</svg>
  </a>

  {/* Snapchat */}
  <a
    href="#"
    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-yellow-600/50 flex items-center justify-center text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-300 backdrop-blur-sm bg-black/20"
  >
   <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 448 512">
  <path d="M280.3 152.3c-19.6 0-32.3 11.6-49.3 11.6-17 0-29.7-11.6-49.3-11.6-40.6 0-73.5 33-73.5 73.5 0 44.3 36.4 95.1 73.5 95.1 21.3 0 35.6-11.6 49.3-11.6 13.7 0 28 11.6 49.3 11.6 37.1 0 73.5-50.8 73.5-95.1 0-40.5-32.9-73.5-73.5-73.5z"/>
</svg>
  </a>

  {/* WhatsApp */}
  <a
    href="#"
    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-yellow-600/50 flex items-center justify-center text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-300 backdrop-blur-sm bg-black/20"
  >
   <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 448 512">
  <path d="M380.9 97.1c-45.2-45.2-105.8-69.5-169.8-69.5-134.5 0-244 109.5-244 244 0 43.1 11.2 84.7 32.6 121.5L0 512l120.1-37.3c35.6 19.2 76 29.2 118 29.2 134.5 0 244-109.5 244-244 0-64-24.3-124.6-69.2-169.8zM224 438c-35.5 0-70.2-9.6-100.5-27.7l-7.2-4.2-71.2 22.1 22.1-71.2-4.2-7.2C83.6 294.2 74 259.5 74 224c0-83.7 68.3-152 152-152s152 68.3 152 152-68.3 152-152 152zm84-125.5c-3.6-1.8-21.2-10.4-24.5-11.6s-5.6-1.8-8.1 1.8-9.3 11.6-11.4 14-4.2 2.7-7.8.9-15.3-5.6-29.1-17.9-24-25-26.8-28.1-2.8-4.2-.3-6.9c2.6-2.7 5.8-6.9 8.7-10.4s4.6-4.9 6.9-7.3c2.3-2.3 1.1-3.5-.9-5.3s-8.1-19.6-11.1-26.9c-2.9-7.3-5.8-6.3-8.1-6.4-2.1-.1-4.5-.1-6.9-.1s-6.4.9-9.8 4.6c-3.3 3.6-12.5 12.2-12.5 29.7s12.8 34.5 14.6 36.8c1.8 2.3 25.3 38.7 61.4 54.3 36.1 15.6 36.1 10.4 42.7 9.8 6.6-.6 21.2-8.6 24.2-16.9 3-8.3 3-15.4 2.1-16.9-.9-1.5-3.3-2.3-6.9-4z"/>
</svg>
  </a>
</motion.div>

















        </div>
      </div>

      {/* Bottom line and text */}
      <div className="absolute bottom-10 sm:bottom-16 md:bottom-24 left-4 sm:left-12 md:left-32 right-4 z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center justify-start gap-3 sm:gap-4 md:gap-6"
        >
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="h-0.5 bg-white origin-left w-10 sm:w-16 md:w-[12.5%]"
            style={{ boxShadow: "0 0 20px rgba(212, 175, 55, 0.6)" }}
          />
          <p className="text-white text-[10px] sm:text-xs md:text-sm tracking-tight whitespace-nowrap">
            Unforgettable activities, culess travel
          </p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="h-0.5 bg-white origin-left w-10 sm:w-16 md:w-[12.5%]"
            style={{ boxShadow: "0 0 20px rgba(212, 175, 55, 0.6)" }}
          />
          <p className="text-white text-[10px] sm:text-xs md:text-sm tracking-tight whitespace-nowrap">
            Unforgettable
          </p>
        </motion.div>
      </div>
    </div>
  );
};
