"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Hotel,
  Plane,
  Truck,
  Briefcase,
  Landmark,
  Globe,
} from "lucide-react";

const icons = [
  Building2,
  Hotel,
  Plane,
  Truck,
  Briefcase,
  Landmark,
  Globe,
];

// duplicate for seamless infinite loop
const duplicatedIcons = [...icons, ...icons];

export default function AssociatesSlider() {
  return (
    <section className="bg-black py-20 overflow-hidden">
      {/* Heading */}
      <div className="flex container mx-auto px-6">
        <div className="flex items-center gap-4 mb-14">
          <h2 className="text-[#C9A24D] text-xl tracking-widest font-serif">
            ASSOCIATES
          </h2>
        </div>
        
      </div>
      

    <hr className="text-[#D4AF37] flex mx-auto container  -mt-10" />

      {/* Slider */}
      <div className="relative w-full overflow-hidden mt-12">
        <motion.div
          className="flex items-center gap-20"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 22/1.5,
          }}
        >
          {duplicatedIcons.map((Icon, i) => (
            <div
              key={i}
              className="min-w-30 sm:min-w-40 lg:min-w-50
                         flex justify-center items-center
                         text-white/40 hover:text-white
                         transition duration-300"
            >
              <Icon
                size={72}
                strokeWidth={1.2}
                className="opacity-70 hover:opacity-100"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
