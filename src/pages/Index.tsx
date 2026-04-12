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
import mesev from "@/assets/mesev.mp4";
import swing from "@/assets/swing.jpeg";
import Adult from "@/assets/Adult.jpeg";
import udawa2 from "@/assets/udawa23.jpeg";
import jobImage from "@/assets/WhatsApp Image 2026-04-10 at 05.51.02.jpeg";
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
  },
  {
    sinhala: "අලුත් අවුරුදු උදාව",
    tamil: "புத்தாண்டு பிறப்பு",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 09:32",
    targetTime: "2026-04-14T09:32:00",
    description: "සිංහල හා දෙමළ අලුත් අවුරුදු උදාව",
    image: udawa2,
    mobileHeight: "h-96",
  },
  {
    sinhala: "ආහාර පිසීම",
    tamil: "அடுப்பு மூட்டுதல்",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 10:51",
    targetTime: "2026-04-14T10:51:00",
    description: "රක්ත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී දකුණු දිශාව බලා ලිප් බැඳ ගිනි මොළවා කිරිබත් පිළියෙළ කිරීම",
    video: boilVideo,
  },
  {
    sinhala: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම හා ආහාර අනුභවය",
    tamil: "தொழில் தொடங்குதல், பணம் கையாளுதல் மற்றும் உணவருந்துதல்",
    timeLabel: "2026 අප්‍රේල් 14 - ප.ව. 12:06",
    targetTime: "2026-04-14T12:06:00",
    description: "දකුණු දිශාව ბලා සියලු වැඩ අල්ලා ගනුදෙනු කොට ආහාර අනුභවය සිදු කිරීම",
    image: mese,
    video: mesev,
    mobileHeight: "h-80",
  },
  {
    sinhala: "පුණ්‍ය කාලය අවසානය",
    tamil: "புண்ணிய காலம் முடிவு",
    timeLabel: "2026 අප්‍රේල් 14 - ප.ව. 03:56",
    targetTime: "2026-04-14T15:56:00",
    description: "පුණ්‍ය කාලය අවසාන වන බැවින් සුබ මොහොතින් වැඩ කටයුතු ඇරඹිය හැක",
    image: swing,
    mobileHeight: "h-96",
  },
  {
    sinhala: "හිස තෙල් ගෑම",
    tamil: "எண்ணெய் தேய்த்தல்",
    timeLabel: "2026 අප්‍රේල් 15 - පෙ.ව. 06:55",
    targetTime: "2026-04-15T06:55:00",
    description: "පච්ච වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා හිස තෙල් ගෑම සිදු කිරීම",
    image: Adult,
  },
  {
    sinhala: "රැකී රක්ෂා සඳහා පිටත්ව යාම",
    tamil: "வேலைக்குச் செல்லுதல்",
    timeLabel: "2026 අප්‍රේල් 16 - පෙ.ව. 06:17",
    targetTime: "2026-04-16T06:17:00",
    description: "නිල් වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා රැකී රක්ෂා සඳහා පිටත්ව යාම",
    image: jobImage,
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
      <div className="w-full 2xl:max-w-[1600px] 2xl:mx-auto h-[28rem] md:h-[48rem] 2xl:h-auto 2xl:aspect-[21/8] overflow-hidden animate-fade-in-down z-0 relative 2xl:rounded-[3rem] 2xl:mt-12">
        <video
          src={rabanVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-80"
          style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 py-8 md:py-12 2xl:py-20 -mt-8 md:-mt-12 2xl:-mt-16">
        {/* Title */}
        <div className="text-center pt-8 md:pt-12 2xl:pt-16 mb-6 md:mb-10 2xl:mb-16 animate-fade-in-up">
          <p
            className="text-4xl md:text-6xl 2xl:text-7xl font-bold mt-4 animate-fade-in-up tracking-wide leading-relaxed md:leading-[1.3]"
            style={{ fontFamily: "'apex-a.pura-047-', serif", color: '#64431a' }}
          >
            සිංහල අලුත් අවුරුදු උදාවීමට දැන්
          </p>
        </div>

        {/* Real-time Clock and Countdown Overlay */}
        <div className="w-full -mt-4 md:-mt-8 2xl:-mt-12 mb-8 md:mb-12 2xl:mb-20 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <ParchmentClock />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-4xl 2xl:max-w-[1600px] mx-auto px-4 md:px-0 mt-8 mb-20 2xl:mb-40 2xl:px-12">
          <h2
            className="text-4xl md:text-5xl 2xl:text-8xl font-bold mb-8 md:mb-12 2xl:mb-24 text-center animate-fade-in-up leading-relaxed md:leading-normal"
            style={{ fontFamily: "'4u-arjun', serif", color: '#64431a' }}
          >
            සිංහල අවුරුදු චාරිත්ර
          </h2>


          {/* Timeline List - Mobile/Tablet Only */}
          <div className="space-y-2 2xl:hidden">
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
        <div className="mt-20 2xl:mt-32 text-center animate-fade-in-up pb-12 2xl:pb-24" style={{ animationDelay: "1.5s" }}>
          <p className="font-bold text-xl md:text-3xl 2xl:text-5xl drop-shadow-sm" style={{ color: '#64431a' }}>
            සුභ අලුත් අවුරුද්දක් වේවා!
          </p>
          <p className="text-muted-foreground text-sm md:text-base 2xl:text-2xl mt-2 2xl:mt-4">
            இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
