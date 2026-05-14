export default function Button({ children, variant = 'primary', size = 'md', fullWidth = false, ...props }) {
  const bg = variant === 'primary' ? 'var(--primary)' : variant === 'secondary' ? 'var(--secondary)' : 'var(--surface-alt)';
  const color = variant === 'ghost' ? 'var(--text)' : 'white';

  const style = {
    padding: size === 'sm' ? '0.5rem 1rem' : size === 'lg' ? '0.875rem 2rem' : '0.7rem 1.5rem',
    fontSize: size === 'sm' ? '0.8rem' : size === 'lg' ? '1rem' : '0.9rem',
    borderRadius: 'var(--radius)',
    border: variant === 'ghost' ? '1px solid var(--border)' : 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s',
    width: fullWidth ? '100%' : 'auto',
    backgroundColor: bg,
    color,
    letterSpacing: '0.01em',
    ...props.style,
  };

  return (
    <button style={style} {...props}>
      {children}
    </button>
  );
}
