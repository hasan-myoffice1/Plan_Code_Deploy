
import { useEffect, useState } from 'react';
import { Mail, Mouse } from 'lucide-react';
import Button from '../components/Button';
import SuperTitle from './../components/SuperTitle';
import { motion } from 'motion/react';


const Hero = ({ data, btnData, descText }) => {

    // Animate Code
    const item = {
        hidden: {
            opacity: 0,
            y: 135
        },
        show: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.8
            }
        }
    }

    return (
        <section className='min-h-[calc(100svh-4rem)] flex items-center py-12 sm:py-16 md:py-20' id='#top'>
            <div className="content-view grid w-full min-w-0 grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">

                <div className='min-w-0'>
                    <SuperTitle subtitle={data.subtitle} />

                    <motion.h1 
                     initial={{y:-100, opacity:0}}
                     transition={{duration:1.5}}
                     animate={{y:0, opacity:1}}
                    className='text-title-h1 mb-4 sm:mb-6 leading-tight sm:leading-normal font-semibold mt-5 sm:mt-7'
                    >{data.text} <span className="text-primaryColor">{data.highlight} </span>{data.afterText} </motion.h1>

                    <motion.p className='dark:text-gray-400 text-base/8 sm:text-lg/9' variants={item}>{descText}</motion.p>
                    <Button data={btnData} />
                    <motion.a
                        href="mailto:info@plancodedeploy.com"
                        aria-label="Email info@plancodedeploy.com"
                        className="flex mt-8 sm:mt-10 lg:mt-20 items-center gap-3 text-sm hover:text-primaryColor transition-all"
                        variants={item}
                    >
                        <Mail className="size-5" aria-hidden="true" />
                        <span>info@plancodedeploy.com</span>
                    </motion.a>
                </div>

                
                <div className='w-full min-w-0 md:mt-0'> 
                    <img src='/src/assets/aboutpagehero.png' alt="" />
                </div>
                     
            </div>

            <a href="#top" className='fixed bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10' title='go to top' aria-label='Go to top'><Mouse className='size-7 sm:size-8 md:size-9 text-gray-500' /></a>

        </section>
    );
};

export default Hero;