import React from 'react';
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import sectionImg from '/src/assets/homeabout.jpg'

const ImgAnimation = () => {
   
    return (
        <div className="flex justify-center items-center py-12">
         <motion.img 
            initial={{ width: 0, height: 0 }}
            whileInView={{ width: [0, 480], height: [0,600] }}
            // initial={{scaleX:0}}
            // whileInView={{scaleX:1}}
            transition={{ duration: 1 }}
                  
            src={sectionImg} alt="company intro section image" className=' object-cover  absolute bottom-0 left-0 rounded-2xl' />
    </div>
    );
};

export default ImgAnimation;