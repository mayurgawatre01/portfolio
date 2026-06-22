"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  count?: number;
}

function FloatingParticles({ count = 120 }: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return [pos];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();

    // Slowly rotate particles
    pointsRef.current.rotation.y = time * 0.015;
    pointsRef.current.rotation.x = time * 0.008;

    // Subtle drift and mouse lag response
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      mouse.x * 0.4,
      0.03
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      mouse.y * 0.4,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#a78bfa"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  // Create a structured set of nodes in 3 layers (input, hidden, output)
  const [nodes, lines] = useMemo(() => {
    const nodeList: THREE.Vector3[] = [];
    const layers = [5, 7, 5]; // Layer distribution
    const layerSpacing = 2.2;

    layers.forEach((nodesCount, layerIndex) => {
      const x = (layerIndex - (layers.length - 1) / 2) * layerSpacing;
      for (let i = 0; i < nodesCount; i++) {
        const y = (i - (nodesCount - 1) / 2) * 0.9 + (Math.random() - 0.5) * 0.15;
        const z = (Math.random() - 0.5) * 1.5;
        nodeList.push(new THREE.Vector3(x, y, z));
      }
    });

    // Create line connections between adjacent layers
    const lineList: number[] = [];
    let prevLayerStartIndex = 0;

    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayerCount = layers[l];
      const nextLayerCount = layers[l + 1];
      const nextLayerStartIndex = prevLayerStartIndex + currentLayerCount;

      for (let i = 0; i < currentLayerCount; i++) {
        for (let j = 0; j < nextLayerCount; j++) {
          if (Math.random() > 0.25) {
            lineList.push(prevLayerStartIndex + i);
            lineList.push(nextLayerStartIndex + j);
          }
        }
      }
      prevLayerStartIndex = nextLayerStartIndex;
    }

    // Connect some intra-layer nodes for a richer grid
    for (let i = 0; i < nodeList.length; i++) {
      for (let j = i + 1; j < nodeList.length; j++) {
        if (nodeList[i].distanceTo(nodeList[j]) < 1.1 && Math.random() > 0.45) {
          lineList.push(i);
          lineList.push(j);
        }
      }
    }

    return [nodeList, lineList];
  }, []);

  const linePositions = useMemo(() => {
    const pos = new Float32Array(lines.length * 3);
    for (let i = 0; i < lines.length; i++) {
      const nodeIndex = lines[i];
      const node = nodes[nodeIndex];
      pos[i * 3] = node.x;
      pos[i * 3 + 1] = node.y;
      pos[i * 3 + 2] = node.z;
    }
    return pos;
  }, [nodes, lines]);

  const nodePositions = useMemo(() => {
    const pos = new Float32Array(nodes.length * 3);
    for (let i = 0; i < nodes.length; i++) {
      pos[i * 3] = nodes[i].x;
      pos[i * 3 + 1] = nodes[i].y;
      pos[i * 3 + 2] = nodes[i].z;
    }
    return pos;
  }, [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Soft auto-rotation
    groupRef.current.rotation.y = time * 0.04;
    groupRef.current.rotation.x = Math.sin(time * 0.02) * 0.08;

    // Follow mouse cursor with parallax lag
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mouse.x * 0.6, 0.02);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, mouse.y * 0.4, 0.02);
  });

  return (
    <group ref={groupRef}>
      {/* Node points */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color="#8b5cf6"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Connection lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function Canvas3DContent({ mode }: { mode: "particles" | "network" }) {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        {mode === "particles" ? <FloatingParticles count={140} /> : <NeuralNetwork />}
      </Canvas>
    </div>
  );
}
