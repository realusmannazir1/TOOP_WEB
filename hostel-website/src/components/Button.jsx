export default function Button({ children, variant = 'primary', size = 'md', fullWidth = false, ...props }) {
  const styles = {
    button: {
      padding: size === 'sm' ? '0.5rem 1rem' : size === 'lg' ? '1rem 2rem' : '0.75rem 1.5rem',
      fontSize: size === 'sm' ? '0.875rem' : size === 'lg' ? '1.125rem' : '1rem',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.2s',
      width: fullWidth ? '100%' : 'auto',
      backgroundColor: variant === 'primary' ? '#2563eb' : variant === 'secondary' ? '#10b981' : '#6b7280',
      color: 'white',
    },
  };

  return (
    <button style={styles.button} {...props}>
      {children}
    </button>
  );
}
