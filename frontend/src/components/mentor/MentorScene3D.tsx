"use client";
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface MentorScene3DProps {
  avatarState: string;
}

function FloatingCard({ avatarState }: { avatarState: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Animation logic based on state
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    if (avatarState === 'CELEBRATING') {
      meshRef.current.position.y = Math.sin(t * 5) * 0.2;
      meshRef.current.rotation.y = Math.sin(t * 2) * 0.2;
    } else if (avatarState === 'CONCERNED') {
      meshRef.current.position.x = Math.sin(t * 20) * 0.02; // slight shake
    } else if (avatarState === 'MOTIVATING') {
      meshRef.current.position.z = Math.sin(t * 3) * 0.1; // pulse forward
    } else {
      // Normal float
      meshRef.current.position.y = Math.sin(t) * 0.05;
      meshRef.current.rotation.y = Math.sin(t * 0.5) * 0.05;
    }
  });

  // We render an invisible/glass card that will sit BEHIND the 2D image 
  // via HTML overlay, giving the illusion of a 3D container.
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
        <planeGeometry args={[3, 4]} />
        <meshPhysicalMaterial 
          color="#0B2447"
          roughness={0.2}
          transmission={0.5}
          thickness={0.5}
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

export default function MentorScene3D({ avatarState }: MentorScene3DProps) {
  const isExcited = avatarState === 'CELEBRATING' || avatarState === 'MOTIVATING';

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8A2BE2" />
        
        {isExcited && (
          <Sparkles count={50} scale={4} size={2} speed={0.4} opacity={0.5} color="#10B981" />
        )}

        <FloatingCard avatarState={avatarState} />
        
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
