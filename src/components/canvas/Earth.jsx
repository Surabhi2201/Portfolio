import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";

const Earth = () => {
  const { scene } = useGLTF("/planet/scene.gltf", true);
  const ringsRef = useRef();

  useFrame((_, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.25;
      ringsRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group>
      <primitive object={scene} scale={1.15} />
      <group ref={ringsRef} rotation={[1.15, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[1.65, 0.012, 16, 100]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.95, 0.009, 16, 100]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: false, alpha: true }}
      camera={{ position: [-4, 3, 6], fov: 30, near: 0.1, far: 200 }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.2}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <ambientLight intensity={0.65} />
        <directionalLight position={[10, 10, 5]} intensity={1.3} color="#ecfdf5" />
        <pointLight position={[-6, -4, 4]} intensity={0.9} color="#34d399" />
        <Earth />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default EarthCanvas;
