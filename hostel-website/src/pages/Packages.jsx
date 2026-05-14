import { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import InquiryForm from '../components/InquiryForm';
import { api } from '../services/api';

const FALLBACK = [
  { _id: '1', title: 'Budget Dorm', price: 800, category: 'dorm', description: 'Perfect for budget-conscious travelers', inclusions: ['Bed in shared room', 'Shared bathroom', 'WiFi', 'Common area access'] },
  { _id: '2', title: 'Private Room', price: 2500, category: 'private', description: 'Ideal for couples or small groups', inclusions: ['Private room', 'Attached bathroom', 'WiFi', 'Daily cleaning'] },
  { _id: '3', title: 'Deluxe Suite', price: 5000, category: 'deluxe', description: 'Premium comfort and amenities', inclusions: ['Premium room', 'Luxury bathroom', 'WiFi', 'Room service', 'City view'] },
  { _id: '4', title: 'Family Suite', price: 7500, category: 'suite', description: 'Spacious suite for families', inclusions: ['2 bedrooms', 'Private bathroom', 'WiFi', 'Kitchen access', 'Daily cleaning'] },
];

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    api.getPackages()
      .then(data => setPackages(data.packages?.length ? data.packages : FALLBACK))
      .catch(() => setPackages(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['all', ...new Set(packages.map(p => p.category).filter(Boolean))];
  const filtered = activeCategory === 'all' ? packages : packages.filter(p => p.category === activeCategory);

  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Our Packages</h1>
        <p style={s.subtitle}>Choose the perfect room for your stay — all prices in PKR per night</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.tabs}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                style={{ ...s.tab, ...(activeCategory === cat ? s.tabActive : {}) }}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>Loading packages...</p>
          ) : (
            <div style={s.grid}>
              {filtered.map((pkg, i) => (
                <div key={pkg._id} style={s.cardWrap}>
                  {i === 1 && <div style={s.popularBadge}>⭐ Most Popular</div>}
                  <Card title={pkg.title} image={pkg.images?.[0]} description={pkg.description}>
                    <div style={s.price}>₨ {pkg.price.toLocaleString()} <span style={s.perNight}>/ night</span></div>
                    <div style={s.inclusions}>
                      {(pkg.inclusions || []).map((item, idx) => (
                        <div key={idx} style={s.inclusion}>✓ {item}</div>
                      ))}
                    </div>
                    <Button fullWidth onClick={() => setSelected(pkg)} style={{ marginTop: '1.25rem' }}>
                      Book Now
                    </Button>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <button style={s.close} onClick={() => setSelected(null)}>✕</button>
            <h2 style={{ marginBottom: '0.5rem' }}>Book — {selected.title}</h2>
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
  subtitle: { fontSize: '1.125rem', opacity: 0.9 },
  section: { padding: '4rem 1rem', backgroundColor: 'var(--bg)' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  tabs: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem', justifyContent: 'center' },
  tab: { padding: '0.5rem 1.25rem', borderRadius: '999px', border: '1px solid var(--border)', cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem', backgroundColor: 'var(--surface)', color: 'var(--text-muted)', transition: 'all 0.2s' },
  tabActive: { backgroundColor: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' },
  cardWrap: { position: 'relative' },
  popularBadge: { position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--accent)', color: '#1a1a1a', padding: '0.25rem 1rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: '700', zIndex: 1, whiteSpace: 'nowrap' },
  price: { fontSize: '1.75rem', fontWeight: '800', color: 'var(--primary)', margin: '1rem 0 0.5rem' },
  perNight: { fontSize: '0.875rem', fontWeight: '400', color: 'var(--text-muted)' },
  inclusions: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  inclusion: { fontSize: '0.875rem', color: 'var(--text-muted)' },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' },
  modal: { backgroundColor: 'var(--surface)', borderRadius: '12px', padding: '2rem', maxWidth: '500px', width: '100%', position: 'relative', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border)' },
  close: { position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text-muted)' },
  modalPrice: { fontSize: '1.125rem', fontWeight: '600', color: 'var(--primary)', marginBottom: '1.5rem' },
};
