import React from 'react';
import RefreshHero from '../components/DetailedServices/Refresh/RefreshHero.jsx';
import RefreshOverview from '../components/DetailedServices/Refresh/RefreshOverview.jsx';
import RefreshFeatures from '../components/DetailedServices/Refresh/RefreshFeatures.jsx';
import RefreshMoreInfo from '../components/DetailedServices/Refresh/RefreshMoreInfo.jsx';

export default function RefreshServices() {
  return (
    <>
      <RefreshHero />
      <RefreshOverview />
      <RefreshFeatures />
      <RefreshMoreInfo />
    </>
  );
}
