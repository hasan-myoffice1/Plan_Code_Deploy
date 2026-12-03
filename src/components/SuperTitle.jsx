import { motion } from "motion/react";
const SuperTitle = ({ subtitle }) => {

    

    return (
        <motion.div 
         initial={{opacity:0, y:100 }} transition={{duration:1}} whileInView={{opacity:1, y:0}}
        className="text-sm border inline-block dark:border-gray-700 border-gray-200 rounded-full px-4 py-1 uppercase leading-6"> {subtitle}</motion.div >
    );
};

export default SuperTitle;