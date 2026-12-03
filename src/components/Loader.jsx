import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center gap-3 select-none">
        <span className="canvas-loader" />
        <p className="font-mono text-[12px] text-mint tracking-widest uppercase">
          init_3d // {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

export default CanvasLoader;
