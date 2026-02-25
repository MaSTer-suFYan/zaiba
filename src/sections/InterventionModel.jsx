import SectionHeading from '../components/SectionHeading';
import FloatingCard from '../components/FloatingCard';

const phases = [
    {
        title: 'Phase 1: Screening & Assessment',
        duration: 'Weeks 1–2',
        items: [
            'Administer standardized stress and burnout screening (PSS-10, MBI)',
            'Conduct qualitative interviews to identify primary stressors',
            'Establish individual baseline resilience profiles',
        ],
    },
    {
        title: 'Phase 2: Psychoeducation & Skills Training',
        duration: 'Weeks 3–8',
        items: [
            'Cognitive Behavioral Stress Management (CBSM) workshops',
            'Mindfulness-Based Stress Reduction (MBSR) sessions',
            'Problem-solving and time management training',
            'Communication and conflict resolution skills',
        ],
    },
    {
        title: 'Phase 3: Peer Support Networks',
        duration: 'Weeks 4–12',
        items: [
            'Establish structured peer debriefing groups',
            'Train peer support facilitators from within medical teams',
            'Implement regular check-in schedules',
        ],
    },
    {
        title: 'Phase 4: Organizational Interventions',
        duration: 'Ongoing',
        items: [
            'Advocate for workload redistribution policies',
            'Establish designated quiet rest areas',
            'Implement flexible scheduling options',
            'Create confidential counseling access pathways',
        ],
    },
    {
        title: 'Phase 5: Monitoring & Evaluation',
        duration: 'Quarterly',
        items: [
            'Re-administer stress and coping assessments',
            'Track burnout indicators and absenteeism rates',
            'Gather participant feedback for program refinement',
            'Publish outcome data to build institutional evidence base',
        ],
    },
];

export default function InterventionModel() {
    return (
        <section id="intervention" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Mental Health Intervention Model"
                    subtitle="A suggested coping training program for medical professionals"
                />

                <FloatingCard className="mb-8">
                    <p className="text-slate leading-relaxed text-[0.95rem]">
                        Based on the findings of this study, the following multi-phase intervention model
                        is recommended for healthcare institutions seeking to proactively address occupational
                        stress and promote adaptive coping among medical professionals. This evidence-based
                        framework integrates individual skill-building, peer support, and systemic
                        organizational change.
                    </p>
                </FloatingCard>

                <div className="space-y-6">
                    {phases.map((phase, i) => (
                        <FloatingCard key={i} delay={i * 0.08}>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-teal to-soft-blue flex items-center justify-center text-white font-bold text-sm shadow-md">
                                    {i + 1}
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-3 mb-2">
                                        <h3 className="font-serif text-lg font-semibold text-dark-teal">
                                            {phase.title}
                                        </h3>
                                        <span className="text-xs px-2 py-0.5 rounded-full bg-teal/10 text-teal font-medium">
                                            {phase.duration}
                                        </span>
                                    </div>
                                    <ul className="space-y-1.5">
                                        {phase.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-2 text-slate text-[0.92rem] leading-relaxed">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal/50 flex-shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </FloatingCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
