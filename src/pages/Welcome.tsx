
import men from "@/assets/men.png";
import women from "@/assets/women.png";
import ira from "@/assets/ira.png";
import f1 from "@/assets/f1 1.png";
import f2 from "@/assets/f2 11.png";
import mn10 from "@/assets/mn10 1.png";
import mn12 from "@/assets/mn12 1.png";
import mn13 from "@/assets/mn13 1.png";

import { useNavigate } from "react-router-dom";
import FireworkEffect from "@/components/FireworkEffect";
 
import { useState } from "react";
import { useCloudTransition } from "@/hooks/useCloudTransition.tsx";

const Welcome = () => {
  const navigate = useNavigate();
  const { triggerTransition } = useCloudTransition();
  const [showContent, setShowContent] = useState(false);

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center"
      style={{ backgroundColor: '#EEF0D9' }}
    >
      <FireworkEffect onBurst={() => setShowContent(true)} />



      <div className={`transition-all duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Top Center Decoration */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-[400px] z-10 pointer-events-none flex justify-center md:hidden">
          <img 
            src={f1} 
            alt="" 
            fetchPriority="high"
            loading="eager"
            className="w-full drop-shadow-lg" 
          />
        </div>

        {/* Desktop Top Center Decoration */}
        <div className="hidden md:flex absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-[600px] z-10 pointer-events-none justify-center">
          <img 
            src={f1} 
            alt="" 
            fetchPriority="high"
            loading="eager"
            className="w-full drop-shadow-lg" 
          />
        </div>

        {/* Top Left Decoration */}
        <div className="absolute top-0 left-0 lg:left-4 w-[317px] h-[451px] md:w-[400px] md:h-auto lg:w-[505px] lg:h-[719px] z-10 pointer-events-none">
          <img 
            src={mn10} 
            alt="" 
            loading="eager"
            className="w-full h-full object-contain drop-shadow-lg" 
          />
        </div>

        {/* Bottom Right Decoration */}
        <div className="absolute bottom-0 right-0 w-[300px] h-[375px] md:hidden z-10 pointer-events-none">
          <img 
            src={mn12} 
            alt="" 
            loading="lazy"
            className="w-full h-full object-contain drop-shadow-lg" 
          />
        </div>

        {/* Desktop Bottom Right Decoration */}
        <div className="hidden md:block absolute top-0 right-0 w-64 lg:w-[652px] h-full z-10 pointer-events-none">
          <img 
            src={mn13} 
            alt="" 
            loading="eager"
            className="w-full h-full object-cover drop-shadow-lg" 
          />
        </div>







        {/* Main content */}
        <div className="relative z-20 flex flex-col items-center text-center px-4 w-full max-w-5xl mt-20 md:mt-24">
          {/* Characters */}
          <div className="flex w-full justify-between items-end mt-28 mb-16 md:-mt-16 md:mb-8 px-6 md:px-12 lg:px-20 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {/* Men image */}
            <div className="w-[293px] h-[439px] md:w-80 md:h-auto lg:w-[400px] lg:h-auto translate-x-4 md:-translate-x-24 lg:-translate-x-48 relative z-20">
              <img src={men} alt="Men" loading="eager" fetchPriority="high" className="w-full h-full object-contain drop-shadow-xl" />
            </div>

            {/* Ira image in between */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-48 md:w-80 lg:w-[500px] z-10 pointer-events-none flex justify-center">
              <img 
                src={ira} 
                alt="Ira" 
                loading="eager"
                fetchPriority="high"
                className="w-full drop-shadow-2xl animate-float" 
              />
            </div>

            {/* Women image */}
            <div className="w-[293px] h-[439px] md:w-80 md:h-auto lg:w-[400px] lg:h-auto -translate-x-4 md:translate-x-24 lg:translate-x-48 relative z-20">
              <img src={women} alt="Women" loading="eager" fetchPriority="high" className="w-full h-full object-contain drop-shadow-xl" />
            </div>
          </div>

          {/* Custom Background CTA Button */}
          <div className="mt-8 md:mt-12 animate-fade-in-up z-30 flex justify-center" style={{ animationDelay: "0.8s" }}>
            <button
              onClick={() => triggerTransition("/nakath")}
              className="px-10 py-4 md:px-14 md:py-6 rounded-[2rem] border-2 border-[#64431a]/20 shadow-xl transition-all duration-300 active:scale-95 hover:brightness-105"
              style={{ backgroundColor: '#ebdbc0' }}
            >
              <img src={f2} alt="Go to Nakath" loading="lazy" className="w-40 md:w-56 h-auto" />
            </button>
          </div>
        </div>

        {/* Footer Credits */}
        <div className="absolute bottom-4 left-0 w-full px-6 flex justify-center text-[11px] md:text-base text-[#64431a]/60 z-40 font-medium">
          <div>
            © <a href="https://sphiriadigital.com" target="_blank" rel="noopener noreferrer" className="hover:underline">sphiriadigital.com</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
