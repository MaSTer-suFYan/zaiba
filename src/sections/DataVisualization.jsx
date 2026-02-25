import { motion } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend,
    ScatterChart, Scatter, ZAxis,
} from 'recharts';
import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

/* ── Chart Data ──────────────────────────────────────────── */
const stressData = [
    { role: 'Doctors', stress: 72, fill: '#5a8f94' },
    { role: 'Nurses', stress: 78, fill: '#7ba7ab' },
    { role: 'Paramedics', stress: 65, fill: '#b8d4e3' },
    { role: 'Technicians', stress: 58, fill: '#a0c4cb' },
    { role: 'Admin Staff', stress: 45, fill: '#c8dfe6' },
];

const copingData = [
    { name: 'Problem-Focused', value: 38, color: '#2d5f65' },
    { name: 'Emotion-Focused', value: 32, color: '#7ba7ab' },
    { name: 'Avoidant', value: 18, color: '#b8d4e3' },
    { name: 'Social Support', value: 12, color: '#dce9ef' },
];

const correlationData = [
    { stress: 25, coping: 82, z: 120 },
    { stress: 35, coping: 74, z: 100 },
    { stress: 42, coping: 68, z: 90 },
    { stress: 50, coping: 60, z: 110 },
    { stress: 55, coping: 55, z: 85 },
    { stress: 62, coping: 48, z: 95 },
    { stress: 70, coping: 40, z: 130 },
    { stress: 75, coping: 35, z: 100 },
    { stress: 80, coping: 30, z: 115 },
    { stress: 88, coping: 22, z: 80 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-card !p-3 text-xs">
                <p className="font-semibold text-dark-teal">{label || payload[0]?.name}</p>
                {payload.map((p, i) => (
                    <p key={i} className="text-slate">
                        {p.name || p.dataKey}: <span className="font-medium">{p.value}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function DataVisualization() {
    return (
        <section id="data" className="relative py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <SectionHeading
                    title="Data Analysis & Visualization"
                    subtitle="Interactive representation of key findings"
                />

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {/* Bar Chart */}
                    <FloatingCard>
                        <h3 className="font-serif text-lg font-semibold text-dark-teal mb-1">
                            Perceived Stress Levels by Role
                        </h3>
                        <p className="text-xs text-warm-grey mb-4">Mean PSS-10 scores across medical roles</p>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={stressData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e8e6e1" />
                                <XAxis dataKey="role" tick={{ fontSize: 11, fill: '#9a9590' }} />
                                <YAxis tick={{ fontSize: 11, fill: '#9a9590' }} domain={[0, 100]} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="stress" radius={[6, 6, 0, 0]} animationDuration={1200}>
                                    {stressData.map((entry, i) => (
                                        <Cell key={i} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </FloatingCard>

                    {/* Pie Chart */}
                    <FloatingCard delay={0.1}>
                        <h3 className="font-serif text-lg font-semibold text-dark-teal mb-1">
                            Coping Strategy Distribution
                        </h3>
                        <p className="text-xs text-warm-grey mb-4">Proportion of coping types reported by participants</p>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={copingData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={95}
                                    paddingAngle={3}
                                    dataKey="value"
                                    animationDuration={1200}
                                >
                                    {copingData.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    wrapperStyle={{ fontSize: 11, color: '#9a9590' }}
                                    iconType="circle"
                                    iconSize={8}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </FloatingCard>
                </div>

                {/* Scatter / Correlation */}
                <FloatingCard delay={0.2}>
                    <h3 className="font-serif text-lg font-semibold text-dark-teal mb-1">
                        Correlation: Perceived Stress vs. Coping Effectiveness
                    </h3>
                    <p className="text-xs text-warm-grey mb-4">
                        Negative correlation observed (r = −0.78, p &lt; 0.001) — higher stress is associated with lower coping effectiveness
                    </p>
                    <ResponsiveContainer width="100%" height={320}>
                        <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e8e6e1" />
                            <XAxis
                                dataKey="stress"
                                name="Stress Score"
                                tick={{ fontSize: 11, fill: '#9a9590' }}
                                label={{ value: 'Perceived Stress Score', position: 'insideBottom', offset: -5, fontSize: 11, fill: '#9a9590' }}
                            />
                            <YAxis
                                dataKey="coping"
                                name="Coping Score"
                                tick={{ fontSize: 11, fill: '#9a9590' }}
                                label={{ value: 'Coping Effectiveness', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11, fill: '#9a9590' }}
                            />
                            <ZAxis dataKey="z" range={[40, 160]} />
                            <Tooltip content={<CustomTooltip />} />
                            <Scatter data={correlationData} fill="#5a8f94" fillOpacity={0.7} />
                        </ScatterChart>
                    </ResponsiveContainer>
                </FloatingCard>
            </div>
        </section>
    );
}
