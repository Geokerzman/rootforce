'use client';

import { useState } from 'react';

const copy = {
  en: { rate: 'Hourly rate', labour: 'Cost per hour of manual work', reset: 'Reset', hours: 'h', example: 'Illustrative amounts before tax', basis: '144 weeks · 5 / 1 / 0 manual hours per week' },
  de: { rate: 'Stundensatz', labour: 'Kosten je Stunde Nacharbeit', reset: 'Zurücksetzen', hours: 'Std.', example: 'Rechenbeispiel ohne Steuern', basis: '144 Wochen · 5 / 1 / 0 Stunden Nacharbeit pro Woche' },
  ru: { rate: 'Ставка в час', labour: 'Стоимость часа ручной работы', reset: 'Сбросить', hours: 'ч', example: 'Пример расчёта без налогов', basis: '144 недели · 5 / 1 / 0 часов ручного труда в неделю' },
};

export default function ArticleBudget({ locale, calculator, labels }) {
  const t = copy[locale];
  const software = calculator === 'software';
  const initial = software ? 40 : 100;
  const [rate, setRate] = useState(initial);
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const hours = calculator === 'repair' ? [6, 24] : [32, 80];
  const licences = 12 * 60 * 36 + 3000;
  const totals = software
    ? [licences + 5 * 144 * rate, licences + 6000 + 100 * 36 + 144 * rate, 38000 + 500 * 36]
    : hours.map(time => time * rate);
  const maxRate = software ? 100 : 200;
  const max = software ? Math.max(...totals) : Math.max(...hours) * maxRate;

  return <div className="budget">
    <div className="budget-control">
      <label htmlFor="hourly-rate">{software ? t.labour : t.rate}</label>
      <output htmlFor="hourly-rate">{money.format(rate)}</output>
      <button type="button" disabled={rate === initial} onClick={() => setRate(initial)}>{t.reset}</button>
    </div>
    <input id="hourly-rate" type="range" min="10" max={maxRate} step="5" value={rate}
      aria-valuetext={money.format(rate)} onChange={event => setRate(Number(event.target.value))} />
    <div aria-live="polite" aria-atomic="true">
      {labels.map((label, i) => <div key={label} className="budget-row">
        <span>{label}{!software && <small className="mono"> / {hours[i]} {t.hours}</small>}</span>
        <strong>{money.format(totals[i])}</strong>
        <div className="budget-track" aria-hidden="true"><div style={{ width: totals[i] / max * 100 + '%' }} /></div>
      </div>)}
    </div>
    <p className="mono">{software ? t.basis : t.example}</p>
  </div>;
}
