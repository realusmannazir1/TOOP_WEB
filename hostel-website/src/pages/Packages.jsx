import Card from '../components/Card';
import Button from '../components/Button';
import { useState } from 'react';
import InquiryForm from '../components/InquiryForm';

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const packages = [
    {
      id: 1,
      title: 'Budget Dorm',
      price: 800,
      image: 'https://via.placeholder.com/300x200?text=Dorm',
      inclusions: ['Bed in shared room', 'Shared bathroom', 'WiFi', 'Common area access'],
      description: 'Perfect for budget-conscious travelers',
    },
    {
      id: 2,
      title: 'Private Room',
      price: 2500,
      image: 'https://via.placeholder.com/300x200?text=Private',
      inclusions: ['Private room', 'Attached bathroom', 'WiFi', 'Daily cleaning'],
      description: 'Ideal for couples or small groups',
    },
    {
      id: 3,
      title: 'Deluxe Suite',
      price: 5000,
      image: 'https://via.placeholder.com/300x200?text=Deluxe',
      inclusions: ['Premium room', 'Luxury bathroom', 'WiFi', 'Room service', 'City view'],
      description: 'Premium comfort and amenities',
    },
  ];

  return (
    <div>
      <section style={styles.hero}>
        <h1 style={styles.title}>Our Packages</h1>
        <p style={styles.subtitle}>Choose the perfect room for your stay</p>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            {packages.map(pkg => (
              <Card key={pkg.id} title={pkg.title} image={pkg.image} description={pkg.description}>
                <div style={styles.price}>₨ {pkg.price.toLocaleString()} / night</div>
                <div style={styles.inclusions}>
                  {pkg.inclusions.map((item, idx) => (
                    <div key={idx} style={styles.inclusion}>✓ {item}</div>
                  ))}
                </div>
                <Button 
                  fullWidth 
                  onClick={() => setSelectedPackage(pkg)}
                  style={{ marginTop: '1rem' }}
                >
                  Book Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {selectedPackage && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <button style={styles.closeBtn} onClick={() => setSelectedPackage(null)}>✕</button>
            <h2>Booking - {selectedPackage.title}</h2>
            <p style={styles.modalPrice}>₨ {selectedPackage.price.toLocaleString()} per night</p>
            <InquiryForm onSuccess={() => setSelectedPackage(null)} />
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
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#2563eb',
    margin: '1rem 0',
  },
  inclusions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    margin: '1rem 0',
  },
  inclusion: {
    fontSize: '0.875rem',
    color: '#4b5563',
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
  modalPrice: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: '1rem',
  },
};
