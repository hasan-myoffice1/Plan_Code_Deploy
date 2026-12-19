import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionTitle from './../components/SectionTitle';
import { motion } from 'motion/react';
import faqImg from "/homeHeroImg.png";
import ButtonLabel from './../components/ButtonLabel';

const faqSection = {
    subtitle: 'common questions',
    title: '',
    extraClass: 'max-w-170 mx-auto',
};

const faqItems = [
    {
        question: 'What services does PlanCodeDeploy offer?',
        answer: 'We provide custom web development, UI/UX design, content writing, SEO, and ongoing website support.',
    },
    {
        question: 'Can you build a website tailored to my business?',
        answer: 'Yes. We plan and build websites around your business goals, audience, brand, and technical requirements.',
    },
    {
        question: 'Will my website work on mobile devices?',
        answer: 'Yes. We create responsive websites designed to work across mobile phones, tablets, and desktop screens.',
    },
    {
        question: 'How do I get started with a project?',
        answer: 'Send us a message through the contact form with your project details. Our team will follow up to discuss your needs and next steps.',
    },
    {
        question: 'Do you provide support after launch?',
        answer: 'Yes. We can provide maintenance, updates, performance optimization, and technical support after your website launches.',
    },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section>
            <div className="content-view">
                <div className="mb-10 sm:mb-16 xl:w-160">
                    
                    {/* <SectionTitle data={faqSection} />
  
                    <motion.p 
                    initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}>
                        Find answers to common questions about planning, building, and supporting your website.
                    </motion.p> */}
                </div>

                <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:gap-20 md:grid-cols-12">
                    <motion.div
                      initial={{opacity:0, y:100 }} transition={{duration:1, delay:1}} whileInView={{opacity:1, y:0}}
                     className="md:col-span-5">
                        {/* <img src={faqImg} alt="Website development project illustration" className="h-auto w-full rounded-2xl object-cover" /> */}
                       
                        <SectionTitle data={faqSection} />
                        <motion.h2 
                        initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}
                        className='block w-full text-[clamp(4rem,12vw,12.5rem)] leading-none special-text mt-2'>FAQ</motion.h2>
  
                        <motion.p 
                        initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}>
                            Find answers to common questions about planning, building, and supporting your website.
                        </motion.p>

                    </motion.div>
                    <div
                    className="divide-y divide-gray-200 md:col-span-7 dark:divide-gray-700 bg-white/7 rounded-xl p-4 sm:p-6 lg:p-10">
                        {faqItems.map((item, index) => {
                            const isOpen = openIndex === index;
                            const questionId = `faq-question-${index}`;
                            const answerId = `faq-answer-${index}`;

                            return (
                                <div
                                 key={item.question} className="py-2">
                                    <motion.h3
                                    initial={{y:40, opacity:0}}
                                    transition={{ duration:1}}
                                    whileInView={{y:0, opacity:1}}
                                    >
                                        <button
                                            id={questionId}
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={answerId}
                                            onClick={() => setOpenIndex(isOpen ? null : index)}
                                            className="button-animated button-animated--transparent flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-100"
                                        >
                                            <ButtonLabel text={item.question} />
                                            <ChevronDown
                                                aria-hidden="true"
                                                className={`button-animated__icon relative z-10 size-5 shrink-0 text-primaryColor transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                            />
                                        </button>
                                    </motion.h3>
                                    <div
                                        id={answerId}
                                        role="region"
                                        aria-labelledby={questionId}
                                        hidden={!isOpen}
                                        className="pb-4 text-gray-700 dark:text-gray-300"
                                    >
                                        <motion.p
                                        initial={{opacity:0}}
                                        transition={{ duration:0.5}}
                                        whileInView={{ opacity:1}}
                                        >{item.answer}</motion.p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;