import React from 'react';
import SectionTitle from '../components/SectionTitle';


const AboutSection = (desc) => {
    console.log(desc.data);
    
    return (
        <section className='bg-light-section dark:bg-gray-section'>
            <div className='content-view grid grid-cols-2 gap-20'>
                <div className='col-span-1 border'>
                   <img src="/src/assets/homeabout.jpg" alt="" />
                </div>
                <div>
                    <h2 className='text-4xl mb-6 lg:leading-16 leading-normal font-semibold mt-3 '>{desc.title.title}</h2>
                    <p>{desc.data}</p>
                    <div className='flex flex-wrap justify-around pt-15 gap-10'>
                        {companyStats.map((stat) => (
                            <div key={stat.label} className={`text-center ${stat.maxWidth}`}>
                                <span className='text-7xl flex font-semibold justify-center'>
                                    <CountUp value={stat.value} />
                                    <Plus className='text-primaryColor'/>
                                </span>
                                <h3 className='text-xl mt-4'>{stat.label}</h3>
                            </div>
                        ))}
                    </div>
                </div>
              
            </div>
        </section>
    );
};

export default AboutSection;