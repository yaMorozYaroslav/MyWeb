import React from 'react';
import s from './Email.module.css';
import axios from 'axios';

const initial = { user_name: '', user_email: '', user_phone: '', items: '' };
const production = 'https://idea-sphere-50bb3c5bc07b.herokuapp.com/email';
const development = 'https://idea-sphere-dev-30492dbf5e99.herokuapp.com/email';
const endpoint = () => window.location.hostname === 'very-portfolio.vercel.app' ? production : development;

export const Email = ({ closeMailForm }) => {
  const [source, setSource] = React.useState(initial);
  const [status, setStatus] = React.useState('idle');
  const pending = React.useRef(false);
  const change = e => {
    const { name, value } = e.target;
    setSource(previous => ({ ...previous, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  const send = async e => {
    e.preventDefault();
    if (pending.current) return;
    if (Object.values(source).some(value => !value.trim())) {
      setStatus('invalid');
      return;
    }
    pending.current = true;
    setStatus('sending');
    try {
      await axios.post(endpoint(), Object.fromEntries(
        Object.entries(source).map(([key, value]) => [key, value.trim()])
      ), { timeout: 20000 });
      setSource(initial);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  };

  return (
    <section className={s.container} aria-labelledby="contact-form-heading">
      <header className={s.header}>
        <div>
          <p className={s.eyebrow}>CONTACT FORM</p>
          <h1 id="contact-form-heading" className={s.heading}>Let's talk<span>.</span></h1>
          <p className={s.description}>Have a project in mind? Send me a message directly.</p>
        </div>
        <button type="button" className={s.close} onClick={closeMailForm} aria-label="Close contact form">×</button>
      </header>
      {status === 'success' ? (
        <div className={s.success} role="status">
          <h2>Message sent!</h2>
          <p>Thank you for reaching out. I'll get back to you as soon as I can.</p>
          <button type="button" className={s.button} onClick={closeMailForm}>Back to contacts</button>
        </div>
      ) : (
        <form className={s.form} onSubmit={send} aria-busy={status === 'sending'}>
          <div className={s.fields}>
            <label className={s.field}>Full name
              <input autoComplete="name" name="user_name" value={source.user_name} onChange={change} placeholder="Your name" maxLength={120} required />
            </label>
            <label className={s.field}>Email address
              <input type="email" autoComplete="email" name="user_email" value={source.user_email} onChange={change} placeholder="you@example.com" maxLength={254} required />
            </label>
            <label className={s.field}>Phone number
              <input type="tel" autoComplete="tel" name="user_phone" value={source.user_phone} onChange={change} placeholder="+48 ..." maxLength={40} required />
            </label>
            <label className={s.message}>Your message
              <textarea name="items" value={source.items} onChange={change} placeholder="Tell me about your project..." rows={5} maxLength={4000} required />
              <span className={s.counter}>{source.items.length}/4000</span>
            </label>
          </div>
          {status === 'invalid' && <p className={s.error} role="alert">Please complete all fields.</p>}
          {status === 'error' && <p className={s.error} role="alert">Your message could not be sent. Please try again later. Your draft is still here.</p>}
          <div className={s.actions}>
            <button type="submit" className={s.button} disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message ↗'}</button>
            <span className={s.note}>All fields are required.</span>
          </div>
        </form>
      )}
    </section>
  );
};
