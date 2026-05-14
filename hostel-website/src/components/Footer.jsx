import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={s.footer}>
      <div style={s.container}>
        <div style={s.grid}>
          <div>
            <h4 style={s.brand}>🏨 HostelHub</h4>
            <p style={s.text}>Your trusted hostel in Islamabad. Comfortable stays, unbeatable prices, and a community of travelers.</p>
            <a href="https://wa.me/923159451744" target="_blank" rel="noopener noreferrer" style={s.waBtn}>
              💬 WhatsApp Us
            </a>
          </div>

          <div>
            <h4 style={s.heading}>Quick Links</h4>
            <ul style={s.list}>
              {[['/', 'Home'], ['/packages', 'Packages'], ['/services', 'Services'], ['/faq', 'FAQ'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}><Link to={to} style={s.link}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={s.heading}>Contact</h4>
            <p style={s.text}>📞 +92 300 1234567</p>
            <p style={s.text}>✉️ info@hostelhub.com</p>
            <p style={s.text}>📍 Islamabad, Pakistan</p>
            <p style={s.text}>⏰ Mon–Fri: 9 AM – 9 PM</p>
          </div>

          <div>
            <h4 style={s.heading}>Room Types</h4>
            <ul style={s.list}>
              {['Budget Dorm', 'Private Room', 'Deluxe Suite', 'Family Suite'].map(room => (
                <li key={room}><Link to="/packages" style={s.link}>{room}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div style={s.divider} />

        <div style={s.bottom}>
          <p style={s.copy}>© {year} HostelHub. All rights reserved.</p>
          <p style={s.copy}>Made with ❤️ in Islamabad, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}

const s = {
  footer: { backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', color: 'var(--text)', padding: '3.5rem 1rem 1.5rem' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2rem' },
  brand: { color: 'var(--primary)', marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: '800' },
  heading: { color: 'var(--text)', marginBottom: '1rem', fontSize: '0.875rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' },
  text: { color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' },
  list: { listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  link: { color: 'var(--text-muted)', fontSize: '0.875rem', textDecoration: 'none', transition: 'color 0.2s' },
  waBtn: { display: 'inline-block', marginTop: '1rem', backgroundColor: '#25d366', color: 'white', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: '600', fontSize: '0.875rem', textDecoration: 'none' },
  divider: { height: '1px', backgroundColor: 'var(--border)', margin: '1.5rem 0' },
  bottom: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' },
  copy: { color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 },
};
