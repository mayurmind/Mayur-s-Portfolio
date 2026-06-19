import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../animations/ScrollReveal';
import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      {/* 1. Statistics Marquee */}
      <div className="about__marquee">
        <div className="about__marquee-track">
          {Array(4).fill([
            "6 YEARS OF EXPERIENCE",
            "299+ DELIVERIES",
            "99% POSITIVE REVIEWS"
          ]).flat().map((text, i) => (
            <span key={i} className="about__marquee-item">
              {text} <span className="about__marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="about__container container">
        {/* 2. Main About Grid */}
        <div className="about__grid">
          {/* Left col: Label + line */}
          <ScrollReveal className="about__label-col">
            <span className="about__label-star">✦</span>
            <span className="about__label-text">About Me</span>
            <span className="about__label-line" />
          </ScrollReveal>

          {/* Right col: Bio Text + Button */}
          <div className="about__content">
            <ScrollReveal>
              <h2 className="about__bio">
                Hey there, I'm Robin Ahmed — a web developer and UI/UX designer. I bridge the gap between aesthetic brilliance and technical precision. I don't just build sites that look expensive; I build systems <span className="about__bio-dimmed">designed to scale your business and dominate your niche.</span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={0.15}>
              <Link to="/contact" className="about__btn-start">
                Start a Project
                <span className="about__btn-arrow icon">north_east</span>
              </Link>
            </ScrollReveal>
          </div>
        </div>

        {/* 3. Brand Logos Row */}
        <ScrollReveal delay={0.2} className="about__brands">
          <div className="about__brands-grid">
            {/* Rogue */}
            <div className="brand-logo">
              <span className="brand-logo__rogue">rogue</span>
            </div>
            {/* CD.PET */}
            <div className="brand-logo">
              <span className="brand-logo__cdpet">CD.PET</span>
            </div>
            {/* zrpath */}
            <div className="brand-logo">
              <span className="brand-logo__zrpath">zrpath</span>
            </div>
            {/* Nō-Dōz */}
            <div className="brand-logo">
              <span className="brand-logo__nodoz">Nō-Dōz</span>
            </div>
            {/* earclear */}
            <div className="brand-logo">
              <span className="brand-logo__earclear">earclear</span>
            </div>
            {/* Oster */}
            <div className="brand-logo">
              <span className="brand-logo__oster">Oster</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
