
import Header from './../containers/Header';
import Footer from './../containers/Footer';
import heroImg from '/homeHeroImg.png';
import CTA from '../containers/CTA';
import FAQ from '../containers/FAQ';
import Testimonials from '../containers/Testimonials';
import OurServices from './../containers/OurServices';
import Portfolio from './../containers/Portfolio';
import Line from '../components/Line';
import HeroHome from '../containers/HeroHome';
import CompanyIntroSection from '../containers/CompanyIntroSection';
import WhyChooseUsSection from '../containers/WhyChooseUsSection';
import {
    aboutDescription,
    aboutSection,
    buttonInfo,
    companyStats,
    desc,
    reasonsToChooseUs,
    title,
    whyChooseUsDescription,
    whyChooseUsSection,
} from '../data/pages/home';
import { Mouse } from 'lucide-react';


const Home = () => {
    return (
        <>
            <Header/>
            {/* <Line/> */}
            <HeroHome data={title} btnData={buttonInfo} descText= {desc} heroImg={heroImg}/>
            
            <CompanyIntroSection
                title={aboutSection}
                description={aboutDescription}
                stats={companyStats}
            />
            
            <OurServices/>
            <Testimonials/>
            <Portfolio/>

            <WhyChooseUsSection
                title={whyChooseUsSection}
                description={whyChooseUsDescription}
                reasons={reasonsToChooseUs}
            />

            <FAQ/>
            <CTA/>
            <Footer/>

            <a href="#top" className='fixed bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10' title='go to top' aria-label='Go to top'><Mouse className='size-7 sm:size-8 md:size-9 text-gray-500' /></a>
        </>
    );
};

export default Home;