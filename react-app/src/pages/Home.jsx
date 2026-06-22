import React from 'react';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';

function Home() {
  return (
    <>
      <Hero 
        title="Master the Art of React Modules" 
        subtitle="Build complex modular single page interactive ecosystems seamlessly." 
        showBtn={true} 
      />
      <section className="main-section">
        <h2 className="section-title">Core Competencies</h2>
        <div className="grid-layout">
          <FeatureCard icon="⚛️" title="Declarative UI" desc="State-driven component structural models." />
          <FeatureCard icon="🧩" title="Component Driven" desc="Highly atomic re-usable presentation nodes." />
          <FeatureCard icon="🚀" title="Optimized State" desc="Predictive context data flow patterns." />
        </div>
      </section>
    </>
  );
}

export default Home;