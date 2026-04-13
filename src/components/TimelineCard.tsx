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
  isCarousel?: boolean;
  titleImage?: string;
  titleImageClassName?: string;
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
  isCarousel = false,
  titleImage,
  titleImageClassName,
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
    <div className={`relative flex w-full px-4 md:px-0 ${isCarousel ? 'mb-0' : 'mb-6 md:mb-16 2xl:mb-24'}`}>
      <div ref={contentRef} className={`flex w-full transition-all duration-700 ${isCarousel ? 'flex-col 2xl:flex-row 2xl:items-center 2xl:gap-16' : 'flex-col items-start'}`}>
        {/* Left Side: Details */}
        <div className={`flex flex-col items-start text-left ${isCarousel ? '2xl:w-1/2' : 'w-full'}`}>
          {titleImage ? (
            <div className={`mb-6 2xl:mb-16 w-full max-w-lg md:max-w-2xl 2xl:max-w-4xl flex justify-start items-center ${titleImageClassName || 'h-32 md:h-48 2xl:h-64'}`}>
              <img 
                src={titleImage} 
                alt={sinhala} 
                className="max-h-full w-auto object-contain drop-shadow-md"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="flex flex-col items-start">
              <h3 className="text-3xl md:text-5xl 2xl:text-7xl font-bold leading-tight mb-2 2xl:mb-4" style={{ color: '#64431a' }}>{sinhala}</h3>
              <p className="text-base md:text-lg 2xl:text-3xl text-secondary font-medium mb-1 2xl:mb-4">{tamil}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 2xl:mt-6 2xl:gap-x-10">
            <p className="text-accent font-bold text-lg md:text-2xl 2xl:text-4xl tracking-wide">{timeLabel}</p>

            {/* Detailed Text Countdown */}
            {timeLeft ? (
              <div className="text-sm font-bold text-primary/80 bg-primary/10 px-4 py-1 rounded-full 2xl:text-xl 2xl:px-8 2xl:py-2">
                තව {timeLeft.d}d {timeLeft.h}h {timeLeft.m}m {timeLeft.s}s
              </div>
            ) : (
              <span className="text-xs uppercase font-bold text-emerald-700 bg-emerald-50 px-4 py-1 rounded-full 2xl:text-lg 2xl:px-8 2xl:py-2">අවසන්</span>
            )}
          </div>

          <p className="text-base md:text-xl 2xl:text-3xl text-muted-foreground mt-6 2xl:mt-10 max-w-3xl 2xl:max-w-full leading-relaxed font-medium">
            {description}
          </p>
        </div>

        {/* Right Side: Image/Video Container */}
         <div className={`relative ${isCarousel ? '2xl:w-1/2' : 'w-full'}`}>
           <div
             className="mt-4 mb-2 md:my-4 overflow-hidden rounded-xl relative group cursor-pointer max-w-md 2xl:max-w-full 2xl:my-0"
             onMouseEnter={() => setIsHovering(true)}
             onMouseLeave={() => setIsHovering(false)}
           >
            <img 
              src={image || kiri} 
              alt="Thumbnail" 
              loading="lazy"
              className={`w-full ${mobileHeight || 'h-64'} md:h-80 lg:h-96 2xl:h-[45rem] object-cover transition-all duration-700 ${video && isHovering ? 'opacity-0 scale-105' : 'opacity-100 scale-100'}`}
            />
            {video && (
              <video
                ref={videoRef}
                src={video}
                muted
                loop
                playsInline
                preload="none"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineCard;
