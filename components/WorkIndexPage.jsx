import HeroSky from '@/components/HeroSky';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { localePath, messages } from '@/lib/i18n';
import { albinaHomeScreens, albinaName, albinaPath, albinaScreenshots, workPage } from '@/lib/work';
import './ServicePage.css';
import './WorkSection.css';

export default function WorkIndexPage({ locale }) {
  const { work, nav } = messages[locale];
  const home = localePath(locale);

  return <div className="service-page" id="home">
    <SiteHeader locale={locale} page={workPage} contactAction={<a className="nav-cta" href={`${home}#contact`}>{nav.contact}</a>} />
    <main>
      <section className="hero service-hero">
        <HeroSky priority />
        <div className="service-hero-inner work-index-heading">
          <a className="work-back mono" href={home}><span aria-hidden="true">←</span> {nav.home}</a>
          <h1 className="service-display-title">{work.title}</h1>
          <p className="service-hero-lead">{work.indexDescription}</p>
        </div>
      </section>
      <div className="work-section work-index-list">
        <div className="work-inner">
          <a className="work-card" href={albinaPath(locale)} aria-labelledby="albina-preview-title albina-preview-action">
            <div>
              <p className="work-project-type mono">{work.projectType}</p>
              <h2 id="albina-preview-title">{albinaName}</h2>
              <p className="work-description">{work.description}</p>
              <span className="work-card-action" id="albina-preview-action">{work.openCase} <span aria-hidden="true">↗</span></span>
            </div>
            <img src={`${albinaScreenshots}/${albinaHomeScreens.after}-desktop.webp`} width="1440" height="900" decoding="async" alt="" />
          </a>
        </div>
      </div>
    </main>
    <div className="work-footer"><SiteFooter locale={locale} /></div>
  </div>;
}
