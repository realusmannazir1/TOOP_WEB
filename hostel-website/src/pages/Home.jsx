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
          <h1 style={s.heroTitle}>Welcome to HostelHub</h1>
          <p style={s.heroSubtitle}>Find your perfect hostel experience. Comfortable stays, unforgettable memories.</p>
          <div style={s.heroButtons}>
            <Button size="lg" onClick={() => setShowInquiry(true)}>Get Started</Button>
            <Link to="/packages">
              <Button size="lg" variant="secondary">Explore Packages</Button>
            </Link>
          </div>
        </div>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>Why Choose HostelHub?</h2>
          <div style={s.grid}>
            <Card icon="🛏️" title="Comfortable Stays" description="Clean, well-maintained rooms with modern amenities for your comfort." />
            <Card icon="💰" title="Best Prices" description="Affordable rates with transparent pricing and no hidden charges." />
            <Card icon="🌍" title="Prime Locations" description="Located in the heart of the city, close to all major attractions." />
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
            <Card title="Deluxe Suite" description="Premium room with premium amenities and city view">
              <p style={s.price}>₨ 5,000 / night</p>
              <Link to="/packages"><Button fullWidth>View Details</Button></Link>
            </Card>
          </div>
          <div style={s.center}>
            <Link to="/packages"><Button size="lg">View All Packages</Button></Link>
          </div>
        </div>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <h2 style={s.sectionTitle}>What Our Guests Say</h2>
          <div style={s.grid}>
            {testimonials.slice(0, 3).map(t => (
              <div key={t._id} style={s.testimonial}>
                <p style={s.quote}>"{t.quote}"</p>
                <p style={s.author}>— {t.customerName}</p>
                <div style={s.stars}>{'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={s.cta}>
        <div style={s.container}>
          <h2 style={s.ctaTitle}>Ready to Book Your Stay?</h2>
          <p style={s.ctaSubtitle}>Get in touch with us today. Our team is ready to help you find the perfect room.</p>
          <Button size="lg" onClick={() => setShowInquiry(true)} style={{ backgroundColor: 'white', color: '#2563eb', marginTop: '1rem' }}>
            Send Inquiry
          </Button>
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
  hero: { background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-to) 100%)', color: 'var(--text-inverse)', padding: '6rem 1rem', textAlign: 'center', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  heroContent: { maxWidth: '800px', margin: '0 auto' },
  heroTitle: { fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: '700', marginBottom: '1rem', color: 'inherit' },
  heroSubtitle: { fontSize: 'clamp(1rem, 3vw, 1.5rem)', marginBottom: '2rem', opacity: 0.9, color: 'inherit' },
  heroButtons: { display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' },
  section: { padding: '4rem 1rem', backgroundColor: 'var(--surface)' },
  sectionAlt: { padding: '4rem 1rem', backgroundColor: 'var(--surface-alt)' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: '700', marginBottom: '3rem', textAlign: 'center', color: 'var(--text)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2rem' },
  price: { fontSize: '1.5rem', fontWeight: '700', color: '#2563eb', margin: '1rem 0' },
  center: { textAlign: 'center', marginTop: '2rem' },
  testimonial: { backgroundColor: 'var(--surface-alt)', padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--primary)', border: '1px solid var(--border)' },
  quote: { fontSize: '1rem', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '1rem' },
  author: { fontWeight: '600', color: 'var(--text)', marginBottom: '0.5rem' },
  stars: { color: '#f59e0b', fontSize: '1.125rem' },
  cta: { background: 'linear-gradient(135deg, var(--cta-from) 0%, var(--cta-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  ctaTitle: { fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', marginBottom: '1rem', color: 'inherit' },
  ctaSubtitle: { fontSize: '1.125rem', opacity: 0.9, color: 'inherit' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { backgroundColor: 'var(--surface)', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)' },
  close: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' },
};
