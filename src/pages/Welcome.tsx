
import ira from "@/assets/ira.png";
import men from "@/assets/men.png";
import women from "@/assets/women.png";
import back5 from "@/assets/back5.png";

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
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${back5})` }}
    >
      <FireworkEffect onBurst={() => setShowContent(true)} />



      <div className={`transition-all duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        {/* Sun (Ira) */}
        <div className="absolute top-0 md:top-4 lg:top-8 left-0 right-0 mx-auto md:right-auto md:mx-0 md:left-[-5%] lg:left-[0%] w-64 md:w-80 lg:w-[28rem] z-10 pointer-events-none flex justify-center md:block">
          <img src={ira} alt="Ira" className="w-full drop-shadow-2xl" />
        </div>





        {/* Main content */}
        <div className="relative z-20 flex flex-col items-center text-center px-4 w-full max-w-5xl mt-20 md:mt-16">
          {/* Characters */}
          <div className="flex w-full justify-between items-end mt-28 mb-16 md:-mt-24 md:mb-8 px-6 md:px-12 lg:px-20 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {/* Men image */}
            <div className="w-48 md:w-64 lg:w-72 translate-x-6 md:translate-x-0">
              <img src={men} alt="Men" className="w-full drop-shadow-xl" />
            </div>

            {/* Women image */}
            <div className="w-48 md:w-64 lg:w-72 -translate-x-6 md:translate-x-0">
              <img src={women} alt="Women" className="w-full drop-shadow-xl" />
            </div>
          </div>

          {/* Text Area */}
          <div className="-mt-8 md:mt-4 animate-fade-in-up z-30" style={{ animationDelay: "0.6s" }}>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl text-white font-semibold drop-shadow-lg"
              style={{ fontFamily: "'pawana', serif", wordSpacing: "0.5rem" }}
            >
              <span className="block mb-2 md:mb-6">අවුරුදු</span>
              <span className="block">නැකත් සීට්ටුව</span>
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


      </div>
    </div>
  );
};

export default Welcome;
