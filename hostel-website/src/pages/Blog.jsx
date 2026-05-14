import Card from '../components/Card';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'Top 10 Things to Do in Islamabad',
      excerpt: 'Discover the best attractions and activities in Islamabad for travelers.',
      image: 'https://via.placeholder.com/300x200?text=Islamabad',
      category: 'Travel Guide',
      date: '2024-05-10',
    },
    {
      id: 2,
      title: 'Budget Travel Tips for Hostels',
      excerpt: 'Learn how to save money while traveling and make the most of your hostel stay.',
      image: 'https://via.placeholder.com/300x200?text=Budget',
      category: 'Travel Tips',
      date: '2024-05-08',
    },
    {
      id: 3,
      title: 'Meeting Other Travelers: A Guide',
      excerpt: 'Tips and tricks for making friends and having unforgettable experiences at hostels.',
      image: 'https://via.placeholder.com/300x200?text=Friends',
      category: 'Community',
      date: '2024-05-05',
    },
    {
      id: 4,
      title: 'Local Food You Must Try',
      excerpt: 'Explore the authentic cuisine of Islamabad and nearby regions.',
      image: 'https://via.placeholder.com/300x200?text=Food',
      category: 'Food & Culture',
      date: '2024-04-30',
    },
    {
      id: 5,
      title: 'Packing Tips for Backpackers',
      excerpt: 'Essential items to pack for a comfortable and hassle-free hostel experience.',
      image: 'https://via.placeholder.com/300x200?text=Packing',
      category: 'Travel Tips',
      date: '2024-04-25',
    },
    {
      id: 6,
      title: 'Day Trips from Islamabad',
      excerpt: 'Exciting day trip options for exploring the region beyond the city.',
      image: 'https://via.placeholder.com/300x200?text=DayTrip',
      category: 'Travel Guide',
      date: '2024-04-20',
    },
  ];

  const categories = ['All', ...new Set(posts.map(p => p.category))];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div>
      <section style={styles.hero}>
        <h1 style={styles.title}>Travel Blog</h1>
        <p style={styles.subtitle}>Stories, tips, and insights from the road</p>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.categories}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  ...styles.categoryBtn,
                  backgroundColor: activeCategory === cat ? '#2563eb' : '#e5e7eb',
                  color: activeCategory === cat ? 'white' : '#1f2937',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={styles.grid}>
            {filteredPosts.map(post => (
              <Card 
                key={post.id}
                title={post.title}
                description={post.excerpt}
                image={post.image}
              >
                <div style={styles.postMeta}>
                  <span style={styles.category}>{post.category}</span>
                  <span style={styles.date}>
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <button 
                  style={styles.readMore}
                  onClick={() => window.location.href = `/blog/${post.id}`}
                >
                  Read More →
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
  },
  title: {
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.125rem',
    opacity: 0.95,
  },
  section: {
    padding: '4rem 1rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  categories: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
    marginBottom: '2rem',
    justifyContent: 'center',
  },
  categoryBtn: {
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  postMeta: {
    display: 'flex',
    gap: '1rem',
    margin: '1rem 0',
    fontSize: '0.875rem',
  },
  category: {
    backgroundColor: '#fef3c7',
    color: '#a16207',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontWeight: '600',
  },
  date: {
    color: '#6b7280',
  },
  readMore: {
    background: 'none',
    border: 'none',
    color: '#2563eb',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.875rem',
    marginTop: '0.5rem',
  },
};
