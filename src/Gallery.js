export default function Gallery() {
    const images = [
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600',
      'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600',
      'https://images.unsplash.com/photo-1518843875459-f738682238a6?w=600'
    ];
  
    return (
      <section id="gallery" style={{
        padding: '4rem 2rem',
        backgroundColor: '#fff'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#2E7D32'
        }}>
          Fresh Products Gallery
        </h2>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {images.map((url, index) => (
            <div key={index} style={{
              height: '300px',
              backgroundImage: `url(${url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          ))}
        </div>
      </section>
    );
  }