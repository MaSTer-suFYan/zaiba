import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';
import { motion } from 'framer-motion';

function KeyTerm({ children }) {
    return <span className="key-term">{children}</span>;
}

export default function Introduction() {
    return (
        <section id="introduction" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Introduction"
                    subtitle="Understanding stress in healthcare professionals"
                />

                <FloatingCard className="mb-8">
                    <p className="drop-cap text-slate leading-relaxed text-[0.95rem]">
                        Stress has become an inherent part of life in the modern world, particularly for
                        individuals working in high-demand professions such as healthcare. The medical field
                        is widely regarded as one of the most stressful occupational domains, where professionals
                        are routinely exposed to long working hours, emotional exhaustion, critical
                        decision-making, and the ever-present burden of patient care. <KeyTerm>Perceived stress</KeyTerm> — the
                        degree to which individuals evaluate situations in their lives as stressful — plays a
                        significant role in determining psychological well-being and professional efficacy
                        among healthcare workers.
                    </p>
                </FloatingCard>

                <FloatingCard className="mb-8" delay={0.1}>
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        Research consistently indicates that medical professionals, including doctors, nurses,
                        paramedics, and allied health workers, experience notably higher levels of stress
                        compared to the general population. This chronic exposure to occupational stressors
                        can lead to <KeyTerm>burnout</KeyTerm>, a state of physical, emotional, and mental
                        exhaustion resulting from prolonged and excessive stress. Burnout among healthcare
                        workers has been associated with decreased quality of patient care, increased medical
                        errors, higher turnover rates, and significant personal health consequences.
                    </p>
                </FloatingCard>

                <FloatingCard className="mb-8" delay={0.2}>
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        <KeyTerm>Coping mechanisms</KeyTerm> — the cognitive and behavioral strategies individuals
                        employ to manage stressful situations — are crucial determinants of how effectively
                        healthcare professionals deal with occupational stress. According to the seminal work
                        of Lazarus and Folkman (1984), coping strategies can be broadly classified into two
                        categories: <KeyTerm>problem-focused coping</KeyTerm>, which involves direct efforts to
                        alter the stressful situation, and <KeyTerm>emotion-focused coping</KeyTerm>, which aims
                        to regulate the emotional distress associated with the situation. The choice and
                        efficacy of these coping strategies significantly influence mental health outcomes
                        and professional satisfaction.
                    </p>
                </FloatingCard>

                <FloatingCard delay={0.3}>
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        The present study seeks to investigate the perceived stress levels and coping mechanisms
                        adopted by adults working in the medical field. By examining the relationship between
                        stress perception and coping strategy selection, this research aims to contribute to
                        the growing body of literature on occupational health psychology and provide actionable
                        insights for the development of effective stress management interventions tailored
                        specifically for healthcare professionals. Understanding these dynamics is essential
                        for promoting the well-being of those who dedicate their careers to the health and
                        welfare of others.
                    </p>
                </FloatingCard>
            </div>
        </section>
    );
}
