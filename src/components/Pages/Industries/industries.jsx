import React from 'react';
import Intro from './Sections/Intro/intro';
import Categories from './Sections/Categories/categories';
import CPFNeeds from './Sections/CPG brands need/cpg-needs';
import Benchmarks from './Sections/Benchmarks/benchmarks';
import OtherCategories from './Sections/Other Categories/other-categories';
import Founders from './Sections/Founder Section/founders';
import Faq from './Sections/FAQ/faq';
import IndustriesCta from './Sections/CTA/cta';

const Industries = () => {
    return (
        <div className="industries-page">
            <Intro />
            <Categories />
            <CPFNeeds />
            <Benchmarks />
            <OtherCategories />
            <Founders />
            <Faq />
            <IndustriesCta />
        </div>
    );
};

export default Industries;