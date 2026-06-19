import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Works, { PROJECTS } from '../components/sections/Works';
import ScrollReveal from '../components/animations/ScrollReveal';
import ShaderCanvas from '../components/animations/ShaderCanvas';
import FinalCTA from '../components/sections/FinalCTA';
import './WorksPage.css';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, transition: { duration: 0.3 } },
};

export default function WorksPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* Hero */}
      <section className="works-page-hero">
        <div className="works-page-hero__shader">
          <ShaderCanvas />
        </div>
        <div className="container works-page-hero__inner">
          <div>
            <ScrollReveal>
              <div className="section-label" style={{ marginBottom: 16 }}>
                <span className="icon icon-filled">rocket_launch</span>
                <span className="t-label-caps">Some Recent Projects</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <h1 className="t-display-xl works-page-hero__title">
                Selected Work That <span style={{ color: 'var(--primary-cnt)' }}>Delivers</span> Results
              </h1>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.1} className="works-page-hero__right">
            <p className="t-body-lg" style={{ color: 'var(--on-surface-var)', maxWidth: 320 }}>
              I strive to pay attention to the smallest details to ensure every pixel serves a business purpose.
            </p>
            <div className="contact__slots" style={{ marginTop: 16 }}>
              <span className="pulse-dot" />
              <span className="t-label-caps">3 Slots Remaining This Month</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Full Grid */}
      <section className="section-py container">
        <div className="works__grid">
          {PROJECTS.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.1}>
              <motion.div
                className="project-card card-glass"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <div className="project-card__img-wrap">
                  <img src={p.img} alt={p.title} className="project-card__img" loading="lazy" />
                  <div className="project-card__overlay">
                    <a href={p.href} className="btn btn-primary" style={{ fontSize: '12px', padding: '12px 24px' }}>
                      View Project <span className="icon" style={{ color: '#fff' }}>north_east</span>
                    </a>
                  </div>
                  <span className="tag tag-filled project-card__cat">{p.category}</span>
                </div>
                <div className="project-card__body">
                  <div className="project-card__tags">
                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <h3 className="project-card__title t-headline-md">{p.title}</h3>
                  <p className="project-card__desc t-body-md">{p.desc}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="works-page-cta section-py-lg container">
        <ScrollReveal>
          <div className="card works-page-cta__card">
            <h2 className="t-display-lg works-page-cta__title">
              Ready to turn <span style={{ color: 'var(--primary-cta)', fontStyle: 'italic' }}>visitors</span> into clients?
            </h2>
            <a
              href="https://calendly.com/mdra923/30min"
              target="_blank"
              rel="noreferrer"
              className="btn btn-round"
            >
              <span className="t-headline-md">Book a Free Call</span>
              <div className="btn-icon-circle">
                <span className="icon" style={{ color: 'var(--primary-cta)' }}>arrow_outward</span>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </section>
    </motion.div>
  );
}
