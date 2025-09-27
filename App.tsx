
import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import FeaturesSection from './components/FeaturesSection';
import CreativeHubSection from './components/CreativeHubSection';
import CallToActionSection from './components/CallToActionSection';
import Footer from './components/Footer';
import Sparkles from './components/Sparkles';
import WaitlistPage from './components/WaitlistPage';

const App: React.FC = () => {
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <div className="bg-white text-[#121212] overflow-x-hidden antialiased relative">
      <Sparkles />
      <Header />
      <main>
        <HeroSection onShowWaitlist={() => setShowWaitlist(true)} />
        <HowItWorksSection />
        <FeaturesSection />
        <CreativeHubSection />
        <CallToActionSection onShowWaitlist={() => setShowWaitlist(true)} />
      </main>
      <Footer />
      {showWaitlist && <WaitlistPage onClose={() => setShowWaitlist(false)} />}
    </div>
  );
};

export default App;
