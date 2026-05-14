import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import InquiryForm from '../components/InquiryForm';
import { api } from '../services/api';

const FALLBACK_TESTIMONIALS = [
  { _id: '1', customerName: 'Ahmed Hassan', quote: 'Amazing stay! Clean rooms, friendly staff, and great location. Highly recommended!', rating: 5 },
  { _id: '2', customerName: 'Sarah Khan', quote: 'Best value for money in the city. Will definitely come back on my next visit.', rating: 5 },
  { _id: '3', customerName: 'John Smith', quote: 'Perfect for solo travelers. Great atmosphere and perfect place to meet other travelers.', rating: 5 },
];

const STATS = [
  { value: '500+', label: 'Happy Guests' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '3', label: 'Room Types' },
  { value: '24/7', label: 'Support' },
];

export default function Home() {
  const [showInquiry, setShowInquiry] = useState(false);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  useEffect(() => {
    api.getTestimonials()
      .then(data => { if (data.testimonials?.length) setTestimonials(data.testimonials); })
      .catch(() => {});
  }, []);

  return (
    <div>
      <section style={s.hero}>
        <div style={s.heroContent}>
          <div style={s.heroBadge}>🏨 Islamabad's Favourite Hostel</div>
          <h1 style={s.heroTitle}>Your Home Away<br />From Home</h1>
          <p style={s.heroSubtitle}>Comfortable stays, unbeatable prices, and a community of travelers from around the world.</p>
          <div style={s.heroButtons}>
            <Button size="lg" onClick={() => setShowInquiry(true)}>Book Now</Button>
            <Link to="/packages">
              <Button size="lg" variant="ghost" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
                View Packages
              </Button>
            </Link>
          </div>
          <div style={s.scrollCue}>↓</div>
        </div>
      </section>

      <section style={s.statsBar}>
        <div style={s.statsGrid}>
          {STATS.map(stat => (
            <div key={stat.label} style={s.stat}>
              <span style={s.statValue}>{stat.value}</span>
              <span style={s.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>Why Choose HostelHub?</h2>
          <div style={s.grid}>
            <Card icon="🛏️" title="Comfortable Stays" description="Clean, well-maintained rooms with modern amenities for your comfort." />
            <Card icon="💰" title="Best Prices" description="Affordable rates with transparent pricing and no hidden charges." />
            <Card icon="🌍" title="Prime Location" description="Located in the heart of Islamabad, close to all major attractions." />
            <Card icon="👥" title="Community" description="Meet travelers from around the world and make lasting friendships." />
          </div>
        </div>
      </section>

      <section style={s.sectionAlt}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>Featured Packages</h2>
          <div style={s.grid}>
            <Card title="Budget Dorm" description="Shared room experience, perfect for budget travelers">
              <p style={s.price}>₨ 800 / night</p>
              <Link to="/packages"><Button fullWidth>View Details</Button></Link>
            </Card>
            <Card title="Private Room" description="Private room with attached bathroom for couples or small groups">
              <p style={s.price}>₨ 2,500 / night</p>
              <Link to="/packages"><Button fullWidth>View Details</Button></Link>
            </Card>
            <Card title="Deluxe Suite" description="Premium room with luxury amenities and city view">
              <p style={s.price}>₨ 5,000 / night</p>
              <Link to="/packages"><Button fullWidth>View Details</Button></Link>
            </Card>
          </div>
          <div style={s.center}>
            <Link to="/packages"><Button size="lg" variant="ghost">View All Packages →</Button></Link>
          </div>
        </div>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>What Our Guests Say</h2>
          <div style={s.grid}>
            {testimonials.slice(0, 3).map(t => (
              <div key={t._id} style={s.testimonial}>
                <div style={s.stars}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
                <p style={s.quote}>"{t.quote}"</p>
                <p style={s.author}>— {t.customerName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={s.cta}>
        <div style={s.container}>
          <h2 style={s.ctaTitle}>Ready to Book Your Stay?</h2>
          <p style={s.ctaSubtitle}>Our team is ready to help you find the perfect room.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Button size="lg" onClick={() => setShowInquiry(true)} style={{ backgroundColor: 'white', color: 'var(--primary)' }}>
              Send Inquiry
            </Button>
            <a href="https://wa.me/923159451744" target="_blank" rel="noopener noreferrer">
              <Button size="lg" style={{ backgroundColor: '#25d366', color: 'white' }}>💬 WhatsApp</Button>
            </a>
          </div>
        </div>
      </section>

      {showInquiry && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <button style={s.close} onClick={() => setShowInquiry(false)}>✕</button>
            <h2 style={{ marginBottom: '1.5rem' }}>Send an Inquiry</h2>
            <InquiryForm onSuccess={() => setShowInquiry(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  hero: { background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-to) 100%)', color: 'var(--text-inverse)', padding: '7rem 1rem 5rem', textAlign: 'center', minHeight: '560px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  heroContent: { maxWidth: '800px', margin: '0 auto' },
  heroBadge: { display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '999px', padding: '0.35rem 1rem', fontSize: '0.875rem', fontWeight: '600', marginBottom: '1.25rem', backdropFilter: 'blur(4px)' },
  heroTitle: { fontSize: 'clamp(2.25rem, 7vw, 4.5rem)', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.1, color: 'inherit' },
  heroSubtitle: { fontSize: 'clamp(1rem, 3vw, 1.25rem)', marginBottom: '2rem', opacity: 0.9, color: 'inherit', maxWidth: '560px', margin: '0 auto 2rem' },
  heroButtons: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' },
  scrollCue: { marginTop: '3rem', fontSize: '1.5rem', opacity: 0.6, animation: 'none' },
  statsBar: { backgroundColor: 'var(--primary)', padding: '1.5rem 1rem' },
  statsGrid: { maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', textAlign: 'center' },
  stat: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  statValue: { fontSize: '1.75rem', fontWeight: '800', color: 'white' },
  statLabel: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' },
  section: { padding: '5rem 1rem', backgroundColor: 'var(--surface)' },
  sectionAlt: { padding: '5rem 1rem', backgroundColor: 'var(--surface-alt)' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: '700', marginBottom: '3rem', textAlign: 'center', color: 'var(--text)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2rem' },
  price: { fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)', margin: '1rem 0' },
  center: { textAlign: 'center', marginTop: '2rem' },
  testimonial: { backgroundColor: 'var(--surface-alt)', padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--primary)', border: '1px solid var(--border)' },
  stars: { color: '#f59e0b', fontSize: '1.125rem', marginBottom: '0.75rem' },
  quote: { fontSize: '1rem', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1rem' },
  author: { fontWeight: '600', color: 'var(--text)', marginBottom: 0 },
  cta: { background: 'linear-gradient(135deg, var(--cta-from) 0%, var(--cta-to) 100%)', color: 'var(--text-inverse)', padding: '5rem 1rem', textAlign: 'center' },
  ctaTitle: { fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '0.75rem', color: 'inherit' },
  ctaSubtitle: { fontSize: '1.125rem', opacity: 0.9, color: 'inherit' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { backgroundColor: 'var(--surface)', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)' },
  close: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' },
};
