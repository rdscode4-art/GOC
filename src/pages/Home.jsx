import React from 'react';
import Hero from '../components/Hero/Hero.jsx';
import StatsBanner from '../components/Home/StatsBanner.jsx';
import Services from '../components/Services/Services.jsx';
import Properties from '../components/Properties/Properties.jsx';
import AboutTestimonials from '../components/About/AboutTestimonials.jsx';
import BlogSection from '../components/Blog/BlogSection.jsx';
import FAQ from '../components/FAQ/FAQ.jsx';
import HomeCTA from '../components/Home/HomeCTA.jsx';

export default function Home() {
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <StatsBanner />
      <div id="services">
        <Services />
      </div>
      <Properties />
      <AboutTestimonials />
      <BlogSection />
      <FAQ />
      <HomeCTA />
    </>
  );
}
