import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Preload, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import CanvasLoader from "../Loader";

function createScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return { canvas, ctx, texture };
}

function drawCodeScreen(ctx, tick) {
  const w = 1024;
  const h = 640;

  // Editor background
  ctx.fillStyle = "#060d0a";
  ctx.fillRect(0, 0, w, h);

  // Subtle grid lines
  ctx.strokeStyle = "rgba(52, 211, 153, 0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Top IDE bar
  ctx.fillStyle = "#0b1712";
  ctx.fillRect(0, 0, w, 46);
  ctx.strokeStyle = "rgba(52, 211, 153, 0.25)";
  ctx.beginPath();
  ctx.moveTo(0, 46);
  ctx.lineTo(w, 46);
  ctx.stroke();

  // Window dots
  const dots = ["#ef4444", "#fbbf24", "#34d399"];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(28 + idx * 24, 23, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = "#11241c";
  ctx.fillRect(112, 8, 220, 38);
  ctx.fillStyle = "#34d399";
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillText("surabhi.engineer.ts", 128, 32);

  ctx.fillStyle = "#6b8a7b";
  ctx.fillText("pipeline.scala", 360, 32);

  // Line numbers + syntax lines
  const lines = [
    [
      { text: "export const ", color: "#c084fc" },
      { text: "developer", color: "#22d3ee" },
      { text: " = {", color: "#ecfdf5" },
    ],
    [
      { text: "  name: ", color: "#8fa89b" },
      { text: '"Surabhi"', color: "#34d399" },
      { text: ",", color: "#ecfdf5" },
    ],
    [
      { text: "  degree: ", color: "#8fa89b" },
      { text: '"ECE @ NIT Trichy"', color: "#fbbf24" },
      { text: ",", color: "#ecfdf5" },
    ],
    [
      { text: "  role: ", color: "#8fa89b" },
      { text: '"Full Stack & Data Engineer"', color: "#34d399" },
      { text: ",", color: "#ecfdf5" },
    ],
    [
      { text: "  internAt: ", color: "#8fa89b" },
      { text: '"Citi India (Scala / Hive)"', color: "#22d3ee" },
      { text: ",", color: "#ecfdf5" },
    ],
    [
      { text: "  stack: [", color: "#8fa89b" },
      { text: '"React"', color: "#34d399" },
      { text: ", ", color: "#ecfdf5" },
      { text: '"Node.js"', color: "#34d399" },
      { text: ", ", color: "#ecfdf5" },
      { text: '"Three.js"', color: "#34d399" },
      { text: "],", color: "#ecfdf5" },
    ],
    [{ text: "};", color: "#ecfdf5" }],
    [],
    [
      { text: "async function ", color: "#c084fc" },
      { text: "shipProduct", color: "#22d3ee" },
      { text: "(idea: ", color: "#ecfdf5" },
      { text: "Idea", color: "#fbbf24" },
      { text: ") {", color: "#ecfdf5" },
    ],
    [
      { text: "  const ", color: "#c084fc" },
      { text: "ui", color: "#ecfdf5" },
      { text: " = ", color: "#c084fc" },
      { text: "await ", color: "#c084fc" },
      { text: "designCleanInterface", color: "#38bdf8" },
      { text: "(idea);", color: "#ecfdf5" },
    ],
    [
      { text: "  return ", color: "#c084fc" },
      { text: "deployScalableAPI", color: "#34d399" },
      { text: "(ui);", color: "#ecfdf5" },
    ],
    [{ text: "}", color: "#ecfdf5" }],
  ];

  ctx.font = "500 20px 'JetBrains Mono', monospace";
  lines.forEach((tokens, i) => {
    const y = 92 + i * 32;
    ctx.fillStyle = "#355346";
    ctx.fillText(String(i + 1).padStart(2, "0"), 24, y);

    let x = 76;
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });
  });

  // Bottom terminal panel
  ctx.fillStyle = "#08120e";
  ctx.fillRect(0, 495, w, 145);
  ctx.strokeStyle = "rgba(52, 211, 153, 0.28)";
  ctx.beginPath();
  ctx.moveTo(0, 495);
  ctx.lineTo(w, 495);
  ctx.stroke();

  ctx.font = "600 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#34d399";
  ctx.fillText("TERMINAL // zsh", 24, 526);

  ctx.font = "500 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#8fa89b";
  ctx.fillText("$ npm run build && ./validate-hive-partitions.sh", 24, 560);

  ctx.fillStyle = "#22d3ee";
  const showCursor = Math.floor(tick * 2) % 2 === 0;
  ctx.fillText(
    `> status: READY // systems online${showCursor ? " ▋" : ""}`,
    24,
    596
  );
}

function createKeyboardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0a110e";
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle recessed keybed
  ctx.fillStyle = "#050907";
  ctx.fillRect(36, 28, 952, 310);

  const rows = [14, 14, 13, 12, 8];
  const rowY = [46, 104, 162, 220, 278];

  rows.forEach((count, rIdx) => {
    const totalW = 920;
    const gap = 8;
    const keyW = (totalW - gap * (count - 1)) / count;
    for (let i = 0; i < count; i++) {
      const x = 52 + i * (keyW + gap);
      const y = rowY[rIdx];
      ctx.fillStyle = "#121f19";
      ctx.fillRect(x, y, keyW, 46);
      ctx.strokeStyle =
        (rIdx + i) % 5 === 0
          ? "rgba(34, 211, 238, 0.55)"
          : "rgba(52, 211, 153, 0.4)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, keyW, 46);
    }
  });

  // Trackpad outline
  ctx.fillStyle = "#0d1713";
  ctx.fillRect(342, 360, 340, 124);
  ctx.strokeStyle = "rgba(52, 211, 153, 0.3)";
  ctx.lineWidth = 2;
  ctx.strokeRect(342, 360, 340, 124);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSyntaxCardTexture(title, lines, accent = "#34d399") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(8, 16, 13, 0.94)";
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 248);

  ctx.fillStyle = accent;
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillText(title, 26, 46);

  ctx.fillStyle = "#ecfdf5";
  ctx.font = "500 22px 'JetBrains Mono', monospace";
  lines.forEach((line, idx) => {
    ctx.fillText(line, 26, 98 + idx * 42);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const CoderWorkstation = ({ isMobile }) => {
  const groupRef = useRef();
  const ringRef = useRef();
  const lastDrawRef = useRef(0);

  const screen = useMemo(() => createScreenTexture(), []);
  const keyboardTex = useMemo(() => createKeyboardTexture(), []);
  const snippetLeft = useMemo(
    () =>
      createSyntaxCardTexture(
        "// api.route.ts",
        ["app.get('/projects',", "  verifyJWT, listAll);"],
        "#22d3ee"
      ),
    []
  );
  const snippetRight = useMemo(
    () =>
      createSyntaxCardTexture(
        "// hive_check.scala",
        ["val clean = df", "  .dropDuplicates()"],
        "#34d399"
      ),
    []
  );

  useEffect(() => {
    drawCodeScreen(screen.ctx, 0);
    screen.texture.needsUpdate = true;

    return () => {
      screen.texture.dispose();
      keyboardTex.dispose();
      snippetLeft.dispose();
      snippetRight.dispose();
    };
  }, [screen, keyboardTex, snippetLeft, snippetRight]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.38 + state.pointer.x * 0.25,
        delta * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.12 - state.pointer.y * 0.12,
        delta * 2.5
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
    }
    if (t - lastDrawRef.current > 0.45) {
      lastDrawRef.current = t;
      drawCodeScreen(screen.ctx, t);
      screen.texture.needsUpdate = true;
    }
  });

  const scale = isMobile ? 0.72 : 0.96;

  return (
    <group ref={groupRef} scale={scale} position={[0, -0.35, 0]}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* Laptop Base Chassis */}
        <RoundedBox
          args={[3.5, 0.14, 2.35]}
          radius={0.05}
          smoothness={4}
          position={[0, -0.5, 0.35]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#111a16"
            metalness={0.82}
            roughness={0.26}
          />
        </RoundedBox>

        {/* Keyboard & Trackpad Plate */}
        <mesh position={[0, -0.426, 0.36]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.22, 2.08]} />
          <meshStandardMaterial
            map={keyboardTex}
            emissive="#10b981"
            emissiveMap={keyboardTex}
            emissiveIntensity={0.45}
            roughness={0.45}
            metalness={0.35}
          />
        </mesh>

        {/* Front LED accent bar */}
        <mesh position={[0, -0.5, 1.52]}>
          <boxGeometry args={[1.4, 0.025, 0.025]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#34d399"
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* Screen Lid Group (tilted back ~108 deg) */}
        <group position={[0, -0.43, -0.78]} rotation={[-0.32, 0, 0]}>
          <RoundedBox
            args={[3.5, 2.25, 0.1]}
            radius={0.04}
            smoothness={4}
            position={[0, 1.12, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#0e1612"
              metalness={0.85}
              roughness={0.22}
            />
          </RoundedBox>

          {/* Back glowing logo emblem */}
          <mesh position={[0, 1.15, -0.055]} rotation={[0, Math.PI, 0]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial
              color="#34d399"
              emissive="#34d399"
              emissiveIntensity={1.6}
              wireframe
            />
          </mesh>

          {/* Display Panel */}
          <mesh position={[0, 1.12, 0.056]}>
            <planeGeometry args={[3.28, 2.05]} />
            <meshBasicMaterial map={screen.texture} toneMapped={false} />
          </mesh>
        </group>

        {/* Floating Holographic Code Snippets */}
        <Float speed={2.3} rotationIntensity={0.18} floatIntensity={0.45}>
          <mesh position={[-2.25, 0.95, 0.3]} rotation={[0, 0.35, 0.04]}>
            <planeGeometry args={[1.45, 0.72]} />
            <meshBasicMaterial
              map={snippetLeft}
              transparent
              opacity={0.94}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>

        <Float speed={2.0} rotationIntensity={0.18} floatIntensity={0.45}>
          <mesh position={[2.25, 0.75, 0.2]} rotation={[0, -0.35, -0.04]}>
            <planeGeometry args={[1.45, 0.72]} />
            <meshBasicMaterial
              map={snippetRight}
              transparent
              opacity={0.94}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>

        {/* Wireframe Energy Polyhedron */}
        <Float speed={2.6} rotationIntensity={0.7} floatIntensity={0.4}>
          <mesh position={[2.1, 1.85, -0.45]}>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={1.5}
              wireframe
            />
          </mesh>
        </Float>
      </Float>

      {/* Holographic Orbital Base Ring */}
      <group ref={ringRef} position={[0, -0.82, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[2.35, 2.4, 64]} />
          <meshBasicMaterial
            color="#34d399"
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh>
          <ringGeometry args={[2.75, 2.77, 64]} />
          <meshBasicMaterial
            color="#22d3ee"
            transparent
            opacity={0.28}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    setIsMobile(mediaQuery.matches);
    const onChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.4, 1.8, 6.4], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ecfdf5" />
        <pointLight position={[-4, 2, 3]} intensity={1.4} color="#34d399" />
        <pointLight position={[4, 1, -2]} intensity={1.1} color="#22d3ee" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.85}
          minPolarAngle={Math.PI / 3.2}
        />
        <CoderWorkstation isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
