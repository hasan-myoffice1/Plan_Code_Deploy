import { motion } from 'motion/react';
import SuperTitle from './SuperTitle';



const SectionTitle = (t) => {
    return (
        <>
            <SuperTitle subtitle={t.data.subtitle} />
            <motion.h2  
              initial={{opacity:0, y:100 }} transition={{duration:1.5}} whileInView={{opacity:1, y:0}}
            className={`text-title-h2 mb-6 lg:leading-16 leading-normal font-semibold mt-3 ${t.data.extraClass}`}>{t.data['title']}</motion.h2>
        </>
    );
};

export default SectionTitle;