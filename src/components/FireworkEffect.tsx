import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

const PARTICLE_COUNT = 300; // Increased for more "colorful" feel
const TRAIL_COUNT = 20;

const Firework = ({ onBurst, onComplete }: { onBurst?: () => void, onComplete: () => void }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const rocketRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Points>(null);
  const [exploded, setExploded] = useState(false);
  const { size } = useThree();

  // Trail state
  const trailPositions = useMemo(() => new Float32Array(TRAIL_COUNT * 3), []);

  const particles = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    
    // Choose a wide variety of bright, celebratory colors
    const getCelebrationColor = () => {
      const h = Math.random() * 360;
      const s = 0.8 + Math.random() * 0.2;
      const l = 0.5 + Math.random() * 0.3;
      const color = new THREE.Color().setHSL(h / 360, s, l);
      return [color.r, color.g, color.b];
    };

    const baseColor = getCelebrationColor();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = 0;
      pos[i3 + 1] = 0;
      pos[i3 + 2] = 0;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = Math.random() * 0.8 + 0.4; // Varied burst radius
      
      vel[i3] = r * Math.sin(phi) * Math.cos(theta);
      vel[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      vel[i3 + 2] = r * Math.cos(phi);

      // Mix base color with random vibrant colors
      const c = Math.random() > 0.5 ? baseColor : getCelebrationColor();
      colors[i3] = c[0];
      colors[i3 + 1] = c[1];
      colors[i3 + 2] = c[2];
    }
    return { pos, vel, colors };
  }, []);

  useEffect(() => {
    if (!rocketRef.current) return;

    const startX = (Math.random() - 0.5) * 8;
    const peakY = 1 + Math.random() * 4;

    const launchTimeline = gsap.timeline({
      onComplete: () => {
        setExploded(true);
        if (onBurst) onBurst();
        
        if (pointsRef.current) {
          gsap.to(pointsRef.current.material, {
            opacity: 0,
            duration: 4, // Longer fade for slower descent
            ease: "power1.out",
            onComplete: onComplete
          });
        }
      }
    });

    launchTimeline.fromTo(rocketRef.current.position, 
      { x: startX, y: -7, z: 0 },
      { x: startX + (Math.random() - 0.5) * 2, y: peakY, duration: 1.8, ease: "power2.out" }
    );
    
    launchTimeline.to(rocketRef.current.material, {
      opacity: 0,
      duration: 0.1
    }, "-=0.1");

  }, [onBurst, onComplete]);

  // Trail update
  const trailHistory = useRef<THREE.Vector3[]>([]);
  
  useFrame((state, delta) => {
    if (!exploded && rocketRef.current) {
      // Update trail
      trailHistory.current.unshift(rocketRef.current.position.clone());
      if (trailHistory.current.length > TRAIL_COUNT) {
        trailHistory.current.pop();
      }

      if (trailRef.current) {
        const attr = trailRef.current.geometry.attributes.position;
        for (let i = 0; i < trailHistory.current.length; i++) {
          const p = trailHistory.current[i];
          attr.setXYZ(i, p.x, p.y, p.z);
        }
        attr.needsUpdate = true;
      }
    }

    if (exploded && pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        // Slower movement and air resistance
        const drag = 0.98;
        particles.vel[i3] *= drag;
        particles.vel[i3 + 1] *= drag;
        particles.vel[i3 + 2] *= drag;

        posAttr.array[i3] += particles.vel[i3] * delta * 3;
        posAttr.array[i3 + 1] += particles.vel[i3 + 1] * delta * 3;
        posAttr.array[i3 + 2] += particles.vel[i3 + 2] * delta * 3;
        
        // Very weak gravity for floating effect
        particles.vel[i3 + 1] -= delta * 0.15;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      {!exploded ? (
        <>
          <mesh ref={rocketRef}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={1} />
            <pointLight intensity={2} distance={2} color="#ffcc00" />
          </mesh>
          <points ref={trailRef}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={TRAIL_COUNT}
                array={trailPositions}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.15}
              color="#ffaa00"
              transparent
              opacity={0.6}
              blending={THREE.AdditiveBlending}
            />
          </points>
        </>
      ) : (
        <points ref={pointsRef} position={rocketRef.current?.position}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={PARTICLE_COUNT}
              array={particles.pos}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={PARTICLE_COUNT}
              array={particles.colors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.08}
            vertexColors
            transparent
            blending={THREE.AdditiveBlending}
            sizeAttenuation={true}
          />
        </points>
      )}
    </>
  );
};

interface FireworkEffectProps {
  onBurst?: () => void;
}

const FireworkEffect = ({ onBurst }: FireworkEffectProps) => {
  const [fireworks, setFireworks] = useState<number[]>([]);
  const finishedCount = useRef(0);
  const hasTriggeredBurst = useRef(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFireworks([1]), 0);
    const timer2 = setTimeout(() => setFireworks(prev => [...prev, 2]), 600);
    const timer3 = setTimeout(() => setFireworks(prev => [...prev, 3]), 1200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleBurst = () => {
    if (!hasTriggeredBurst.current && onBurst) {
      hasTriggeredBurst.current = true;
      onBurst();
    }
  };

  const handleComplete = () => {
    finishedCount.current += 1;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        {fireworks.map((id) => (
          <Firework key={id} onBurst={handleBurst} onComplete={handleComplete} />
        ))}
      </Canvas>
    </div>
  );
};

export default FireworkEffect;
