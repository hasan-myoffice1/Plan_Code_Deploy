import { LaptopMinimal } from "lucide-react";
import { motion } from "motion/react";

const SuperTitle = ({ subtitle }) => {

    return (
        <motion.div 
         initial={{opacity:0, x:-100 }} transition={{duration:1}} whileInView={{opacity:1, x:0}}
        className="text-sm border w-max dark:border-white/40 border-gray-200 rounded-full px-4 py-1 uppercase leading-6 bg-white/15 flex gap-4"><LaptopMinimal /> {subtitle}</motion.div >
    );
};

export default SuperTitle;