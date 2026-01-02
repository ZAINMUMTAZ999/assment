"use client";

import { useState } from "react";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import NextImage from 'next/image';
import { usePathname } from "next/navigation";
import car1 from "../assets/carLogo/car1.jpg"
import car2 from "../assets/carLogo/car2.png"
import car3 from "../assets/carLogo/car3.webp"
import car4 from "../assets/carLogo/car5.png"
import car5 from "../assets/carLogo/car7.png";
import car6 from "../assets/carLogo/car8.png";
import car7 from "../assets/carLogo/car9.png";
import car8 from "../assets/carLogo/car10.png";
import car9 from "../assets/carLogo/car11.png";
import car10 from "../assets/carLogo/car12.png";
import car11 from "../assets/carLogo/car13.png";
import Logo from "./LogoComponent";

const leftNavLinks = [
  { name: "About Us", href: "/about" },
  {
    name: "Transportation",
    href: "/transportation",
    subLinks: [
      { name: "Lamborghini", img: car1 },
      { name: "Hyundai", img: car2 },
      { name: "Ferrsariz", img: car3 },
      { name: "Ferssrari", img: car4 },
      { name: "Fersaxzxrari", img: car5 },
      { name: "Fersrazxzri", img: car6 },
      { name: "Fersrarzi", img: car7 },
      { name: "Fersrarswei", img: car8 },
      { name: "Ferraawri", img: car9 },
      { name: "Ferrarasaais", img: car10 },
      { name: "Ferrarasi", img: car11 },
    ],
  },
];

const rightNavLinks = [
  {
    name: "Services",
    href: "/services",
    subLinks: [
      { name: "Luxury1" },
      { name: "Luxury2" },
      { name: "Luxury3" },
      { name: "Luxury4" }
    ],
  },
  { name: "About Us", href: "/about" },
];

