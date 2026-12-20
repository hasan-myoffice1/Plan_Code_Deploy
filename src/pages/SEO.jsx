import seoImg from '/src/assets/aboutpagehero.png';
import Hero from '../containers/Hero';
import Header from '../containers/Header';
import Footer from '../containers/Footer';
import CTA from '../containers/CTA';
import Portfolio from '../containers/Portfolio';
import SectionTitle from '../components/SectionTitle';
import { CircleCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
    approachDescription,
    approachSection,
    buttonInfo,
    desc,
    seoApproach,
    seoServices,
    servicesDescription,
    servicesSection,
    title,
} from '../data/pages/seo';

const SEO = () => {
    return (
        <>
            <Header />
            <Hero data={title} btnData={buttonInfo} descText={desc} heroImg={seoImg} />

            <section className='bg-light-section dark:bg-gray-section'>
                <div className='content-view'>
                    <div className='max-w-230 m-auto text-center flex flex-col items-center'>
                        <SectionTitle data={approachSection} />
                        <p>{approachDescription}</p>
                    </div>
                    <div className='flex flex-wrap justify-around pt-15 gap-10'>
                        {seoApproach.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.number} className='text-center max-w-60'>
                                    <div className='text-5xl flex font-semibold justify-center items-center gap-5'>
                                        {step.number}
                                        <span className='p-2 border border-primaryColor/50 rounded-md'>
                                            <Icon />
                                        </span>
                                    </div>
                                    <h3 className='text-xl mt-4 font-bold'>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className='bg-white dark:bg-gray-900'>
                <div className='content-view max-w-230 mx-auto text-center'>
                    <div className='flex flex-col items-center'>
                        <SectionTitle data={servicesSection} />
                    </div>
                    <p className='mt-6'>{servicesDescription}</p>
                    <div className='mt-12 grid gap-10 text-left md:grid-cols-2'>
                        {seoServices.map((service, index) => (
                            <motion.div
                                key={service.number}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: index * 0.12 }}
                                whileHover={{ y: -8 }}
                                className='rounded-xl border border-gray-200 bg-light-section p-6 transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-section'
                            >
                                <span className='text-4xl font-semibold text-primaryColor'>
                                    {service.number} 
                                </span>
                                <h3 className='mt-4 text-xl font-bold'>{service.title}</h3>
                                <p className='mt-3'>{service.description}</p>
                                <ul className='mt-5 grid gap-2 sm:grid-cols-2'>
                                    {service.features.map((feature) => (
                                        <li key={feature} className='flex items-center gap-2'>
                                            <CircleCheck className='size-4 shrink-0 text-primaryColor' />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Portfolio />
            <CTA />
            <Footer />
        </>
    );
};

export default SEO;
