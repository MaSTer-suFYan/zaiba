import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
            {/* Decorative gradient orbs */}
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-soft-blue/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-teal/10 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="relative z-10 max-w-4xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-block mb-6 px-5 py-2 rounded-full border border-teal/20 bg-white/50 backdrop-blur-sm"
                >
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-teal">
                        Psychological Research Study
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-dark-teal leading-tight mb-6"
                >
                    Perceived Stress and Coping Mechanisms of Adults in the Medical Field
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-lg md:text-xl text-warm-grey mb-3 font-light"
                >
                    A Psychological Research Study
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-base text-teal font-medium tracking-wide"
                >
                    Zaiba &mdash; Psychology Student
                </motion.p>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="absolute bottom-10 z-10"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex flex-col items-center gap-2"
                >
                    <span className="text-xs text-warm-grey tracking-widest uppercase">Scroll</span>
                    <div className="w-px h-8 bg-gradient-to-b from-teal to-transparent" />
                </motion.div>
            </motion.div>
        </section>
    );
}
