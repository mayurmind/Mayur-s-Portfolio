import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Services from '../components/sections/Services';
import ScrollReveal from '../components/animations/ScrollReveal';
import ShaderCanvas from '../components/animations/ShaderCanvas';
import './ServicesPage.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, transition: { duration: 0.3 } },
};

const PROCESS = [
  { step: '01', title: 'Discovery Call',   desc: '30-minute deep dive into your goals, audience, and vision.' },
  { step: '02', title: 'Strategy & Plan',  desc: 'I map out the architecture, design direction, and timeline.' },
  { step: '03', title: 'Design & Build',   desc: 'Iterative design and development with regular check-ins.' },
  { step: '04', title: 'Launch & Support', desc: 'Zero-stress deployment and ongoing support packages.' },
];

export default function ServicesPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* Hero */}
      <section className="sp-hero">
        <div className="sp-hero__shader">
          <ShaderCanvas />
        </div>
        <div className="container sp-hero__inner">
          <ScrollReveal>
            <div className="section-label" style={{ marginBottom: 16 }}>
              <span className="icon icon-filled">bolt</span>
              <span className="t-label-caps">My Expertise</span>
            </div>
            <h1 className="t-display-xl sp-hero__title">
              How I Help <span style={{ color: 'var(--primary-cnt)' }}>You Grow</span>
            </h1>
            <p className="t-body-lg sp-hero__sub">
              Everything you need to build a high-performing website. I bridge the gap between
              aesthetic brilliance and technical precision to create systems that dominate your niche.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services grid */}
      <Services />

      {/* Process */}
      <section className="sp-process section-py container">
        <ScrollReveal className="sp-process__header">
          <div className="section-label" style={{ marginBottom: 16 }}>
            <span className="icon icon-filled">route</span>
            <span className="t-label-caps">My Process</span>
          </div>
          <h2 className="t-display-lg sp-process__title">From Idea to Launch</h2>
        </ScrollReveal>

        <div className="sp-process__steps">
          {PROCESS.map((p, i) => (
            <ScrollReveal key={p.step} delay={i * 0.1} className="sp-process__step">
              <span className="sp-process__num t-display-lg">{p.step}</span>
              <div className="sp-process__step-connector" />
              <div className="sp-process__step-content">
                <h3 className="t-headline-md sp-process__step-title">{p.title}</h3>
                <p className="t-body-md sp-process__step-desc">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="sp-cta section-py-lg">
        <div className="container sp-cta__inner">
          <ScrollReveal>
            <h2 className="t-display-lg sp-cta__title">
              Ready to start <br />
              <span style={{ color: 'var(--primary-cta)' }}>your project?</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} className="sp-cta__actions">
            <Link to="/contact" className="btn btn-primary sp-cta__btn">
              Start a Project
              <span className="icon" style={{ color: '#fff' }}>arrow_forward</span>
            </Link>
            <div className="sp-cta__slots">
              <span className="pulse-dot" />
              <div>
                <p className="t-label-caps" style={{ color: 'var(--primary)' }}>3 slots remaining</p>
                <p className="t-body-md" style={{ color: 'var(--on-surface-var)' }}>Book your free consultation today.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
