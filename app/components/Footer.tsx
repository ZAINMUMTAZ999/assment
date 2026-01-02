"use client";

import { motion } from "framer-motion";
import { LocateIcon, Phone, MessageCircle } from "lucide-react";

export const Footer = () => {
  // Motion variants for sections
  const sectionVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  // Motion variants for contact items
  const contactItemVariant = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <footer className="flex bg-black">

    <div className="flex flex-col container mx-auto md:flex-row justify-between items-start md:items-center min-h-[150px] p-6  text-white">
      
      {/* Brand Section */}
      <motion.div
        className="flex flex-col items-center md:items-start text-[#D4AF37] mb-6 md:mb-0"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* HALO */}
        <span className="font-serif text-xl tracking-widest leading-none">
          HALO
        </span>
        {/* DUBAI */}
        <span className="font-sans text-sm font-medium tracking-widest mt-1 uppercase">
          Dubai
        </span>
        {/* Description */}
        <p className="mt-4 text-gray-300 max-w-xs text-center md:text-left">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequuntur 
          ipsum impedit, delectus molestias soluta veniam rem illo ipsam illum in 
          saepe, cum dicta sed reiciendis quibusdam architecto excepturi culpa.
        </p>
        {/* Social Links */}
        <div className="flex flex-row gap-4 mt-4 text-[#D4AF37]">
          <a href="#" aria-label="Facebook">FB</a>
          <a href="#" aria-label="Instagram">IG</a>
          <a href="#" aria-label="X (Twitter)">X</a>
          <a href="#" aria-label="Snapchat">Snapchat</a>
        </div>
      </motion.div>

      {/* Contact Section */}
      <motion.div
        className="flex flex-col gap-3 text-[#D4AF37]"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h3 className="font-semibold text-lg mb-2">Contact Info</h3>

        {[ 
          { icon: <Phone className="text-[#D4AF37] w-5 h-5" />, text: "+971 123 456 789" },
          { icon: <MessageCircle className="text-[#D4AF37] w-5 h-5" />, text: "info@halodubai.com" },
          { icon: <LocateIcon className="text-[#D4AF37] w-5 h-5" />, text: "Downtown Dubai, UAE" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-2"
            custom={i}
            variants={contactItemVariant}
          >
            {item.icon}
            <p className="text-white">{item.text}</p>
          </motion.div>
        ))}
      </motion.div>
      {/* <br className="bg-[#D4AF37]" />
      <p>all copy roght rserved. </p> */}
    </div>
        </footer>
  );
};
