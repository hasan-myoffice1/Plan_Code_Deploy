import React from 'react';
import SectionTitle from './../components/SectionTitle';
import Button from './../components/Button';
import { motion } from 'motion/react';
import project_1_img from '/src/assets/project_1.png'
import project_2_img from '/src/assets/project_2.png'

const Portfolio = () => {

    const faqSection = {
        subtitle: 'Our Portfolio',
        title: "We've Built For Growing Businesses",
        extraClass: 'max-w-170',
    };

     const allprojects = { text: "View all Projects", link: "/projects", class: "border border-primaryColor hover:bg-primaryColor mt-10 hover:text-white mx-auto" };

    return (
        <section>
            <div className='content-view'>
                <SectionTitle data={faqSection} />
                <div className='grid md:grid-cols-2 gap-10'>
                    <motion.div
                    initial={{opacity:0, y:60 }} transition={{duration:1, delay:0.3}} whileInView={{opacity:1, y:0}}
                    className='rounded-2xl h-80 overflow-y-scroll overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-2 border-primaryColor/60 shadow-xl hover:scale-105 transition-all duration-300 p-1'>
                        <img
                        src={project_1_img} className='rounded-2xl w-full' alt="project image" />
                    </motion.div>
                    <div>
                        <motion.h3 
                        initial={{opacity:0, y:100 }} transition={{delay:0.6,duration:1}} whileInView={{opacity:1, y:0}}
                        className="text-2xl font-medium">Professiona Business Website</motion.h3>

                        <motion.p 
                        initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.9}} whileInView={{opacity:1, y:0}}
                         className="mt-4 leading-7">
                           We designed and developed a modern, conversion-focused business website featuring
                           responsive design, SEO optimization, fast performance, and an intuitive user experience
                           that helps generate more leads and strengthen the client's online presence.
                        </motion.p>
                        <a href="https://fridayshop.plancodedeploy.com/" className='bg-primaryColor mt-6 sm:mt-10 text-white inline-block px-7 py-3 transition-all hover:translate-y-1 duration-300 rounded-full w-max' target='_blank' rel='noreferrer'>Live Preview</a>
                    </div>
                </div>
                <div className='grid md:grid-cols-2 gap-10 mt-16 sm:mt-24 lg:mt-40'>
                    <div className='text-left md:text-end'>
                        <motion.h3  initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}  className="text-2xl font-medium">Pest control, made simple</motion.h3>
                        <motion.p  
                         initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.8}} whileInView={{opacity:1, y:0}}
                        className="mt-4 leading-7 ">
                           Pest Control Max, A lead-focused pest control website that makes it easy to explore services, request a quote, and reach a local expert any time.
                        </motion.p>
                        <a href="https://pestcontrolmax.com/" className='bg-primaryColor mt-6 sm:mt-10 text-white inline-block px-7 py-3 transition-all hover:translate-y-1 duration-300 rounded-full w-max md:ml-auto' target='_blank' rel='noreferrer'>Preview</a>
                    </div>
                    <motion.div 
                       initial={{opacity:0, y:60 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}
                    className='rounded-2xl h-80 overflow-y-scroll overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-2 border-primaryColor/60 shadow-xl hover:scale-105 transition-all duration-300 p-1'>
                        <img src={project_2_img} className='rounded-2xl w-full' alt="project image" />
                    </motion.div>
                </div>
                
                <div className='flex justify-center'>
                    <Button data={allprojects}/>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;