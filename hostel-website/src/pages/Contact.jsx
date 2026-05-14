import InquiryForm from '../components/InquiryForm';

const info = [
  { icon: '📞', title: 'Phone', lines: ['+92 300 1234567', '+92 51 1234567'] },
  { icon: '✉️', title: 'Email', lines: ['info@hostelhub.com', 'bookings@hostelhub.com'] },
  { icon: '📍', title: 'Address', lines: ['HostelHub Hostel', 'Islamabad, Pakistan'] },
  { icon: '⏰', title: 'Hours', lines: ['Mon – Fri: 9 AM – 9 PM', 'Sat – Sun: 10 AM – 8 PM'] },
];

export default function Contact() {
  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Contact Us</h1>
        <p style={s.subtitle}>We'd love to hear from you</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          <div style={s.infoGrid}>
            {info.map((item) => (
              <div key={item.title} style={s.infoCard}>
                <div style={s.infoIcon}>{item.icon}</div>
                <h3 style={s.infoTitle}>{item.title}</h3>
                {item.lines.map((line) => <p key={line} style={s.infoText}>{line}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={s.formSection}>
        <div style={s.container}>
          <div style={s.formWrapper}>
            <h2 style={{ marginBottom: '0.5rem' }}>Send us a Message</h2>
            <p style={{ marginBottom: '1.5rem' }}>Fill out the form and we'll get back to you as soon as possible.</p>
            <InquiryForm />
          </div>
        </div>
      </section>

      <section style={s.mapSection}>
        <div style={s.container}>
          <h2 style={s.mapTitle}>Find Us</h2>
          <div style={s.mapPlaceholder}>
            <span>📍 Islamabad, Pakistan — Map integration coming soon</span>
          </div>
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
  container: { maxWidth: '1200px', margin: '0 auto' },
  infoGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' },
  infoCard: { backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow)' },
  infoIcon: { fontSize: '2rem', marginBottom: '0.75rem' },
  infoTitle: { fontWeight: '700', color: 'var(--text)', marginBottom: '0.75rem' },
  infoText: { color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' },
  formSection: { padding: '4rem 1rem', backgroundColor: 'var(--surface-alt)' },
  formWrapper: { maxWidth: '600px', margin: '0 auto' },
  mapSection: { padding: '4rem 1rem', backgroundColor: 'var(--bg)' },
  mapTitle: { fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '700', marginBottom: '2rem', textAlign: 'center' },
  mapPlaceholder: { width: '100%', height: '300px', backgroundColor: 'var(--surface)', border: '2px dashed var(--border)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '1rem' },
};
