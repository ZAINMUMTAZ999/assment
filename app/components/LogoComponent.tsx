"use client";

const Logo = () => {
  return (
    // Changed to 'flex-col' to stack vertically like the screenshot
    // Removed bg-[#D4AF37] to make it transparent
    <div className="flex flex-col items-center justify-center cursor-pointer group transition-opacity hover:opacity-80">
      
      {/* Logo Icon Container */}
      {/* Increased size slightly to match the prominence in the screenshot */}
      {/* <div className="relative h-16 w-12 "> 
        <NextImage
          src={logo} 
          alt="Halo Dubai Brand Icon"
          fill
          className="object-contain  "
          priority 
        />
      </div> */}

      {/* Text Container */}
      {/* Text color set to Gold (#D4AF37) to match the icon */}
      <div className="flex flex-col items-center text-[#D4AF37]">
        
        {/* 'HALO' - Serif font, bold, wide tracking */}
        <span className="font-serif text-md  tracking-widest leading-none">
          HALO
        </span>
        
        {/* 'DUBAI' - Smaller, wider spacing to match the luxury aesthetic */}
        <span className="font-sans text-md font-medium tracking-[0.3em] mt-1 leading-none uppercase">
          Dubai
        </span>
      </div>
    </div>
  );
};

export default Logo;