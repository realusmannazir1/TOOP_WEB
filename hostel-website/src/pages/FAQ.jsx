import { useState } from 'react';

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'What is your cancellation policy?',
      answer: 'We offer free cancellation up to 48 hours before check-in. Cancellations within 48 hours may incur a charge.',
      category: 'Booking',
    },
    {
      id: 2,
      question: 'What time is check-in and check-out?',
      answer: 'Standard check-in is at 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.',
      category: 'Check-in/Out',
    },
    {
      id: 3,
      question: 'Do you provide WiFi?',
      answer: 'Yes, all rooms include complimentary high-speed WiFi. WiFi is also available in common areas.',
      category: 'Amenities',
    },
    {
      id: 4,
      question: 'Is breakfast included?',
      answer: 'Breakfast is not included in the room rate but is available for purchase at our on-site cafe.',
      category: 'Food',
    },
    {
      id: 5,
      question: 'Do you accept groups?',
      answer: 'Yes! We offer group discounts for bookings of 5+ rooms. Contact us for special group rates.',
      category: 'Groups',
    },
    {
      id: 6,
      question: 'Is there a kitchen available?',
      answer: 'Yes, our common kitchen is available for guest use. We provide cooking utensils and equipment.',
      category: 'Amenities',
    },
  ];

  const categories = ['All', ...new Set(faqs.map(f => f.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFAQs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  return (
    <div>
      <section style={styles.hero}>
        <h1 style={styles.title}>Frequently Asked Questions</h1>
        <p style={styles.subtitle}>Find answers to common questions</p>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.categories}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  ...styles.categoryBtn,
                  backgroundColor: activeCategory === cat ? '#2563eb' : '#e5e7eb',
                  color: activeCategory === cat ? 'white' : '#1f2937',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={styles.faqList}>
            {filteredFAQs.map(faq => (
              <div key={faq.id} style={styles.faqItem}>
                <button
                  style={styles.faqQuestion}
                  onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                >
                  <span>{faq.question}</span>
                  <span style={{ fontSize: '1.5rem' }}>
                    {openFAQ === faq.id ? '−' : '+'}
                  </span>
                </button>
                {openFAQ === faq.id && (
                  <div style={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <h2>Didn't find your answer?</h2>
          <p>Contact us on WhatsApp for more information</p>
          <button 
            onClick={() => window.open('https://wa.me/923001234567?text=Hi!%20I%20have%20a%20question', '_blank')}
            style={styles.whatsappBtn}
          >
            💬 WhatsApp Us
          </button>
        </div>
      </section>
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
    maxWidth: '800px',
    margin: '0 auto',
  },
  categories: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
    marginBottom: '2rem',
    justifyContent: 'center',
  },
  categoryBtn: {
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  faqList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  faqItem: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  faqQuestion: {
    width: '100%',
    padding: '1.5rem',
    border: 'none',
    background: 'white',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1f2937',
    transition: 'background 0.2s',
  },
  faqAnswer: {
    padding: '1.5rem',
    backgroundColor: '#f9fafb',
    borderTop: '1px solid #e5e7eb',
    color: '#4b5563',
    lineHeight: '1.6',
  },
  ctaSection: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
  },
  whatsappBtn: {
    background: 'white',
    color: '#10b981',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    border: 'none',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '1rem',
    marginTop: '1rem',
  },
};
