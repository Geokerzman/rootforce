'use client';

import ArrowUpRight from '@/components/ArrowUpRight';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const BriefContext = createContext(null);

export function BriefTrigger({ children, className, id, subject }) {
  const open = useContext(BriefContext);

  return <button type="button" className={className} id={id} aria-haspopup="dialog" aria-controls="brief" onClick={event => open(subject, event.currentTarget)}>
    {children}
  </button>;
}

export default function Brief({ labels, locale, children, topic, service, repair = false }) {
  const dialog = useRef(null);
  const returnFocus = useRef(null);
  const sending = useRef(false);
  const lastAttempt = useRef(0);
  const [status, setStatus] = useState('');
  const [mounted, setMounted] = useState(false);
  const [subject, setSubject] = useState('');

  useEffect(() => {
    setMounted(true);
    function syncDialog() {
      if (history.state?.briefOpen) {
        dialog.current?.showModal();
      } else {
        dialog.current?.close();
      }
    }
    window.addEventListener('popstate', syncDialog);
    return () => window.removeEventListener('popstate', syncDialog);
  }, []);

  function openBrief(selected, trigger) {
    if (!dialog.current || dialog.current.open) return;
    returnFocus.current = trigger.closest('details')?.querySelector('summary') || trigger;
    if (!sending.current) setStatus('');
    setSubject(selected || service || labels.emailSubject);
    history.pushState({ ...history.state, briefOpen: true }, '');
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  function onClose() {
    returnFocus.current?.focus({ preventScroll: true });
    if (history.state?.briefOpen) history.back();
  }

  async function sendRequest(event) {
    event.preventDefault();
    if (sending.current || status === 'success') return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const project = String(values.get('project')).trim();
    const source = String(values.get('source')).trim();
    const idea = String(values.get('idea')).trim();
    const email = String(values.get('email')).trim();
    if (!idea) {
      form.elements.idea.setCustomValidity(labels.requiredIdea);
      form.elements.idea.reportValidity();
      return;
    }
    if (!form.reportValidity()) return;
    if (Date.now() - lastAttempt.current < 5000) {
      setStatus('rateLimit');
      return;
    }
    sending.current = true;
    lastAttempt.current = Date.now();
    setStatus('sending');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({
          service_id: 'service_e1y3bdh',
          template_id: 'template_9u79a6f',
          user_id: 'ZgiFVkf8BJ6idSJcN',
          // Keep the service and referral visible in templates that only use project and idea.
          template_params: {
            service: subject, project: [subject, topic, project].filter(Boolean).join(' — '),
            email, language: locale, source,
            idea: source ? `${idea}\n\n${labels.source} — ${source}` : idea,
          },
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        setStatus(response.status === 429 ? 'rateLimit' : 'error');
        return;
      }
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  function closeOnBackdrop(event) {
    if (event.target !== dialog.current) return;
    const rect = dialog.current.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.current.close();
    }
  }

  return <BriefContext.Provider value={openBrief}>
    {children ?? <BriefTrigger className="button dark" id="brief-open">{labels.open} <ArrowUpRight /></BriefTrigger>}
    {mounted && createPortal(<dialog ref={dialog} id="brief" aria-labelledby="brief-title" onClose={onClose} onClick={closeOnBackdrop}>
      <form id="brief-form" onSubmit={sendRequest} aria-busy={status === 'sending'}>
        <button type="button" id="brief-close" className="close" aria-label={labels.close} onClick={() => dialog.current.close()}>×</button>
        <p className="mono">{labels.eyebrow}</p>
        <h2 id="brief-title">{subject || labels.title}</h2>
        <p>{repair ? labels.repairIntro : labels.description}</p>
        <fieldset disabled={status === 'sending' || status === 'success'}>
          <label>{labels.email}<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
          <label>{repair ? labels.repairIdea : labels.idea}<textarea name="idea" rows={3} placeholder={repair ? labels.repairPlaceholder : labels.ideaPlaceholder} required maxLength={1500} onInput={event => event.currentTarget.setCustomValidity('')} /></label>
          <label>{labels.project} ({labels.optional})<input name="project" placeholder={labels.projectPlaceholder} maxLength={100} /></label>
          <label>{labels.source} ({labels.optional})<input name="source" placeholder={labels.sourcePlaceholder} maxLength={100} /></label>
        </fieldset>
        <p className="brief-privacy">{labels.privacy} <a href={locale === 'en' ? '/datenschutz/' : `/${locale}/datenschutz/`}>{labels.privacyLink}</a></p>
        <button className="button dark" type="submit" disabled={status === 'sending' || status === 'success'}>{status === 'sending' ? labels.sending : status === 'success' ? labels.sent : labels.submit} <ArrowUpRight /></button>
        <p id="brief-status" role="status" aria-live="polite">{status ? labels[status] : ''}</p>
      </form>
    </dialog>, document.body)}
  </BriefContext.Provider>;
}
