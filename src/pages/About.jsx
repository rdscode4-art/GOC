import React from 'react';
import AboutHero from '../components/About/AboutHero.jsx';
import AboutStory from '../components/About/AboutStory.jsx';
import WorkProcess from '../components/Services/WorkProcess.jsx';
import AboutSkills from '../components/About/AboutSkills.jsx';
import AboutStats from '../components/About/AboutStats.jsx';
import AboutCertificates from '../components/About/AboutCertificates.jsx';
import AboutTestimonials from '../components/About/AboutTestimonials.jsx';
import AboutCTA from '../components/About/AboutCTA.jsx';

export default function About() {
  return (
    <>
      {/* 
        About Us Page Layout 
        Rearrange these sub-sections below according to your exact preference!
      */}
      <AboutHero />
      <AboutStory />
      <WorkProcess />
      <AboutSkills />
      <AboutStats />
      <AboutCertificates />
      <AboutCTA />
      <AboutTestimonials />
    </>
  );
}
