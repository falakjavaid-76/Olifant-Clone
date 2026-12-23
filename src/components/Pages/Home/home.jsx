import React from 'react';

/* theme tokens + shared helpers - keep this import FIRST,
   so the section CSS files below can override it */
import './Home.css';

import Intro from './Sections/Intro';
import CaseStudiesGrid from './Sections/CaseStudiesGrid';
import WhyOlifant from './Sections/WhyOlifant';
import AmazonServicesSection from './Sections/AmazonServicesSection';
import ResultsCaseStudies from './Sections/ResultsCaseStudies';
import IndustriesSection from './Sections/IndustriesSection';
import ResearchSection from './Sections/ResearchSection';
import ClientReviewsSection from './Sections/ClientReviewsSection';
import CompareSection from './Sections/CompareSection';
import FaqSection from './Sections/FaqSection';
import CtaBannerSection from './Sections/CtaBannerSection';

/* responsive code for every section - keep this import LAST,
   so it can override the section styles above */
import './home-responsive.css';

const Home = () => {
  return (
    <div className="home-page">
      <Intro />
      <CaseStudiesGrid />
      <WhyOlifant />
      <AmazonServicesSection />
      <ResultsCaseStudies />
      <IndustriesSection />
      <ResearchSection />
      <ClientReviewsSection />
      <CompareSection />
      <FaqSection />
      <CtaBannerSection />
    </div>
  );
};

export default Home;
