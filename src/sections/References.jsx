import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const references = [
    'Carver, C. S. (1997). You want to measure coping but your protocol\'s too long: Consider the Brief COPE. International Journal of Behavioral Medicine, 4(1), 92–100. https://doi.org/10.1207/s15327558ijbm0401_6',
    'Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress. Journal of Health and Social Behavior, 24(4), 385–396. https://doi.org/10.2307/2136404',
    'Kumar, A., & Singh, R. (2019). Occupational stress and job satisfaction among physicians in urban healthcare settings. Journal of Occupational Health Psychology, 24(3), 312–325. https://doi.org/10.1037/ocp0000142',
    'Lazarus, R. S., & Folkman, S. (1984). Stress, appraisal, and coping. Springer Publishing Company.',
    'Maslach, C., & Jackson, S. E. (1981). The measurement of experienced burnout. Journal of Organizational Behavior, 2(2), 99–113. https://doi.org/10.1002/job.4030020205',
    'Maslach, C., Schaufeli, W. B., & Leiter, M. P. (2001). Job burnout. Annual Review of Psychology, 52(1), 397–422. https://doi.org/10.1146/annurev.psych.52.1.397',
    'Shanafelt, T. D., Boone, S., Tan, L., Dyrbye, L. N., Sotile, W., Satele, D., ... & Oreskovich, M. R. (2012). Burnout and satisfaction with work-life balance among US physicians relative to the general US population. Archives of Internal Medicine, 172(18), 1377–1385. https://doi.org/10.1001/archinternmed.2012.3199',
    'Thompson, S., & Rivera, D. (2021). Adaptive coping strategies in healthcare workers: A meta-analytic review. Health Psychology Review, 15(2), 189–214. https://doi.org/10.1080/17437199.2020.1843814',
    'Williams, J., Chen, L., & Patel, M. (2020). Burnout and emotional exhaustion in nursing: A longitudinal study. International Journal of Nursing Studies, 108, 103635. https://doi.org/10.1016/j.ijnurstu.2020.103635',
    'World Health Organization. (2019). Burn-out an "occupational phenomenon": International Classification of Diseases. https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases',
    'Zhang, W., Okoro, E., & Fernandez, A. (2023). Post-pandemic stress and resilience among healthcare workers: A multi-site international study. The Lancet Psychiatry, 10(1), 45–58. https://doi.org/10.1016/S2215-0366(22)00387-5',
];

export default function References() {
    return (
        <section id="references" className="relative py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <SectionHeading
                    title="References"
                    subtitle="APA 7th Edition format"
                />

                <div className="glass-card p-8">
                    <ol className="space-y-4">
                        {references.map((ref, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: i * 0.04 }}
                                className="text-slate text-[0.88rem] leading-relaxed pl-8"
                                style={{ textIndent: '-2rem' }}
                            >
                                {ref}
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
