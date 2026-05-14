export default function Card({ title, description, image, icon, children, onClick }) {
  return (
    <div style={s.card} onClick={onClick}>
      {image && <img src={image} alt={title} style={s.image} />}
      {icon && <div style={s.icon}>{icon}</div>}
      <div style={s.content}>
        {title && <h3 style={s.title}>{title}</h3>}
        {description && <p style={s.description}>{description}</p>}
        {children}
      </div>
    </div>
  );
}

const s = {
  card: {
    backgroundColor: 'var(--surface)',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow)',
    border: '1px solid var(--border)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
  },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  icon: { fontSize: '2.5rem', padding: '1.5rem 1rem 0.5rem', textAlign: 'center' },
  content: { padding: '1.5rem' },
  title: { marginBottom: '0.5rem', color: 'var(--text)', fontSize: '1.1rem', fontWeight: '700' },
  description: { color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: '1.6', marginBottom: 0 },
};
