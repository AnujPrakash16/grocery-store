export default function Contact() {
    return (
      <section id="contact" style={{
        padding: '4rem 2rem',
        backgroundColor: '#2E7D32',
        color: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
          Visit Us Today
        </h2>
        <div style={{ 
          maxWidth: '600px', 
          margin: '0 auto',
          fontSize: '1.2rem',
          lineHeight: '2'
        }}>
          <p>📍 123 Main Road, Ranchi,Jharkhand, 834001</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@freshdailygroceries.com</p>
          <p>🕐 Open Daily: 7 AM - 10 PM</p>
          <p style={{ marginTop: '2rem' }}>
            <a href="https://wa.me/919876543210?text=Hi, I want to order" style={{
              padding: '1rem 2rem',
              backgroundColor: '#25D366',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '50px',
              fontWeight: 'bold',
              display: 'inline-block'
            }}>
              Order on WhatsApp
            </a>
          </p>
        </div>
      </section>
    );
  }