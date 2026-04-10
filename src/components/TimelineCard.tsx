import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import kiri from "@/assets/kiri.jpeg";
import boilVideo from "@/assets/boil.mp4";

gsap.registerPlugin(ScrollTrigger);

interface TimelineCardProps {
  sinhala: string;
  tamil: string;
  timeLabel: string;
  targetTime: string;
  description: string;
  image?: string;
  video?: string;
  mobileHeight?: string;
}

const TimelineCard: React.FC<TimelineCardProps> = ({
  sinhala,
  tamil,
  timeLabel,
  targetTime,
  description,
  image,
  video,
  mobileHeight,
}) => {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (video && isHovering && videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video play failed:", err));
    } else if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovering, video]);

  useEffect(() => {
    // Local countdown logic
    const calculateTime = () => {
      const diff = +new Date(targetTime) - +new Date();
      if (diff > 0) {
        return {
          d: Math.floor(diff / (1000 * 60 * 60 * 24)),
          h: Math.floor((diff / (1000 * 60 * 60)) % 24),
          m: Math.floor((diff / 1000 / 60) % 60),
          s: Math.floor((diff / 1000) % 60),
        };
      }
      return null;
    };

    const timer = setInterval(() => setTimeLeft(calculateTime()), 1000);
    setTimeLeft(calculateTime());

    gsap.fromTo(contentRef.current,
      { opacity: 0.4, x: -10 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      clearInterval(timer);
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === contentRef.current) {
          st.kill();
        }
      });
    };
  }, [targetTime]);

  return (
    <div className="relative flex w-full mb-16 px-4 md:px-0">
      <div ref={contentRef} className="flex flex-col w-full transition-all duration-700">
        <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-2" style={{ color: '#cc9547' }}>{sinhala}</h3>
        <p className="text-base md:text-lg text-secondary font-medium mb-1">{tamil}</p>

        {/* Boxed Image/Video Container */}
        <div
          className="my-4 overflow-hidden rounded-xl relative group cursor-pointer max-w-md bg-amber-950/5"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <img 
            src={image || kiri} 
            alt="Thumbnail" 
            className={`w-full ${mobileHeight || 'h-64'} md:h-80 lg:h-96 object-cover transition-all duration-700 ${video && isHovering ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
          />
          {video && (
            <video
              ref={videoRef}
              src={video}
              muted
              loop
              playsInline
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
          <p className="text-accent font-bold text-lg md:text-2xl tracking-wide">{timeLabel}</p>

          {/* Detailed Text Countdown */}
          {timeLeft ? (
            <div className="text-sm font-bold text-primary/80 bg-primary/10 px-4 py-1 rounded-full">
              තව {timeLeft.d}d {timeLeft.h}h {timeLeft.m}m {timeLeft.s}s
            </div>
          ) : (
            <span className="text-xs uppercase font-bold text-emerald-700 bg-emerald-50 px-4 py-1 rounded-full">අවසන්</span>
          )}
        </div>

        <p className="text-base md:text-xl text-muted-foreground mt-6 max-w-3xl leading-relaxed font-medium">
          {description}
        </p>
      </div>
    </div>
  );
};

export default TimelineCard;
