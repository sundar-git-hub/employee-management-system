import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Cube() {
  return (
    <Float speed={2} rotationIntensity={1}>
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial />
      </mesh>
    </Float>
  );
}

function Background3D() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
    >
      <Canvas>
        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 2, 2]} />
        <Cube />
      </Canvas>
    </div>
  );
}

export default Background3D;