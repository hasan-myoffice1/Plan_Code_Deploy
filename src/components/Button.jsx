import React from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import ButtonLabel from './ButtonLabel';

const Button = ({ data = {} }) => {
    const text = data.text || 'Learn More';
    const link = data.link || '/';
    const bclass = data.class || 'bg-primaryColor/50 text-white hidden';

    return (
        <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className="inline-flex"
        >
            <Link
                to={link}
                aria-label={text}
                className={`button-animated ${bclass} px-7 py-3 rounded-full`}
            >
                <ButtonLabel text={text} />
            </Link>
        </motion.div>
    );
};

export default Button;