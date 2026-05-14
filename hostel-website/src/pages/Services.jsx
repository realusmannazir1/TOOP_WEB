import Card from '../components/Card';
import Button from '../components/Button';
import InquiryForm from '../components/InquiryForm';
import { useState } from 'react';

export default function Services() {
  const [showInquiry, setShowInquiry] = useState(false);

  const services = [
    {
      icon: '🛏️',
      title: 'Accommodation',
      description: 'Comfortable rooms ranging from shared dorms to private suites with modern amenities.',
    },
    {
      icon: '🎒',
      title: 'Tour Packages',
      description: 'Guided tours and packages to explore local attractions and surrounding areas.',
    },
    {
      icon: '🎉',
      title: 'Event Hosting',
      description: 'Venue rental for events, meetings, conferences, and group celebrations.',
    },
    {
      icon: '🍽️',
      title: 'Cafe & Dining',
      description: 'On-site cafe with local and international cuisine available throughout the day.',
    },
    {
      icon: '🧘',
      title: 'Wellness',
      description: 'Yoga classes, meditation sessions, and relaxation facilities for guests.',
    },
    {
      icon: '🔧',
      title: 'Facilities',
      description: '24/7 front desk, WiFi, laundry service, and tourist information assistance.',
    },
  ];

  return (
    <div>
      <section style={styles.hero}>
        <h1 style={styles.title}>Our Services</h1>
        <p style={styles.subtitle}>Everything you need for an amazing hostel experience</p>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            {services.map((service, idx) => (
              <Card
                key={idx}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Interested in any of our services?</h2>
          <p style={styles.ctaSubtitle}>Get in touch with us today</p>
          <Button 
            size="lg" 
            onClick={() => setShowInquiry(true)}
            style={{ backgroundColor: 'white', color: '#10b981', marginTop: '1rem' }}
          >
            Contact Us
          </Button>
        </div>
      </section>

      {showInquiry && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <button style={styles.closeBtn} onClick={() => setShowInquiry(false)}>✕</button>
            <h2>Inquiry Form</h2>
            <InquiryForm onSuccess={() => setShowInquiry(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.125rem',
    opacity: 0.95,
  },
  section: {
    padding: '4rem 1rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
    marginBottom: '1rem',
  },
  ctaSubtitle: {
    fontSize: '1.125rem',
    opacity: 0.95,
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '1rem',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '2rem',
    maxWidth: '500px',
    width: '100%',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#6b7280',
  },
};
