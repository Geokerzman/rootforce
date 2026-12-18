'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { forgetMotion, readConsent, saveConsent } from '@/lib/consent';
import './CookieConsent.css';

const copy = {
  en: {
    title: 'Cookie settings', privacy: 'Privacy policy',
    body: 'A cookie saves your choice for 180 days. With your permission, this browser will also remember your animation setting. No ads or analytics.',
    necessary: 'Necessary only', preferences: 'Remember motion',
    current: 'Current choice', error: 'Your browser couldn’t save this choice. Check your cookie settings or close this notice.', close: 'Close',
  },
  de: {
    title: 'Cookie-Einstellungen', privacy: 'Datenschutz',
    body: 'Ein Cookie speichert deine Auswahl für 180 Tage. Mit deiner Zustimmung merkt sich dieser Browser auch deine Animationseinstellung. Keine Werbung oder Analyse.',
    necessary: 'Nur notwendige', preferences: 'Animation merken',
    current: 'Aktuelle Auswahl', error: 'Dein Browser konnte die Auswahl nicht speichern. Prüfe die Cookie-Einstellungen oder schließe den Hinweis.', close: 'Schließen',
  },
  ru: {
    title: 'Настройки cookie', privacy: 'Политика конфиденциальности',
    body: 'Cookie хранит ваш выбор 180 дней. С вашего разрешения браузер запомнит и настройку анимации. Рекламы и аналитики нет.',
    necessary: 'Только необходимые', preferences: 'Запоминать анимацию',
    current: 'Сейчас', error: 'Браузер не смог сохранить выбор. Проверьте настройки cookie или закройте уведомление.', close: 'Закрыть',
  },
};

export default function CookieConsent({ locale, privacy }) {
  const t = copy[locale];
  const trigger = useRef(null);
  const panel = useRef(null);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    function sync() {
      const current = readConsent();
      if (current !== 'preferences') forgetMotion();
      setChoice(current);
      setOpen(!current && location.hash !== '#cookies');
    }
    sync();
    window.addEventListener('pageshow', sync);
    return () => window.removeEventListener('pageshow', sync);
  }, []);

  function close() {
    setOpen(false);
    setError(false);
    if (choice) trigger.current.focus({ preventScroll: true });
  }

  function select(next) {
    if (!saveConsent(next)) return setError(true);
    close();
    setChoice(next);
  }

  return <>
    <button className="cookie-trigger" type="button" ref={trigger} aria-expanded={open} onClick={() => {
      setChoice(readConsent());
      setOpen(true);
      requestAnimationFrame(() => panel.current?.focus());
    }}>{t.title}</button>
    {open && createPortal(
      <section className="cookie-panel" aria-labelledby="cookie-title" ref={panel} tabIndex={-1}
        onKeyDown={event => { if (event.key === 'Escape') close(); }}>
        <div className="cookie-heading">
          <h2 id="cookie-title" className="mono">{t.title}</h2>
          <button type="button" aria-label={t.close} onClick={close}>×</button>
        </div>
        <p>{t.body} <a href={privacy + '#cookies'} onClick={close}>{t.privacy}</a></p>
        {choice && <p className="mono">{t.current} · {t[choice]}</p>}
        {error && <p role="alert">{t.error}</p>}
        <div className="cookie-actions">
          <button type="button" onClick={() => select('necessary')}>{t.necessary}</button>
          <button type="button" onClick={() => select('preferences')}>{t.preferences}</button>
        </div>
      </section>, document.body)}
  </>;
}
