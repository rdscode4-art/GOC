import React from 'react';
import ContactHero from '../components/Contact/ContactHero.jsx';
import ContactForm from '../components/Contact/ContactForm.jsx';
import ContactInfo from '../components/Contact/ContactInfo.jsx';
import ContactMap from '../components/Contact/ContactMap.jsx';
import AboutTestimonials from '../components/About/AboutTestimonials.jsx';
import FAQ from '../components/FAQ/FAQ.jsx';

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <AboutTestimonials />
      <ContactMap />
      <FAQ />
    </>
  );
}
