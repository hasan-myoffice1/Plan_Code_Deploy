import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import Footer from '../containers/Footer';
import Header from '../containers/Header';

const NotFound = () => (
    <>
        <Header />
        <main className='flex min-h-[60vh] items-center justify-center overflow-hidden bg-light-section px-5 py-24 text-center dark:bg-gray-section'>
            <div className='relative'>
                <span
                    aria-hidden='true'
                    className='pointer-events-none absolute -inset-x-20 -inset-y-12 -z-0 text-[12rem] font-bold leading-none text-primaryColor/5 sm:text-[18rem]'
                >
                    404
                </span>
                <div className='relative'>
                    <p className='font-semibold uppercase tracking-[0.3em] text-primaryColor'>Page not found</p>
                    <h1 className='mt-4 text-title-h1 font-bold'>This page took a wrong turn.</h1>
                    <p className='mx-auto mt-5 max-w-xl leading-8'>
                        The page you’re looking for may have moved or no longer exists. Let’s get you back on track.
                    </p>
                    <Link
                        to='/'
                        className='mt-8 inline-flex items-center gap-2 rounded-full bg-primaryColor px-7 py-3 font-semibold text-white transition-colors hover:bg-blue-700'
                    >
                        <ArrowLeft aria-hidden='true' size={18} />
                        Back to home
                    </Link>
                </div>
            </div>
        </main>
        <Footer />
    </>
);

export default NotFound;
