import React, { useRef, useEffect } from "react";

import boy from "@/assets/boy.png";
import girl from "@/assets/girl.png";
import CountdownTimer from "@/components/CountdownTimer";
import ParchmentClock from "@/components/ParchmentClock";
import TimelineCard from "@/components/TimelineCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import rabanVideo from "@/assets/raban.mp4";
import sitting from "@/assets/sitting.jpeg";
import boilVideo from "@/assets/boil.mp4";
import mese from "@/assets/mese.jpeg";
import lipVideo from "@/assets/lip.mp4";
import swing from "@/assets/swing.jpeg";
import Adult from "@/assets/Adult.jpeg";
import udawa2 from "@/assets/udawa23.jpeg";
import jobImage from "@/assets/WhatsApp Image 2026-04-10 at 05.51.02.jpeg";

import titleAharaPisima from "@/assets/titles/ahara pisima 1.png";
import titleAwuruduUdawimata from "@/assets/titles/awuduruudawimata 1.png";
import titleCharithra from "@/assets/titles/charithra 1.png";
import titleHisathel from "@/assets/titles/hisathel 1.png";
import titlePkalaya from "@/assets/titles/pkalaya 1.png";
import titleRakiraksha from "@/assets/titles/rakiraksha 1.png";
import titleUdawa from "@/assets/titles/udawa 1.png";
import titleWedaAllima from "@/assets/titles/weda allima 1.png";
import titleWewa from "@/assets/titles/wewa 1.png";
import cardImage11 from "@/assets/titles/image 11.png";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const nakathData = [
  {
    sinhala: "පුණ්‍ය කාලය ආරම්භය",
    tamil: "புண்ணிய காலம் ஆரம்பம்",
    timeLabel: "2026 අප්‍රේල් 14 - පාන්දර 03:08",
    targetTime: "2026-04-14T03:08:00",
    description: "මෙදින අපරභාග 03.56 දක්වා (සකලවිධ කාර්යයන්ගෙන් බැහැරව ආගමික වතාවත්වල යෙදිය යුතුය)",
    image: sitting,
    titleImage: titlePkalaya,
    titleImageClassName: "h-24 md:h-48 2xl:h-64",
  },
  {
    sinhala: "අලුත් අවුරුදු උදාව",
    tamil: "புத்தாண்டு பிறப்பு",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 09:32",
    targetTime: "2026-04-14T09:32:00",
    description: "සිංහල හා දෙමළ අලුත් අවුරුදු උදාව",
    image: udawa2,
    titleImage: titleUdawa,
    mobileHeight: "h-96",
  },
  {
    sinhala: "ආහාර පිසීම",
    tamil: "அடுப்பு மூட்டுதல்",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 10:51",
    targetTime: "2026-04-14T10:51:00",
    description: "රක්ත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී දකුණු දිශාව බලා ලිප් බැඳ ගිනි මොළවා කිරිබත් පිළියෙළ කිරීම",
    titleImage: titleAharaPisima,
    video: boilVideo,
  },
  {
    sinhala: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම හා ආහාර අනුභවය",
    tamil: "தொழில் தொடங்குதல், பணம் கையாளுதல் மற்றும் உணவருந்துதல்",
    timeLabel: "2026 අප්‍රේල් 14 - ප.ව. 12:06",
    targetTime: "2026-04-14T12:06:00",
    description: "දකුණු දිශාව බලා සියලු වැඩ අල්ලා ගනුදෙනු කොට ආහාර අනුභවය සිදු කිරීම",
    image: mese,
    titleImage: titleWedaAllima,
    video: lipVideo,
    mobileHeight: "h-80",
  },
  {
    sinhala: "හිස තෙල් ගෑම",
    tamil: "எண்ணெய் தேய்த்தல்",
    timeLabel: "2026 අප්‍රේල් 15 - පෙ.ව. 06:55",
    targetTime: "2026-04-15T06:55:00",
    description: "පච්ච වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා හිස තෙල් ගෑම සිදු කිරීම",
    image: Adult,
    titleImage: titleHisathel,
    titleImageClassName: "h-16 md:h-36 2xl:h-48",
  },
  {
    sinhala: "රැකී රක්ෂා සඳහා පිටත්ව යාම",
    tamil: "வேலைக்குச் செல்லுதல்",
    timeLabel: "2026 අප්‍රේල් 16 - පෙ.ව. 06:17",
    targetTime: "2026-04-16T06:17:00",
    description: "නිල් වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා රැකී රක්ෂා සඳහා පිටත්ව යාම",
    image: cardImage11,
    titleImage: titleRakiraksha,
    titleImageClassName: "h-28 md:h-36 2xl:h-48",
  },
];

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: '#EEF0D9' }}
    >
      {/* Girl on left */}
      <div className="hidden md:block fixed bottom-0 left-0 w-40 lg:w-52 2xl:w-72 z-20">
        <img src={girl} alt="Girl" loading="lazy" className="w-full" />
      </div>

      {/* Boy on right */}
      <div className="hidden md:block fixed bottom-0 right-0 w-40 lg:w-52 2xl:w-72 z-20">
        <img src={boy} alt="Boy" loading="lazy" className="w-full" />
      </div>

      {/* Raban Video Overlay - 1600px Container on Desktop */}
      <div className="w-full 2xl:max-w-[1600px] 2xl:mx-auto h-[32rem] md:h-auto 2xl:h-auto overflow-hidden animate-fade-in-down z-0 relative 2xl:rounded-[3rem] 2xl:mt-12">
        <video
          src={rabanVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-auto opacity-80"
          style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-0 pb-8 md:py-12 2xl:py-20 -mt-64 md:-mt-12 2xl:-mt-16">
        {/* Title */}
        <div className="w-full max-w-4xl 2xl:max-w-[1600px] mx-auto pt-0 md:pt-12 2xl:pt-16 mb-6 md:mb-10 2xl:mb-16 animate-fade-in-up flex justify-start md:justify-center">
          <div className="max-w-2xl md:max-w-4xl 2xl:max-w-6xl">
            <img 
              src={titleAwuruduUdawimata} 
              alt="සිංහල අලුත් අවුරුදු උදාවීමට දැන්" 
              className="w-full h-auto object-contain drop-shadow-xl"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Real-time Clock and Countdown Overlay */}
        <div className="w-full -mt-4 md:-mt-8 2xl:-mt-12 mb-8 md:mb-12 2xl:mb-20 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <ParchmentClock />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-4xl 2xl:max-w-[1600px] mx-auto px-4 md:px-0 -mt-4 md:mt-8 mb-4 md:mb-12 2xl:mb-24 2xl:px-12">
          <div className="w-full flex justify-start md:justify-center mb-6 md:mb-16 2xl:mb-24">
            <div className="max-w-3xl md:max-w-5xl 2xl:max-w-[1200px] flex justify-center">
              <img 
                src={titleCharithra} 
                alt="සිංහල අවුරුදු චාරිත්ර" 
                className="w-full h-auto object-contain drop-shadow-xl"
                loading="lazy"
              />
            </div>
          </div>


          {/* Timeline List - Mobile/Tablet Only */}
          <div className="space-y-0 2xl:hidden">
            {nakathData.map((item, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
              >
                <TimelineCard {...item} />
              </div>
            ))}
          </div>

          {/* Timeline Carousel - Desktop Only */}
          <div className="hidden 2xl:block w-full">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full relative px-12"
            >
              <CarouselContent className="-ml-12">
                {nakathData.map((item, index) => (
                  <CarouselItem key={index} className="pl-12 basis-full">
                    <div
                      className="animate-fade-in-up h-full"
                      style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                    >
                      <TimelineCard {...item} isCarousel={true} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-10 mt-16">
                <CarouselPrevious className="static translate-y-0 h-20 w-20 border-2 border-[#cc9547] text-[#cc9547] hover:bg-[#cc9547] hover:text-white transition-all duration-300" />
                <CarouselNext className="static translate-y-0 h-20 w-20 border-2 border-[#cc9547] text-[#cc9547] hover:bg-[#cc9547] hover:text-white transition-all duration-300" />
              </div>
            </Carousel>
          </div>


        </div>

        {/* Footer */}
        <div className="mt-0 md:mt-8 2xl:mt-16 text-center animate-fade-in-up pb-12 2xl:pb-24 flex flex-col items-center" style={{ animationDelay: "1.5s" }}>
          <div className="max-w-2xl md:max-w-4xl 2xl:max-w-6xl mx-auto -mt-4 md:mt-0">
            <img 
              src={titleWewa} 
              alt="සුභ අලුත් අවුරුද්දක් වේවා!" 
              className="w-full h-auto object-contain drop-shadow-xl"
              loading="lazy"
            />
          </div>

          {/* Mobile Only: Boy and Girl images */}
          <div className="flex md:hidden w-full justify-center gap-4 items-end px-2 -mt-8">
            <div className="w-40 h-auto">
              <img src={girl} alt="Girl" loading="lazy" className="w-full h-auto" />
            </div>
            <div className="w-40 h-auto">
              <img src={boy} alt="Boy" loading="lazy" className="w-full h-auto" />
            </div>
          </div>

          {/* Footer Credits */}
            <div className="w-full mt-12 px-6 flex justify-center md:justify-start text-base md:text-2xl text-[#64431a]/60 font-medium border-t border-[#64431a]/10 pt-4">
            <div>
              © <a href="https://sphiriadigital.com" target="_blank" rel="noopener noreferrer" className="hover:underline">sphiriadigital.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
