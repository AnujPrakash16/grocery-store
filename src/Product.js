export default function Product() {
    const categories = [
      { name: 'Fresh Vegetables', icon: '🥕', items: 'Daily fresh vegetables', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800' },
      { name: 'Fresh Fruits', icon: '🍎', items: 'Seasonal fruits', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800' },
      { name: 'Dairy Products', icon: '🥛', items: 'Milk, curd, paneer', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=800' },
      { name: 'Packaged Foods', icon: '📦', items: 'Rice, dal, flour', image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=800' },
      { name: 'Snacks & Beverages', icon: '🍪', items: 'Chips, biscuits, drinks', image: 'https://images.unsplash.com/photo-1523294587484-bae6cc870010?w=800' },
      { name: 'Household Items', icon: '🧹', items: 'Cleaning supplies', image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=800' }
    ];
  
    return (
      <section id="products" style={{
        padding: '4rem 2rem',
        backgroundColor: '#f5f5f5',
        minHeight: '100vh'
      }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          textAlign: 'center', 
          marginBottom: '3rem',
          color: '#2E7D32'
        }}>
          What We Offer
        </h2>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {categories.map((cat, index) => (
            <div key={index} style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${cat.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              padding: '3rem 2rem',
              borderRadius: '15px',
              color: 'white',
              minHeight: '250px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
                {cat.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                {cat.name}
              </h3>
              <p>{cat.items}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  