import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoading }) {
    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center"
                >
                    {/* Brain pulse animation */}
                    <div className="relative w-20 h-20 mb-8">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute inset-0 rounded-full bg-gradient-to-br from-teal/30 to-soft-blue/30"
                        />
                        <motion.div
                            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                            className="absolute inset-2 rounded-full bg-gradient-to-br from-teal/40 to-soft-blue/50"
                        />
                        <motion.svg
                            viewBox="0 0 64 64"
                            className="absolute inset-0 w-full h-full"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        >
                            <circle cx="32" cy="32" r="24" fill="none" stroke="#7ba7ab" strokeWidth="0.5" strokeDasharray="4 4" />
                        </motion.svg>
                        {/* Brain icon */}
                        <svg className="absolute inset-0 m-auto w-10 h-10 text-dark-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2C9 2 6.5 4 6.5 7c0 1.5.5 2.5 1.5 3.5C7 11.5 6 13 6 14.5 6 17 8 19 10.5 19c1 0 1.5-.5 1.5-.5V22h0V18.5s.5.5 1.5.5C16 19 18 17 18 14.5c0-1.5-1-3-2-4 1-1 1.5-2 1.5-3.5C17.5 4 15 2 12 2z" />
                            <path d="M12 2v20" />
                            <path d="M8 8.5h8" />
                            <path d="M7.5 13h9" />
                        </svg>
                    </div>

                    <motion.p
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="font-serif text-dark-teal text-lg tracking-widest"
                    >
                        Loading Research
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
