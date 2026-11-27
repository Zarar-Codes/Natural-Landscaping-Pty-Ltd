import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CompetitiveAdvantage from './components/CompetitiveAdvantage';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import DeliveryProcess from './components/DeliveryProcess';
import ScaleAndIntegration from './components/ScaleAndIntegration';
import MaintenanceAndWhy from './components/MaintenanceAndWhy';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>(
    'Complete external works package'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F3] text-[#252A27]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CompetitiveAdvantage />
        <ServicesSection onSelectServiceEnquiry={setSelectedProjectType} />
        <PortfolioSection />
        <DeliveryProcess />
        <ScaleAndIntegration onSelectServiceEnquiry={setSelectedProjectType} />
        <MaintenanceAndWhy />
        <ContactSection preselectedProjectType={selectedProjectType} />
      </main>
      <Footer />
    </div>
  );
}
