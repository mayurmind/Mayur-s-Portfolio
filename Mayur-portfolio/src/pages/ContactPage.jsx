import React from 'react';
import { motion } from 'framer-motion';
import Contact from '../components/sections/Contact';
import Testimonials from '../components/sections/Testimonials';
import ScrollReveal from '../components/animations/ScrollReveal';
import './ContactPage.css';

const PORTRAIT = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbhqq3NBGoGK0mRPuaJTcctFj085joY6CuCSaBJaDPDDcEoS5aikE4LZT5MoRVMHC4FKSct8_HVoEUkeejQX0C3e_gTH2by9k5LWlWdsJ45M4wO8OGvIS8aP_DbPFK98D5HfIo3Vk1xpMmdzm166eatH4ntyKeE2Ru0m6qC2hSuMnXcWL-ku-MEOwTbR_N9vBuQ3blL3juGs3U4-tRe9dggLgTmwdWRd9yzCzUy18OO4EUQgyOW2imQF-RnJsNMe4YYYwJoJaHI-8Z';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, transition: { duration: 0.3 } },
};

export default function ContactPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* About hero */}
      <section className="cp-about section-py container">
        <div className="cp-about__grid">
          {/* Portrait */}
          <ScrollReveal className="cp-about__img-wrap">
            <div className="cp-about__glow" />
            <div className="cp-about__img-border">
              <img src={PORTRAIT} alt="Robin Ahmed" className="cp-about__img" />
            </div>
          </ScrollReveal>

          {/* Bio */}
          <div className="cp-about__content">
            <ScrollReveal>
              <div className="section-label" style={{ marginBottom: 16 }}>
                <span className="pulse-dot" />
                <span className="t-label-caps">About Me</span>
              </div>
              <h2 className="t-headline-lg cp-about__title">
                Hey there, I'm Robin Ahmed — a web developer and UI/UX designer.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <p className="t-body-lg cp-about__bio">
                I bridge the gap between aesthetic brilliance and technical precision. I don't just
                build sites that look expensive; I build systems designed to scale your business and
                dominate your niche.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="cp-about__stats">
              <div className="cp-about__stat">
                <span className="t-display-lg cp-about__stat-num">6+</span>
                <span className="t-label-caps cp-about__stat-label">Years Experience</span>
              </div>
              <div className="cp-about__stat">
                <span className="t-display-lg cp-about__stat-num">299+</span>
                <span className="t-label-caps cp-about__stat-label">Deliveries</span>
              </div>
              <div className="cp-about__stat">
                <span className="t-display-lg cp-about__stat-num">200+</span>
                <span className="t-label-caps cp-about__stat-label">Happy Clients</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Contact form */}
      <Contact />
    </motion.div>
  );
}
