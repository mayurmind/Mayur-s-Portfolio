import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import gsap from 'gsap';

export default function CountUp({ to, suffix = '', duration = 2 }) {
  const ref       = useRef(null);
  const numRef    = useRef(null);
  const isInView  = useInView(ref, { once: true, margin: '-80px' });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (isInView && !started && numRef.current) {
      setStarted(true);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: to,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = Math.round(obj.val) + suffix;
          }
        },
      });
    }
  }, [isInView, started, to, suffix, duration]);

  return (
    <span ref={ref}>
      <span ref={numRef}>0{suffix}</span>
    </span>
  );
}
