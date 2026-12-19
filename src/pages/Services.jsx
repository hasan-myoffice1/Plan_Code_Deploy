
import Header from '../containers/Header';
import Footer from '../containers/Footer';
import Hero from '../containers/Hero';
import HeroServices from '/src/assets/services_page_img.png';
import { CircleCheck } from 'lucide-react';
import Button from '../components/Button';
import CountdownSec from '../containers/CountdownSec';
import CTA from '../containers/CTA';
import FAQ from './../containers/FAQ';
import Portfolio from './../containers/Portfolio';
import SuperTitle from '../components/SuperTitle';
import { motion } from 'motion/react';
import { buttonInfo, desc, servicesData, title } from '../data/pages/services';
import Line from '../components/Line';

const Services = () => {
    return (
        <>
           <Header/>
            <Line/>

           <Hero data={title} btnData={buttonInfo} descText= {desc} heroImg={HeroServices}/>
           {/* <!-- Services Section --> */}
           <section className='bg-light-section dark:bg-gray-section'>
              <div className='content-view grid md:grid-cols-2 gap-10 sm:gap-16 lg:gap-30'>
                 {
                    servicesData.map((service)=> {
                        const Icon = service.icon;

                        return (
                        <div key={service.title} className="grid-cols-1">
                            <SuperTitle subtitle={service.category} />
                            <motion.h2
                            initial={{y:40, opacity:0}}
                            transition={{ duration:1}}
                            whileInView={{y:0, opacity:1}}
                            className='text-2xl mb-6 lg:leading-16 leading-normal font-semibold mt-3'>{service.title}</motion.h2>
                            <div className=''><Icon className='size-30 border-b pb-10' /></div>
                            <motion.p
                            initial={{y:40, opacity:0}}
                            transition={{ duration:1,delay:0.5}}
                            whileInView={{y:0, opacity:1}}
                            className='mt-10'>{service.description}</motion.p>

                            <ul className='list-disc ps-6 mt-6'>
                                {service.features.map((feature, featureIndex) => (
                                <motion.li 
                                initial={{y:40, opacity:0}}
                                transition={{ duration:1,delay:1}}
                                whileInView={{y:0, opacity:1}}
                                key={featureIndex} className="flex items-center gap-2 mb-2">
                                    <CircleCheck className='size-4' />
                                    <span>{feature}</span>
                                </motion.li>
                                ))}
                            </ul>
                        <Button data={service.buttonInfo} />
                        </div>
                    )})
                 }
              </div>
           </section>
           <CountdownSec />
           <FAQ/>
           <Portfolio/>
           <CTA/>
           <Footer/>
        </>
    );
};

export default Services;