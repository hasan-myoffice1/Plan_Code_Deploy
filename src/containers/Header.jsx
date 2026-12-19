
import { useState } from 'react';
import { Menu } from "lucide-react";
import Nav from './../components/Nav';
import Button from './../components/Button';
import ThemeToggle from './../components/ThemeToggle';
import Logo from "../components/Logo";
import SideBar from './../components/SideBar';
import { motion } from 'motion/react';

const Header = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const buttonInfo = { text: "Free Quote", link: "/contact", class: "bg-primaryColor text-white hidden lg:block" };

    return (
        <>
            <motion.header
            className='transition-colors sticky top-0 z-50 px-3 sm:px-4'>
            <div className='max-w-area w-full hidden md:flex flex-wrap justify-between items-center mx-auto bg-day/95 px-4 lg:px-6 dark:bg-night/95 py-3 rounded-2xl backdrop-blur'>
                    <Logo data={'max-w-60'} />
                    <Nav />
                    <motion.div 
                    initial={{y:-100, opacity:0}}
                    animate={{y:0, opacity:1}}
                    transition={{duration:0.8, delay:1}}
                    className='flex gap-5 items-center'>
                        <ThemeToggle />
                        <Button data={buttonInfo} />
                    </motion.div>
                </div>

                <div className='content-view md:hidden flex flex-wrap justify-between items-center mx-auto'>
                    <Logo data={'max-w-30'} />
                    <div className='flex gap-5 items-center'>
                        <ThemeToggle />
                        <button
                            type='button'
                            onClick={() => setIsSidebarOpen(true)}
                            className='button-icon-animated rounded-full p-2 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700'
                            aria-label='Open Menu'
                        >
                            <Menu />
                        </button>
                    </div>
                </div>
            </motion.header>

            <SideBar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </>
    );
};

export default Header;