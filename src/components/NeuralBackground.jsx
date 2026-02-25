import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles({ count = 120 }) {
    const mesh = useRef();
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, [count]);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
            mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                    count={count}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                color="#7ba7ab"
                transparent
                opacity={0.5}
                sizeAttenuation
            />
        </points>
    );
}

function Connections({ count = 120 }) {
    const lineRef = useRef();

    const linePositions = useMemo(() => {
        const lines = [];
        const nodes = [];
        for (let i = 0; i < count; i++) {
            nodes.push([
                (Math.random() - 0.5) * 16,
                (Math.random() - 0.5) * 16,
                (Math.random() - 0.5) * 8,
            ]);
        }
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dist = Math.sqrt(
                    (nodes[i][0] - nodes[j][0]) ** 2 +
                    (nodes[i][1] - nodes[j][1]) ** 2 +
                    (nodes[i][2] - nodes[j][2]) ** 2
                );
                if (dist < 3.5) {
                    lines.push(...nodes[i], ...nodes[j]);
                }
            }
        }
        return new Float32Array(lines);
    }, [count]);

    useFrame((state) => {
        if (lineRef.current) {
            lineRef.current.rotation.y = state.clock.elapsedTime * 0.015;
        }
    });

    return (
        <lineSegments ref={lineRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[linePositions, 3]}
                    count={linePositions.length / 3}
                />
            </bufferGeometry>
            <lineBasicMaterial color="#b8d4e3" transparent opacity={0.08} />
        </lineSegments>
    );
}

export default function NeuralBackground() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none" style={{ opacity: 0.6 }}>
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.5} />
                <Particles />
                <Connections />
            </Canvas>
        </div>
    );
}
