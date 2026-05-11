import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>News Pro</strong>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--muted)' }}>Delivering headlines with a modern dashboard experience.</p>
        </div>
        <div className="footer-nav">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <div className="social-icons" aria-label="Social links">
            <a className="social-icon" href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <span aria-hidden="true">𝕏</span>
            </a>
            <a className="social-icon" href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <span aria-hidden="true">in</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
