import React, { useState } from 'react';
import ScrollReveal from '../animations/ScrollReveal';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: 'Web Design',
    websiteType: 'Agency / Creative Studio',
    pages: '3–5 Pages'
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const pageOptions = ['1 Page', '3–5 Pages', '6–10 Pages', '10+ Pages'];

  return (
    <section className="contact" id="contact">
      {/* Ticker at the top */}
      <div className="contact__ticker">
        <div className="contact__ticker-track">
          {Array(8).fill("LET'S WORK TOGETHER").map((text, i) => (
            <span key={i} className="contact__ticker-item">
              {text} <span className="contact__ticker-star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="contact__container container">
        <div className="contact__grid">
          {/* Left Column: Heading Info */}
          <div className="contact__info">
            <ScrollReveal>
              <div className="contact__label-row">
                <span className="contact__label-star">✦</span>
                <span className="contact__label-text">Contact me</span>
              </div>
              <h2 className="contact__title">Start Your Project</h2>
              <p className="contact__sub">
                I'll help you plan and build a website that actually performs.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Column: Multi-step Form */}
          <ScrollReveal delay={0.1} className="contact__form-wrap">
            <div className="contact__progress-container">
              <div className="contact__progress-bar">
                <div className="contact__progress-fill" style={{ width: '33%' }}>
                  <span className="contact__progress-text">33%</span>
                </div>
              </div>
            </div>

            {submitted ? (
              <div className="contact__success">
                <span className="icon contact__success-icon">check_circle</span>
                <h3 className="contact__success-title">Message Sent!</h3>
                <p className="contact__success-desc">Thank you. I will get back to you shortly.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                {/* Row 1 */}
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__field-label">Full Name</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="contact__input"
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__field-label">Company / Agency Name</label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__field-label">Email Address</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="contact__input"
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__field-label">Phone Number (optional)</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="contact__input"
                    />
                  </div>
                </div>

                {/* Row 3: Dropdowns */}
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__field-label">I am interested in</label>
                    <div className="contact__select-wrapper">
                      <select
                        name="interest"
                        value={form.interest}
                        onChange={handleChange}
                        className="contact__select"
                      >
                        <option value="Web Design">Web Design</option>
                        <option value="Web Development">Web Development</option>
                        <option value="Landing Page">Landing Page</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                      </select>
                      <span className="icon contact__select-arrow">expand_more</span>
                    </div>
                  </div>
                  <div className="contact__field">
                    <label className="contact__field-label">Website Type</label>
                    <div className="contact__select-wrapper">
                      <select
                        name="websiteType"
                        value={form.websiteType}
                        onChange={handleChange}
                        className="contact__select"
                      >
                        <option value="Agency / Creative Studio">Agency / Creative Studio</option>
                        <option value="E-commerce Store">E-commerce Store</option>
                        <option value="Personal Portfolio">Personal Portfolio</option>
                        <option value="SaaS Platform">SaaS Platform</option>
                      </select>
                      <span className="icon contact__select-arrow">expand_more</span>
                    </div>
                  </div>
                </div>

                {/* Row 4: Page count radio choices */}
                <div className="contact__field pages-field">
                  <label className="contact__field-label">Number of Pages</label>
                  <div className="contact__pages-grid">
                    {pageOptions.map(opt => (
                      <label
                        key={opt}
                        className={`contact__page-card ${form.pages === opt ? 'active' : ''}`}
                      >
                        <input
                          type="radio"
                          name="pages"
                          value={opt}
                          checked={form.pages === opt}
                          onChange={handleChange}
                          className="contact__radio-hidden"
                        />
                        <span className="contact__page-text">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="contact__submit-container">
                  <button type="submit" className="contact__btn-next">
                    Next
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
