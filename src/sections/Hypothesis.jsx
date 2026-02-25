import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

const hypotheses = [
    {
        id: 'H1',
        text: 'There is a significant negative correlation between perceived stress and adaptive coping strategies among adults in the medical field.',
        rationale: 'Based on prior research (Kumar & Singh, 2019; Thompson & Rivera, 2021) indicating that elevated occupational stress diminishes the capacity for strategic coping.',
    },
    {
        id: 'H2',
        text: 'Problem-focused coping strategies are associated with lower perceived stress levels compared to avoidant coping strategies.',
        rationale: 'Consistent with the Transactional Model of Stress (Lazarus & Folkman, 1984), which predicts that active engagement with stressors leads to more favorable psychological outcomes.',
    },
    {
        id: 'H3',
        text: 'Healthcare professionals in direct patient care roles report higher perceived stress than those in non-clinical positions.',
        rationale: 'Supported by evidence that frontline clinical staff face disproportionate exposure to emotional and physical stressors (Williams et al., 2020; Zhang et al., 2023).',
    },
];

export default function Hypothesis() {
    return (
        <section id="hypothesis" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Research Hypotheses"
                    subtitle="Empirically grounded predictions guiding the study"
                />

                <div className="space-y-6">
                    {hypotheses.map((h, i) => (
                        <FloatingCard key={h.id} delay={i * 0.1}>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-dark-teal to-teal flex items-center justify-center text-white font-serif font-bold text-sm shadow-md">
                                    {h.id}
                                </div>
                                <div>
                                    <p className="text-slate text-[0.95rem] leading-relaxed font-medium mb-2">
                                        {h.text}
                                    </p>
                                    <p className="text-warm-grey text-[0.85rem] italic leading-relaxed">
                                        Rationale: {h.rationale}
                                    </p>
                                </div>
                            </div>
                        </FloatingCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
