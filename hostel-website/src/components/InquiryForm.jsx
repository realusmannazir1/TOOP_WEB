import { useState } from 'react';
import Button from './Button';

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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.agreeTerms) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Send WhatsApp message
      const message = encodeURIComponent(
        `Hi! I'm ${formData.name}. I'm interested in ${formData.service}. Phone: ${formData.phone}`
      );
      window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'accommodation',
        message: '',
        agreeTerms: false,
      });
      
      setTimeout(() => setSuccess(false), 3000);
      onSuccess?.();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      {success && <div style={styles.success}>✓ Inquiry submitted! Opening WhatsApp...</div>}
      
      <div style={styles.formGroup}>
        <label style={styles.label}>Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          style={styles.input}
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Phone/WhatsApp *</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+92 300 1234567"
          required
          style={styles.input}
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
          style={styles.input}
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Interested Service/Package</label>
        <select name="service" value={formData.service} onChange={handleChange} style={styles.input}>
          <option value="accommodation">Accommodation</option>
          <option value="tour">Tour Package</option>
          <option value="event">Event Hosting</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us more about your needs..."
          rows="4"
          style={{ ...styles.input, fontFamily: 'inherit' }}
        />
      </div>

      <div style={styles.checkbox}>
        <input
          type="checkbox"
          id="terms"
          name="agreeTerms"
          checked={formData.agreeTerms}
          onChange={handleChange}
          required
        />
        <label htmlFor="terms">I agree to be contacted via WhatsApp</label>
      </div>

      <Button type="submit" fullWidth disabled={loading}>
        {loading ? 'Sending...' : 'Submit Inquiry'}
      </Button>
    </form>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: '0.875rem',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'border-color 0.2s',
  },
  checkbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  success: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    padding: '1rem',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
};
