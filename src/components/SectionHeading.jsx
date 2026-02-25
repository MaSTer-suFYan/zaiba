import { motion } from 'framer-motion';

export default function SectionHeading({ title, subtitle, id }) {
    return (
        <motion.div
            id={id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="mb-10 scroll-mt-24"
        >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-dark-teal mb-2">
                {title}
            </h2>
            {subtitle && (
                <p className="text-warm-grey text-base">{subtitle}</p>
            )}
            <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-teal to-soft-blue rounded-full" />
        </motion.div>
    );
}
