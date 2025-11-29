export default function Navbar() {
    return (
      <nav style={{
        position: 'sticky',
        top: 0,
        backgroundColor: '#2E7D32',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: 'white', fontSize: '1.8rem', margin: 0 }}>
          🛒 Fresh Daily Groceries
        </h1>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Home', 'About', 'Products', 'Gallery', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: '1.1rem',
              fontWeight: '500'
            }}>
              {item}
            </a>
          ))}
        </div>
      </nav>
    );
  }