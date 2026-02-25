import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const studies = [
    {
        year: '2019',
        title: 'Occupational Stress Among Physicians',
        authors: 'Kumar, A., & Singh, R.',
        journal: 'Journal of Occupational Health Psychology',
        summary:
            'A cross-sectional study of 450 physicians across urban hospitals revealed that 68% reported moderate to severe perceived stress levels. Key stressors included excessive workload, administrative burden, and inadequate institutional support. The study found a significant negative correlation between perceived stress and job satisfaction (r = −0.62, p < 0.001).',
    },
    {
        year: '2020',
        title: 'Burnout and Emotional Exhaustion in Nursing',
        authors: 'Williams, J., Chen, L., & Patel, M.',
        journal: 'International Journal of Nursing Studies',
        summary:
            'Longitudinal research tracking 620 registered nurses over 18 months demonstrated that chronic exposure to high-stress environments led to clinically significant burnout in 42% of participants. Emotion-focused coping strategies, particularly peer support and mindfulness, were associated with lower burnout scores (β = −0.38, p < 0.01).',
    },
    {
        year: '2021',
        title: 'Adaptive Coping in Healthcare Workers',
        authors: 'Thompson, S., & Rivera, D.',
        journal: 'Health Psychology Review',
        summary:
            'A meta-analysis of 34 studies (N = 12,840) examining coping mechanism effectiveness among healthcare workers concluded that problem-focused coping strategies were more strongly associated with positive mental health outcomes (d = 0.54) compared to avoidant coping strategies (d = −0.41). The findings highlighted the importance of institutional coping support programs.',
    },
    {
        year: '2022–2023',
        title: 'Post-Pandemic Stress and Resilience in Healthcare',
        authors: 'Zhang, W., Okoro, E., & Fernandez, A.',
        journal: 'The Lancet Psychiatry',
        summary:
            'A comprehensive multi-site study across 12 countries examined the lasting psychological impact of the COVID-19 pandemic on healthcare workers. Results indicated that 57% of participants exhibited symptoms of post-traumatic stress, with significantly higher prevalence among frontline emergency workers. Adaptive coping strategies and organizational resilience programs were identified as critical protective factors (OR = 2.3, 95% CI: 1.8–2.9).',
    },
];

export default function LiteratureReview() {
    return (
        <section id="literature" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="Literature Review"
                    subtitle="Key studies informing the present research"
                />

                <div className="relative">
                    {/* Vertical timeline line */}
                    <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-teal via-soft-blue to-transparent" />

                    <div className="space-y-12 ml-0">
                        {studies.map((study, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative pl-16 md:pl-20"
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-teal border-4 border-cream shadow-md" />

                                {/* Year badge */}
                                <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-teal/10 text-dark-teal">
                                    {study.year}
                                </span>

                                <div className="glass-card p-6">
                                    <h3 className="font-serif text-lg font-semibold text-dark-teal mb-1">
                                        {study.title}
                                    </h3>
                                    <p className="text-sm text-warm-grey mb-1">
                                        {study.authors}
                                    </p>
                                    <p className="text-xs text-teal italic mb-4">
                                        {study.journal}
                                    </p>
                                    <p className="text-slate text-[0.92rem] leading-relaxed">
                                        {study.summary}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
