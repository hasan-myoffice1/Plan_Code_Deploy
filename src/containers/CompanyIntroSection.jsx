import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import CountUp from '../components/CountUp';
import sectionImg from '/src/assets/homeabout.jpg'
import ImgAnimation from '../components/ImgAnimation';

const CompanyIntroSection = ({ title, description, stats }) => (
    <div >
        <div className='grid md:grid-cols-5 items-center content-view gap-20'>

            <div className='md:col-span-2 overflow-hidden relative h-150 rounded-2xl'>
              <ImgAnimation/>
            </div>

            <div className='md:col-span-3'>

                <div className='max-w-230 m-auto'>
                    <motion.h2 
                    initial={{x:500, opacity:0}}
                    whileInView={{x:0, opacity:1}}
                    transition={{delay:0.6 ,duration:1}}
                    className='text-4xl mb-4'>{title.title}</motion.h2>

                    <motion.p
                    initial={{x:500, opacity:0}}
                    whileInView={{x:0, opacity:1}}
                    transition={{delay:1.2,duration:1}}
                    >{description}</motion.p>
                </div>
                <div className='grid grid-cols-3 justify-around pt-15 gap-10'>
                    {stats.map((stat) => (
                        <motion.div 
                        initial={{x:500, opacity:0}}
                        whileInView={{x:0, opacity:1}}
                        transition={{delay:1.6,duration:1}}
                                                  
                        key={stat.label} className={`text-center ${stat.maxWidth}`}>
                            <span className='text-7xl flex font-semibold justify-center'>
                                <CountUp value={stat.value} />
                                <Plus className='text-primaryColor' />
                            </span>
                            <h3 className='text-xl mt-4'>{stat.label}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default CompanyIntroSection;
