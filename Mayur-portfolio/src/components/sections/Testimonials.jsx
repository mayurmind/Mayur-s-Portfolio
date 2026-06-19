import React from 'react';
import ScrollReveal from '../animations/ScrollReveal';
import './Testimonials.css';

const TESTIMONIALS = [
  { name: 'David Ford',    rating: 5, text: '"Robin did a great job of communicating and also completing the task. Happy A+"' },
  { name: 'Tamara',        rating: 5, text: '"I had a great experience working with Robin. He is very efficient in solving complex website issues."' },
  { name: 'Mattel Ener',   rating: 5, text: '"Followed the brief to the exact specification and the results were outstanding!"' },
  { name: 'Jon Smith',     rating: 5, text: '"Robin is one of the best Website Developers I know for WordPress (with Elementor Page Builder)."' },
  { name: 'Benny',         rating: 5, text: '"Robin and I have worked together on many projects. He truly understands his craft."' },
  { name: 'Betty Sun',     rating: 5, text: '"He is very professional in web building and also Elementor usage. He is the right person."' },
  { name: 'Leoal',         rating: 5, text: '"Good work. Quick response. Fast Delivery. This is all about Robin_ahmed. Best wishes."' },
  { name: 'Dafseo',        rating: 5, text: '"Great work! He is really talented. You can give him any design you want and he\'ll make it."' },
  { name: 'Hichammossa',   rating: 5, text: '"I often work with Robin and always recommend. Fast and accurate, he can do anything."' },
];

function Stars({ count = 5 }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="icon icon-filled star">star</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials section-py" id="testimonials">
      <div className="container">
        <ScrollReveal className="testimonials__header">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: 16 }}>
            <span className="icon icon-filled">format_quote</span>
            <span className="t-label-caps">Testimonials</span>
          </div>
          <h2 className="t-display-lg testimonials__title">Trusted by Clients Worldwide</h2>
        </ScrollReveal>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.name + i} delay={i * 0.07}>
              <div className="testimonial-card card">
                <div className="testimonial-card__quote-icon icon icon-filled">format_quote</div>
                <Stars count={t.rating} />
                <p className="testimonial-card__text t-body-lg">{t.text}</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar t-body-md">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="t-label-caps testimonial-card__name">{t.name}</p>
                    <p className="t-body-md testimonial-card__role">Verified Client</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
