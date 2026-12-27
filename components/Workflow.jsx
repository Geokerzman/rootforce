import { BriefTrigger } from '@/components/Brief';
import ArrowUpRight from '@/components/ArrowUpRight';
import { messages } from '@/lib/i18n';
import { legalPath, legalUi, provider } from '@/lib/legal';
import './Workflow.css';

const symbols = [
  <g key="brief">
    <path d="M7 10h39v26H24L13 45v-9H7zM16 19h21M16 26h13" />
    <path className="signal" d="M46 22h11v24h-6v8l-10-8H28V36" />
  </g>,
  <g key="plan">
    <path d="M32 21v10M11 41V31h42v10M32 31v10M4 41h14v12H4zM25 41h14v12H25zM46 41h14v12H46z" />
    <path className="signal" d="M22 7h20v14H22zM28 14h8" />
  </g>,
  <g key="build">
    <path d="m6 22 26-14 26 14-26 14zM6 42l26 14 26-14" />
    <path className="signal" d="m6 32 26 14 26-14" />
  </g>,
  <g key="handover">
    <path d="M37 8H9v48h46V27M17 16h13M17 23h7M17 48h30" />
    <path className="signal" d="m22 31 9 9L55 12" />
  </g>,
];

export default function Workflow({ locale }) {
  const { studio, nav } = messages[locale];
  return <section id="process" className="rf-process" aria-labelledby="process-title">
    <div className="rf-head">
      <div>
        <p className="rf-label-inline mono">{studio.processLabel}</p>
        <h2 id="process-title">{studio.processTitle}</h2>
      </div>
      <p className="rf-head-copy">{studio.processIntro}</p>
    </div>
    <div className="flow-map">
      <div className="flow-bar mono" aria-hidden="true">
        <span>~/rootforce — workflow</span><span>[ FIG. 02 ]</span>
      </div>
      <ol>
        {studio.steps.map(([name, description], i) => <li key={name}>
          <div className="flow-symbol" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">{symbols[i]}</svg>
          </div>
          <div>
            <h3><span className="mono" aria-hidden="true">0{i + 1}</span> {name}</h3>
            <p>{description}</p>
          </div>
        </li>)}
      </ol>
    </div>
    <section className="rf-team" aria-labelledby="team-title">
      <h3 className="mono" id="team-title">{studio.team}</h3>
      <div><strong>Heorhii Tarbieiev</strong><p>Founder · Product and Solution Engineer</p></div>
      <div><strong>{provider.name}</strong><p>Co-Founder · Head of Design</p></div>
      <BriefTrigger>{nav.contact} <ArrowUpRight /></BriefTrigger>
      <p>{studio.operator} — {provider.name} · <a href={legalPath(locale, 'impressum')}>{legalUi[locale].impressum}</a></p>
    </section>
  </section>;
}
