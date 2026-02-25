import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

export default function Conclusion() {
    return (
        <section id="conclusion" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Conclusion"
                    subtitle="Synthesizing the research outcomes"
                />

                <FloatingCard className="mb-8">
                    <p className="text-slate leading-relaxed text-[0.95rem] mb-4">
                        This study investigated the perceived stress levels and coping mechanisms of adults
                        working in the medical field, providing empirical evidence for the significant
                        relationship between occupational stress and coping strategy utilization. The findings
                        confirm that healthcare professionals experience considerably elevated stress levels,
                        with frontline clinical staff bearing the greatest psychological burden.
                    </p>
                    <p className="text-slate leading-relaxed text-[0.95rem] mb-4">
                        The observed negative correlation between perceived stress and coping effectiveness
                        highlights a critical dynamic: as stress intensifies, the capacity for adaptive coping
                        diminishes, potentially creating a self-reinforcing cycle of psychological distress.
                        This finding carries significant implications for the development of preventive
                        interventions and institutional support frameworks.
                    </p>
                    <p className="text-slate leading-relaxed text-[0.95rem] mb-4">
                        The predominance of problem-focused coping among participants suggests a workforce
                        that is actively engaged in addressing stressors, yet the notable prevalence of
                        avoidant strategies indicates that current institutional support is insufficient for
                        a significant proportion of healthcare workers.
                    </p>
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        Future research should explore longitudinal patterns of stress and coping among
                        healthcare professionals, examine the moderating role of organizational culture and
                        leadership, and evaluate the effectiveness of tailored intervention programs. The
                        well-being of healthcare workers is not merely a professional concern — it is a
                        public health imperative that directly influences the quality of care delivered to
                        patients and communities worldwide.
                    </p>
                </FloatingCard>
            </div>
        </section>
    );
}
