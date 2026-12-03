import React from 'react';
import SectionTitle from './../components/SectionTitle';
import Button from './../components/Button';
import { motion } from 'motion/react';

const Portfolio = () => {

    const faqSection = {
        subtitle: 'Our Portfolio',
        title: "We've Built For Growing Businesses",
        extraClass: 'max-w-170',
    };

     const project_1 = { text: "Preview", link: "https://saimunallbashar.netlify.app/", class: "bg-primaryColor mt-10 text-white hidden lg:block" };

     const project_2 = { text: "Preview", link: "https://pestcontrolmax.com/", class: "bg-primaryColor mt-10 text-white hidden lg:block" };
     const allprojects = { text: "View our all Projects", link: "/projects", class: "border border-primaryColor  hover:bg-primaryColor mt-10 hover:text-white hidden lg:block mx-auto" };

    return (
        <section>
            <div className='content-view'>
                <SectionTitle data={faqSection} />
                <div className='grid md:grid-cols-2 gap-20'>
                    <div className='rounded-2xl h-80 overflow-y-scroll overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-2 border-primaryColor/60 shadow-xl hover:scale-105 transition-all duration-300 p-1'>
                        <img src="/src/assets/project_1.png" className='rounded-2xl w-full' alt="project image" />
                    </div>
                    <div>
                        <motion.h3 
                        initial={{opacity:0, y:100 }} transition={{duration:1}} whileInView={{opacity:1, y:0}}
                        className="text-2xl font-medium">Professiona Business Website</motion.h3>

                        <motion.p 
                        initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}
                         className="mt-4 leading-7">
                           We designed and developed a modern, conversion-focused business website featuring
                           responsive design, SEO optimization, fast performance, and an intuitive user experience
                           that helps generate more leads and strengthen the client's online presence.
                        </motion.p>
                        <Button data={project_1}/>
                    </div>
                </div>
                <div className='grid md:grid-cols-2 gap-20 mt-20'>
                    <div>
                        <motion.h3  initial={{opacity:0, y:100 }} transition={{duration:1}} whileInView={{opacity:1, y:0}}  className="text-2xl font-medium">Pest control, made simple</motion.h3>
                        <motion.p  
                         initial={{opacity:0, y:100 }} transition={{duration:1, delay:0.5}} whileInView={{opacity:1, y:0}}
                        className="mt-4 leading-7">
                           Pest Control Max, A lead-focused pest control website that makes it easy to explore services, request a quote, and reach a local expert any time.
                        </motion.p>
                        <Button data={project_2}/>
                    </div>
                    <div className='rounded-2xl h-80 overflow-y-scroll overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-2 border-primaryColor/60 shadow-xl hover:scale-105 transition-all duration-300 p-1'>
                        <img src="/src/assets/project_2.png" className='rounded-2xl w-full' alt="project image" />
                    </div>
                </div>
                <Button data={allprojects}/>
            </div>
        </section>
    );
};

export default Portfolio;