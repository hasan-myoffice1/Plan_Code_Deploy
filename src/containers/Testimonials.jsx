import { useState } from 'react';
import { Star, StarHalf } from 'lucide-react';
import SectionTitle from './../components/SectionTitle';
import { motion } from 'motion/react';

const testimonials = [
    {
        quote: 'PlanCodeDeploy transformed our outdated website into a modern platform that reflects our brand perfectly. The communication was excellent, deadlines were met, and the final product exceeded expectations.',
        name: 'Caleb Brooks',
        role: 'Business Owner',
    },
    {
        quote: 'Working with PlanCodeDeploy was a seamless experience. Their attention to detail and clean frontend structure helped elevate our digital presence significantly.',
        name: 'Trevor Hayes',
        role: 'Product Manager',
    },
    {
        quote: 'Reliable, fast, and highly professional. They delivered exactly what we needed on time and with exceptional visual polish.',
        name: 'Nolan Foster',
        role: 'Tech Founder',
    },
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const workingProcess = {
        subtitle: 'Testimonials',
        title: 'Businesses trust us to deliver measurable digital results',
        extraClass: 'max-w-170',
    };

    const changeTestimonial = (direction) => {
        setActiveIndex((index) => (index + direction + testimonials.length) % testimonials.length);
    };

    const testimonial = testimonials[activeIndex];

    return (
        <section>
            <div className="content-view">
                <div className="mb-25 xl:w-160">
                    <SectionTitle data={workingProcess} />
                    <motion.p 
                    initial={{opacity:0, x:200 }} transition={{delay:0.4, duration:1}} whileInView={{opacity:1, x:0}}
                    >From startups to established companies, our clients rely on PlanCodeDeploy to create reliable, modern, and high-performing websites that support long-term business success and customer growth.</motion.p>
                </div>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-12 ">
                    <div className="md:col-span-4">
                        <motion.h2 
                        className="mb-4 text-6xl font-bold leading-none">
                            4.7<span className="text-primaryColor">/5</span>
                        </motion.h2>
                        <div className="mb-3 flex items-center gap-2 text-primaryColor" aria-label="Rated 4.7 out of 5">
                            <Star aria-hidden="true" />
                            <Star aria-hidden="true" />
                            <Star aria-hidden="true" />
                            <Star aria-hidden="true" />
                            <StarHalf aria-hidden="true" />
                        </div>
                        <motion.p initial={{opacity:0, x:100 }} transition={{delay:0.8,duration:1.5}} whileInView={{opacity:1, x:0}} className="max-w-xs text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                            Trusted by businesses across the USA, UK, and Europe for quality web development services.
                        </motion.p>
                    </div>

                    <motion.div 

                    initial={{opacity:0, x:60 }} transition={{duration:1,delay:1.4}} whileInView={{opacity:1, x:0}}

                    className="flex flex-col justify-between bg-white/5 rounded-2xl md:col-span-7 md:border-l md:py-4 md:pl-8">
                        <div key={activeIndex} aria-live="polite">
                            <p className="text-[15px] leading-relaxed text-gray-700 sm:text-peraFS dark:text-gray-300">
                                {testimonial.quote}
                            </p>
                            <div className="mt-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</h3>
                                <p className="mt-1 text-sm font-medium text-primaryColor">{testimonial.role}</p>
                            </div>
                        </div>

                        <div className="mt-6 flex items-center justify-end gap-4 md:mt-8">
                            <button
                                type="button"
                                onClick={() => changeTestimonial(-1)}
                                aria-label="Previous testimonial"
                                className="button-icon-animated text-primaryColor transition-colors hover:text-blue-700"
                            >
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                onClick={() => changeTestimonial(1)}
                                aria-label="Next testimonial"
                                className="button-icon-animated text-primaryColor transition-colors hover:text-blue-700"
                            >
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
