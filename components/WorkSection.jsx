import { messages } from '@/lib/i18n';
import { albinaName, albinaPath, albinaScreenshots } from '@/lib/work';
import './WorkSection.css';

export default function WorkSection({ locale }) {
  const copy = messages[locale].work;
  return <section id="work" className="work-section" aria-labelledby="work-title">
    <div className="work-inner">
      <h2 className="work-title" id="work-title">{copy.title}</h2>
      <a className="work-card" href={albinaPath(locale)} aria-labelledby="albina-preview-title albina-preview-action">
        <div className="work-card-copy">
          <p className="work-project-type mono">{copy.projectType}</p>
          <h3 id="albina-preview-title">{albinaName}</h3>
          <p className="work-description">{copy.description}</p>
          <span className="work-card-action" id="albina-preview-action">{copy.openCase} <span aria-hidden="true">↗</span></span>
        </div>
        <img src={`${albinaScreenshots}/after-desktop.webp`} width="1440" height="900" loading="lazy" decoding="async" alt="" />
      </a>
    </div>
  </section>;
}
