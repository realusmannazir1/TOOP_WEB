import Card from '../components/Card';
import Button from '../components/Button';
import InquiryForm from '../components/InquiryForm';
import { useState } from 'react';

const services = [
  { icon: '🛏️', title: 'Accommodation', description: 'Comfortable rooms ranging from shared dorms to private suites with modern amenities.' },
  { icon: '🎒', title: 'Tour Packages', description: 'Guided tours and packages to explore local attractions and surrounding areas.' },
  { icon: '🎉', title: 'Event Hosting', description: 'Venue rental for events, meetings, conferences, and group celebrations.' },
  { icon: '🍽️', title: 'Cafe & Dining', description: 'On-site cafe with local and international cuisine available throughout the day.' },
  { icon: '🧘', title: 'Wellness', description: 'Yoga classes, meditation sessions, and relaxation facilities for guests.' },
  { icon: '🔧', title: 'Facilities', description: '24/7 front desk, WiFi, laundry service, and tourist information assistance.' },
];

export default function Services() {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Our Services</h1>
        <p style={s.subtitle}>Everything you need for an amazing hostel experience</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.grid}>
            {services.map((service, idx) => (
              <Card key={idx} icon={service.icon} title={service.title} description={service.description} />
            ))}
          </div>
        </div>
      </section>

      <section style={s.cta}>
        <div style={s.container}>
          <h2 style={s.ctaTitle}>Interested in any of our services?</h2>
          <p style={{ opacity: 0.9, marginBottom: '1rem' }}>Get in touch with us today</p>
          <Button size="lg" onClick={() => setShowInquiry(true)} style={{ backgroundColor: 'white', color: 'var(--secondary-dark)' }}>
            Contact Us
          </Button>
        </div>
      </section>

      {showInquiry && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <button style={s.close} onClick={() => setShowInquiry(false)}>✕</button>
            <h2 style={{ marginBottom: '1.5rem' }}>Inquiry Form</h2>
            <InquiryForm onSuccess={() => setShowInquiry(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  hero: { background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  title: { fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', marginBottom: '0.5rem' },
  subtitle: { fontSize: '1.125rem', opacity: 0.95 },
  section: { padding: '4rem 1rem', backgroundColor: 'var(--bg)' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' },
  cta: { background: 'linear-gradient(135deg, var(--cta-from) 0%, var(--cta-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  ctaTitle: { fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '1rem' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { backgroundColor: 'var(--surface)', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)' },
  close: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' },
};
