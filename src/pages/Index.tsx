import React, { useRef, useEffect } from "react";
import bgImage from "@/assets/bg.jpeg";
import boy from "@/assets/boy.png";
import girl from "@/assets/girl.png";
import CountdownTimer from "@/components/CountdownTimer";
import TimelineCard from "@/components/TimelineCard";
import rabanVideo from "@/assets/raban.mp4";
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
  },
  {
    sinhala: "අලුත් අවුරුදු උදාව",
    tamil: "புத்தாண்டு பிறப்பு",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 09:32",
    targetTime: "2026-04-14T09:32:00",
    description: "සිංහල හා දෙමළ අලුත් අවුරුදු උදාව",
  },
  {
    sinhala: "ආහාර පිසීම",
    tamil: "அடுப்பு மூட்டுதல்",
    timeLabel: "2026 අප්‍රේල් 14 - පෙ.ව. 10:51",
    targetTime: "2026-04-14T10:51:00",
    description: "රක්ත වර්ණ වස්ත්‍රාභරණයෙන් සැරසී දකුණු දිශාව බලා ලිප් බැඳ ගිනි මොළවා කිරිබත් පිළියෙළ කිරීම",
  },
  {
    sinhala: "වැඩ ඇල්ලීම, ගනුදෙනු කිරීම හා ආහාර අනුභවය",
    tamil: "தொழில் தொடங்குதல், பணம் கையாளுதல் மற்றும் உணவருந்துதல்",
    timeLabel: "2026 අප්‍රේල් 14 - ප.ව. 12:06",
    targetTime: "2026-04-14T12:06:00",
    description: "දකුණු දිශාව බලා සියලු වැඩ අල්ලා ගනුදෙනු කොට ආහාර අනුභවය සිදු කිරීම",
  },
  {
    sinhala: "පුණ්‍ය කාලය අවසානය",
    tamil: "புண்ணிய காலம் முடிவு",
    timeLabel: "2026 අප්‍රේල් 14 - ප.ව. 03:56",
    targetTime: "2026-04-14T15:56:00",
    description: "පුණ්‍ය කාලය අවසාන වන බැවින් සුබ මොහොතින් වැඩ කටයුතු ඇරඹිය හැක",
  },
  {
    sinhala: "හිස තෙල් ගෑම",
    tamil: "எண்ணெய் தேய்த்தல்",
    timeLabel: "2026 අප්‍රේල් 15 - පෙ.ව. 06:55",
    targetTime: "2026-04-15T06:55:00",
    description: "පච්ච වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා හිස තෙල් ගෑම සිදු කිරීම",
  },
];

const Index = () => {
  const scrollLineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollLineRef.current && containerRef.current) {
      gsap.to(scrollLineRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 25%",
          end: "bottom 80%",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-hidden bg-fixed"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Girl on left */}
      <div className="hidden md:block fixed bottom-0 left-0 w-40 lg:w-52 z-20">
        <img src={girl} alt="Girl" className="w-full" />
      </div>

      {/* Boy on right */}
      <div className="hidden md:block fixed bottom-0 right-0 w-40 lg:w-52 z-20">
        <img src={boy} alt="Boy" className="w-full" />
      </div>

      {/* Raban Video Overlay - Full Width */}
      <div className="w-full h-[28rem] md:h-[48rem] overflow-hidden animate-fade-in-down z-0 relative">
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
      <div className="relative z-10 flex flex-col items-center px-4 py-8 md:py-12 -mt-8 md:-mt-12">
        {/* Title */}
        <div className="text-center pt-8 md:pt-12 mb-6 md:mb-10 animate-fade-in-up">
          <p className="text-secondary text-xl md:text-3xl mt-4 font-bold animate-pulse tracking-wide uppercase">
            සිංහල අලුත් අවුරුදු උදාවීමට දැන්
          </p>
        </div>

        {/* Major Countdown Area */}
        <div className="-mt-4 md:-mt-8 mb-16 md:mb-24 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CountdownTimer targetDate="2026-04-14T09:32:00" />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-4xl mx-auto px-4 md:px-0 mt-8 mb-20">
          {/* Static Background Line */}
          <div className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-accent/10"></div>
          
          {/* Dynamic Foreground Line */}
          <div 
            ref={scrollLineRef}
            className="absolute left-[19px] top-4 w-[2px] bg-gradient-to-b from-accent via-accent to-accent/80 shadow-[0_0_10px_rgba(243,156,18,0.5)] z-0"
            style={{ height: "0%" }}
          ></div>

          {/* Timeline List */}
          <div className="space-y-2">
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
        </div>

        {/* Footer */}
        <div className="mt-20 text-center animate-fade-in-up pb-12" style={{ animationDelay: "1.5s" }}>
          <p className="text-primary font-bold text-xl md:text-3xl drop-shadow-sm">
            සුභ අලුත් අවුරුද්දක් වේවා!
          </p>
          <p className="text-muted-foreground text-sm md:text-base mt-2">
            இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