const Header = () => {
  const [mobileNav, setMobileNav] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-transparent shadow-sm">
      <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Language Selector - Hidden on mobile, shown on tablet+ */}
          <div className="hidden md:block text-white">
            <span className="text-[#D4AF37]">EN</span> | FR | AR
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileNav(!mobileNav)}
            className="lg:hidden p-2 text-white hover:text-blue-600"
            aria-label="Toggle menu"
          >
            {mobileNav ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo - Centered on mobile */}
          <div className="lg:hidden absolute left-1/2 -translate-x-1/2">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-12 ">
            {/* Left Nav Links */}
            <div className="flex items-center gap-6">
            {leftNavLinks.map((nav) => {
              const isActive = pathname === nav.href || (nav.subLinks && pathname.startsWith("/transportation"));

              if (nav.subLinks) {
                return (
                  <div
                    key={nav.name}
                    className="static"
                    onMouseEnter={() => setActiveDropdown(nav.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className={`flex items-center gap-1 font-medium transition-colors ${
                      isActive ? "text-blue-700" : "text-white hover:text-[#D4AF37] hover:cursor-pointer"
                    }`}>
                      {nav.name} <ChevronDown size={16} />
                    </button>

                    {activeDropdown === nav.name && (
                      <div className="fixed left-1/2 top-20 -mt-8 -translate-x-1/2 z-50 w-[95vw] max-w-350 rounded-3xl bg-black/90
                       backdrop-blur-xl border border-white/10 p-12 shadow-2xl transition-all duration-300">
                        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-y-12 gap-x-4">
                          {nav.subLinks.map((sub) => (
                            <span
                              key={sub.name}
                              className="group flex flex-col items-center justify-center gap-4 text-center transition-transform hover:-translate-y-1"
                            >
                              <div className="relative h-16 w-16 md:h-20 md:w-20">
                                {sub.img ? (
                                  <NextImage src={sub.img} alt={sub.name} fill className="object-contain" />
                                ) : (
                                  <div className="h-full w-full bg-gray-800 rounded-full" />
                                )}
                              </div>
                              <span className="text-sm font-normal tracking-wider text-white group-hover:text-white group-hover:font-medium">
                                {sub.name}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link key={nav.name} href={nav.href} className={`font-medium transition-colors ${
                  isActive ? "text-blue-700" : "text-white hover:text-[#D4AF37]"
                }`}>
                  {nav.name}
                </Link>
              );
            })}
            </div>

            <Logo />

            {/* Right Nav Links */}
            <div className="flex items-center gap-6">
            {rightNavLinks.map((nav) => {
              const isActive = pathname === nav.href || (nav.subLinks && pathname.startsWith("/services"));

              if (nav.subLinks) {
                return (
                  <div
                    key={nav.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(nav.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button className={`flex items-center gap-1 font-medium transition-colors ${
                      isActive ? "text-blue-700" : "text-white hover:text-[#D4AF37] hover:cursor-pointer"
                    }`}>
                      {nav.name} <ChevronDown size={16} />
                    </button>
                    
                    {activeDropdown === nav.name && (
                      <div className="absolute left-0 -mt-0.5 w-56 rounded-lg bg-white shadow-lg ring-1 ring-black/5">
                        {nav.subLinks.map((sub) => (
                          <span key={sub.name} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            {sub.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link key={nav.name} href={nav.href} className={`font-medium transition-colors ${
                  isActive ? "text-[#D4AF37]" : "text-white hover:text-[#D4AF37]"
                }`}>
                  {nav.name}
                </Link>
              );
            })}
            </div>
          </nav>

          {/* User Actions - Hidden on mobile */}
          <div className="hidden lg:flex flex-row text-[#D4AF37] gap-x-7 items-center">
            <p className="cursor-pointer hover:opacity-70 text-bold">logout</p>
            <div className="group relative cursor-pointer overflow-hidden px-2 py-1 rounded-md">
              <p className="relative z-10 underline font-medium transition-colors duration-300 text-white group-hover:text-black">
                Dashboard
              </p>
              <div className="absolute bottom-0 left-0 w-full bg-[#D4AF37] h-0 transition-all duration-300 ease-out group-hover:h-full"></div>
            </div>
          </div>

          {/* Mobile user icon placeholder */}
          <div className="lg:hidden w-8"></div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileNav && (
          <div className="lg:hidden fixed inset-0 top-18.25 bg-linear-to-b from-gray-50 to-white z-40 overflow-y-auto">
            <nav className="flex flex-col p-6 space-y-3">
              {/* Language Selector for Mobile */}
              <div className="text-black text-base font-semibold py-4 border-b-2 border-gray-200">
                <span className="text-[#D4AF37] text-lg">EN</span>
                <span className="text-gray-400 mx-1">|</span>
                <span className="text-gray-600">FR</span>
                <span className="text-gray-400 mx-1">|</span>
                <span className="text-gray-600">AR</span>
              </div>

              {/* Left Nav Links */}
              {leftNavLinks.map((nav) => {
                const isActive = pathname === nav.href;

                if (nav.subLinks) {
                  return (
                    <div key={nav.name} className="mb-2">
                      <button
                        onClick={() => setMobileDropdown(mobileDropdown === nav.name ? null : nav.name)}
                        className={`w-full flex items-center justify-between py-4 px-5 rounded-xl font-semibold text-base transition-all shadow-sm ${
                          isActive 
                            ? "bg-[#D4AF37] text-white shadow-md" 
                            : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {nav.name}
                        <ChevronRight
                          size={22}
                          className={`transition-transform duration-200 ${mobileDropdown === nav.name ? "rotate-90" : ""}`}
                        />
                      </button>
                      
                      {mobileDropdown === nav.name && (
                        <div className="grid grid-cols-2 gap-3 p-4 bg-white rounded-xl mt-3 shadow-inner border border-gray-100">
                          {nav.subLinks.map((sub) => (
                            <div key={sub.name} className="flex flex-col items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors">
                              <div className="relative h-14 w-14 bg-white rounded-full p-2 shadow-sm">
                                {sub.img ? (
                                  <NextImage src={sub.img} alt={sub.name} fill className="object-contain rounded-full" />
                                ) : (
                                  <div className="h-full w-full bg-gray-300 rounded-full" />
                                )}
                              </div>
                              <span className="text-sm font-medium text-center text-gray-800 leading-tight">{sub.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={nav.name}
                    href={nav.href}
                    onClick={() => setMobileNav(false)}
                    className={`py-4 px-5 rounded-xl font-semibold text-base transition-all shadow-sm mb-2 block ${
                      isActive 
                        ? "bg-[#D4AF37] text-white shadow-md" 
                        : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {nav.name}
                  </Link>
                );
              })}

              {/* Right Nav Links */}
              {rightNavLinks.map((nav) => {
                const isActive = pathname === nav.href;

                if (nav.subLinks) {
                  return (
                    <div key={nav.name} className="mb-2">
                      <button
                        onClick={() => setMobileDropdown(mobileDropdown === nav.name ? null : nav.name)}
                        className={`w-full flex items-center justify-between py-4 px-5 rounded-xl font-semibold text-base transition-all shadow-sm ${
                          isActive 
                            ? "bg-[#D4AF37] text-white shadow-md" 
                            : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {nav.name}
                        <ChevronRight
                          size={22}
                          className={`transition-transform duration-200 ${mobileDropdown === nav.name ? "rotate-90" : ""}`}
                        />
                      </button>
                      
                      {mobileDropdown === nav.name && (
                        <div className="flex flex-col space-y-2 p-3 bg-white rounded-xl mt-3 shadow-inner border border-gray-100">
                          {nav.subLinks.map((sub) => (
                            <span
                              key={sub.name}
                              className="py-3 px-4 text-base font-medium text-gray-800 bg-gray-50 hover:bg-gray-100 active:bg-gray-200 rounded-lg transition-colors"
                            >
                              {sub.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={nav.name}
                    href={nav.href}
                    onClick={() => setMobileNav(false)}
                    className={`py-4 px-5 rounded-xl font-semibold text-base transition-all shadow-sm mb-2 block ${
                      isActive 
                        ? "bg-blue-600 text-white shadow-md" 
                        : "bg-white text-gray-800 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {nav.name}
                  </Link>
                );
              })}

              {/* Mobile User Actions */}
              <div className="border-t-2 border-gray-200 pt-6 mt-6 space-y-3">
                <button className="w-full py-4 px-5 text-left text-white bg-[#D4AF37] font-semibold text-base rounded-xl shadow-md hover:bg-[#C19B2B] active:bg-[#B38A1F] transition-all">
                  Dashboard
                </button>
                <button className="w-full py-4 px-5 text-left text-gray-800 bg-white border-2 border-gray-300 font-semibold text-base rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-all">
                  Logout
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;