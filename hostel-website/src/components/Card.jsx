export default function Card({ title, description, image, icon, children, onClick }) {
  return (
    <div style={styles.card} onClick={onClick}>
      {image && <img src={image} alt={title} style={styles.image} />}
      {icon && <div style={styles.icon}>{icon}</div>}
      <div style={styles.content}>
        {title && <h3 style={styles.title}>{title}</h3>}
        {description && <p style={styles.description}>{description}</p>}
        {children}
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  icon: {
    fontSize: '2.5rem',
    padding: '1rem',
    textAlign: 'center',
  },
  content: {
    padding: '1.5rem',
  },
  title: {
    marginBottom: '0.5rem',
    color: '#1f2937',
    fontSize: '1.125rem',
    fontWeight: '600',
  },
  description: {
    color: '#6b7280',
    fontSize: '0.875rem',
    lineHeight: '1.5',
  },
};
