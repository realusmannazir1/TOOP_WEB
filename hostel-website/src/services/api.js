const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  submitInquiry: (body) => request('/inquiries', { method: 'POST', body: JSON.stringify(body) }),
  getPackages: () => request('/packages'),
  getFAQs: () => request('/faqs'),
  getBlogPosts: () => request('/blog'),
  getTestimonials: () => request('/testimonials'),
};
