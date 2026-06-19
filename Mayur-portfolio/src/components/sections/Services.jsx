import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScrollReveal from '../animations/ScrollReveal';
import './Services.css';

const SERVICES = [
  {
    num: '01',
    title: 'Web Design',
    desc: 'Psychology-driven layouts that capture attention and guide the user\'s journey. Focus on UX and aesthetics that convert.',
    icon: 'palette',
    tags: ['Discovery', 'Wireframing', 'UI Design', 'Prototyping'],
    link: '/services',
  },
  {
    num: '02',
    title: 'Web Development',
    desc: 'Clean, scalable code optimized for lightning-fast speeds and search engine dominance. WordPress & React expertise.',
    icon: 'code',
    tags: ['Plan', 'Build', 'Test', 'Launch', 'Support'],
    link: '/services',
  },
  {
    num: '03',
    title: 'Landing Page',
    desc: 'High-stakes conversion funnels built to maximize your ad spend and lead generation. We build machines that print results.',
    icon: 'ads_click',
    tags: ['Conversion Focus', 'Strong CTA', 'Mobile Optimised'],
    link: '/services',
  },
  {
    num: '04',
    title: 'Ecommerce Store',
    desc: 'High-converting WooCommerce stores engineered for secure transactions and seamless business scaling.',
    icon: 'shopping_cart',
    tags: ['Optimized Checkout', 'Secure Payments', 'First UX'],
    link: '/services',
  },
];

function ServiceCard({ service, index }) {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
  }

  function handleMouseLeave() {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
    }
  }

  return (
    <ScrollReveal delay={index * 0.1}>
      <div
        ref={cardRef}
        className="service-card card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="service-card__top">
          <span className="service-card__num t-display-lg">{service.num}</span>
          <div className="service-card__icon-wrap">
            <span className="icon">{service.icon}</span>
          </div>
        </div>
        <h3 className="service-card__title t-headline-md">{service.title}</h3>
        <p className="service-card__desc t-body-md">{service.desc}</p>
        <div className="service-card__tags">
          {service.tags.map(t => (
            <span key={t} className="tag service-tag">{t}</span>
          ))}
        </div>
        <Link to={service.link} className="service-card__cta">
          <span className="t-label-caps">Learn More</span>
          <div className="service-card__arrow">
            <span className="icon">arrow_outward</span>
          </div>
        </Link>
      </div>
    </ScrollReveal>
  );
}

export default function Services() {
  return (
    <section className="services section-py" id="services">
      <div className="container">
        <div className="services__header">
          <ScrollReveal>
            <div className="section-label" style={{ marginBottom: 16 }}>
              <span className="icon icon-filled">bolt</span>
              <span className="t-label-caps">My Services</span>
            </div>
          </ScrollReveal>
          <div className="services__header-flex">
            <ScrollReveal delay={0.05}>
              <h2 className="t-display-lg services__title">How I Help You Grow</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="t-body-lg services__sub">
                Everything you need to build a high-performing website.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.num} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
