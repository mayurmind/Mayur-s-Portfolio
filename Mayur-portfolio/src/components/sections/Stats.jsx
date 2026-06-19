import React from 'react';
import CountUp from '../animations/CountUp';
import ScrollReveal from '../animations/ScrollReveal';
import './Stats.css';

const stats = [
  { value: 299, suffix: '+', label: 'Deliveries' },
  { value: 99,  suffix: '%', label: 'Positive Reviews' },
  { value: 6,   suffix: 'Y+', label: 'Experience' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats__inner container">
        {stats.map(({ value, suffix, label }, i) => (
          <ScrollReveal key={label} delay={i * 0.1} className="stats__item">
            <span className="stats__number t-display-lg">
              <CountUp to={value} suffix={suffix} duration={2.2} />
            </span>
            <span className="stats__label t-label-caps">{label}</span>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
