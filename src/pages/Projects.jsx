import {
    ArrowDownRight,
    ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router';
import Header from '../containers/Header';
import Footer from '../containers/Footer';
import CTA from '../containers/CTA';
import SuperTitle from '../components/SuperTitle';
import { motion } from 'motion/react';
import { projects } from '../data/pages/projects';

const Projects = () => (
    <>
        <Header />
        <main>
           
            <section className='relative overflow-hidden bg-day dark:bg-night'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -right-36 -top-40 size-96 rounded-full bg-primaryColor/10 blur-3xl'
                />
                <div className='  content-view relative grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20'>
                    <div>
                        
                        <SuperTitle subtitle='Thoughtful work. Tangible impact.' />
                   
                        <motion.h1 
                        initial={{y:40, opacity:0}}
                        transition={{ duration:1,delay:0.5}}
                        whileInView={{y:0, opacity:1}}
                        className='max-w-4xl text-title-h1 font-semibold leading-tight'>
                            Digital experiences built to help{' '}
                            <span className='text-primaryColor'>businesses grow.</span>
                        </motion.h1>
                    </div>
                    <div className='max-w-xl lg:pb-2'>
                        <p className='leading-8'>
                            Explore live client websites alongside demo concepts across creative work, commerce, and digital services.
                        </p>
                        <a
                            href='#featured-projects'
                            className='mt-6 inline-flex items-center gap-2 font-semibold text-primaryColor transition-all hover:gap-3'
                        >
                            Explore our work
                            <ArrowDownRight aria-hidden='true' size={18} />
                        </a>
                    </div>
                </div>
            </section>

            <section id='featured-projects' className='bg-light-section dark:bg-gray-section'>
                <div className='content-view'>
                    <div className='mb-10 flex flex-wrap items-end justify-between gap-5'>
                        <div>
                            <SuperTitle subtitle='Selected work' />
                            <h2 className='mt-4 text-title-h2 font-semibold'>Projects</h2>
                        </div>
                        <span className='rounded-full border border-gray-300 px-4 py-2 text-sm font-medium dark:border-gray-600'>
                            {String(projects.length).padStart(2, '0')} projects
                        </span>
                    </div>

                    <div className='grid gap-7 md:grid-cols-2 xl:grid-cols-3'>
                        {projects.map((project, index) => {
                            const ProjectIcon = project.Icon;

                            return (
                                <motion.article
                                    initial={{y:40, opacity:0}}
                                    transition={{ duration:1,delay:0.5}}
                                    whileInView={{y:0, opacity:1}}
                                    key={project.title}
                                    className='group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-night'
                                >
                                    <div className={`relative flex min-h-64 flex-col justify-between overflow-hidden bg-gradient-to-br ${project.visual} p-6 text-white`}>
                                        <div
                                            aria-hidden='true'
                                            className='absolute -right-20 -top-24 size-64 rounded-full border border-white/15'
                                        />
                                        <div
                                            aria-hidden='true'
                                            className='absolute -bottom-28 -left-20 size-60 rounded-full border border-white/15'
                                        />
                                        <div className='relative flex items-center justify-between'>
                                            <span className='rounded-full border border-white/30 bg-black/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm'>
                                                {project.category}
                                            </span>
                                            <span className='text-sm font-medium text-white/75'>
                                                {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                                            </span>
                                        </div>
                                        <div className='relative mt-8'>
                                            <ProjectIcon aria-hidden='true' className='mb-5 size-9' strokeWidth={1.6} />
                                            <h3 className='max-w-xs text-3xl font-semibold leading-tight'>
                                                {project.visualTitle}
                                            </h3>
                                            <p className='mt-3 text-sm text-white/75'>{project.visualNote}</p>
                                        </div>
                                    </div>

                                    <div className='p-6'>
                                        <div className='flex flex-wrap items-center justify-between gap-3'>
                                            <p className='text-xs font-semibold uppercase tracking-wider text-primaryColor'>
                                                {project.category}
                                            </p>
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                project.liveUrl
                                                    ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300'
                                                    : 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                            }`}>
                                                {project.status}
                                            </span>
                                        </div>
                                        <h3 className='mt-4 text-xl font-semibold'>{project.title}</h3>
                                        <p className='mt-3 text-base leading-7'>{project.description}</p>
                                        <ul className='mt-5 flex flex-wrap gap-2'>
                                            {project.highlights.map((highlight) => (
                                                <li
                                                    key={highlight}
                                                    className='rounded-full bg-light-section px-3 py-1.5 text-xs font-medium dark:bg-gray-section'
                                                >
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                        {project.liveUrl ? (
                                            <a
                                                href={project.liveUrl}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='mt-6 inline-flex items-center gap-2 font-semibold text-primaryColor hover:underline'
                                            >
                                                Visit live project
                                                <ArrowUpRight aria-hidden='true' size={18} />
                                            </a>
                                        ) : (
                                            <Link
                                                to='/contact'
                                                className='mt-6 inline-flex items-center gap-2 font-semibold text-primaryColor hover:underline'
                                            >
                                                Discuss a similar project
                                                <ArrowUpRight aria-hidden='true' size={18} />
                                            </Link>
                                        )}
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTA />
        </main>
        <Footer />
    </>
);

export default Projects;
