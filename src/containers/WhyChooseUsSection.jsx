import { motion } from 'motion/react';
import SectionTitle from '../components/SectionTitle';

const reasonsContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.25,
        },
    },
};

const reasonItem = {
    hidden: { y: 40, opacity: 0 },
    show: {
        y: 0,
        opacity: 1,
        transition: { duration: 1 },
    },
};

const WhyChooseUsSection = ({ title, description, reasons }) => (
    <section>
        <div className='content-view'>
            <div className='mx-auto max-w-230 text-center'>
                <div className='flex flex-col items-center'>
                    <SectionTitle data={title} />
                </div>
                <motion.p
                    initial={{ opacity: 0, y: 100 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                >
                    {description}
                </motion.p>
            </div>
            <motion.div
                className='mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3'
                variants={reasonsContainer}
                initial='hidden'
                whileInView='show'
                viewport={{ once: true, amount: 0.2 }}
            >
                {reasons.map((reason) => (
                    <motion.article
                        variants={reasonItem}
                        key={reason.number}
                        className='rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-day/5 hover:scale-105 duration-300 transition-all'
                    >
                        <span className='text-3xl font-semibold text-primaryColor'>
                            {reason.number}
                        </span>
                        <h3 className='mt-4 text-xl font-semibold'>{reason.title}</h3>
                        <p className='mt-3 leading-relaxed'>{reason.description}</p>
                    </motion.article>
                ))}
            </motion.div>
        </div>
    </section>
);

export default WhyChooseUsSection;
