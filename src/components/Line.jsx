import React from 'react';
import { motion } from 'motion/react';

const Line = () => {
    const horizontalWidths = [
       
        'w-[52vw] sm:w-[56vw] lg:w-[68rem]',
        'w-[56vw] sm:w-[60vw] lg:w-[72rem]',
        'w-[60vw] sm:w-[64vw] lg:w-[76rem]',
        'w-[64vw] sm:w-[68vw] lg:w-[80rem]',
        'w-[68vw] sm:w-[72vw] lg:w-[84rem]',
        'w-[68vw] sm:w-[72vw] lg:w-[84rem]',
        'w-[64vw] sm:w-[68vw] lg:w-[80rem]',
        'w-[60vw] sm:w-[64vw] lg:w-[76rem]',
        'w-[56vw] sm:w-[60vw] lg:w-[72rem]',
        'w-[52vw] sm:w-[56vw] lg:w-[68rem]',
        
    ];
    const verticalHeights = [
        'h-8 sm:h-10 md:h-14 lg:h-60',
        'h-9 sm:h-12 md:h-16 lg:h-65',
        'h-10 sm:h-14 md:h-20 lg:h-70',
        'h-12 sm:h-16 md:h-24 lg:h-92',
        'h-14 sm:h-20 md:h-28 lg:h-105',
        'h-16 sm:h-24 md:h-32 lg:h-140',
        'h-16 sm:h-24 md:h-32 lg:h-140',
        'h-20 sm:h-28 md:h-36 lg:h-155',
        'h-18 sm:h-26 md:h-34 lg:h-132',
        'h-18 sm:h-26 md:h-34 lg:h-130',
        'h-14 sm:h-20 md:h-28 lg:h-100',
        'h-12 sm:h-18 md:h-24 lg:h-90',
        'h-10 sm:h-14 md:h-20 lg:h-70',
        'h-9 sm:h-12 md:h-16 lg:h-65',
        'h-8 sm:h-10 md:h-14 lg:h-60'
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.12
            }
        }
    };

    const verticalContainerVariants = {
        ...containerVariants,
        visible: {
            transition: {
                delayChildren: 1,
                staggerChildren: 0.12
            }
        }
    };

    const horizontalVariants = {
        hidden: { opacity: 0, scaleX: 0 },
        visible: {
            opacity: 1,
            scaleX: 1,
            transition: {
                duration: 0.45,
                ease: 'easeOut'
            }
        }
    };

    const verticalVariants = {
        hidden: { opacity: 0, scaleY: 0 },
        visible: {
            opacity: 1,
            scaleY: 1,
            transition: {
                duration: 0.45,
                ease: 'easeOut'
            }
        }
    };

    return (
        <div className='fixed right-0 -z-1 w-full overflow-hidden pointer-events-none'>
            <motion.div
                className='h-[min(50rem,85svh)] flex flex-col justify-center items-center gap-6 sm:gap-10 md:gap-15'
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {horizontalWidths.map((width, index) => (
                    <motion.div
                        key={`${width}-${index}`}
                        className={`relative overflow-hidden bg-primaryColor/5 h-0.5 ${width} origin-left`}
                        variants={horizontalVariants}
                    >
                        <motion.div
                            aria-hidden="true"
                            className='absolute inset-y-0 w-1/4 bg-linear-to-r from-transparent via-blue-300/50 to-transparent shadow-[0_0_8px_rgba(26,115,232,0.9)]'
                            initial={{ left: '-25%' }}
                            animate={{ left: '100%' }}
                            transition={{
                                duration: 8,
                                delay: index * 0.35,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        />
                    </motion.div>
                ))}
            </motion.div>
            <motion.div
                className='absolute top-12 right-20 hidden justify-center items-center gap-5 sm:top-16 sm:right-24 sm:flex sm:gap-8 md:right-64 md:gap-10 lg:right-130 lg:gap-15'
                initial="hidden"
                animate="visible"
                variants={verticalContainerVariants}
            >
                {verticalHeights.map((height, index) => (
                    <motion.div
                        key={`${height}-${index}`}
                        className={`relative overflow-hidden bg-primaryColor/5 w-0.5 ${height} origin-top`}
                        variants={verticalVariants}
                    >
                        <motion.div
                            aria-hidden="true"
                            className='absolute inset-x-0 h-1/4 bg-linear-to-b from-transparent via-blue-300/50 to-transparent shadow-[0_0_8px_rgba(26,115,232,0.9)]'
                            initial={{ top: '-25%' }}
                            animate={{ top: '100%' }}
                            transition={{
                                duration: 8,
                                delay: index * 0.35,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Line;