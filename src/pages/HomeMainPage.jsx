import React from 'react'
// import Home from './home/Home'
import FeaturesPage from './FeturesPage/FeaturesPage'
import WhyCropazePage from './WhyCropazePage/WhyCropazePage'
import NewsandPricesPage from './NewsandPricesPage/NewsandPricesPage'
import PricingSection from './PricingPage/PricingPage'
import ContactPage from './ContactPage/ContactPage'
import FAQPage from './faq/FaqPage'
import Navbar from '../components/navigation/Navbar/Navbar'
import BenefitsPage from './BenifitsPage/BenifitsPage'
import HeroSection from './heroSection/HeroSection'



export const Main = () => {
  return (
    <div className='notranslate'>
        <HeroSection/>
        <FeaturesPage/>
        <WhyCropazePage/>
        <BenefitsPage/>
        {/* <NewsandPricesPage/> */}
        <PricingSection/>
        <FAQPage/>
    </div>
  )
}
