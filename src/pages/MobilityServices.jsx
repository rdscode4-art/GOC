import React from 'react';
import MobilityHero from '../components/DetailedServices/Mobility/MobilityHero.jsx';
import MobilityOverview from '../components/DetailedServices/Mobility/MobilityOverview.jsx';
import MobilityFeatures from '../components/DetailedServices/Mobility/MobilityFeatures.jsx';
import MobilityMoreInfo from '../components/DetailedServices/Mobility/MobilityMoreInfo.jsx';

export default function MobilityServices() {
  return (
    <>
      <MobilityHero />
      <MobilityOverview />
      <MobilityFeatures />
      <MobilityMoreInfo />
    </>
  );
}
