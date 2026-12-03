import { ArrowLeft, House, MapPinOff } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import Footer from '../containers/Footer';
import Header from '../containers/Header';

const NotFound = () => {
    return (
        <>
            <Header />
            <main className='relative overflow-hidden bg-light-section dark:bg-gray-section'>
                <div className='absolute inset-0 opacity-40 dark:opacity-20' aria-hidden='true'
                    style={{
                        backgroundImage: 'radial-gradient(#1A73E8 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                        maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
                    }}
                />
                <section className='relative flex min-h-[calc(100vh-72px)] items-center py-16'>
                    <div className='content-view w-full'>
                        <div className='relative mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 px-6 py-12 shadow-[0_24px_80px_rgba(27,30,36,0.12)] backdrop-blur-sm md:px-12 lg:px-16 lg:py-16 dark:border-gray-700/70 dark:bg-night/80 dark:shadow-[0_24px_80px_rgba(0,0,0,0.28)]'>
                            <div className='absolute -right-24 -top-24 size-64 rounded-full bg-primaryColor/10 blur-3xl' aria-hidden='true' />
                            <div className='relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]'>
                                <motion.div
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.7 }}
                                >
                                    <div className='inline-flex items-center gap-2 rounded-full border border-primaryColor/15 bg-primaryColor/5 px-4 py-2 text-sm font-semibold text-primaryColor'>
                                        <MapPinOff className='size-4' aria-hidden='true' />
                                        Route unavailable
                                    </div>

                                    <h1 className='mt-6 text-title-h1 font-bold leading-tight'>
                                        Looks like you're
                                        <span className='block text-primaryColor'>off the map.</span>
                                    </h1>
                                    <p className='mt-5 max-w-xl text-gray-600 dark:text-gray-300'>
                                        The page you requested does not exist, or it may have moved. Let's get you back to a place that makes sense.
                                    </p>

                                    <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                                        <Link
                                            to='/'
                                            className='inline-flex items-center justify-center gap-2 rounded-full bg-primaryColor px-7 py-3.5 font-semibold text-white shadow-lg shadow-primaryColor/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700'
                                        >
                                            <House className='size-5' aria-hidden='true' />
                                            Back to homepage
                                        </Link>
                                        <button
                                            type='button'
                                            onClick={() => window.history.back()}
                                            className='inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:border-primaryColor hover:text-primaryColor dark:border-gray-600 dark:bg-gray-800 dark:text-white'
                                        >
                                            <ArrowLeft className='size-5' aria-hidden='true' />
                                            Go back
                                        </button>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.88, rotate: 2 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    transition={{ duration: 0.8, delay: 0.1 }}
                                    className='relative mx-auto w-full max-w-md'
                                    aria-label='Error 404'
                                >
                                    <div className='absolute -inset-6 rounded-full border border-primaryColor/10' aria-hidden='true' />
                                    <div className='relative aspect-square rounded-full border border-primaryColor/20 bg-gradient-to-br from-primaryColor/10 via-white to-primaryColor/5 p-8 dark:border-primaryColor/30 dark:from-primaryColor/20 dark:via-gray-900 dark:to-primaryColor/10'>
                                        <div className='flex h-full items-center justify-center rounded-full border border-dashed border-primaryColor/30 bg-white/70 dark:bg-gray-900/70'>
                                            <div className='relative text-center'>
                                                <span className='block text-[clamp(7rem,20vw,11rem)] font-black leading-none tracking-[0.0.1em] text-gray-900/90 dark:text-white/90'>
                                                    404
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <motion.div
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                        className='absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-semibold text-gray-700 shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200'
                                    >
                                        Lost in the internet
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

export default NotFound;
