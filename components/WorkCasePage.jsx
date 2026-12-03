import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { localePath, messages } from '@/lib/i18n';
import { albinaName, albinaPage, albinaScreenshots } from '@/lib/work';
import './WorkSection.css';

export default function WorkCasePage({ locale }) {
  const { work: copy, nav } = messages[locale];
  const home = localePath(locale);

  return <>
    <SiteHeader locale={locale} page={albinaPage} contactAction={<a className="nav-cta" href={`${home}#contact`}>{nav.contact}</a>} />
    <main id="home" className="work-section work-case">
      <article className="work-inner" aria-labelledby="albina-title">
        <a className="work-back mono" href={`${home}#work`}><span aria-hidden="true">←</span> {copy.title}</a>
        <header className="work-project">
          <div>
            <p className="work-project-type mono">{copy.projectType}</p>
            <h1 id="albina-title">{albinaName}</h1>
          </div>
          <p className="work-description">{copy.description}</p>
        </header>
        <div className="work-comparison">
          {['before', 'after'].map(version => <figure className={`work-version work-version--${version}`} key={version}>
            <figcaption className="mono">{copy[version]}</figcaption>
            <div className="work-preview">
              <img className="work-desktop" src={`${albinaScreenshots}/${version}-desktop.webp`}
                width="1440" height="900" decoding="async" alt={`${copy[version]} — ${copy.desktop}`} />
              <img className="work-mobile" src={`${albinaScreenshots}/${version}-mobile.webp`}
                width="390" height="844" decoding="async" alt={`${copy[version]} — ${copy.mobile}`} />
            </div>
          </figure>)}
        </div>
        <dl className="work-scope">
          {copy.scope.map(item => <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.description}</dd>
          </div>)}
        </dl>
      </article>
    </main>
    <div className="work-footer"><SiteFooter locale={locale} /></div>
  </>;
}
