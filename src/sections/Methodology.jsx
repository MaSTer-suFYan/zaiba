import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

function RotatingMesh() {
    const meshRef = useRef();
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
        }
    });
    return (
        <mesh ref={meshRef}>
            <icosahedronGeometry args={[1.5, 1]} />
            <meshStandardMaterial
                color="#7ba7ab"
                wireframe
                transparent
                opacity={0.6}
            />
        </mesh>
    );
}

const methodologyItems = [
    {
        label: 'Research Design',
        value: 'Quantitative, Cross-Sectional',
        icon: '📐',
    },
    {
        label: 'Sample',
        value: 'Adults actively employed in the medical field (N = 200)',
        icon: '👥',
    },
    {
        label: 'Sampling Technique',
        value: 'Convenience sampling from urban healthcare institutions',
        icon: '🏥',
    },
    {
        label: 'Tool 1',
        value: 'Perceived Stress Scale (PSS-10) — Cohen, Kamarck, & Mermelstein (1983)',
        icon: '📋',
    },
    {
        label: 'Tool 2',
        value: 'Brief COPE Inventory — Carver (1997)',
        icon: '📝',
    },
    {
        label: 'Statistical Analysis',
        value: 'Pearson Correlation, Multiple Regression, Descriptive Statistics (SPSS v27)',
        icon: '📊',
    },
];

export default function Methodology() {
    return (
        <section id="methodology" className="relative py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <SectionHeading
                    title="Methodology"
                    subtitle="Research design and analytical approach"
                />

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    {/* Methodology details */}
                    <div className="space-y-4">
                        {methodologyItems.map((item, i) => (
                            <FloatingCard key={i} delay={i * 0.08} className="!p-5">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl mt-0.5">{item.icon}</span>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-teal font-semibold mb-1">
                                            {item.label}
                                        </p>
                                        <p className="text-slate text-sm leading-relaxed">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            </FloatingCard>
                        ))}
                    </div>

                    {/* 3D Visualization */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-4 aspect-square flex flex-col items-center justify-center"
                    >
                        <div className="w-full h-64 md:h-80">
                            <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
                                <ambientLight intensity={0.6} />
                                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                                <RotatingMesh />
                            </Canvas>
                        </div>
                        <p className="text-xs text-warm-grey text-center mt-3 tracking-wide">
                            3D Data Model Visualization
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
