import React, { useEffect, useRef } from 'react';
import { useCloudTransition } from '@/hooks/useCloudTransition.tsx';
import gsap from 'gsap';
import athu from '@/assets/athu.png';

const CloudTransition: React.FC = () => {
  const { isTransitioning, onFullyCovered, onAnimationEnd } = useCloudTransition();
  const topBranchRef = useRef<HTMLDivElement>(null);
  const bottomBranchRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTransitioning) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onAnimationEnd
      });

      // Reset positions and show container
      gsap.set(containerRef.current, {
        display: 'block',
        opacity: 1,
        pointerEvents: 'auto'
      });

      // Set branches to be fixed at center immediately
      gsap.set(topBranchRef.current, { x: '0%', y: '0%' });
      gsap.set(bottomBranchRef.current, { x: '0%', y: '0%' });

      // Trigger navigation while branches are covering the screen
      tl.call(onFullyCovered);

      // Stay fixed at center for some time like a stage reveal
      tl.to({}, { duration: 1.0 });

      // Opening animation: gradually move UP and DOWN to reveal the scene (Slowly)
      tl.to(topBranchRef.current, {
        y: '-100%',
        duration: 3.0,
        ease: 'power2.inOut'
      });

      tl.to(bottomBranchRef.current, {
        y: '100%',
        duration: 3.0,
        ease: 'power2.inOut'
      }, '<');

      // Hide container at the end
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.set(containerRef.current, {
            display: 'none',
            pointerEvents: 'none'
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isTransitioning, onFullyCovered, onAnimationEnd]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden hidden bg-black/40"
    >
      {/* Top Branch */}
      <div
        ref={topBranchRef}
        className="absolute top-0 left-0 w-full h-[60%] flex items-start justify-center"
      >
        <img
          src={athu}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="w-[150%] max-w-none h-full object-contain -translate-y-12 rotate-[45deg]"
        />
      </div>

      {/* Bottom Branch */}
      <div
        ref={bottomBranchRef}
        className="absolute bottom-0 left-0 w-full h-[60%] flex items-end justify-end md:justify-center"
      >
        <img
          src={athu}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="w-[200%] md:w-[180%] max-w-none h-full object-contain rotate-[180deg] translate-y-4 md:-translate-y-32 -translate-x-[15%] md:translate-x-0"
        />
      </div>
    </div>
  );
};

export default CloudTransition;
