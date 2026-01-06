import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

// Basic LEGO Brick Component
function LegoBrick({ position = [0, 0, 0], color = "#FF6B6B", hoverColor = "#4ECDC4" }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      {/* Main brick body */}
      <mesh
        ref={meshRef}
        scale={active ? 1.2 : 1}
        onClick={() => setActive(!active)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
      >
        <boxGeometry args={[2, 1, 1]} />
        <meshStandardMaterial 
          color={hovered ? hoverColor : color}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
      
      {/* Studs */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} />
        <meshStandardMaterial color={hovered ? hoverColor : color} />
      </mesh>
    </group>
  );
}

// Simple LEGO Minifigure
function LegoMinifig({ position = [0, 0, 0] }) {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Head */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#FFD166" />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.6, 0.7, 0.3]} />
        <meshStandardMaterial color="#EF476F" />
      </mesh>
      
      {/* Legs */}
      <mesh position={[-0.15, 0, 0]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#118AB2" />
      </mesh>
      <mesh position={[0.15, 0, 0]}>
        <boxGeometry args={[0.2, 0.8, 0.2]} />
        <meshStandardMaterial color="#118AB2" />
      </mesh>
    </group>
  );
}

// Check WebGL Support Component
function WebGLCheck() {
  const [webGLAvailable, setWebGLAvailable] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGLAvailable(false);
        setError('WebGL is not supported in your browser');
      }
    } catch (err) {
      setWebGLAvailable(false);
      setError(err.message);
    }
  }, []);

  if (!webGLAvailable) {
    return (
      <Text
        position={[0, 0, 0]}
        fontSize={0.3}
        color="#ff6b6b"
        anchorX="center"
        anchorY="middle"
      >
        WebGL not available
      </Text>
    );
  }

  return null;
}

// Fallback message
function FallbackMessage() {
  return (
    <Text
      position={[0, 0, 0]}
      fontSize={0.2}
      color="#ffffff"
      anchorX="center"
      anchorY="middle"
    >
      Loading 3D...
    </Text>
  );
}

export default function ThreeScene() {
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ 
      height: '500px', 
      width: '100%', 
      borderRadius: '20px',
      overflow: 'hidden',
      background: '#0a0a1a',
      position: 'relative'
    }}>
      {error && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          padding: '20px',
          zIndex: 1000
        }}>
          <h3>3D Viewer Error</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              marginTop: '20px',
              background: '#4299e1',
              color: 'white',
              border: 'none',
              borderRadius: '5px'
            }}
          >
            Retry
          </button>
        </div>
      )}
      
      <Canvas
        camera={{ position: [5, 2, 5], fov: 50 }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => {
          console.log('WebGL context created:', gl.getContext().getContextAttributes());
        }}
        onError={(error) => {
          console.error('Canvas error:', error);
          setError(error.message || 'Failed to initialize 3D viewer');
        }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#4ecdc4" />
        
        <Suspense fallback={<FallbackMessage />}>
          <WebGLCheck />
          
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
          />
          
          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <LegoBrick position={[-2, 0, 0]} color="#FF6B6B" hoverColor="#4ECDC4" />
          </Float>
          
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
            <LegoBrick position={[2, 0, 0]} color="#4ECDC4" hoverColor="#45B7D1" />
          </Float>
          
          <Float speed={2.5} rotationIntensity={1.2} floatIntensity={2.5}>
            <LegoMinifig position={[0, 0, 0]} />
          </Float>
          
          <OrbitControls
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            zoomSpeed={0.6}
            panSpeed={0.5}
            rotateSpeed={0.8}
            maxDistance={15}
            minDistance={3}
          />
        </Suspense>
      </Canvas>
      
      {/* Instructions Overlay */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '12px',
        background: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '5px',
        backdropFilter: 'blur(5px)'
      }}>
        <div>🎮 Controls: Drag to rotate • Scroll to zoom</div>
        <div>✨ Click bricks to activate • Hover for color change</div>
      </div>
      
      {/* Loading Indicator */}
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(10, 10, 26, 0.9)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          zIndex: 999
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid rgba(255,255,255,0.3)',
            borderTop: '3px solid #4ECDC4',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '20px'
          }} />
          <h3>Initializing 3D Viewer...</h3>
          <p>Please wait while we load the LEGO experience</p>
        </div>
      )}
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}