
import webDevImg from '/src/assets/aboutpagehero.png';
import Hero from '../containers/Hero';
import Header from './../containers/Header';
import Footer from './../containers/Footer';
import CTA from '../containers/CTA';
import Portfolio from './../containers/Portfolio';
import SectionTitle from '../components/SectionTitle';

import { CircleCheck } from 'lucide-react';
import {
    aboutSection,
    applicationDescription,
    applicationSection,
    applicationServices,
    buttonInfo,
    desc,
    technologyDescription,
    technologies,
    title,
} from '../data/pages/webDevelopment';

const WebDevelopment = () => {
    return (
        <>
           <Header/>
           <Hero data={title} btnData={buttonInfo} descText= {desc} heroImg={webDevImg}/>

            <section className='bg-light-section dark:bg-gray-section'>
                <div className="content-view">
                    <div  className="max-w-230 m-auto text-center flex flex-col items-center">
                        <SectionTitle data={aboutSection}/>
                        <p>{technologyDescription}</p>
                    </div>
                    <div className='flex flex-wrap justify-around pt-15 gap-10'>
                        {technologies.map((technology) => {
                            const Icon = technology.icon;

                            return (
                                <div key={technology.number} className='text-center max-w-60'>
                                    <div className='text-5xl flex font-semibold justify-center items-center gap-5'>
                                        {technology.number}
                                        <span className='p-2 border border-primaryColor/50 rounded-md'><Icon /></span>
                                    </div>
                                    <h3 className='text-xl mt-4 font-bold'>{technology.title}</h3>
                                    {technology.descriptions.map((description) => (
                                        <p key={description}>{description}</p>
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

           <section className='bg-white dark:bg-gray-900'>
                <div className='content-view max-w-230 mx-auto text-center'>
                    <div className='flex flex-col items-center'>
                       <SectionTitle data={applicationSection}/>
                    </div>
                    
                    <p className='mt-6'>
                        {applicationDescription}
                    </p>
                    <div className='mt-12 grid gap-6 text-left md:grid-cols-2'>
                        {applicationServices.map((service) => (
                            <div
                                key={service.number}
                                className='rounded-xl border border-gray-200 bg-light-section p-6 dark:border-gray-700 dark:bg-gray-section'
                            >
                                <span className='text-4xl font-semibold text-primaryColor'>
                                    {service.number}
                                </span>
                                <h3 className='mt-4 text-xl font-bold'>{service.title}</h3>
                                <p className='mt-3'>{service.description}</p>
                                <ul className='mt-5 grid gap-2 sm:grid-cols-2'>
                                    {service.features.map((feature) => (
                                        <li key={feature} className='flex items-center gap-2'>
                                            <CircleCheck className='size-4 shrink-0 text-primaryColor'/>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
           </section>

           <Portfolio/>
           <CTA/>
           <Footer/> 
        </>
    );
};

export default WebDevelopment;