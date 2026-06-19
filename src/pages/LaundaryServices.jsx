import React from 'react';
import LaundaryHero from '../components/DetailedServices/Laundary/LaundaryHero.jsx';
import LaundaryOverview from '../components/DetailedServices/Laundary/LaundaryOverview.jsx';
import LaundaryFeatures from '../components/DetailedServices/Laundary/LaundaryFeatures.jsx';
import LaundaryMoreInfo from '../components/DetailedServices/Laundary/LaundaryMoreInfo.jsx';

export default function LaundaryServices() {
  return (
    <>
      <LaundaryHero />
      <LaundaryOverview />
      <LaundaryFeatures />
      <LaundaryMoreInfo />
    </>
  );
}
