import React, { useEffect, useRef } from 'react';
import { useCloudTransition } from '@/hooks/useCloudTransition.tsx';
import gsap from 'gsap';
import cloud3 from '@/assets/cloud 3.png';
import cloud4 from '@/assets/cloud 4.png';

const CloudTransition: React.FC = () => {
  const { isTransitioning, onFullyCovered, onAnimationEnd } = useCloudTransition();
  const leftCloudRef = useRef<HTMLDivElement>(null);
  const rightCloudRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTransitioning) {
      const tl = gsap.timeline({
        onComplete: onAnimationEnd
      });

      // Reset positions and show container
      gsap.set(containerRef.current, { 
        display: 'block', 
        opacity: 1,
        pointerEvents: 'auto' // Block interactions during transition
      });
      gsap.set(leftCloudRef.current, { x: '-100%' });
      gsap.set(rightCloudRef.current, { x: '100%' });

      // Closing animation
      tl.to([leftCloudRef.current, rightCloudRef.current], {
        x: '0%',
        duration: 1.0, // Slightly faster
        ease: 'power3.inOut',
        onComplete: onFullyCovered
      });

      // Stay covered for a brief moment
      tl.to({}, { duration: 0.1 });

      // Opening animation
      tl.to(leftCloudRef.current, {
        x: '-100%',
        duration: 1.0,
        ease: 'power3.inOut'
      }, '+=0.1');

      tl.to(rightCloudRef.current, {
        x: '100%',
        duration: 1.0,
        ease: 'power3.inOut'
      }, '<');

      // Hide container at the end
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          gsap.set(containerRef.current, { 
            display: 'none',
            pointerEvents: 'none'
          });
        }
      });
    }
  }, [isTransitioning, onFullyCovered, onAnimationEnd]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden hidden"
    >
      {/* Left Cloud */}
      <div
        ref={leftCloudRef}
        className="absolute top-0 left-0 w-[70%] h-full flex items-center justify-end"
        style={{ transform: 'translateX(-100%)' }}
      >
        <img 
          src={cloud3} 
          alt="" 
          className="h-[150%] w-auto max-w-none object-contain translate-x-1/4 scale-[2]" 
        />
      </div>

      {/* Right Cloud */}
      <div
        ref={rightCloudRef}
        className="absolute top-0 right-0 w-[70%] h-full flex items-center justify-start"
        style={{ transform: 'translateX(100%)' }}
      >
        <img 
          src={cloud4} 
          alt="" 
          className="h-[150%] w-auto max-w-none object-contain -translate-x-1/4 scale-[2] scale-x-[-1]" 
        />
      </div>
    </div>
  );
};

export default CloudTransition;
