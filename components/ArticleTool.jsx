'use client';

import { useId, useState } from 'react';

const copy = {
  en: {
    weeks: 'weeks', hours: 'h', rate: 'Hourly rate', base: 'Included', total: 'Total', reset: 'Reset',
    checked: 'Ticked', answered: 'Answered', result: 'Your result', pending: 'Answer every question to see the result.',
    preview: 'Your text', copy: 'Copy text', copied: 'Copied', failed: 'Select the text and copy it manually',
  },
  de: {
    weeks: 'Wochen', hours: 'Std.', rate: 'Stundensatz', base: 'Enthalten', total: 'Gesamt', reset: 'Zurücksetzen',
    checked: 'Angehakt', answered: 'Beantwortet', result: 'Dein Ergebnis', pending: 'Beantworte alle Fragen, um das Ergebnis zu sehen.',
    preview: 'Dein Text', copy: 'Text kopieren', copied: 'Kopiert', failed: 'Markiere den Text und kopiere ihn von Hand',
  },
  ru: {
    weeks: 'нед.', hours: 'ч', rate: 'Ставка в час', base: 'Включено', total: 'Итого', reset: 'Сбросить',
    checked: 'Отмечено', answered: 'Отвечено', result: 'Ваш результат', pending: 'Ответьте на все вопросы, чтобы увидеть результат.',
    preview: 'Ваш текст', copy: 'Скопировать', copied: 'Скопировано', failed: 'Выделите текст и скопируйте его вручную',
  },
};

const euro = (locale, digits = 0) => new Intl.NumberFormat(locale, {
  style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits,
});

function Range({ label, value, text, min, max, step, onChange }) {
  const id = useId();
  return <div className="tool-range">
    <label htmlFor={id}>{label}</label>
    <output htmlFor={id}>{text}</output>
    <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text}
      onChange={event => onChange(Number(event.target.value))} />
  </div>;
}

function Ticks({ items, ticked, onToggle, extra }) {
  return <ul className="tool-ticks">{items.map((item, i) => <li key={item}>
    <label>
      <input type="checkbox" checked={ticked.includes(i)} onChange={() => onToggle(i)} />
      <span>{item}</span>
      {extra && <small className="mono">{extra(i)}</small>}
    </label>
  </li>)}</ul>;
}

function Reset({ t, disabled, onClick }) {
  return <button type="button" className="tool-reset" disabled={disabled} onClick={onClick}>{t.reset}</button>;
}

function useTicks() {
  const [ticked, setTicked] = useState([]);
  const toggle = i => setTicked(old => old.includes(i) ? old.filter(n => n !== i) : [...old, i]);
  return [ticked, toggle, () => setTicked([])];
}

function Estimate({ tool, locale, t }) {
  const [ticked, toggle, clear] = useTicks();
  const [rate, setRate] = useState(100);
  const units = tool.base + ticked.reduce((sum, i) => sum + tool.options[i][1], 0);
  const priced = tool.unit === 'hours';
  const money = euro(locale);
  const amount = `${units} ${t[tool.unit]}`;
  return <>
    {priced && <Range label={t.rate} value={rate} text={money.format(rate)} min={50} max={200} step={5} onChange={setRate} />}
    <p className="tool-base"><span>{t.base}: {tool.baseLabel}</span><small className="mono">{tool.base} {t[tool.unit]}</small></p>
    <Ticks items={tool.options.map(([label]) => label)} ticked={ticked} onToggle={toggle}
      extra={i => `+${tool.options[i][1]} ${t[tool.unit]}`} />
    <div className="tool-result" role="status">
      <span className="mono">{t.total}</span>
      <strong>{priced ? money.format(units * rate) : amount}</strong>
      {priced && <span>{amount} × {money.format(rate)}</span>}
    </div>
    <Reset t={t} disabled={!ticked.length && rate === 100} onClick={() => { clear(); setRate(100); }} />
    <p className="tool-note">{tool.note}</p>
  </>;
}

function Checklist({ tool, t }) {
  const [ticked, toggle, clear] = useTicks();
  const [, verdict] = tool.results.findLast(([min]) => ticked.length >= min);
  return <>
    <Ticks items={tool.items} ticked={ticked} onToggle={toggle} />
    <div className="tool-result" role="status">
      <span className="mono">{t.checked} {ticked.length} / {tool.items.length}</span>
      <p>{verdict}</p>
    </div>
    <Reset t={t} disabled={!ticked.length} onClick={clear} />
  </>;
}

function Quiz({ tool, t }) {
  const id = useId();
  const [answers, setAnswers] = useState({});
  const given = Object.values(answers);
  const complete = given.length === tool.questions.length;
  const votes = tool.results.map((_, result) => given.filter(option => option === result).length);
  const [title, text] = tool.results[votes.indexOf(Math.max(...votes))];
  return <>
    {tool.questions.map(({ question, options }, i) => <fieldset className="tool-question" key={question}>
      <legend>{question}</legend>
      {options.map(([label, result]) => <label key={label}>
        <input type="radio" name={`${id}-${i}`} checked={answers[i] === result}
          onChange={() => setAnswers(old => ({ ...old, [i]: result }))} />
        <span>{label}</span>
      </label>)}
    </fieldset>)}
    <div className="tool-result" role="status">
      <span className="mono">{complete ? t.result : `${t.answered} ${given.length} / ${tool.questions.length}`}</span>
      {complete ? <><strong>{title}</strong><p>{text}</p></> : <p>{t.pending}</p>}
    </div>
    <Reset t={t} disabled={!given.length} onClick={() => setAnswers({})} />
  </>;
}

