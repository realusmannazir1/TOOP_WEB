import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.container}>
        <div style={s.grid}>
          <div>
            <h4 style={s.heading}>🏨 HostelHub</h4>
            <p style={s.text}>Your trusted hostel booking platform offering comfortable stays and unforgettable experiences.</p>
          </div>
          <div>
            <h4 style={s.heading}>Quick Links</h4>
            <ul style={s.list}>
              <li><Link to="/" style={s.link}>Home</Link></li>
              <li><Link to="/packages" style={s.link}>Packages</Link></li>
              <li><Link to="/services" style={s.link}>Services</Link></li>
              <li><Link to="/faq" style={s.link}>FAQ</Link></li>
              <li><Link to="/blog" style={s.link}>Blog</Link></li>
              <li><Link to="/contact" style={s.link}>Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={s.heading}>Contact</h4>
            <p style={s.text}>📞 +92 300 1234567</p>
            <p style={s.text}>✉️ info@hostelhub.com</p>
            <p style={s.text}>📍 Islamabad, Pakistan</p>
          </div>
          <div>
            <h4 style={s.heading}>Connect</h4>
            <a href="https://wa.me/923159451744" target="_blank" rel="noopener noreferrer" style={s.waBtn}>
              💬 WhatsApp Us
            </a>
          </div>
        </div>
        <div style={s.divider} />
        <div style={s.bottom}>
          <p style={{ ...s.text, margin: 0 }}>© {new Date().getFullYear()} HostelHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

const s = {
  footer: { backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', color: 'var(--text)', padding: '3rem 1rem 1.5rem' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '2rem' },
  heading: { color: 'var(--text)', marginBottom: '1rem', fontSize: '1rem', fontWeight: '700' },
  text: { color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' },
  list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  link: { color: 'var(--text-muted)', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s' },
  waBtn: { display: 'inline-block', backgroundColor: 'var(--secondary)', color: 'white', padding: '0.625rem 1.25rem', borderRadius: '8px', fontWeight: '600', fontSize: '0.875rem', textDecoration: 'none' },
  divider: { height: '1px', backgroundColor: 'var(--border)', margin: '1.5rem 0' },
  bottom: { textAlign: 'center' },
};
