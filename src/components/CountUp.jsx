import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react';

const CountUp = ({ value }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const count = useMotionValue(0);
    const displayValue = useTransform(count, (latest) =>
        String(Math.round(latest)).padStart(value.length, '0')
    );

    useEffect(() => {
        if (!isInView) return;

        const animation = animate(count, Number(value), {
            duration: 2,
            ease: 'easeOut',
        });

        return () => animation.stop();
    }, [count, isInView, value]);

    return <motion.span ref={ref}>{displayValue}</motion.span>;
};

export default CountUp;
