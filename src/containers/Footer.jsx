import React from 'react';
import footerLogo from '/logo.png';
import footerBG from '/footer.svg';
import { Link } from 'react-router';
import { socialIcons, theCompanyLinks, serviceLinks, otherLinks } from './FooterLinks';
import { motion } from 'motion/react';


const Footer = () => {
    return (
        <footer className='bg-black py-20 relative z-0'>

            <div className="content-view grid lg:grid-cols-5 gap-10 text-gray-500 items-baseline justify-around ">
                <div className='md:col-span-2'>
                
                    <img src={footerLogo} alt="Company logo" className='max-w-60' />
                    <h6 className='mt-5 text-gray-500 hover:text-gray-400 duration-300'>Plan Code Deploy is a professional web development agency delivering modern websites, custom web applications, UI/UX design, and digital solutions for businesses across the USA, UK, and Europe.</h6>

                    <dotlottie-wc
                        src="https://lottie.host/f4f99d96-fa75-482d-9c20-21d16185c1e8/D1O0YM2XFE.lottie"
                        autoplay
                        loop
                        mode="forward"
                        aria-label="Animated footer illustration"
                        style={{ width: '100%', maxWidth: '280px', height: '180px', marginTop: '20px' }}
                    ></dotlottie-wc>
                    
                </div>
                <div>
                    <h2 className="text-gray-300 text-[20px] mb-5">The Company</h2>
                    <ul>
                        {theCompanyLinks.map(({ label, path }) => (
                        <li key={path} className='hover:text-gray-200'>
                            <Link to={path}>{label}</Link>
                        </li>
                        ))}
                    </ul>

                    <ul className='mt-4'>
                        {otherLinks.map(({ label, path }) => (
                        <li key={path} className='hover:text-gray-200'>
                            <Link to={path}>{label}</Link>
                        </li>
                        ))}
                    </ul>

                </div>
                <div>
                    <h2 className="text-gray-300 text-[20px] mb-5">Services</h2>
                    <ul>
                        {serviceLinks.map(({ label, path }) => (
                        <li key={path} className='hover:text-gray-200'>
                            <Link to={path}>{label}</Link>
                        </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-gray-300 text-[20px] mt-6 mb-3">Contact</h3>
                    <a href="mailto:codeplandeploy@gmail.com" className="hover:text-gray-100">info@plancodedeploy.com</a>
                    <div className="social-links flex gap-5 mt-3">
                        {socialIcons.map((social) => (
                            <a
                            key={social.label}
                            href={social.link}
                            aria-label={social.label}
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            <img src={social.icon} alt={social.label} className='size-7'/>
                            </a>
                        ))}
                    </div>
                </div>
                
            </div>
    
            <p className="max-w-area mx-auto px-4 text-center border-t border-gray-700 pt-10 mt-10">© 2026 PlanCodeDeploy. All Rights Reserved.</p>

           <div className='w-full absolute bottom-0 right-0 -z-1'>
            <img src={footerBG} alt=""  className='w-full h-full'/>
           </div>
            
        </footer>
    );
};

export default Footer;