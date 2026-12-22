import { useRef, useState } from 'react';

const emptyForm = { name: '', email: '', subject: '', message: '' };

function ArrowIcon() {
  return <svg className="i" aria-hidden="true"><use href="#arr" /></svg>;
}

export default function ContactFormOverlay() {
  const dialogRef = useRef(null);
  const nameRef = useRef(null);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) dialog?.showModal();
    requestAnimationFrame(() => nameRef.current?.focus());
  };

  const close = () => dialogRef.current?.close();

  const handleClose = () => {
    setStatus('idle');
    setMessage('');
  };

  const handleChange = ({ target }) => {
    setFormData((current) => ({ ...current, [target.name]: target.value }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to send your message right now.');
      }

      setFormData(emptyForm);
      setStatus('success');
      setMessage('Message sent — thank you.');
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Network error — please try again.');
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) event.currentTarget.close();
  };

  return <>
    <button type="button" className="line-link contact-form-trigger" onClick={open}>Contact form <ArrowIcon /></button>
    <dialog
      ref={dialogRef}
      className="contact-form-dialog"
      aria-labelledby="contact-form-title"
      onClick={handleBackdropClick}
      onClose={handleClose}
    >
      <div className="row between">
        <span className="tiny">Start a conversation</span>
        <button type="button" className="circle" aria-label="Close contact form" onClick={close}>
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" /></svg>
        </button>
      </div>
      <h2 id="contact-form-title">Let’s build<br />something<span className="hot">.</span></h2>
      <p className="contact-form-intro">Tell me a little about your idea, opportunity, or project.</p>
      <form className="v5-contact-form" onSubmit={handleSubmit}>
        <label>
          Your name <span aria-hidden="true">*</span>
          <input ref={nameRef} name="name" value={formData.name} onChange={handleChange} autoComplete="name" required />
        </label>
        <label>
          Your email <span aria-hidden="true">*</span>
          <input name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
        </label>
        <label>
          Subject
          <input name="subject" value={formData.subject} onChange={handleChange} placeholder="A project, role, or idea" />
        </label>
        <label>
          Message <span aria-hidden="true">*</span>
          <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" />
        </label>
        <div className="contact-form-actions">
          <button className="action" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowIcon /></button>
          <p className={`form-status form-status--${status}`} role="status">{message}</p>
        </div>
      </form>
    </dialog>
  </>;
}
