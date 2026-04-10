
import Mandala from "@/assets/Mandala.png";
import sun from "@/assets/sun.png";
import men from "@/assets/men.png";
import women from "@/assets/women.png";

import { useNavigate } from "react-router-dom";
import FireworkEffect from "@/components/FireworkEffect";
import cloud3 from "@/assets/cloud 3.png";
import birds2 from "@/assets/birds 2.png";
import { useState } from "react";
import { useCloudTransition } from "@/hooks/useCloudTransition.tsx";

const Welcome = () => {
  const navigate = useNavigate();
  const { triggerTransition } = useCloudTransition();
  const [showContent, setShowContent] = useState(false);

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(90deg, #EEC56B 0%, #DBC46E 50%, #D5A75B 100%)' }}
    >
      <FireworkEffect onBurst={() => setShowContent(true)} />

      {/* Background Mandala */}
      <div className="absolute top-0 left-0 w-64 md:w-96 lg:w-[30rem] opacity-60 z-0 pointer-events-none animate-spin-slow">
        <img src={Mandala} alt="Mandala" className="w-full -translate-x-1/4 -translate-y-1/4" />
      </div>

      <div className={`transition-all duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Sun */}
        <div className="absolute -top-16 md:-top-24 lg:-top-32 left-0 right-0 mx-auto md:right-auto md:mx-0 md:left-[-10%] lg:left-[-5%] w-72 md:w-96 lg:w-[32rem] animate-float z-10 pointer-events-none flex justify-center md:block">
          <img src={sun} alt="Sun" className="w-full drop-shadow-2xl" />
        </div>

        {/* Birds Top Left */}
        <div className="absolute top-4 left-4 md:top-8 md:left-8 w-32 md:w-48 lg:w-64 animate-float z-10 pointer-events-none">
          <img src={birds2} alt="Birds" className="w-full" />
        </div>

        {/* Birds Top Right */}
        <div className="absolute top-4 right-4 md:top-8 md:right-8 w-32 md:w-48 lg:w-64 animate-float z-10 pointer-events-none scale-x-[-1]">
          <img src={birds2} alt="Birds" className="w-full" />
        </div>

        {/* Clouds below sun */}
        <div className="absolute -top-28 md:-top-4 lg:-top-2 left-0 right-0 mx-auto w-full max-w-lg opacity-60 animate-float-delayed z-0 pointer-events-none">
          <img src={cloud3} alt="Clouds" className="w-full" />
        </div>

        {/* Main content */}
        <div className="relative z-20 flex flex-col items-center text-center px-4 w-full max-w-5xl mt-20 md:mt-32">
          {/* Characters */}
          <div className="flex w-full justify-between items-end mt-20 mb-16 md:mt-0 md:mb-8 px-10 md:px-12 lg:px-20 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {/* Men image */}
            <div className="w-40 md:w-64 lg:w-72 translate-x-10 md:translate-x-0">
              <img src={men} alt="Men" className="w-full drop-shadow-xl" />
            </div>

            {/* Women image */}
            <div className="w-40 md:w-64 lg:w-72 -translate-x-10 md:translate-x-0">
              <img src={women} alt="Women" className="w-full drop-shadow-xl" />
            </div>
          </div>

          {/* Text Area */}
          <div className="-mt-8 md:-mt-4 animate-fade-in-up z-30" style={{ animationDelay: "0.6s" }}>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl text-primary drop-shadow-md leading-[1.3]"
              style={{ fontFamily: "'4u-arjun', serif" }}
            >
              සිංහල අවුරුදු නැකත් සීට්ටුව
            </h1>
          </div>

          {/* CTA Button */}
          <div className="mt-12 md:mt-8 animate-fade-in-up z-30 flex justify-center" style={{ animationDelay: "0.8s" }}>
            <button
              onClick={() => triggerTransition("/nakath")}
              className="relative group px-10 py-3 rounded-full bg-gradient-to-b from-[#d38e36] to-[#b3631a] text-white/90 font-bold text-lg md:text-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 border border-[#8e5218]/40 flex items-center justify-center overflow-hidden"
              style={{ fontFamily: "'4u-arjun', serif", letterSpacing: "1px" }}
            >
              <span className="relative z-10">නැකත් සීට්ටුව බලන්න</span>
            </button>
          </div>
        </div>

        {/* Bottom mandala decorations */}
        <div className="absolute bottom-0 left-0 w-32 md:w-48 opacity-20">
          <svg viewBox="0 0 200 200" className="w-full text-accent">
            <circle cx="0" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="0" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="0" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-32 md:w-48 opacity-20">
          <svg viewBox="0 0 200 200" className="w-full text-accent">
            <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
