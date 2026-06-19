import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import About from '../components/sections/About';
import Works from '../components/sections/Works';
import MarqueeText from '../components/animations/MarqueeText';
import Services from '../components/sections/Services';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';
import FinalCTA from '../components/sections/FinalCTA';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit:    { opacity: 0, transition: { duration: 0.3 } },
};

export default function HomePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Hero />
      <Stats />
      <About />
      <Works preview />
      <MarqueeText />
      <Services />
      <Testimonials />
      <Contact />
      <FinalCTA />
    </motion.div>
  );
}
