import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const TaglineRotator = ({ taglines }) => {
    const [taglineIndex, setTaglineIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTaglineIndex((currentIndex) => (currentIndex + 1) % taglines.length);
        }, 2600);

        return () => clearInterval(intervalId);
    }, [taglines.length]);

    return (
        <div className='w-full min-h-12 sm:min-h-16 overflow-hidden'>
            <AnimatePresence mode='wait'>
                <motion.h4
                    key={taglines[taglineIndex]}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeInOut' }}
                    className='w-full wrap-break-word leading-snug tracking-[1px] sm:tracking-[2px] text-[12px]  text-gray-400'
                >
                    {taglines[taglineIndex]}
                </motion.h4>
            </AnimatePresence>
        </div>
    );
};

export default TaglineRotator;
