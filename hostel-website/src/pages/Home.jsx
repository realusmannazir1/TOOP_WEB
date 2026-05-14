import { useState } from 'react';
import Card from '../components/Card';
import InquiryForm from '../components/InquiryForm';
import Button from '../components/Button';

export default function Home() {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to HostelHub</h1>
          <p style={styles.heroSubtitle}>Find your perfect hostel experience. Comfortable stays, unforgettable memories.</p>
          <div style={styles.heroButtons}>
            <Button size="lg" onClick={() => setShowInquiry(true)}>Get Started</Button>
            <Button size="lg" variant="secondary" onClick={() => window.location.href = '/packages'}>
              Explore Packages
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Why Choose HostelHub?</h2>
          <div style={styles.grid}>
            <Card
              icon="🛏️"
              title="Comfortable Stays"
              description="Clean, well-maintained rooms with modern amenities for your comfort."
            />
            <Card
              icon="💰"
              title="Best Prices"
              description="Affordable rates with transparent pricing and no hidden charges."
            />
            <Card
              icon="🌍"
              title="Prime Locations"
              description="Located in the heart of the city, close to all major attractions."
            />
            <Card
              icon="👥"
              title="Community"
              description="Meet travelers from around the world and make lasting friendships."
            />
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Featured Packages</h2>
          <div style={styles.grid}>
            <Card
              title="Budget Dorm"
              description="Shared room experience, perfect for budget travelers"
              image="https://via.placeholder.com/300x200?text=Dorm+Room"
            >
              <p style={styles.price}>₨ 800 / night</p>
              <Button fullWidth onClick={() => window.location.href = '/packages/1'}>View Details</Button>
            </Card>
            <Card
              title="Private Room"
              description="Private room with attached bathroom for couples or small groups"
              image="https://via.placeholder.com/300x200?text=Private+Room"
            >
              <p style={styles.price}>₨ 2,500 / night</p>
              <Button fullWidth onClick={() => window.location.href = '/packages/2'}>View Details</Button>
            </Card>
            <Card
              title="Deluxe Suite"
              description="Premium room with premium amenities and city view"
              image="https://via.placeholder.com/300x200?text=Deluxe+Suite"
            >
              <p style={styles.price}>₨ 5,000 / night</p>
              <Button fullWidth onClick={() => window.location.href = '/packages/3'}>View Details</Button>
            </Card>
          </div>
          <div style={styles.centerButton}>
            <Button size="lg" onClick={() => window.location.href = '/packages'}>View All Packages</Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>What Our Guests Say</h2>
          <div style={styles.grid}>
            <div style={styles.testimonial}>
              <p style={styles.testimonialText}>"Amazing stay! Clean rooms, friendly staff, and great location. Highly recommended!"</p>
              <p style={styles.testimonialAuthor}>- Ahmed Hassan</p>
            </div>
            <div style={styles.testimonial}>
              <p style={styles.testimonialText}>"Best value for money in the city. Will definitely come back on my next visit."</p>
              <p style={styles.testimonialAuthor}>- Sarah Khan</p>
            </div>
            <div style={styles.testimonial}>
              <p style={styles.testimonialText}>"Perfect for solo travelers. Great atmosphere and perfect place to meet other travelers."</p>
              <p style={styles.testimonialAuthor}>- John Smith</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Ready to Book Your Stay?</h2>
          <p style={styles.ctaSubtitle}>Get in touch with us today. Our team is ready to help you find the perfect room.</p>
          <Button 
            size="lg" 
            onClick={() => setShowInquiry(true)}
            style={{ backgroundColor: 'white', color: '#2563eb', marginTop: '1rem' }}
          >
            Send Inquiry
          </Button>
        </div>
      </section>

      {/* Inquiry Modal */}
      {showInquiry && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <button style={styles.closeBtn} onClick={() => setShowInquiry(false)}>✕</button>
            <h2>Send an Inquiry</h2>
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
    padding: '6rem 1rem',
    textAlign: 'center',
    minHeight: '500px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 6vw, 4rem)',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  heroSubtitle: {
    fontSize: 'clamp(1rem, 3vw, 1.5rem)',
    marginBottom: '2rem',
    opacity: 0.95,
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  section: {
    padding: '4rem 1rem',
    backgroundColor: 'white',
  },
  sectionAlt: {
    padding: '4rem 1rem',
    backgroundColor: '#f9fafb',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
    fontWeight: '700',
    marginBottom: '3rem',
    textAlign: 'center',
    color: '#1f2937',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#2563eb',
    margin: '1rem 0',
  },
  centerButton: {
    textAlign: 'center',
    marginTop: '2rem',
  },
  testimonial: {
    backgroundColor: '#f9fafb',
    padding: '2rem',
    borderRadius: '8px',
    borderLeft: '4px solid #2563eb',
  },
  testimonialText: {
    fontSize: '1rem',
    fontStyle: 'italic',
    color: '#4b5563',
    marginBottom: '1rem',
  },
  testimonialAuthor: {
    fontWeight: '600',
    color: '#1f2937',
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
    marginBottom: '1rem',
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
