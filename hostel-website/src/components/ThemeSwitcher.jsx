import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div style={s.wrapper}>
      <button style={s.trigger} onClick={() => setOpen(o => !o)} title="Change Theme">
        🎨
      </button>

      {open && (
        <>
          <div style={s.backdrop} onClick={() => setOpen(false)} />
          <div style={s.panel}>
            <p style={s.panelTitle}>Choose Theme</p>
            <div style={s.grid}>
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setOpen(false); }}
                  style={{
                    ...s.themeBtn,
                    outline: theme === t.id ? '2px solid var(--primary)' : '2px solid transparent',
                  }}
                  title={t.label}
                >
                  <div style={s.swatches}>
                    {t.preview.map((c, i) => (
                      <div key={i} style={{ ...s.swatch, backgroundColor: c }} />
                    ))}
                  </div>
                  <span style={s.themeName}>{t.icon} {t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const s = {
  wrapper: { position: 'relative', zIndex: 200 },
  trigger: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    boxShadow: 'var(--shadow-md)',
  },
  backdrop: { position: 'fixed', inset: 0, zIndex: 199 },
  panel: {
    position: 'absolute',
    top: '48px',
    right: 0,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '1rem',
    width: '260px',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 200,
  },
  panelTitle: {
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--text-muted)',
    marginBottom: '0.75rem',
  },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' },
  themeBtn: {
    background: 'var(--bg)',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textAlign: 'left',
  },
  swatches: { display: 'flex', gap: '3px', marginBottom: '0.4rem' },
  swatch: { width: '18px', height: '18px', borderRadius: '4px', flex: 1 },
  themeName: { fontSize: '0.75rem', fontWeight: '600', color: 'var(--text)', display: 'block' },
};
