import React from 'react';
import Layout from '../components/layout/Layout';
import WelcomeSection from '../components/home/WelcomeSection';
import Statistics from '../components/home/Statistics';
import FeatureGrid from '../components/home/FeatureGrid';

const Home: React.FC = () => {
  return (
    <Layout>
      <WelcomeSection />
      <Statistics />
      <FeatureGrid />
    </Layout>
  );
};

export default Home;
