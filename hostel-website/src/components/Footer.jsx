export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.grid}>
          <div>
            <h4>About Us</h4>
            <p>Your trusted hostel booking platform offering comfortable stays and unforgettable experiences.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul style={styles.links}>
              <li><a href="/">Home</a></li>
              <li><a href="/packages">Packages</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>📞 +92 300 1234567</p>
            <p>✉️ info@hostelhub.com</p>
            <p>📍 Islamabad, Pakistan</p>
          </div>
          <div>
            <h4>Follow Us</h4>
            <div style={styles.socials}>
              <a href="#facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="#instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#twitter" target="_blank" rel="noopener noreferrer">Twitter</a>
            </div>
          </div>
        </div>
        <div style={styles.divider}></div>
        <div style={styles.bottom}>
          <p>&copy; {currentYear} HostelHub. All rights reserved.</p>
          <div style={styles.bottomLinks}>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#1f2937',
    color: '#f3f4f6',
    padding: '3rem 1rem 1rem',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem',
  },
  links: {
    listStyle: 'none',
    paddingLeft: 0,
  },
  socials: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  divider: {
    height: '1px',
    backgroundColor: '#4b5563',
    margin: '2rem 0',
  },
  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  bottomLinks: {
    display: 'flex',
    gap: '1.5rem',
  },
};

Footer.defaultProps = {
  links: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ],
};
