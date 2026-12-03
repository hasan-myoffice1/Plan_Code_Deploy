import SectionTitle from './../components/SectionTitle';
import { ArrowRight, ChartLine, PanelsTopLeft, PencilRuler, PencilSparkles } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const servicesSection = {
    subtitle: 'Our Services',
    title: 'Professional web solutions designed for business growth',
    extraClass: 'max-w-170',
};

const services = [
    {
        title: 'Web Development',
        icon: PanelsTopLeft,
        description: 'Responsive and scalable websites built with modern technologies for businesses, startups, and personal brands.',
        link: '/services/web-development',
    },
    {
        title: 'UI/UX Design',
        icon: PencilRuler,
        description: 'Eye-catching and user-focused designs that make digital products intuitive, accessible, and enjoyable to use.',
        link: '/services/ui-ux-design',
    },
    {
        title: 'Content Writing',
        icon: PencilSparkles,
        description: 'Captivating, SEO-friendly content designed to connect with readers, strengthen your brand, and support business growth.',
        link: '/services/content-writing',
    },
    {
        title: 'SEO',
        icon: ChartLine,
        description: 'Practical search optimization that improves visibility, attracts relevant visitors, and supports sustainable growth.',
        link: '/services/seo',
    },
];

const OurServices = () => {
    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const item = {
        hidden: {
            opacity: 0,
            y: 100
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: 'easeOut'
            }
        },
        
    };

    return (
         <section>
            <div className="content-view">
                <div className="mb-25  xl:w-160">
                    <SectionTitle data={servicesSection} />
                </div>

                <motion.div
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <motion.article
                                key={service.link}
                                variants={item}
                                className="rounded-xl border-2 border-gray-100 bg-white p-6 hover:scale-105 duration-300 transition-all hover:border-primaryColor dark:border-gray-700 dark:bg-gray-800 shadow-xl"
                            >
                                <h3 className="text-xl font-semibold">{service.title}</h3>

                                <div className="mt-8 text-primaryColor">
                                    <Icon className="size-16 border-b border-primaryColor/40 pb-4" />
                                </div>

                                <p className="mt-6 leading-relaxed text-gray-600 dark:text-gray-300">
                                    {service.description}
                                </p>

                                <Link
                                    to={service.link}
                                    className="mt-6 flex items-center justify-between font-semibold transition-colors hover:text-primaryColor"
                                >
                                    More details
                                    <ArrowRight className="size-5 text-primaryColor" />
                                </Link>
                            </motion.article>
                        );
                    })}
                    
                </motion.div>
                
            </div>
        </section>
    );
};

export default OurServices;