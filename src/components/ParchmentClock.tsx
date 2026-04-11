import React, { useState, useEffect } from "react";
import scrollBg from "@/assets/Ancient.jpeg";

const TARGET_DATE = "2026-04-14T03:08:00";

const ParchmentClock = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getCountdown = () => {
    const target = new Date(TARGET_DATE).getTime();
    const current = now.getTime();
    const diff = target - current;

    if (diff <= 0) return "නැකත් කාලය උදාවී ඇත!";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${days.toString().padStart(2, '0')} : ${hours.toString().padStart(2, '0')} : ${minutes.toString().padStart(2, '0')} : ${seconds.toString().padStart(2, '0')}`;
  };

  const getCountdownLabels = () => {
    return (
      <div className="flex justify-between w-full px-2 text-sm md:text-xl 2xl:text-3xl uppercase tracking-widest font-black opacity-80">
        <span>දින</span>
        <span>පැය</span>
        <span>මිනිත්තු</span>
        <span>තත්පර</span>
      </div>
    );
  };

  return (
    <div className="relative w-full max-w-[850px] 2xl:max-w-[1600px] mx-auto mt-0 mb-6 md:mb-10 animate-fade-in px-0 md:px-4 rounded-2xl py-2 md:py-4">
      {/* Container to maintain aspect ratio */}
      <div className="relative group transition-all duration-500">
        {/* Background Scroll */}
        <img
          src={scrollBg}
          alt="Parchment Scroll"
          className="w-full h-auto"
        />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center justify-center px-[10%] text-amber-950">

          {/* Main Display Area - Centered on wider paper */}
          <div className="flex flex-col items-center text-center w-full">
            {/* Countdown Area */}
            <div className="flex flex-col items-center w-full py-4 md:py-8">
              <div className="text-3xl sm:text-5xl md:text-8xl 2xl:text-9xl font-mono font-black tracking-tighter leading-none">
                {getCountdown()}
              </div>
              <div className="mt-6 w-full px-4 md:px-12 2xl:px-20">
                {getCountdownLabels()}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ParchmentClock;
