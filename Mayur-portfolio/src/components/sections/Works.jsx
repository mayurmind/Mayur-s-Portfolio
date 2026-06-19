import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScrollReveal from '../animations/ScrollReveal';
import './Works.css';

export const PROJECTS = [
  {
    id: 1,
    title: "Lawyer Alexander's Landing Page",
    desc: 'Designed to turn visitors into consultation bookings with a high-conversion structure.',
    category: 'Web Design',
    tags: ['Conversion', 'UX Audit', 'Landing Page'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCt_NfbKgBxoy_3xcLgUvu5txzuuUnl0nVfW9ib0qDCno0U54RhTYoDbJxxWN3HP3YR3302OIYtELs4V04BO-nN2lmkHDPMSFcf2Cs9dKfuc0tO6envHxfY8CGUsV99xQSLfUDPHK_zBNruVJk3K8nASYSoEmjl77tanX_Y43jFffIjS20egOmvFxdk5W9KbL6l0iTycqrllOQbp4WPZe1YUb4Q3ojAORA4ykyGepG_hSJRsJjflcDSljHdA9_yJz6eaX57qxiECeNZ',
    href: '#',
  },
  {
    id: 2,
    title: "Hebrew Marketing Agency's Website",
    desc: 'Showcases services and attracts new business clients with advanced interactive elements.',
    category: 'Web Development',
    tags: ['Infrastructure', 'B2B', 'Performance'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYoXXpodKmSSpGUeKLpypfMO48wbM7kPD3XJrfHGzZV4udYkuzHZ811U7SCMbWBHZAHoG4FIi9PaA76JD9BZ2jZOfK730JBW0YlD4m9vqPvB2bDcA_JadaDIyicjJz3XVHFDmDlZTx6DLU-HKfV8Ln5fSfRAh8MqW8KTMEFGfQ0zTHmt4Ec_EM6G4BuNpodThvlywMRTU7O5axL6sZk_ATL_tpAu_XThWwnKcMNGy2m5ADpFQrYxymctoK61Lffm5VCfnR6KvKsSUF',
    href: '#',
  },
  {
    id: 3,
    title: "KeyPharma Trava Product Website",
    desc: 'Built to guide customers from discovery to purchase with conversion-focused architecture.',
    category: 'Web Development',
    tags: ['E-commerce', 'Architecture', 'Performance'],
    img: 'https://lh3.googleusercontent.com/aida/AP1WRLvtznZLWd2L0qa0qMb4RT1l8Nj8zA6W0id3ruG6ol2Kg3g8wTwAqwqgSi9Dy0a7FdAMPpl8hsjAd1CB1OG98huIzNTd2YCG_osoDeOcSh-b5Hmna5kROPMBAGbe96yPW12aGgsxFMvXLd2H3gUtmUPC1gaqe95FAA0tPDmDd44cwO-RDT27eXTIrrl2p_LYaU06obHuIDo1wRL7ai_XaeXVk5GxYNDe9Mmz6zdxGXA9qf-OLEVzEJN6Otg',
    href: '#',
  },
  {
    id: 4,
    title: "Robert's Legal Landing Page",
    desc: 'Converts first-time visitors into legal leads using psychological triggers.',
    category: 'Web Design',
    tags: ['Lead Gen', 'Branding', 'CRO'],
    img: 'https://lh3.googleusercontent.com/aida/AP1WRLsrolm8fc7wAI8yVj72mNi1Q0Mj_kKijN35F84qpnGcvDrojkomAtWGrdlrXKtcnmVUCcVDNBVsr4VlqScimW0XmpgL4XN9INDmpgDDd_-7MYQMf0Vqz5aWG3uGfV55mnvtnPs2mXkqEDG_nFXHtKdApfXQqOkerhgnhoXPLuNKyFNVji2JYyz7m54ISsIPucALX0Uxn1VWCa_XIfWlUMkoEL5DnrffzbJMmse3Bb09h7OKp_522A-zhBdd',
    href: '#',
  },
];

function ProjectCard({ project, index }) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        className="project-card card-glass"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
      >
        <div className="project-card__img-wrap">
          <img
            src={project.img}
            alt={project.title}
            className="project-card__img"
            loading="lazy"
          />
          <div className="project-card__overlay">
            <span className="btn btn-primary" style={{ fontSize: '12px', padding: '12px 24px' }}>
              View Project
              <span className="icon" style={{ color: '#fff' }}>north_east</span>
            </span>
          </div>
          <span className="tag tag-filled project-card__cat">{project.category}</span>
        </div>
        <div className="project-card__body">
          <div className="project-card__tags">
            {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
          <h3 className="project-card__title t-headline-md">{project.title}</h3>
          <p className="project-card__desc t-body-md">{project.desc}</p>
          <a href={project.href} className="btn btn-ghost t-label-caps project-card__link">
            View Case Study <span className="icon">north_east</span>
          </a>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Works({ preview = false }) {
  const shown = preview ? PROJECTS.slice(0, 2) : PROJECTS;

  return (
    <section className="works section-py" id="works"
      style={{ background: preview ? 'var(--surface-container-lowest, #170c01)' : 'inherit' }}>
      <div className="container">
        <div className="works__header">
          <div>
            <ScrollReveal>
              <div className="section-label" style={{ marginBottom: 16 }}>
                <span className="icon icon-filled">rocket_launch</span>
                <span className="t-label-caps">Some Recent Projects</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <h2 className="t-display-lg works__title">
                Selected Work That<br />Delivers Results
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.1}>
            <Link to="/works" className="btn btn-outline works__see-all">
              See All Works <span className="icon">arrow_forward</span>
            </Link>
          </ScrollReveal>
        </div>

        <div className="works__grid">
          {shown.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