function Form({ tool, t }) {
  const id = useId();
  const [values, setValues] = useState({});
  const [status, setStatus] = useState('copy');
  // Unanswered fields show the example in the preview, so the format is clear from the start.
  const filled = tool.fields.some((_, i) => values[i]?.trim());
  const lines = tool.fields.flatMap(([label, example], i) => {
    const value = values[i]?.trim() || (filled ? '' : example);
    return value ? [`${label}: ${value}`] : [];
  });
  const text = [tool.opening, '', ...lines].join('\n');
  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }
  return <>
    <div className="tool-fields">{tool.fields.map(([label, example], i) => <label key={label}>
      <span>{label}</span>
      <input type="text" maxLength={300} autoComplete="off" placeholder={example} value={values[i] ?? ''}
        onChange={event => { setValues(old => ({ ...old, [i]: event.target.value })); setStatus('copy'); }} />
    </label>)}</div>
    <label className="tool-preview" htmlFor={id}><span className="mono">{t.preview}</span></label>
    <textarea id={id} readOnly rows={tool.fields.length + 5} value={text} />
    <button type="button" className="tool-copy" aria-label={t[status]} onClick={copyText}><span role="status">{t[status]}</span></button>
    <Reset t={t} disabled={!filled} onClick={() => { setValues({}); setStatus('copy'); }} />
  </>;
}

function calculate(kind, values) {
  if (kind === 'diy') {
    const [hours, worth, subscription, quote] = values;
    return [hours * worth + 12 * subscription, quote + 12 * 80 + 10 * worth];
  }
  const [budget, click, share] = values;
  const visitors = budget / click;
  const enquiries = visitors * share / 100;
  return [visitors, enquiries, budget / enquiries];
}

function Sliders({ tool, locale, t }) {
  const initial = tool.sliders.map(slider => slider[4]);
  const [values, setValues] = useState(initial);
  const show = (value, unit, step = 1) => unit === '€'
    ? euro(locale, step % 1 ? 2 : 0).format(value)
    : new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value) + (unit === 'h' ? ' ' + t.hours : '');
  const results = calculate(tool.kind, values);
  const diy = tool.kind === 'diy';
  return <>
    {tool.sliders.map(([label, min, max, step, , unit], i) => <Range key={label} {...{ label, min, max, step }}
      value={values[i]} text={show(values[i], unit, step)}
      onChange={value => setValues(old => old.map((v, n) => n === i ? value : v))} />)}
    <div className="tool-result" role="status">
      <dl>{results.map((value, i) => <div key={tool.labels[i]}>
        <dt>{tool.labels[i]}</dt><dd>{show(value, diy || i === 2 ? '€' : 'n')}</dd>
      </div>)}</dl>
      {diy && <p>{tool.labels[results[0] <= results[1] ? 2 : 3]}</p>}
    </div>
    <Reset t={t} disabled={values.every((v, i) => v === initial[i])} onClick={() => setValues(initial)} />
    <p className="tool-note">{tool.note}</p>
  </>;
}

function Capacity({ tool, t, locale }) {
  const initial = tool.sliders.map(slider => slider[4]);
  const [values, setValues] = useState(initial);
  const [volume, manual, draft, review, upkeep] = values;
  const before = volume * manual;
  const after = volume * (draft + review) + upkeep;
  const hours = minutes => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(minutes / 60) + ' ' + t.hours;
  return <>
    {tool.sliders.map(([label, min, max, step], i) => <Range key={label} {...{ label, min, max, step }}
      value={values[i]} text={values[i] + (i ? ' ' + tool.minutes : '')}
      onChange={value => setValues(old => old.map((v, n) => n === i ? value : v))} />)}
    <div className="tool-result" role="status">
      {[before, after].map((time, i) => <div className="capacity-row" key={tool.labels[i]}>
        <span>{tool.labels[i]}</span><span>{hours(time)}</span>
        <div aria-hidden="true"><div style={{ width: time / Math.max(before, after) * 100 + '%' }} /></div>
      </div>)}
      <span className="mono">{before === after ? tool.equal : before > after ? tool.saved : tool.extra}</span>
      <strong>{hours(Math.abs(before - after))}</strong>
    </div>
    <Reset t={t} disabled={values.every((v, i) => v === initial[i])} onClick={() => setValues(initial)} />
    <p className="tool-note">{tool.note}</p>
  </>;
}

function Booking({ tool, t }) {
  const [step, setStep] = useState(0);
  const { event, outcomes, detail } = tool.steps[step];
  const done = step === tool.steps.length - 1;
  return <>
    <div role="status" aria-atomic="true">
      <div className="booking-progress" aria-hidden="true">
        {tool.steps.map((item, i) => <span key={item.event} data-active={i <= step} />)}
      </div>
      <p className="mono">{tool.step} {step + 1} / {tool.steps.length}</p>
      <p className="booking-event">{event}</p>
      <div className="booking-outcomes">{outcomes.map(([count, message], i) =>
        <div key={tool.labels[i]} className={count > 1 ? 'overbooked' : undefined}>
          <span className="mono">{tool.labels[i]}</span>
          <strong>{count} / 1</strong>
          <span>{message}</span>
        </div>)}
      </div>
      <p>{detail}</p>
    </div>
    <div className="booking-actions">
      <button type="button" className="tool-reset" disabled={!step} onClick={() => setStep(step - 1)}>{tool.previous}</button>
      <button type="button" className="tool-copy" onClick={() => setStep(done ? 0 : step + 1)}>{done ? t.reset : tool.next + ' →'}</button>
    </div>
  </>;
}

const tools = { estimate: Estimate, checklist: Checklist, quiz: Quiz, form: Form, sliders: Sliders, capacity: Capacity, booking: Booking };

export default function ArticleTool({ tool, locale }) {
  const Tool = tools[tool.widget];
  return <div className="tool"><Tool tool={tool} locale={locale} t={copy[locale]} /></div>;
}
