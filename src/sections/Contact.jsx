import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './Contact.css';

const socialPlatforms = [
  {
    name: 'Spotify',
    desc: 'Verified Artist (Alias: Kxrn)',
    url: 'https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2',
  },
  {
    name: 'GitHub',
    desc: 'kxrn-gupta · Open Source & Systems',
    url: 'https://github.com/kxrn-gupta',
  },
  {
    name: 'Wikidata',
    desc: 'Entity Q141046426',
    url: 'https://www.wikidata.org/wiki/Q141046426',
  },
  {
    name: 'MusicBrainz',
    desc: 'Producer & Release Credits',
    url: 'https://musicbrainz.org/artist/efbc6b4f-363b-4bbd-a5db-f4d4e8817607',
  },
  {
    name: 'Instagram',
    desc: '@kxrn_gupta · Studio Updates',
    url: 'https://www.instagram.com/kxrn_gupta/',
  },
  {
    name: 'Google Knowledge Panel',
    desc: 'Verified Entity (/g/11yd1j6j51)',
    url: 'https://share.google/5AfjCZgxu7EtcNFup',
  },
];

const sanitizeInput = (str) => {
  if (typeof str !== 'string') return '';
  return str.replace(/<[^>]*>?/gm, '').trim();
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [cooldown, setCooldown] = useState(0);

  const validateField = (name, value) => {
    const sanitized = sanitizeInput(value);
    let errorMsg = '';

    if (name === 'name') {
      if (!sanitized) errorMsg = 'Name is required.';
      else if (sanitized.length < 2) errorMsg = 'Name must be at least 2 characters.';
    }

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!sanitized) errorMsg = 'Email address is required.';
      else if (!emailRegex.test(sanitized)) errorMsg = 'Please enter a valid email address.';
    }

    if (name === 'message') {
      if (!sanitized) errorMsg = 'Message is required.';
      else if (sanitized.length < 10) errorMsg = 'Message must be at least 10 characters.';
    }

    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot || cooldown > 0 || isSubmitting) return;

    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };

    if (newErrors.name || newErrors.email || newErrors.message) {
      setErrors(newErrors);
      setToast({ type: 'error', text: 'Please resolve the highlighted fields before sending.' });
      setTimeout(() => setToast(null), 4000);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setToast({
        type: 'error',
        text: 'Direct form keys are unavailable in this environment. Email Karan5028ji@gmail.com directly.',
      });
      setTimeout(() => setToast(null), 6000);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const templateParams = {
      from_name: sanitizeInput(formData.name),
      from_email: sanitizeInput(formData.email),
      user_name: sanitizeInput(formData.name),
      user_email: sanitizeInput(formData.email),
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      message: sanitizeInput(formData.message),
    };

    try {
      try {
        emailjs.init(publicKey);
      } catch (initErr) {
        console.warn('SDK init warning:', initErr);
      }

      let success = false;
      try {
        const res = await emailjs.send(serviceId, templateId, templateParams, publicKey);
        if (res.status === 200 || res.text === 'OK') {
          success = true;
        }
      } catch (sdkErr) {
        console.warn('SDK send failed, attempting direct EmailJS REST API fallback...', sdkErr);
      }

      if (!success) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: templateParams,
          }),
        });

        if (response.ok) {
          success = true;
        } else {
          const resText = await response.text();
          throw new Error(resText || `HTTP ${response.status}`);
        }
      }

      setToast({ type: 'success', text: 'Message sent. I will reply shortly.' });
      setFormData({ name: '', email: '', message: '' });

      setCooldown(15);
      const timer = setInterval(() => {
        setCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      console.error('EmailJS Error Detail:', err);
      const errMsg = err?.text || err?.message || 'Failed to send message.';
      setToast({ type: 'error', text: `${errMsg} Please email Karan5028ji@gmail.com directly.` });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setToast(null), 6000);
    }
  };

  return (
    <section id="contact" className="section contact" aria-label="Contact and Verified Platforms">
      <div className="container">
        <div className="section-title">
          <h2>Direct Contact</h2>
        </div>

        <div className="contact-editorial-grid">
          <form className="contact-form-surface" onSubmit={handleSubmit} noValidate>
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`toast-banner toast-banner--${toast.type}`}
                >
                  {toast.text}
                </motion.div>
              )}
            </AnimatePresence>

            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0, pointerEvents: 'none' }}
            />

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                name="name"
                id="contact-name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name && (
                <span id="contact-name-error" className="field-error-text" role="alert" aria-live="polite">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                type="email"
                name="email"
                id="contact-email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email && (
                <span id="contact-email-error" className="field-error-text" role="alert" aria-live="polite">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                name="message"
                id="contact-message"
                rows="5"
                placeholder="Tell me about your project, booking, or collaboration..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message && (
                <span id="contact-message-error" className="field-error-text" role="alert" aria-live="polite">
                  {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary contact-submit"
              disabled={isSubmitting || cooldown > 0}
            >
              {isSubmitting ? 'Sending...' : cooldown > 0 ? `Wait ${cooldown}s` : 'Send Message →'}
            </button>
          </form>

          <div className="contact-channels-col">
            <div className="direct-channel-rows">
              <div className="direct-channel-row">
                <span className="channel-k">Email</span>
                <a href="mailto:Karan5028ji@gmail.com" className="channel-v">
                  Karan5028ji@gmail.com
                </a>
              </div>
              <div className="direct-channel-row">
                <span className="channel-k">Based in</span>
                <span className="channel-v">New Delhi, India</span>
              </div>
            </div>

            <div className="verified-platforms-list">
              <h3 className="platforms-subheading">Verified Channels</h3>
              <div className="platform-rows">
                {socialPlatforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="platform-link-row"
                  >
                    <span className="platform-row-name">{platform.name}</span>
                    <span className="platform-row-desc">{platform.desc}</span>
                    <span className="platform-row-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
