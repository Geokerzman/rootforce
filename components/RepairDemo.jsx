'use client';

import { useState } from 'react';

const labels = {
  en: {
    title: 'Demo · One form, one CRM record',
    intro: 'Try a simulated submission. The original form reports success on click. The fix waits for confirmation and reuses the request ID on a retry. No data leaves this page.',
    tests: ['Normal delivery', 'CRM offline', 'Retry after timeout'],
    versions: ['Before', 'After'], records: 'CRM records', sent: 'Sent', failed: 'Not sent. Please retry.',
    notes: ['Both versions deliver one record.', 'The fixed form keeps the input and reports the failure.', 'The first save succeeded but the reply was lost. Reusing the ID prevents a duplicate.'],
  },
  de: {
    title: 'Demo · Ein Formular, ein CRM-Eintrag',
    intro: 'Teste eine simulierte Anfrage. Vorher meldet das Formular schon beim Klick Erfolg. Nachher wartet es auf die Bestätigung und nutzt beim zweiten Versuch dieselbe Anfrage-ID. Alle Daten bleiben auf dieser Seite.',
    tests: ['Normale Zustellung', 'CRM offline', 'Wiederholung nach Timeout'],
    versions: ['Vorher', 'Nachher'], records: 'CRM-Einträge', sent: 'Gesendet', failed: 'Nicht gesendet. Bitte erneut versuchen.',
    notes: ['Beide Versionen legen einen Eintrag an.', 'Das korrigierte Formular behält die Eingaben und zeigt den Fehler an.', 'Der erste Eintrag wurde gespeichert, aber die Antwort ging verloren. Dieselbe ID verhindert einen doppelten Eintrag.'],
  },
  ru: {
    title: 'Демо · Одна форма, одна запись в CRM',
    intro: 'Проверьте отправку на тестовых данных. До исправления форма сообщает об успехе сразу после клика. После исправления она ждёт подтверждения и при повторе использует тот же номер заявки. Данные остаются на этой странице.',
    tests: ['Обычная отправка', 'CRM недоступна', 'Повтор после тайм-аута'],
    versions: ['До', 'После'], records: 'Записей в CRM', sent: 'Отправлено', failed: 'Не отправлено. Повторите попытку.',
    notes: ['Обе версии создали по одной записи.', 'Исправленная форма сохраняет ввод и сообщает о сбое.', 'CRM сохранила заявку, но ответ потерялся. Повтор с тем же номером позволяет избежать дубля.'],
  },
};

function simulate(scenario, fixed) {
  const records = new Set();
  const attempts = scenario === 'retry' ? 2 : 1;
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (scenario !== 'offline') records.add(fixed ? 0 : attempt);
  }
  return { count: records.size, success: !fixed || records.size > 0 };
}

export default function RepairDemo({ locale }) {
  const [selected, setSelected] = useState(1);
  const t = labels[locale];
  const scenarios = ['success', 'offline', 'retry'];
  return <section className="repair-demo" aria-labelledby="demo-title">
    <h3 id="demo-title">{t.title}</h3>
    <p>{t.intro}</p>
    <div className="demo-controls">
      {t.tests.map((test, i) => <button key={test} type="button" aria-pressed={selected === i}
        onClick={() => setSelected(i)}>{test}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="demo-results">
        {t.versions.map((version, i) => {
          const { success, count } = simulate(scenarios[selected], i === 1);
          return <div key={version}>
            <span className="mono">{version} / {t.records} · {count}</span>
            <strong>{success ? t.sent : t.failed}</strong>
          </div>;
        })}
      </div>
      <p>{t.notes[selected]}</p>
    </div>
  </section>;
}
