import React from 'react';
import DigitalHero from '../components/DetailedServices/Digital/DigitalHero.jsx';
import DigitalOverview from '../components/DetailedServices/Digital/DigitalOverview.jsx';
import DigitalFeatures from '../components/DetailedServices/Digital/DigitalFeatures.jsx';
import DigitalMoreInfo from '../components/DetailedServices/Digital/DigitalMoreInfo.jsx';

export default function DetailedServices() {
  return (
    <>
      <DigitalHero />
      <DigitalOverview />
      <DigitalFeatures />
      <DigitalMoreInfo />
    </>
  );
}
