import { Mail } from 'lucide-react';
import Button from '../components/Button';
import TextAni_type from '../components/TextAni_type';
import { motion } from 'motion/react';
import Line from '../components/Line';


const buttonInfo = { text: "Start Conversation", link: "/contact", class: "bg-primaryColor text-white mt-10" };
const HeroHome = ({ data, btnData, descText }) => {
    return (
        <section className='min-h-[calc(100svh-4rem)] py-12 sm:py-16 md:py-20 relative' id='#top'>
            

            <div  className="content-view flex justify-center flex-col gap-5 sm:gap-7 items-center relative">
                <motion.span 
                  initial={{x:500, opacity:0}}
                  transition={{delay:1, duration:1}}
                  animate={{x:0, opacity:1}}
                className='text-sm border w-max dark:border-white/40 border-gray-200 rounded-full px-4 py-1 uppercase leading-6 bg-white/15 flex gap-4'>{data.subtitle}</motion.span>

              <motion.div 
                   initial={{x:500, opacity:0}}
                   transition={{delay:1.4, duration:1}}
                   animate={{x:0, opacity:1}}>
                  <TextAni_type/>
              </motion.div>
                <motion.h1 
                   initial={{x:500, opacity:0}}
                   transition={{delay:1.8, duration:1}}
                   animate={{x:0, opacity:1}}
                className='text-title-h1 leading-tight sm:leading-normal font-semibold max-w-160 text-center'>{data.text}<span className="text-primaryColor"> {data.highlight} </span>{data.afterText}</motion.h1>
                <motion.p 
                   initial={{x:500, opacity:0}}
                   transition={{delay:2.2, duration:1}}
                   animate={{x:0, opacity:1}}
                className='dark:text-gray-400 text-base/8 sm:text-lg/9 max-w-190 text-center'>{descText}</motion.p>
               
               <motion.div  initial={{x:500, opacity:0}}
                   transition={{delay:2.4, duration:1}}
                   animate={{x:0, opacity:1}}>
                 <Button data={buttonInfo} />
               </motion.div>
               
               <Line/>

            </div>
        </section>
    );
};

export default HeroHome;