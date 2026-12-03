import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const TechNode = ({ tech, position, isActive, onSelect }) => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (isActive ? 1.2 : 0.45);
      meshRef.current.rotation.x += delta * 0.25;
      const targetScale = isActive ? 1.32 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 5
      );
    }
  });

  return (
    <group position={position}>
      <Float speed={2} floatIntensity={0.35} rotationIntensity={0.2}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(tech);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color={isActive ? "#34d399" : "#11241c"}
            emissive={isActive ? "#34d399" : "#22d3ee"}
            emissiveIntensity={isActive ? 1.1 : 0.35}
            wireframe={!isActive}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
        <Html center distanceFactor={8} position={[0, -0.58, 0]}>
          <button
            type="button"
            onClick={() => onSelect(tech)}
            className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] whitespace-nowrap border transition-all ${
              isActive
                ? "bg-emerald-400/20 text-mint border-emerald-400 shadow-hud"
                : "bg-black/75 text-secondary border-emerald-500/25 hover:text-white-100 hover:border-emerald-400/60"
            }`}
          >
            {tech.name}
          </button>
        </Html>
      </Float>
    </group>
  );
};

const TechCoreScene = ({ technologies, activeTech, onSelect }) => {
  const orbitRef = useRef();

  const positions = useMemo(() => {
    const count = technologies.length;
    return technologies.map((_, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const radius = 2.65;
      const y = Math.sin(idx * 1.4) * 0.65;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
    });
  }, [technologies]);

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ecfdf5" />
      <pointLight position={[0, 0, 0]} intensity={1.8} color="#34d399" />
      <OrbitControls enableZoom={false} enablePan={false} />

      {/* Central Wireframe Core */}
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.2}>
        <mesh>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#0b1d16"
            emissive="#34d399"
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.8}
            transparent
            opacity={0.75}
          />
        </mesh>
      </Float>

      {/* Orbiting Nodes */}
      <group ref={orbitRef}>
        {technologies.map((tech, idx) => (
          <TechNode
            key={tech.name}
            tech={tech}
            position={positions[idx]}
            isActive={activeTech?.name === tech.name}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
};

const TechOrbitCanvas = ({ technologies, activeTech, onSelect }) => {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.5, 6.8], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <TechCoreScene
          technologies={technologies}
          activeTech={activeTech}
          onSelect={onSelect}
        />
      </Suspense>
    </Canvas>
  );
};

export default TechOrbitCanvas;
