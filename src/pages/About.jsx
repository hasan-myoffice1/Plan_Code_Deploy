import Header from '../containers/Header';
import Footer from '../containers/Footer';
import Hero from '../containers/Hero';
import HeroAbout from '/src/assets/aboutpagehero.png';
import AboutSection from '/src/assets//aboutpage.png';
import CountdownSec from './../containers/CountdownSec';
import CTA from './../containers/CTA';
import WorkProcess from './../containers/WorkProcess';
import Testimonials from './../containers/Testimonials';
import SuperTitle from '../components/SuperTitle';
import { motion } from 'motion/react';
import {
    aboutCompanyDescription,
    aboutCompanyTitle,
    buttonInfo,
    desc,
    title,
} from '../data/pages/about';

<img src="/src/assets//aboutpage.png" alt="" />

const About = () => {
    return (
         <>
           <Header/>
           <Hero data={title} btnData={buttonInfo} descText= {desc} heroImg={HeroAbout}/>

           {/* <!-- About Company Section --> */}
            <section className="py-20 px-4 lg:px-0 bg-light-section dark:bg-gray-section">
                <div className="content-view grid items-center gap-10 lg:grid-cols-2">
                    <div>
                        <img src={AboutSection} alt="Plan Code Deploy team" className="h-auto w-full rounded-2xl object-cover" />
                    </div>
                    <div className="mt-10 rounded-2xl border-l-2 border-primaryColor bg-white px-5 py-6 lg:-ml-45 lg:mt-0 lg:p-15 dark:bg-night">
                        <SuperTitle subtitle="about the company" />
                        <motion.h2 
                         initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.2}} whileInView={{opacity:1, y:0}}
                        className="text-2xl md:text-3xl mt-3 mb-5 font-semibold leading-tight">{aboutCompanyTitle}</motion.h2>

                        <motion.p  initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.4}} whileInView={{opacity:1, y:0}} className="dark:text-gray-400">{aboutCompanyDescription}</motion.p>
                    </div>
                </div>
            </section>
            {/* <!-- About Company End --> */}
            
            <CountdownSec/>
            <WorkProcess/>
            <Testimonials/>
            <CTA/>

           <Footer/>
        </>
    );
};

export default About;