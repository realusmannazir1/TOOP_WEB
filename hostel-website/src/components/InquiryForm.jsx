import { useState } from 'react';
import Button from './Button';
import { api } from '../services/api';

export default function InquiryForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'accommodation',
    message: '',
    agreeTerms: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      setError('Please agree to be contacted via WhatsApp');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await api.submitInquiry({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        message: formData.message,
      });
      setSuccess(true);
      const msg = encodeURIComponent(
        `Hi! I'm ${formData.name}. I'm interested in ${formData.service}. Phone: ${formData.phone}`
      );
      window.open(`https://wa.me/923159451744?text=${msg}`, '_blank');
      setFormData({ name: '', phone: '', email: '', service: 'accommodation', message: '', agreeTerms: false });
      setTimeout(() => { setSuccess(false); onSuccess?.(); }, 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={s.form}>
      {success && <div style={s.success}>✓ Inquiry submitted! Opening WhatsApp...</div>}
      {error && <div style={s.errorBox}>{error}</div>}

      <div style={s.group}>
        <label style={s.label}>Name *</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange}
          placeholder="Your name" required style={s.input} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Phone / WhatsApp *</label>
        <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
          placeholder="+92 300 1234567" required style={s.input} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange}
          placeholder="your@email.com" style={s.input} />
      </div>

      <div style={s.group}>
        <label style={s.label}>Service / Package</label>
        <select name="service" value={formData.service} onChange={handleChange} style={s.input}>
          <option value="accommodation">Accommodation</option>
          <option value="tour">Tour Package</option>
          <option value="event">Event Hosting</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div style={s.group}>
        <label style={s.label}>Message</label>
        <textarea name="message" value={formData.message} onChange={handleChange}
          placeholder="Tell us more about your needs..." rows="4"
          style={{ ...s.input, fontFamily: 'inherit', resize: 'vertical' }} />
      </div>

      <div style={s.checkbox}>
        <input type="checkbox" id="terms" name="agreeTerms"
          checked={formData.agreeTerms} onChange={handleChange} required />
        <label htmlFor="terms">I agree to be contacted via WhatsApp</label>
      </div>

      <Button type="submit" fullWidth disabled={loading}>
        {loading ? 'Sending...' : 'Submit Inquiry'}
      </Button>
    </form>
  );
}

const s = {
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  group: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { fontWeight: '600', color: 'var(--text)', fontSize: '0.875rem' },
  input: { padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '1rem', width: '100%', boxSizing: 'border-box', backgroundColor: 'var(--surface)', color: 'var(--text)' },
  checkbox: { display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' },
  success: { backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '1rem', borderRadius: '8px', textAlign: 'center', fontWeight: '600' },
  errorBox: { backgroundColor: '#fee2e2', color: '#991b1b', padding: '1rem', borderRadius: '8px', textAlign: 'center' },
};
