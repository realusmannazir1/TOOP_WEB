import { useState, useEffect } from 'react';
import { api } from '../services/api';

const FALLBACK = [
  { _id: '1', question: 'What is your cancellation policy?', answer: 'We offer free cancellation up to 48 hours before check-in. Cancellations within 48 hours may incur a charge.', category: 'Booking' },
  { _id: '2', question: 'What time is check-in and check-out?', answer: 'Standard check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.', category: 'Check-in/Out' },
  { _id: '3', question: 'Do you provide WiFi?', answer: 'Yes, all rooms include complimentary high-speed WiFi. WiFi is also available in common areas.', category: 'Amenities' },
  { _id: '4', question: 'Is breakfast included?', answer: 'Breakfast is not included in the room rate but is available for purchase at our on-site cafe.', category: 'Food' },
  { _id: '5', question: 'Do you accept groups?', answer: 'Yes! We offer group discounts for bookings of 5+ rooms. Contact us for special group rates.', category: 'Groups' },
  { _id: '6', question: 'Is there a kitchen available?', answer: 'Yes, our common kitchen is available for guest use. We provide cooking utensils and equipment.', category: 'Amenities' },
];

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFAQs()
      .then(data => setFaqs(data.faqs?.length ? data.faqs : FALLBACK))
      .catch(() => setFaqs(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(faqs.map(f => f.category).filter(Boolean))];
  const filtered = activeCategory === 'All' ? faqs : faqs.filter(f => f.category === activeCategory);

  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Frequently Asked Questions</h1>
        <p style={s.subtitle}>Find answers to common questions</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          {loading ? (
            <p style={{ textAlign: 'center', color: '#6b7280' }}>Loading FAQs...</p>
          ) : (
            <>
              <div style={s.categories}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    style={{ ...s.catBtn, backgroundColor: activeCategory === cat ? '#2563eb' : '#e5e7eb', color: activeCategory === cat ? 'white' : '#1f2937' }}>
                    {cat}
                  </button>
                ))}
              </div>
              <div style={s.list}>
                {filtered.map(faq => (
                  <div key={faq._id} style={s.item}>
                    <button style={s.question} onClick={() => setOpenId(openId === faq._id ? null : faq._id)}>
                      <span>{faq.question}</span>
                      <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{openId === faq._id ? '−' : '+'}</span>
                    </button>
                    {openId === faq._id && <div style={s.answer}>{faq.answer}</div>}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section style={s.cta}>
        <div style={s.container}>
          <h2>Didn't find your answer?</h2>
          <p style={{ opacity: 0.9, marginBottom: '1rem' }}>Contact us on WhatsApp for more information</p>
          <button onClick={() => window.open('https://wa.me/923159451744?text=Hi!%20I%20have%20a%20question', '_blank')} style={s.waBtn}>
            💬 WhatsApp Us
          </button>
        </div>
      </section>
    </div>
  );
}

const s = {
  hero: { background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  title: { fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', marginBottom: '0.5rem' },
  subtitle: { fontSize: '1.125rem', opacity: 0.95 },
  section: { padding: '4rem 1rem', backgroundColor: 'var(--bg)' },
  container: { maxWidth: '800px', margin: '0 auto' },
  categories: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem', justifyContent: 'center' },
  catBtn: { padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s' },
  list: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  item: { backgroundColor: 'var(--surface)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' },
  question: { width: '100%', padding: '1.5rem', border: 'none', background: 'var(--surface)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1rem', fontWeight: '600', color: 'var(--text)', textAlign: 'left' },
  answer: { padding: '1.5rem', backgroundColor: 'var(--surface-alt)', borderTop: '1px solid var(--border)', color: 'var(--text-muted)', lineHeight: '1.6' },
  cta: { background: 'linear-gradient(135deg, var(--cta-from) 0%, var(--cta-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  waBtn: { background: 'var(--secondary)', color: 'white', padding: '0.75rem 2rem', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', fontSize: '1rem' },
};
