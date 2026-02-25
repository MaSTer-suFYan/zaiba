import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

const frameworks = [
    {
        id: 'transactional',
        title: "Lazarus & Folkman's Transactional Model of Stress",
        icon: '🔄',
        content: `The Transactional Model of Stress, proposed by Richard Lazarus and Susan Folkman (1984), conceptualizes stress as a dynamic process resulting from the transaction between an individual and their environment. According to this model, stress is not merely an external event but arises when an individual perceives that the demands of a situation exceed their available resources to cope.

The model identifies two key processes: cognitive appraisal and coping. Primary appraisal involves evaluating whether a situation is threatening, challenging, or irrelevant. Secondary appraisal involves assessing one's coping resources and options. This framework is foundational in understanding how healthcare professionals evaluate and respond to workplace stressors, as the same objective stressor may be appraised differently by different individuals based on their perceived coping capacity.`,
    },
    {
        id: 'appraisal',
        title: 'Cognitive Appraisal Theory',
        icon: '🧠',
        content: `Cognitive Appraisal Theory, an integral component of the transactional model, posits that an individual's emotional and behavioral response to a situation is determined not by the situation itself, but by their subjective evaluation of it.

Primary appraisal assesses the personal significance of a stressor — whether it poses a threat, a challenge, or is benign. Secondary appraisal evaluates coping resources — what can be done about the situation in terms of available strategies, support systems, and personal competence. Reappraisal occurs when additional information or changed circumstances lead to a revised evaluation. In the healthcare context, this theory explains why two nurses facing the same patient crisis may experience vastly different stress responses based on their cognitive interpretation and perceived self-efficacy.`,
    },
    {
        id: 'coping',
        title: 'Types of Coping Strategies',
        icon: '🛡️',
        content: `Coping strategies represent the cognitive and behavioral efforts individuals employ to manage stress. Research has identified several major categories:

Problem-Focused Coping: Direct efforts to modify the stressful situation, including active planning, seeking instrumental support, and taking decisive action. Healthcare professionals using this approach might reorganize their workflow, seek additional training, or request schedule changes.

Emotion-Focused Coping: Strategies aimed at managing the emotional distress associated with stressors, including seeking emotional support, positive reframing, acceptance, and humor. A physician might use mindfulness meditation or discuss their feelings with colleagues.

Avoidant Coping: Behavioral or mental disengagement from the stressful situation, including denial, substance use, or self-distraction. While sometimes temporarily effective, avoidant strategies are generally associated with poorer long-term outcomes.

Research indicates that a flexible coping approach — deploying different strategies depending on the controllability of the stressor — tends to yield the most adaptive outcomes for healthcare workers.`,
    },
];

export default function TheoreticalFramework() {
    const [expandedId, setExpandedId] = useState(null);

    return (
        <section id="framework" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Theoretical Framework"
                    subtitle="Foundational models guiding this research"
                />

                <div className="space-y-6">
                    {frameworks.map((fw, i) => (
                        <FloatingCard key={fw.id} delay={i * 0.1} className="cursor-pointer">
                            <button
                                onClick={() => setExpandedId(expandedId === fw.id ? null : fw.id)}
                                className="w-full text-left"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl">{fw.icon}</span>
                                    <div className="flex-1">
                                        <h3 className="font-serif text-xl font-semibold text-dark-teal">
                                            {fw.title}
                                        </h3>
                                        <p className="text-sm text-warm-grey mt-1">
                                            {expandedId === fw.id ? 'Click to collapse' : 'Click to expand'}
                                        </p>
                                    </div>
                                    <motion.span
                                        animate={{ rotate: expandedId === fw.id ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-teal text-xl"
                                    >
                                        ▾
                                    </motion.span>
                                </div>
                            </button>

                            <AnimatePresence>
                                {expandedId === fw.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: 'easeInOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pt-6 mt-6 border-t border-light-grey">
                                            {fw.content.split('\n\n').map((para, j) => (
                                                <p key={j} className="text-slate leading-relaxed text-[0.95rem] mb-4 last:mb-0">
                                                    {para}
                                                </p>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </FloatingCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
