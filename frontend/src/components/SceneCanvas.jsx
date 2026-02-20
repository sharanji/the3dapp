import { useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Plane, Text } from '@react-three/drei';
import * as THREE from 'three';

function RoomModel({ floorTexture, generated }) {
  return (
    <group>
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} castShadow />

      <Plane args={[8, 8]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#d8cebd" map={floorTexture} />
      </Plane>

      {generated ? (
        <>
          <mesh position={[0, 0.7, -2.5]} castShadow>
            <boxGeometry args={[5.8, 1.4, 0.15]} />
            <meshStandardMaterial color="#efe8dc" />
          </mesh>

          <mesh position={[-2.9, 0.7, 0]} castShadow>
            <boxGeometry args={[0.15, 1.4, 5.8]} />
            <meshStandardMaterial color="#f4eee4" />
          </mesh>

          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[2.1, 0.55, 1]} />
            <meshStandardMaterial color="#9b7254" />
          </mesh>

          <mesh position={[0, 0.58, -0.2]} castShadow>
            <boxGeometry args={[1.7, 0.15, 0.55]} />
            <meshStandardMaterial color="#c6d2e3" />
          </mesh>

          <mesh position={[1.7, 0.34, 1.5]} castShadow>
            <boxGeometry args={[0.9, 0.68, 0.8]} />
            <meshStandardMaterial color="#6e856b" />
          </mesh>
        </>
      ) : (
        <Text position={[0, 0.8, 0]} fontSize={0.3} color="#1c2a38" anchorX="center" anchorY="middle">
          Upload + Generate
        </Text>
      )}
    </group>
  );
}

function SceneCanvas({ floorPlanUrl, generated, onCanvasReady }) {
  const floorTexture = useMemo(() => {
    if (!floorPlanUrl) return null;
    const loader = new THREE.TextureLoader();
    const texture = loader.load(floorPlanUrl);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 1);
    return texture;
  }, [floorPlanUrl]);

  useEffect(() => {
    return () => {
      if (floorTexture) floorTexture.dispose();
    };
  }, [floorTexture]);

  return (
    <div className="canvas-shell">
      <Canvas
        shadows
        camera={{ position: [4.6, 4.2, 4.8], fov: 42 }}
        onCreated={({ gl }) => onCanvasReady(gl.domElement)}
      >
        <color attach="background" args={['#f2efe8']} />
        <RoomModel floorTexture={floorTexture} generated={generated} />
        <OrbitControls enableDamping maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  );
}

export default SceneCanvas;
