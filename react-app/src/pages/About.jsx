import React from 'react';
import Hero from '../components/Hero';
import ValueCard from '../components/ValueCard';
import TeamCard from '../components/TeamCard';

function About() {
  return (
    <>
      <Hero 
        title="Our Values & Culture" 
        subtitle="The architects behind modular component framework education patterns." 
        showBtn={false} 
      />
      <section className="main-section">
        <h2 className="section-title">Guiding Framework Pillars</h2>
        <div className="grid-layout">
          <ValueCard num="01" title="Uncompromising Quality" desc="Production grade code delivery pipelines." />
          <ValueCard num="02" title="Practical First Architecture" desc="Hands-on real engineering tasks." />
        </div>
      </section>
      <section className="main-section alternate-bg">
        <h2 className="section-title">Engineering Directors</h2>
        <div className="grid-layout">
          <TeamCard name="Arooj Fatima" role="Lead Web Architect" img="👩‍💻" />
          <TeamCard name="Syed Qaswar Naqvi" role="Senior Project Mentor" img="👨‍💻" />
        </div>
      </section>
    </>
  );
}

export default About;