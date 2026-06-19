import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './NavDrawer.css';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:   { opacity: 0, transition: { duration: 0.3 } },
};

const drawerVariants = {
  hidden:  { x: '100%' },
  visible: { x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit:    { x: '100%', transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } },
};

const PREVIEW_IMAGES = {
  Home: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&h=800&q=80',
  About: 'https://lh3.googleusercontent.com/aida/AP1WRLv88Lbl7e_Zj1oy3OELBjY0uJviUy3xTcknc_hNlkkuDmKovUxBSq5Id2WZ0ZwXKiTW-xCk67Mckk_vk2dFVl_M1dUmfBiTY2wCYt57FMGCXyN1thy_9u3q32ihiGRgtKBosbattbeRd0Z3dsFt6wUp94sHQYuFZ088bYHEOpVYiCCrbqoElEtQVjnUq6T936pRhyiIt973eHUw-Lg_qcK5EDWuy-CtQ1EA9G9gGhvj7bMY4aQ_lzxfMgs',
  Works: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&h=800&q=80',
  Services: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=800&q=80',
  Testimonials: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=800&q=80'
};

export default function NavDrawer({ open, onClose }) {
  const navigate = useNavigate();
  const [hoveredLink, setHoveredLink] = useState('Home');

  function handleLink(href) {
    onClose();
    if (href.startsWith('/#')) {
      navigate('/');
      setTimeout(() => {
        const id = href.replace('/#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(href);
    }
  }

  const navItems = [
    { label: 'Home',         href: '/' },
    { label: 'About',        href: '/#about' },
    { label: 'Works',        href: '/works' },
    { label: 'Services',     href: '/services' },
    { label: 'Testimonials', href: '/#testimonials' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          <motion.aside
            className="nav-drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Left Side: Preview Image Panel */}
            <div className="nav-drawer__preview">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredLink}
                  className="nav-drawer__preview-image"
                  style={{ backgroundImage: `url(${PREVIEW_IMAGES[hoveredLink] || PREVIEW_IMAGES.Home})` }}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
              <div className="nav-drawer__preview-overlay" />
            </div>

            {/* Right Side: Menu Links Panel */}
            <div className="nav-drawer__panel">
              {/* Header Close button */}
              <div className="nav-drawer__header">
                <button className="nav-drawer__close" onClick={onClose} aria-label="Close menu">
                  <span className="nav-drawer__close-text">Close</span>
                  <div className="nav-drawer__close-circle">
                    <span className="icon">close</span>
                  </div>
                </button>
              </div>

              {/* Discover Links */}
              <div className="nav-drawer__content">
                <span className="nav-drawer__section-title">Discover</span>
                <nav className="nav-drawer__nav">
                  {navItems.map(({ label, href }) => (
                    <button
                      key={label}
                      className="nav-drawer__link"
                      onMouseEnter={() => setHoveredLink(label)}
                      onClick={() => handleLink(href)}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Contact Me details */}
              <div className="nav-drawer__contact">
                <span className="nav-drawer__section-title">Contact Me</span>
                <div className="nav-drawer__contact-info">
                  <a href="mailto:robinwebmonster@gmail.com" className="nav-drawer__email">
                    robinwebmonster@gmail.com
                  </a>
                  <span className="nav-drawer__contact-sep">|</span>
                  <a href="tel:+8801991810814" className="nav-drawer__phone">
                    +880 199 181 0814
                  </a>
                </div>
              </div>

              {/* Footer CTAs */}
              <div className="nav-drawer__footer">
                <div className="nav-drawer__booking">
                  <span className="nav-drawer__slots">
                    <span className="nav-drawer__bell">🔔</span> 2 slots remaining this month
                  </span>
                  <Link to="/contact" onClick={onClose} className="nav-drawer__btn-book">
                    Book a 30min Free Call
                    <span className="nav-drawer__btn-arrow icon">north_east</span>
                  </Link>
                </div>

                <div className="nav-drawer__socials-section">
                  <span className="nav-drawer__section-title">Stay Connected</span>
                  <div className="nav-drawer__socials">
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="nav-drawer__social-link">
                      LinkedIn <span className="icon social-arrow">north_east</span>
                    </a>
                    <a href="https://behance.net" target="_blank" rel="noreferrer" className="nav-drawer__social-link">
                      Behance <span className="icon social-arrow">north_east</span>
                    </a>
                    <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="nav-drawer__social-link">
                      Dribbble <span className="icon social-arrow">north_east</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
