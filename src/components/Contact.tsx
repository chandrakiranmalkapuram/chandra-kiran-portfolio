import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { BigTitle } from './BigTitle';
import { delay } from './motion/delay';
import { personalInfo } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // The site is static, so the form prepares an email in the visitor's own mail app.
  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="home-section" aria-labelledby="contact-title">
      <BigTitle id="contact-title" bright="Let’s work" dim="Together" />
      <p className="section-hint" data-reveal>
        Open to full-time cloud, DevOps and software roles in the UK. Write to me directly at{' '}
        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> or use the form.
      </p>

      <form className="contact-form" onSubmit={handleSubmit} data-reveal style={delay(1, 150)}>
        <div className="form-row">
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required placeholder="Your name" value={form.name} onChange={update} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={update} />
          </label>
        </div>
        <label>
          Message
          <textarea name="message" rows={5} required placeholder="What would you like to talk about?" value={form.message} onChange={update} />
        </label>
        <button type="submit" className="btn-submit">
          <Send size={16} aria-hidden="true" />
          Send message
        </button>
        <p className="form-note">This opens your email app with the message ready to send.</p>
      </form>
    </section>
  );
};
