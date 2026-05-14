import InquiryForm from '../components/InquiryForm';

export default function Contact() {
  return (
    <div>
      <section style={styles.hero}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle}>We'd love to hear from you</p>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.grid}>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>📞 Phone</h3>
              <p>+92 300 1234567</p>
              <p>+92 51 1234567</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>✉️ Email</h3>
              <p>info@hostelhub.com</p>
              <p>bookings@hostelhub.com</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>📍 Address</h3>
              <p>HostelHub Hostel</p>
              <p>Islamabad, Pakistan</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>⏰ Hours</h3>
              <p>Mon - Fri: 9 AM - 9 PM</p>
              <p>Sat - Sun: 10 AM - 8 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.formSection}>
        <div style={styles.container}>
          <div style={styles.formWrapper}>
            <div>
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>
            <InquiryForm />
          </div>
        </div>
      </section>

      <section style={styles.mapSection}>
        <div style={styles.container}>
          <h2 style={styles.mapTitle}>Find us on the Map</h2>
          <div style={styles.mapPlaceholder}>
            <p>Map will be displayed here (integrate Google Maps API)</p>
          </div>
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
    backgroundColor: 'white',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  infoCard: {
    backgroundColor: '#f9fafb',
    padding: '2rem',
    borderRadius: '8px',
    textAlign: 'center',
  },
  infoTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: '1rem',
  },
  formSection: {
    padding: '4rem 1rem',
    backgroundColor: '#f9fafb',
  },
  formWrapper: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  mapSection: {
    padding: '4rem 1rem',
  },
  mapTitle: {
    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
    fontWeight: '700',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  mapPlaceholder: {
    width: '100%',
    height: '400px',
    backgroundColor: '#e5e7eb',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6b7280',
    fontSize: '1.125rem',
  },
};
