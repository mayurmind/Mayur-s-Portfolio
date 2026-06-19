import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__glow-orb" />

      <div className="footer__container container">
        <div className="footer__grid">
          {/* Left Column: Business outcomes & booking */}
          <div className="footer__left">
            <h2 className="footer__headline">
              Not just a website,<br />real business results
            </h2>
            <div className="footer__slots">
              <span className="footer__bell">🔔</span> 2 slots remaining this month
            </div>
            <Link to="/contact" className="footer__btn-call">
              Book a Free Call
              <span className="footer__btn-arrow icon">north_east</span>
            </Link>
          </div>

          {/* Middle Column: Quick Links */}
          <div className="footer__column">
            <h3 className="footer__title">Quick Links</h3>
            <nav className="footer__nav">
              <a href="#home" className="footer__link">Home</a>
              <a href="#about" className="footer__link">About</a>
              <a href="#works" className="footer__link">Works</a>
              <a href="#services" className="footer__link">Services</a>
              <a href="#testimonials" className="footer__link">Testimonials</a>
            </nav>
          </div>

          {/* Right Column: Contact System */}
          <div className="footer__column">
            <h3 className="footer__title">Contact System</h3>
            <div className="footer__contact-list">
              <a href="tel:+8801991810814" className="footer__contact-item">
                <span className="footer__contact-circle">
                  <svg viewBox="0 0 24 24" className="footer__svg-icon" fill="currentColor">
                    <path d="M12.012 2c-5.506 0-9.98 4.47-9.98 9.974 0 1.944.56 3.755 1.523 5.289l-1.55 4.743 4.887-1.463c1.47.886 3.187 1.405 5.12 1.405 5.506 0 9.98-4.47 9.98-9.974S17.518 2 12.012 2zm4.673 14.18c-.244.688-1.226 1.253-1.82 1.309-.526.047-1.21.083-3.486-.86-2.91-1.204-4.791-4.173-4.936-4.368-.145-.195-1.183-1.571-1.183-2.997 0-1.425.75-2.126.993-2.378.243-.252.65-.373.893-.373.163 0 .325.008.468.016.147.008.342-.047.537.423.2.483.682 1.66.74 1.78.056.12.096.26.015.423-.08.163-.162.284-.284.423-.122.14-.244.268-.365.415-.122.146-.252.3-.105.553.146.252.65.1.813 1.22 1.073.952.923 1.572 1.26 2.5 1.58.26.252.4.39.553.553.154.163.342.163.537-.04.2-.204.813-.944 1.03-1.27.21-.325.423-.268.706-.163.284.105 1.796.846 2.106.993.31.147.52.22.593.342.073.12.073.7-.17 1.393z"/>
                  </svg>
                </span>
                <span className="footer__contact-text">+8801991810814</span>
              </a>
              <a href="https://t.me/RobinAhmedDeveloper" target="_blank" rel="noreferrer" className="footer__contact-item">
                <span className="footer__contact-circle">
                  <svg viewBox="0 0 24 24" className="footer__svg-icon" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-1-.65-.35-1 .22-1.62.15-.15 2.72-2.5 2.77-2.7.01-.03.01-.15-.06-.21-.07-.06-.18-.04-.25-.03-.1.02-1.72 1.1-4.87 3.23-.46.32-.88.48-1.25.47-.41-.01-1.2-.23-1.78-.42-.72-.23-1.29-.36-1.24-.76.03-.2.31-.4.85-.61 3.32-1.44 5.53-2.4 6.64-2.88 3.16-1.36 3.82-1.6 4.25-1.6.09 0 .3.02.43.13.11.09.14.22.16.31-.01.07 0 .14-.01.21z"/>
                  </svg>
                </span>
                <span className="footer__contact-text">Robin Ahmed's Telegram</span>
              </a>
              <a href="mailto:robinwebmonster@gmail.com" className="footer__contact-item">
                <span className="footer__contact-circle footer__contact-circle--at">
                  @
                </span>
                <span className="footer__contact-text">robinwebmonster@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Watermark & Footer Bottom Row */}
        <div className="footer__bottom-section">
          {/* Massive background watermark */}
          <div className="footer__watermark">ROBINSWEB</div>

          {/* Overlaid Footer Metadata */}
          <div className="footer__bottom-row">
            {/* Social Links on left */}
            <div className="footer__socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer__social-circle">
                in
              </a>
              <a href="https://behance.net" target="_blank" rel="noreferrer" className="footer__social-circle">
                be
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="footer__social-circle">
                dr
              </a>
            </div>

            {/* Copyright in middle/right */}
            <span className="footer__copyright">
              ©2026. ROBINSWEB - All rights reserved
            </span>
          </div>
        </div>
      </div>

      {/* Back to top FAB at bottom-right of viewport/footer */}
      <button className="footer__fab-top" onClick={handleScrollToTop} aria-label="Scroll back to top">
        <span className="icon">north</span>
      </button>
    </footer>
  );
}
