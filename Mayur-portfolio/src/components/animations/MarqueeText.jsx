import React from 'react';
import { motion } from 'framer-motion';

const items = Array(12).fill(null).map((_, i) => (
  <span key={i} className="marquee-item">
    Let&apos;s Work Together
    <span className="marquee-dot">★</span>
  </span>
));

export default function MarqueeText() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track" aria-hidden="true">
        {items}
        {items}
      </div>
    </div>
  );
}
