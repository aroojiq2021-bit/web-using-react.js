import React from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import InfoCard from '../components/InfoCard';

function Contact() {
  return (
    <>
      <Hero 
        title="Connect with Our Lab" 
        subtitle="Drop queries regarding operational engineering tracks or batches." 
        showBtn={false} 
      />
      <section className="main-section contact-wrapper">
        <ContactForm />
        <div className="info-column">
          <InfoCard icon="📍" title="Engineering Base" details="Tecstem Technologies Hub, Pakistan" />
          <InfoCard icon="✉️" title="Secure Inbox" details="support@tecreact.edu" />
        </div>
      </section>
    </>
  );
}

export default Contact;