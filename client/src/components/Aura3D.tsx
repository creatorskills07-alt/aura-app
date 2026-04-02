import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Points } from '@react-three/drei';
import * as THREE from 'three';

interface Aura3DProps {
  color?: string;
  scale?: number;
  interactive?: boolean;
  emotionalData?: {
    empathy: number;
    authenticity: number;
    assertiveness: number;
    listening: number;
  };
}

/**
 * Composant Aura 3D
 * Sphère organique avec shader custom et déformation selon données émotionnelles
 */
function AuraGeometry({ emotionalData }: { emotionalData?: Aura3DProps['emotionalData'] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // Calculer la déformation basée sur les données émotionnelles
  const deformation = useMemo(() => {
    if (!emotionalData) return 1;
    const avg = (emotionalData.empathy + emotionalData.authenticity + emotionalData.assertiveness + emotionalData.listening) / 4 / 100;
    return 0.8 + avg * 0.4; // Entre 0.8 et 1.2
  }, [emotionalData]);

  // Shader vertex custom pour la déformation
  const vertexShader = `
    uniform float time;
    uniform float deformation;
    varying vec3 vPosition;
    varying float vDistortion;

    void main() {
      vPosition = position;
      
      // Déformation organique basée sur le temps et les données
      float distortion = sin(position.x * 3.0 + time * 0.5) * 0.1;
      distortion += sin(position.y * 3.0 + time * 0.3) * 0.1;
      distortion += sin(position.z * 3.0 + time * 0.4) * 0.1;
      
      vDistortion = distortion * deformation;
      
      vec3 newPosition = position + normalize(position) * vDistortion;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
  `;

  // Shader fragment avec gradient et glow
  const fragmentShader = `
    uniform vec3 color;
    varying vec3 vPosition;
    varying float vDistortion;

    void main() {
      // Gradient basé sur la position
      float gradient = dot(normalize(vPosition), vec3(0.0, 1.0, 0.0)) * 0.5 + 0.5;
      
      // Glow effect
      float glow = 1.0 - length(vDistortion) * 2.0;
      glow = max(0.0, glow);
      
      vec3 finalColor = mix(color, vec3(1.0), gradient * 0.3);
      float alpha = 0.8 + glow * 0.2;
      
      gl_FragColor = vec4(finalColor, alpha);
    }
  `;

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.time.value = clock.elapsedTime;
      material.uniforms.deformation.value = deformation;
    }
  });

  return (
    <>
      {/* Main Aura Sphere */}
      <mesh ref={meshRef} scale={deformation}>
        <icosahedronGeometry args={[1, 8]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{
            time: { value: 0 },
            deformation: { value: deformation },
            color: { value: new THREE.Color('#6B7FD7') },
          }}
          wireframe={false}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Particles orbitales (premium) */}
      <OrbitingParticles />
    </>
  );
}

function OrbitingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const radius = 1.5 + Math.random() * 0.5;

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0005;
      pointsRef.current.rotation.y += 0.001;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#A78BFA"
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </points>
  );
}

function AuraScene({ color = '#6B7FD7', emotionalData }: Omit<Aura3DProps, 'scale' | 'interactive'>) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#A78BFA" />

      <AuraGeometry emotionalData={emotionalData} />
    </Canvas>
  );
}

export default function Aura3D({
  color = '#6B7FD7',
  scale = 1,
  interactive = false,
  emotionalData,
}: Aura3DProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '400px',
        borderRadius: '1rem',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(107, 127, 215, 0.1) 0%, rgba(124, 58, 237, 0.05) 100%)',
      }}
    >
      <AuraScene color={color} emotionalData={emotionalData} />
    </div>
  );
}
