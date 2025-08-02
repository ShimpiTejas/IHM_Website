import React from 'react';
import Layout from './components/layout/Layout';
import HeroSection from './components/home/HeroSection';
import ServicesSection from './components/home/ServicesSection';
import PortfolioSection from './components/home/PortfolioSection';
import AboutSection from './components/home/AboutSection';
import StatisticsSection from './components/home/StatisticsSection';
import TeamSection from './components/home/TeamSection';
import TestimonialsSection from './components/home/TestimonialsSection';
import BlogSection from './components/home/BlogSection';
import ContactSection from './components/home/ContactSection';

function App() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <AboutSection />
      <StatisticsSection />
      <TeamSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
    </Layout>
  );
}

export default App;