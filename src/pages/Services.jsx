
import Header from '../containers/Header';
import Footer from '../containers/Footer';
import Hero from '../containers/Hero';
import HeroServices from '/src/assets/services_page_img.png';
import { PanelsTopLeft, CircleCheck, PencilRuler, PencilSparkles, ChartLine } from 'lucide-react';
import Button from '../components/Button';
import CountdownSec from '../containers/CountdownSec';
import CTA from '../containers/CTA';
import FAQ from './../containers/FAQ';
import Portfolio from './../containers/Portfolio';
import SuperTitle from '../components/SuperTitle';
import { motion } from 'motion/react';

const title = {subtitle:"Our Services",text:'Professional web solutions designed for', highlight:'modern businesses', afterText:""}

const buttonInfo = { text: "About Web Development", link: "#", class: "bg-primaryColor text-white mt-10" };

const desc = "We provide end-to-end web development, UI/UX design, SEO, and digital solutions that help businesses improve visibility, increase conversions, and accelerate long-term growth."

const servicesData = [
  {
    category: "DEVELOPMENT",
    title: "Web Development",
    icon: <PanelsTopLeft  className='size-30 border-b pb-10'/>,
    description:
      "We build fast, secure, and scalable websites tailored to your business objectives. Every solution is developed using modern technologies and industry best practices to ensure outstanding performance, security, and future scalability.",
    features: [
      "Custom Website Development",
      "Business & Corporate Websites",
      "Responsive Mobile-First Design",
      "CMS & Admin Dashboard",
      "API Integration",
      "Performance Optimization",
    ],
    buttonInfo: {
      text: "About Web Development",
      link: "#",
      class: "bg-primaryColor text-white mt-10",
    },
  },
  {
    category: "DESIGN",
    title: "UI/UX Design",
    icon: <PencilRuler  className='size-30 border-b pb-10'/>,
    description:
      "Our design process focuses on creating intuitive digital experiences that improve usability, strengthen brand identity, and maximize user engagement across every device.",
    features: [
      "User Experience Research",
      "Wireframing & Prototyping",
      "Design Systems",
      "CMS & Admin Dashboard",
      "Responsive Layout Design",
      "Accessibility Best Practices",
    ],
    buttonInfo: {
      text: "About UI/UX Design",
      link: "/services/ui-ux-design",
      class: "bg-primaryColor text-white mt-10",
    },
  },
  {
    category: "WRITING",
    title: "Content Strategy & Copywriting",
    icon: <PencilSparkles  className='size-30 border-b pb-10'/>,
    description:
      "High-quality content builds trust, improves search visibility, and converts visitors into customers. We create compelling website content that communicates your value and supports your marketing goals.",
    features: [
      "Website Copywriting",
      "Landing Page Content",
      "SEO Content Writing",
      "Service Page Copy",
      "Blog Content",
      "Brand Messaging",
    ],
    buttonInfo: {
      text: "About Content Writing",
      link: "/services/content-writing",
      class: "bg-primaryColor text-white mt-10",
    },
  },
  {
    category: "WRITING",
    title: "SEO Optimization",
    icon: <ChartLine  className='size-30 border-b pb-10'/>,
    description:
      "We optimize websites to improve search engine visibility, increase qualified traffic, and generate sustainable business growth through proven SEO strategies.",
    features: [
      "Technical SEO Audits",
      "On-Page Optimization",
      "Website Speed Optimization",
      "Keyword Strategy",
      "Local SEO",
      "Performance Reporting",
    ],
    buttonInfo: {
      text: "About SEO",
      link: "/services/seo",
      class: "bg-primaryColor text-white mt-10",
    },
  },
];


const Services = () => {
    return (
        <>
           <Header/>
           <Hero data={title} btnData={buttonInfo} descText= {desc} heroImg={HeroServices}/>
           {/* <!-- Services Section --> */}
           <section className='bg-light-section dark:bg-gray-section'>
              <div className='content-view grid md:grid-cols-2 gap-30'>
                 {
                    servicesData.map((service, index)=> (
                        <div key={index} className="grid-cols-1">
                            <SuperTitle subtitle={service.category} />
                            <motion.h2
                            initial={{y:40, opacity:0}}
                            transition={{ duration:1}}
                            whileInView={{y:0, opacity:1}}
                            className='text-2xl mb-6 lg:leading-16 leading-normal font-semibold mt-3'>{service.title}</motion.h2>
                            <div className=''> {service.icon}</div>
                            <motion.p
                            initial={{y:40, opacity:0}}
                            transition={{ duration:1,delay:0.5}}
                            whileInView={{y:0, opacity:1}}
                            className='mt-10'>{service.description}</motion.p>

                            <ul className='list-disc ps-6 mt-6'>
                                {service.features.map((feature, featureIndex) => (
                                <motion.li 
                                initial={{y:40, opacity:0}}
                                transition={{ duration:1,delay:1}}
                                whileInView={{y:0, opacity:1}}
                                key={featureIndex} className="flex items-center gap-2 mb-2">
                                    <CircleCheck className='size-4' />
                                    <span>{feature}</span>
                                </motion.li>
                                ))}
                            </ul>
                        <Button data={service.buttonInfo} />
                        </div>
                    ))
                 }
              </div>
           </section>
           <CountdownSec />
           <FAQ/>
           <Portfolio/>
           <CTA/>
           <Footer/>
        </>
    );
};

export default Services;