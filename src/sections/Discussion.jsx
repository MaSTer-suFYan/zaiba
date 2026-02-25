import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

export default function Discussion() {
    return (
        <section id="discussion" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Discussion & Implications"
                    subtitle="Interpreting the findings in context"
                />

                <FloatingCard className="mb-8">
                    <h3 className="font-serif text-lg font-semibold text-dark-teal mb-4">
                        Interpretation of Findings
                    </h3>
                    <p className="text-slate leading-relaxed text-[0.95rem] mb-4">
                        The findings of this study reveal a significant inverse relationship between perceived
                        stress and coping effectiveness among medical professionals. Healthcare workers
                        reporting higher stress levels demonstrated reduced utilization of adaptive coping
                        strategies, relying instead on avoidant or maladaptive mechanisms. This pattern is
                        consistent with the predictions of Lazarus and Folkman's Transactional Model, which
                        posits that individuals under extreme stress may experience cognitive overload,
                        diminishing their capacity for effective secondary appraisal and strategic coping.
                    </p>
                    <p className="text-slate leading-relaxed text-[0.95rem] mb-4">
                        Notably, nurses and doctors exhibited the highest stress scores, which aligns with
                        existing literature documenting the disproportionate burden placed on frontline
                        clinical staff. The prevalence of problem-focused coping as the most commonly
                        reported strategy (38%) suggests that many healthcare professionals actively attempt
                        to address stressors at their source — a finding that has important implications for
                        institutional intervention design.
                    </p>
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        The substantial proportion of participants employing avoidant coping (18%) is
                        particularly concerning, as this strategy has been consistently linked to adverse
                        mental health outcomes, including heightened anxiety, depression, and professional
                        disengagement. This underscores the urgent need for targeted support mechanisms
                        within healthcare organizations.
                    </p>
                </FloatingCard>

                <FloatingCard delay={0.15}>
                    <h3 className="font-serif text-lg font-semibold text-dark-teal mb-4">
                        Practical Implications
                    </h3>
                    <div className="space-y-4">
                        {[
                            {
                                title: 'Institutional Policy',
                                text: 'Healthcare organizations should implement structured stress management programs that incorporate evidence-based coping training, regular psychological assessment, and accessible counseling services.',
                            },
                            {
                                title: 'Training & Education',
                                text: 'Medical education curricula should integrate modules on stress recognition, resilience building, and adaptive coping strategies to prepare future professionals for occupational demands.',
                            },
                            {
                                title: 'Peer Support Systems',
                                text: 'The establishment of formalized peer support networks within healthcare teams can facilitate emotion-focused coping and reduce feelings of isolation among stressed professionals.',
                            },
                            {
                                title: 'Work Environment Design',
                                text: 'Organizational restructuring to reduce excessive workload, implement adequate staffing ratios, and ensure reasonable working hours represents a critical systems-level intervention.',
                            },
                        ].map((item, i) => (
                            <div key={i} className="pl-4 border-l-2 border-teal/30">
                                <h4 className="font-semibold text-dark-teal text-sm mb-1">{item.title}</h4>
                                <p className="text-slate text-[0.92rem] leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </FloatingCard>
            </div>
        </section>
    );
}
