import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ShaderCanvas from '../animations/ShaderCanvas';
import './Hero.css';

const PORTRAIT = 'https://lh3.googleusercontent.com/aida/AP1WRLv88Lbl7e_Zj1oy3OELBjY0uJviUy3xTcknc_hNlkkuDmKovUxBSq5Id2WZ0ZwXKiTW-xCk67Mckk_vk2dFVl_M1dUmfBiTY2wCYt57FMGCXyN1thy_9u3q32ihiGRgtKBosbattbeRd0Z3dsFt6wUp94sHQYuFZ088bYHEOpVYiCCrbqoElEtQVjnUq6T936pRhyiIt973eHUw-Lg_qcK5EDWuy-CtQ1EA9G9gGhvj7bMY4aQ_lzxfMgs';

const AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background elements */}
      <div className="hero__shader">
        <ShaderCanvas className="hero__canvas" />
      </div>
      <div className="hero__glow-orb" />

      {/* Giant Middle Text Layer (Z-INDEX 1) */}
      <div className="hero__name-container">
        <span className="hero__hi-label">Hi, I am</span>
        <h1 className="hero__giant-name">Robin Ahmed</h1>
      </div>

      {/* Main Foreground Layer (Z-INDEX 2) */}
      <div className="hero__foreground container">
        {/* Center Portrait */}
        <div className="hero__portrait-container">
          <motion.img
            src={PORTRAIT}
            alt="Robin Ahmed"
            className="hero__portrait-img"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Bottom Left Content */}
        <div className="hero__bottom-left">
          <div className="hero__trust-badge">
            <span className="hero__trust-badge-star">✦</span>
            <span>Trusted by 200+ clients</span>
          </div>
          <h2 className="hero__tagline-text">
            Websites that turn<br />visitors into clients
          </h2>
          <Link to="/contact" className="hero__btn-start">
            Start a Project
            <span className="hero__btn-arrow icon">north_east</span>
          </Link>
        </div>

        {/* Bottom Right Card */}
        <div className="hero__bottom-right">
          <div className="hero__rating-card">
            <div className="hero__rating-card-header">
              <div className="hero__avatar-stack">
                {AVATARS.map((url, i) => (
                  <img key={i} src={url} alt="Client" className="hero__stack-avatar" />
                ))}
              </div>
              <Link to="/contact" className="hero__card-action-btn">
                <span className="icon">north_east</span>
              </Link>
            </div>
            <p className="hero__rating-text">
              99.6% of my clients are satisfied — be one of them today.
            </p>
            <div className="hero__rating-badges">
              <span className="hero__rating-badge">Free Consultation</span>
              <span className="hero__rating-badge">24h response</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
