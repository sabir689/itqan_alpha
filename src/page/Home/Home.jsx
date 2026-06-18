import AsceticDevSection from "./AsceticDevSection";
import HeroSection from "./HeroSection";
import Testimonials from "./Testimonials";


import TrustedCompanies from "./TrustedCompanies";
import WhatWeDoSection from "./WhatWeDoSection";


const Home = () => {
    return (
        <div>
        <HeroSection></HeroSection>
        <TrustedCompanies></TrustedCompanies>
        <WhatWeDoSection></WhatWeDoSection>
        <AsceticDevSection></AsceticDevSection>
        <Testimonials></Testimonials>
        </div>
    );
};

export default Home;