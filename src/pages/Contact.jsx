import { useState } from 'react';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values) {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.';
    if (!values.message.trim()) nextErrors.message = 'Please add a message.';
    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
    if (Object.keys(nextErrors).length === 0) setForm(initialForm);
  }

  return (
    <section className="content-page container contact-page">
      <p className="eyebrow">Contact</p>
      <h1>Say hello.</h1>
      <p className="lead">Have feedback about Skycast? Leave a note below.</p>
      <form className="contact-form" noValidate onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-describedby={errors.email ? 'email-error' : undefined} />
          {errors.email && <span id="email-error" className="field-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-describedby={errors.message ? 'message-error' : undefined} />
          {errors.message && <span id="message-error" className="field-error">{errors.message}</span>}
        </div>
        <button className="submit-button" type="submit">Send message</button>
        {submitted && <p className="success-message" role="status">Thanks! Your message has been received.</p>}
      </form>
    </section>
  );
}
