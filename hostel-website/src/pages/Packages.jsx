import { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import InquiryForm from '../components/InquiryForm';
import { api } from '../services/api';

const FALLBACK = [
  { _id: '1', title: 'Budget Dorm', price: 800, category: 'dorm', description: 'Perfect for budget-conscious travelers', inclusions: ['Bed in shared room', 'Shared bathroom', 'WiFi', 'Common area access'] },
  { _id: '2', title: 'Private Room', price: 2500, category: 'private', description: 'Ideal for couples or small groups', inclusions: ['Private room', 'Attached bathroom', 'WiFi', 'Daily cleaning'] },
  { _id: '3', title: 'Deluxe Suite', price: 5000, category: 'deluxe', description: 'Premium comfort and amenities', inclusions: ['Premium room', 'Luxury bathroom', 'WiFi', 'Room service', 'City view'] },
];

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPackages()
      .then(data => setPackages(data.packages?.length ? data.packages : FALLBACK))
      .catch(() => setPackages(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Our Packages</h1>
        <p style={s.subtitle}>Choose the perfect room for your stay</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          {loading ? (
            <p style={{ textAlign: 'center', color: '#6b7280' }}>Loading packages...</p>
          ) : (
            <div style={s.grid}>
              {packages.map(pkg => (
                <Card key={pkg._id} title={pkg.title} image={pkg.images?.[0]} description={pkg.description}>
                  <div style={s.price}>₨ {pkg.price.toLocaleString()} / night</div>
                  <div style={s.inclusions}>
                    {(pkg.inclusions || []).map((item, i) => (
                      <div key={i} style={s.inclusion}>✓ {item}</div>
                    ))}
                  </div>
                  <Button fullWidth onClick={() => setSelected(pkg)} style={{ marginTop: '1rem' }}>
                    Book Now
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <button style={s.close} onClick={() => setSelected(null)}>✕</button>
            <h2>Booking — {selected.title}</h2>
            <p style={s.modalPrice}>₨ {selected.price.toLocaleString()} per night</p>
            <InquiryForm onSuccess={() => setSelected(null)} />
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
  price: { fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)', margin: '1rem 0' },
  inclusions: { display: 'flex', flexDirection: 'column', gap: '0.5rem', margin: '0.5rem 0' },
  inclusion: { fontSize: '0.875rem', color: 'var(--text-muted)' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { backgroundColor: 'var(--surface)', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)' },
  close: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' },
  modalPrice: { fontSize: '1.25rem', fontWeight: '600', color: 'var(--primary)', marginBottom: '1rem' },
};
