export default function About() {
    return (
      <section id="about" style={{
        padding: '4rem 2rem',
        backgroundColor: '#fff',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#2E7D32' }}>
          About Our Store
        </h2>
        <p style={{ 
          fontSize: '1.2rem', 
          maxWidth: '800px', 
          margin: '0 auto',
          lineHeight: '1.8',
          color: '#333'
        }}>
          For over 10 years, Fresh Daily Groceries has been serving the local community
          with the freshest produce and everyday essentials. We source directly from
          local farmers and trusted suppliers to ensure quality and freshness in every
          product. Your satisfaction is our priority.
        </p>
      </section>
    );
  }
  