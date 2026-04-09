import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TimelineCardProps {
  sinhala: string;
  tamil: string;
  timeLabel: string;
  targetTime: string;
  description: string;
}

const TimelineCard: React.FC<TimelineCardProps> = ({ 
  sinhala, 
  tamil, 
  timeLabel, 
  targetTime, 
  description, 
}) => {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

    // Scroll animation for activation
    if (dotRef.current && contentRef.current) {
      gsap.fromTo(dotRef.current, 
        { scale: 0.5, opacity: 0.3, backgroundColor: '#cbd5e1' },
        { 
          scale: 1, 
          opacity: 1, 
          backgroundColor: '#f39c12',
          duration: 0.5,
          scrollTrigger: {
            trigger: dotRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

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
    }

    return () => {
      clearInterval(timer);
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === dotRef.current || st.vars.trigger === contentRef.current) {
          st.kill();
        }
      });
    };
  }, [targetTime]);

  return (
    <div className="relative flex w-full mb-10 pl-[50px]">
      {/* Timeline Dot */}
      <div className="absolute left-[12px] top-1.5 z-10">
        <div 
          ref={dotRef}
          className="w-4 h-4 rounded-full bg-slate-300 border-2 border-white shadow-sm transition-colors duration-500"
        >
        </div>
      </div>

      {/* Minimalism Content */}
      <div ref={contentRef} className="flex flex-col transition-all duration-700">
        <h3 className="text-lg md:text-xl font-bold text-primary leading-tight">{sinhala}</h3>
        <p className="text-xs md:text-sm text-secondary font-medium mb-1">{tamil}</p>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
          <p className="text-accent font-bold text-sm">{timeLabel}</p>
          
          {/* Simple Text Countdown */}
          {timeLeft ? (
            <div className="text-xs font-bold text-primary/70 bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
              තව {timeLeft.d}d {timeLeft.h}h {timeLeft.m}m
            </div>
          ) : (
            <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 rounded-full">අවසන්</span>
          )}
        </div>

        <p className="text-xs text-muted-foreground mt-2 max-w-2xl leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default TimelineCard;
