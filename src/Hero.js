export default function Hero() {
    return (
      <section id="home" style={{
        minHeight: '90vh',
        background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600) center/cover',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', fontWeight: '700' }}>
          Fresh Groceries, Daily
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', maxWidth: '600px' }}>
          Your neighborhood grocery store with fresh vegetables, fruits, and daily essentials
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="https://wa.me/919876543210?text=Hi, I want to order" style={{
            padding: '1rem 2.5rem',
            backgroundColor: '#25D366',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>📱</span> Order on WhatsApp
          </a>
          <a href="#contact" style={{
            padding: '1rem 2.5rem',
            backgroundColor: 'transparent',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            border: '2px solid white'
          }}>
            Visit Store
          </a>
        </div>
      </section>
    );
  }