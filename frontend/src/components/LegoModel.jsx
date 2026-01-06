import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere } from '@react-three/drei';

export function LegoModel({ position = [0, 0, 0], color = "#FF0000", rotationSpeed = 1 }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005 * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Base brick - 2x4 */}
      <Box args={[4, 1, 2]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color={color} roughness={0.4} />
      </Box>
      
      {/* Studs on top */}
      {[
        [-1.5, 1, -0.5], [-1.5, 1, 0.5],
        [-0.5, 1, -0.5], [-0.5, 1, 0.5],
        [0.5, 1, -0.5], [0.5, 1, 0.5],
        [1.5, 1, -0.5], [1.5, 1, 0.5]
      ].map((pos, i) => (
        <Cylinder
          key={i}
          args={[0.25, 0.25, 0.25, 8]}
          position={pos}
        >
          <meshStandardMaterial color={color} roughness={0.3} />
        </Cylinder>
      ))}
      
      {/* Hollow bottom tubes */}
      {[-0.5, 0.5].map((z) => (
        <Cylinder
          key={`tube-${z}`}
          args={[0.35, 0.35, 0.7, 8]}
          position={[0, 0.15, z]}
        >
          <meshStandardMaterial color="#333" roughness={0.8} />
        </Cylinder>
      ))}
    </group>
  );
}

export function LegoMinifig({ position = [0, 0, 0], rotationSpeed = 0.5 }) {
  const groupRef = useRef();
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003 * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Head */}
      <Sphere args={[0.4, 16, 16]} position={[0, 2.2, 0]}>
        <meshStandardMaterial color="#FFD700" roughness={0.3} />
      </Sphere>
      
      {/* Body */}
      <Box args={[0.8, 1, 0.5]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#0000FF" roughness={0.4} />
      </Box>
      
      {/* Arms */}
      <Box args={[0.2, 0.6, 0.2]} position={[-0.5, 1.2, 0]}>
        <meshStandardMaterial color="#FFD700" roughness={0.4} />
      </Box>
      <Box args={[0.2, 0.6, 0.2]} position={[0.5, 1.2, 0]}>
        <meshStandardMaterial color="#FFD700" roughness={0.4} />
      </Box>
      
      {/* Legs */}
      <Box args={[0.3, 0.8, 0.3]} position={[-0.2, 0.4, 0]}>
        <meshStandardMaterial color="#0000FF" roughness={0.4} />
      </Box>
      <Box args={[0.3, 0.8, 0.3]} position={[0.2, 0.4, 0]}>
        <meshStandardMaterial color="#0000FF" roughness={0.4} />
      </Box>
    </group>
  );
}