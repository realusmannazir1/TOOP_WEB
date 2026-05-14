import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

const FALLBACK_POSTS = [
  { _id: '1', title: 'Top 10 Things to Do in Islamabad', excerpt: 'Discover the best attractions and activities in Islamabad for travelers.', category: 'Travel Guide', publishedAt: '2024-05-10' },
  { _id: '2', title: 'Budget Travel Tips for Hostels', excerpt: 'Learn how to save money while traveling and make the most of your hostel stay.', category: 'Travel Tips', publishedAt: '2024-05-08' },
  { _id: '3', title: 'Meeting Other Travelers: A Guide', excerpt: 'Tips for making friends and having unforgettable experiences at hostels.', category: 'Community', publishedAt: '2024-05-05' },
  { _id: '4', title: 'Local Food You Must Try', excerpt: 'Explore the authentic cuisine of Islamabad and nearby regions.', category: 'Food & Culture', publishedAt: '2024-04-30' },
  { _id: '5', title: 'Packing Tips for Backpackers', excerpt: 'Essential items to pack for a comfortable and hassle-free hostel experience.', category: 'Travel Tips', publishedAt: '2024-04-25' },
  { _id: '6', title: 'Day Trips from Islamabad', excerpt: 'Exciting day trip options for exploring the region beyond the city.', category: 'Travel Guide', publishedAt: '2024-04-20' },
];

function readTime(text = '') {
  const words = text.split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogPosts()
      .then(data => setPosts(data.posts?.length ? data.posts : FALLBACK_POSTS))
      .catch(() => setPosts(FALLBACK_POSTS))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(posts.map(p => p.category).filter(Boolean))];
  const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);

  return (
    <div>
      <section style={s.hero}>
        <h1 style={s.title}>Travel Blog</h1>
        <p style={s.subtitle}>Stories, tips, and insights from the road</p>
      </section>

      <section style={s.section}>
        <div style={s.container}>
          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>Loading posts...</p>
          ) : (
            <>
              <div style={s.categories}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setActiveCategory(cat)}
                    style={{ ...s.catBtn, ...(activeCategory === cat ? s.catActive : {}) }}>
                    {cat}
                  </button>
                ))}
              </div>
              <div style={s.grid}>
                {filtered.map(post => (
                  <Card key={post._id} title={post.title} description={post.excerpt} image={post.image}>
                    <div style={s.meta}>
                      {post.category && <span style={s.badge}>{post.category}</span>}
                      <span style={s.metaText}>📅 {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span style={s.metaText}>⏱ {readTime(post.excerpt)}</span>
                    </div>
                    <button style={s.readMore} onClick={() => window.location.href = `/blog/${post._id}`}>
                      Read More →
                    </button>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

const s = {
  hero: { background: 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-to) 100%)', color: 'var(--text-inverse)', padding: '4rem 1rem', textAlign: 'center' },
  title: { fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', marginBottom: '0.5rem' },
  subtitle: { fontSize: '1.125rem', opacity: 0.95 },
  section: { padding: '4rem 1rem', backgroundColor: 'var(--bg)' },
  container: { maxWidth: '1200px', margin: '0 auto' },
  categories: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem', justifyContent: 'center' },
  catBtn: { padding: '0.5rem 1.25rem', borderRadius: '999px', border: '1px solid var(--border)', cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem', backgroundColor: 'var(--surface)', color: 'var(--text-muted)', transition: 'all 0.2s' },
  catActive: { backgroundColor: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' },
  meta: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1rem 0 0.5rem', fontSize: '0.8rem', alignItems: 'center' },
  badge: { backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: '700' },
  metaText: { color: 'var(--text-muted)' },
  readMore: { background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: '700', fontSize: '0.875rem', padding: 0 },
};
