import {
    ArrowDownRight,
    ArrowUpRight,
    Bug,
    Camera,
    Code2,
    HeartPulse,
    Map,
    Sparkles,
    UtensilsCrossed,
    UserRound, ShoppingCart
} from 'lucide-react';
import { Link } from 'react-router';
import Header from '../containers/Header';
import Footer from '../containers/Footer';
import CTA from '../containers/CTA';
import SuperTitle from '../components/SuperTitle';
import { motion } from 'motion/react';
const projects = [
    {
        title: 'Objects of enduring purpose, beyond passing trends.',
        category: 'ecommerce website',
        description:
            'Demo concept for a welcoming clinic website, with clear care information, provider profiles, and a simple appointment request journey.',
        highlights: ['ecommerce website', 'Woocommerce', 'Shoping App'],
        status: 'Demo project',
        liveUrl: 'https://hasan-myoffice2.github.io/Tailwind-Pro-One/',
        visualTitle: 'Considered Pieces, Thoughtfully Made',
        visualNote: 'People-first · Accessible · Clear',
        visual: 'from-teal-950 via-teal-800 to-cyan-500',
        Icon: ShoppingCart,
    },
    {
        title: 'Graeme Wallace Canvas Art',
        category: 'Photography & E-commerce',
        description:
            'An online gallery and storefront for Scottish landscape and wildlife photography, featuring monochrome prints, framed options, and dedicated product pages.',
        highlights: ['Panoramic landscapes', 'Wildlife portraits', 'Fine art prints'],
        status: 'Live project',
        liveUrl: 'https://gw4ca.com/',
        visualTitle: 'Landscapes captured in monochrome',
        visualNote: 'Fine art photography · Prints · Framed work',
        visual: 'from-stone-950 via-slate-800 to-zinc-500',
        Icon: Camera,
    },
    {
        title: 'Artify Techspace',
        category: 'Digital Agency',
        description:
            'A digital agency website showcasing AI, web and mobile development, automation, and marketing services alongside featured case studies.',
        highlights: ['AI & engineering', 'Web and mobile apps', 'Digital marketing'],
        status: 'Live project',
        liveUrl: 'https://artifytechspace.com/',
        visualTitle: 'Design faster. Launch smarter.',
        visualNote: 'AI · Web · Mobile',
        visual: 'from-indigo-950 via-violet-800 to-fuchsia-500',
        Icon: Code2,
    },
    {
        title: 'Pest Control Max',
        category: 'Home Services',
        description:
            'A lead-focused pest control website that makes it easy to explore services, request a quote, and reach a local expert any time.',
        highlights: ['Service discovery', '24/7 contact messaging', 'Quote-focused design'],
        status: 'Live project',
        liveUrl: 'https://pestcontrolmax.com/',
        visualTitle: 'Pest control, made simple',
        visualNote: 'Local expertise · Always available',
        visual: 'from-emerald-950 via-emerald-800 to-lime-600',
        Icon: Bug,
    },
    {
        title: 'Saimun Al Bashar Portfolio',
        category: 'Personal Portfolio',
        description:
            'A personal portfolio presenting web development, UI/UX, WordPress, and SEO services alongside project work and a clear contact path.',
        highlights: ['Service showcase', 'Project gallery', 'Contact-focused flow'],
        status: 'Live project',
        liveUrl: 'https://saimunallbashar.netlify.app/',
        visualTitle: 'A portfolio built to connect',
        visualNote: 'Web development · Design · SEO',
        visual: 'from-slate-950 via-blue-900 to-indigo-600',
        Icon: UserRound,
    },
    
    {
        title: 'Wanderly Travel',
        category: 'Travel',
        description:
            'Demo concept for a travel discovery experience that brings destinations, curated trips, and trip-planning details together.',
        highlights: ['Destination discovery', 'Curated itineraries', 'Trip planning'],
        status: 'Demo concept',
        visualTitle: 'Find your somewhere',
        visualNote: 'Discover · Plan · Go',
        visual: 'from-indigo-950 via-violet-800 to-fuchsia-500',
        Icon: Map,
    },
    {
        title: 'Gather & Grain',
        category: 'Restaurant',
        description:
            'Demo concept for a contemporary restaurant website featuring the menu, restaurant story, location, and reservation information.',
        highlights: ['Menu presentation', 'Restaurant story', 'Reservation details'],
        status: 'Demo concept',
        visualTitle: 'A table worth gathering for',
        visualNote: 'Good food · Good company',
        visual: 'from-orange-950 via-rose-900 to-amber-600',
        Icon: UtensilsCrossed,
    },
];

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
