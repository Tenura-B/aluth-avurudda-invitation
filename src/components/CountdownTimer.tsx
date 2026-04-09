import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: string; // ISO string or similar
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return null;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className="text-2xl font-bold text-accent animate-pulse">
        සිරිලක අලුත් අවුරුදු උදාවුණා!
      </div>
    );
  }

  const TimerUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl w-14 h-16 md:w-20 md:h-24 flex items-center justify-center shadow-lg relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="text-2xl md:text-5xl font-bold text-primary relative z-10">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] md:text-sm font-semibold text-secondary mt-2 uppercase tracking-widest">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center justify-center mt-6 animate-fade-in transition-all">
      <TimerUnit value={timeLeft.days} label="දින" />
      <div className="text-2xl md:text-4xl font-bold text-accent/50 -mt-6 md:-mt-10 mx-[-2px] md:mx-[-4px]">:</div>
      <TimerUnit value={timeLeft.hours} label="පැය" />
      <div className="text-2xl md:text-4xl font-bold text-accent/50 -mt-6 md:-mt-10 mx-[-2px] md:mx-[-4px]">:</div>
      <TimerUnit value={timeLeft.minutes} label="මිනිත්තු" />
      <div className="text-2xl md:text-4xl font-bold text-accent/50 -mt-6 md:-mt-10 mx-[-2px] md:mx-[-4px]">:</div>
      <TimerUnit value={timeLeft.seconds} label="තත්පර" />
    </div>
  );
};

export default CountdownTimer;
