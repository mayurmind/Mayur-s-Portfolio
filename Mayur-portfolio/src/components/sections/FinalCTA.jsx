import React from 'react';
import ScrollReveal from '../animations/ScrollReveal';
import './FinalCTA.css';

export default function FinalCTA() {
  return (
    <section className="final-cta section-py-lg">
      <div className="container final-cta__inner">
        <ScrollReveal>
          <div className="final-cta__badge">
            <span className="pulse-dot" />
            <span className="t-label-caps">3 slots remaining this month</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <h2 className="t-display-lg final-cta__headline">
            Not just a website,<br />
            <span className="final-cta__accent">real business results</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.16}>
          <a
            href="https://calendly.com/mdra923/30min"
            target="_blank"
            rel="noreferrer"
            className="btn btn-round final-cta__btn"
          >
            <span className="t-headline-md">Book a Free Call</span>
            <div className="btn-icon-circle final-cta__circle">
              <span className="icon" style={{ color: 'var(--primary-cta)' }}>north_east</span>
            </div>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
