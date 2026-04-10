import React, { useRef, useEffect } from "react";

import boy from "@/assets/boy.png";
import girl from "@/assets/girl.png";
import CountdownTimer from "@/components/CountdownTimer";
import ParchmentClock from "@/components/ParchmentClock";
import TimelineCard from "@/components/TimelineCard";
import rabanVideo from "@/assets/raban.mp4";
import sitting from "@/assets/sitting.jpeg";
import boilVideo from "@/assets/boil.mp4";
import mese from "@/assets/mese.jpeg";
import mesev from "@/assets/mesev.mp4";
import swing from "@/assets/swing.jpeg";
import adult from "@/assets/Adult.jpeg";
import udawa2 from "@/assets/udawa23.jpeg";
import nak from "@/assets/nak.jpeg";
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
  },
  {
    sinhala: "හිස තෙල් ගෑම",
    tamil: "எண்ணெய் தேய்த்தல்",
    timeLabel: "2026 අප්‍රේල් 15 - පෙ.ව. 06:55",
    targetTime: "2026-04-15T06:55:00",
    description: "පච්ච වර්ණ වස්ත්‍රාභරණයෙන් සැරසී නැගෙනහිර දිශාව බලා හිස තෙල් ගෑම සිදු කිරීම",
    image: adult,
  },
];

const Index = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: '#f3ede1' }}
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
          <p
            className="text-4xl md:text-6xl font-bold mt-4 animate-fade-in-up tracking-wide leading-[1.3]"
            style={{ fontFamily: "'4u-arjun', serif", color: '#cc9547' }}
          >
            සිංහල අලුත් අවුරුදු උදාවීමට දැන්
          </p>
        </div>

        {/* Real-time Clock and Countdown Overlay */}
        <div className="w-full -mt-4 md:-mt-8 mb-8 md:mb-12 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <ParchmentClock />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full max-w-4xl mx-auto px-4 md:px-0 mt-8 mb-20">
          <h2
            className="text-3xl md:text-5xl font-bold mb-8 md:mb-12 text-center animate-fade-in-up"
            style={{ fontFamily: "'4u-arjun', serif", color: '#cc9547' }}
          >
            සිංහල අවුරුදු චාරිත්ර
          </h2>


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

          {/* Featured Bottom Image */}
          <div className="mt-16 mb-8 animate-fade-in-up" style={{ animationDelay: "1s" }}>
            <div className="overflow-hidden rounded-2xl">
              <img 
                src={nak} 
                alt="Auspicious Summary" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center animate-fade-in-up pb-12" style={{ animationDelay: "1.5s" }}>
          <p className="font-bold text-xl md:text-3xl drop-shadow-sm" style={{ color: '#cc9547' }}>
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
