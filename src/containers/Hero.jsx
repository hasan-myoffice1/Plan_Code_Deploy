
import { Mouse } from 'lucide-react';
import Button from '../components/Button';
import { motion } from 'motion/react';
import TaglineRotator from '../components/TaglineRotator';

const taglines = [
    'Turning ideas into digital experiences _',
    'Designing and building brands for growth _',
    'Creating websites that deliver results _',
];

const Hero = ({ data, btnData, descText }) => {
    return (
        <section className=' py-12 sm:py-16 md:py-20 relative' id='#top'>
            {/* <div className="content-view grid w-full min-w-0 grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">

                <div className='min-w-0'>
                    <SuperTitle subtitle={data.subtitle} />

                    <motion.h1 
                     initial={{x:100, opacity:0}}
                     transition={{duration:1}}
                     animate={{x:0, opacity:1}}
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
                     
            </div> */}
            <div className="content-view flex flex-col items-center">
                <div className='text-center'>
                <motion.div
                    initial={{ x: 500, opacity: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    animate={{ x: 0, opacity: 1 }}
                >
                    <TaglineRotator taglines={taglines} />
                </motion.div>
                <motion.h2
                    initial={{ x: 500, opacity: 0 }}
                    transition={{ delay: 1.4, duration: 1 }}
                    animate={{ x: 0, opacity: 1 }}
                    className='special-text text-[clamp(3.5rem,16vw,12.5rem)] leading-[0.95] tracking-[0.08em] my-2 sm:my-4'
                >
                    {data.subtitle}
                </motion.h2>
                <motion.span
                    initial={{ x: 500, opacity: 0 }}
                    transition={{ delay: 1.8, duration: 1 }}
                    animate={{ x: 0, opacity: 1 }}
                    className='special-text text-[clamp(2.25rem,8vw,5.625rem)] leading-tight tracking-[0.12em] sm:tracking-[0.18em]'
                >
                    {data.text}
                </motion.span>
                    {/* <p className='tracking-widest'>{data.highlight} {data.afterText}</p> */}
                <motion.p
                    initial={{ x: 500, opacity: 0 }}
                    transition={{ delay: 2.2, duration: 1 }}
                    animate={{ x: 0, opacity: 1 }}
                    className='max-w-200 mx-auto dark:text-gray-400 text-base/8 sm:text-lg/9'
                >
                    {descText}
                </motion.p>
                <motion.div
                    initial={{ x: 500, opacity: 0 }}
                    transition={{ delay: 2.4, duration: 1 }}
                    animate={{ x: 0, opacity: 1 }}
                >
                    <Button data={btnData} />
                </motion.div>
                </div>

            </div>

       

            <a href="#top" className='fixed bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10' title='go to top' aria-label='Go to top'><Mouse className='size-7 sm:size-8 md:size-9 text-gray-500' /></a>
            
        </section>
    );
};

export default Hero;