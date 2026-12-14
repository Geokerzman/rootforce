import ArrowUpRight from '@/components/ArrowUpRight';
import { messages } from '@/lib/i18n';
import { albinaName, albinaPath, albinaScreenshots, workPath } from '@/lib/work';
import './WorkSection.css';

export default function WorkSection({ locale }) {
  const copy = messages[locale].work;
  return <section id="work" className="work-section" aria-labelledby="work-title">
    <div className="work-inner work-entry">
      <div>
        <h2 id="work-title">{copy.title}</h2>
        <p>{copy.indexDescription}</p>
      </div>
      <a className="button dark" href={workPath(locale)}>{copy.openIndex} <ArrowUpRight /></a>
    </div>
    <a className="work-featured" href={albinaPath(locale)}>
      <img src={albinaScreenshots + '/home-current-desktop.webp'} alt="" loading="lazy" />
      <div><p className="mono">{copy.projectType}</p><h3>{albinaName}</h3><span>{copy.openCase} <ArrowUpRight /></span></div>
    </a>
  </section>;
}
