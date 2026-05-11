function Contact() {
  return (
    <section className="section">
      <div className="section-title">
        <div>
          <h2>Contact</h2>
          <p style={{ color: 'var(--muted)' }}>Reach out to News Pro</p>
        </div>
      </div>

      <div className="contact-banners">
        <div className="panel contact-banner">
          <div className="contact-label">Email</div>
          <div className="contact-value">newspro@gmail.com</div>
        </div>

        <div className="panel contact-banner">
          <div className="contact-label">Our Contact</div>
          <div className="contact-value">0793105025</div>
        </div>

        <div className="panel contact-banner">
          <div className="contact-label">Country</div>
          <div className="contact-value">Rwanda</div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

