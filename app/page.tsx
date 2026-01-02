
import Header from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { Footer } from "./components/Footer";
import AssociatesSlider from "./components/Association";
import { LandingSection } from "./components/LandingSection";
import { LandingSection2 } from "./components/LandingSection2";
import { VideoSection } from "./components/Video";

export default function Home() {
  return (
 <>
 
 <Header/>
 <HeroSection/>
 <LandingSection/>
 <LandingSection2/>
 <VideoSection/>
 <AssociatesSlider/>
 <Footer/>
 <div className="flex flex-col items-center">

    <hr className="text-[#D4AF37] flex mx-auto container  " />
     <p className="text-sm tracking-wide  mt-4 mb-2">
    &copy; {new Date().getFullYear()} All rights reserved.
  </p>
 </div>
 </>
  );
}
