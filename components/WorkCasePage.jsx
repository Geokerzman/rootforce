import Brief from '@/components/Brief';
import Cloudscape from '@/components/Cloudscape';
import Flowers from '@/components/Flowers';
import HeroSky from '@/components/HeroSky';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import VisualEffects from '@/components/VisualEffects';
import { albinaContent } from '@/lib/albina-content';
import { messages } from '@/lib/i18n';
import { albinaHomeScreens, albinaName, albinaPage, albinaScreenshots, workPath } from '@/lib/work';
import './ServicePage.css';
import './WorkSection.css';

const projectCounts = [28, 13, 101];
const featureScreenshots = ['treatments', 'prices', 'studio'];

function HomeScreens({ version, copy }) {
  const screenshot = `${albinaScreenshots}/${albinaHomeScreens[version]}`;
  return <div className="work-preview">
    <img className="work-desktop" src={`${screenshot}-desktop.webp`} width="1440" height="900"
      loading={copy ? 'lazy' : undefined} decoding="async" alt={copy ? `${copy[version]} — ${copy.desktop}` : ''} />
    <img className="work-mobile" src={`${screenshot}-mobile.webp`} width="390" height="844"
      loading={copy ? 'lazy' : undefined} decoding="async" alt={copy ? `${copy[version]} — ${copy.mobile}` : ''} />
  </div>;
}

export default function WorkCasePage({ locale }) {
  const { work, nav, motion, brief } = messages[locale];
  const content = albinaContent[locale];

  return <div className="service-page work-case" id="home">
    <SiteHeader locale={locale} page={albinaPage} contactAction={<a className="nav-cta" href="#contact">{nav.contact}</a>} />
    <main>
      <section className="hero service-hero" aria-labelledby="albina-title">
        <HeroSky priority />
        <div className="service-hero-inner">
          <a className="work-back mono" href={workPath(locale)}><span aria-hidden="true">←</span> {work.title}</a>
          <div className="service-hero-grid">
            <div>
              <p className="service-name">{work.projectType}</p>
              <h1 className="service-display-title" id="albina-title">{albinaName}</h1>
              <p className="service-hero-lead">{work.description}</p>
              <div className="service-hero-actions">
                <a className="button dark" href="#comparison">{content.compare} <span aria-hidden="true">↓</span></a>
                <a className="service-text-link" href="#experience-title">{content.explore} <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="service-board work-hero-board" aria-hidden="true">
              <div className="service-board-bar mono"><span>{albinaName}</span><span>− &nbsp; □ &nbsp; ×</span></div>
              <div className="work-hero-preview"><HomeScreens version="after" /></div>
            </div>
          </div>
          <div className="hero-footer mono service-hero-footer">
            <span>Next.js / React / Payload CMS</span>
            <button className="motion-toggle" type="button" aria-pressed="true">{motion.active}</button>
          </div>
        </div>
      </section>

      <section className="approach service-scope work-case-scope" aria-labelledby="brief-heading">
        <HeroSky />
        <div className="work-inner">
          <div className="service-problem">
            <p className="service-kicker mono">{content.briefLabel}</p>
            <h2 id="brief-heading">{content.headline}</h2>
            <p>{content.brief}</p>
          </div>
          <dl className="work-facts">
            {content.stats.map((label, index) => <div key={label}>
              <dt>{label}</dt>
              <dd>{projectCounts[index]}</dd>
            </div>)}
          </dl>
          <section id="comparison" className="work-comparison-section" aria-labelledby="comparison-title">
            <h2 id="comparison-title">{content.compare}</h2>
            <p>{content.compareNote}</p>
            <div className="work-comparison">
              {['before', 'after'].map(version => <figure className={`work-version work-version--${version}`} key={version}>
                <figcaption className="mono">{work[version]}</figcaption>
                <HomeScreens version={version} copy={work} />
              </figure>)}
            </div>
          </section>
        </div>
      </section>

      <section className="service-process work-features" aria-labelledby="experience-title">
        <div className="work-inner">
          <h2 id="experience-title">{content.explore}</h2>
          {content.features.map((feature, index) => {
            const screenshot = featureScreenshots[index];
            const isStudio = screenshot === 'studio';
            return <article className="work-feature" key={feature.title}>
              <div className="work-feature-copy">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <div className={isStudio ? 'work-comparison work-comparison--studio' : 'work-comparison'}>
                {['before', 'after'].map(version => {
                  const image = `${albinaScreenshots}/${screenshot}-${version === 'before' ? 'original' : 'current'}.webp`;
                  const height = isStudio && version === 'after' ? 2954 : 900;
                  return <figure className={`work-feature-screen work-feature-screen--${version}`} key={version}>
                    <figcaption><strong className="mono">{work[version]}</strong>{feature[version]}</figcaption>
                    <img src={image} width="1440" height={height} loading="lazy" decoding="async" alt="" />
                  </figure>;
                })}
              </div>
            </article>;
          })}
        </div>
      </section>

      <section className="work-foundation" aria-labelledby="foundation-title">
        <div className="work-inner">
          <h2 id="foundation-title">{content.foundation}</h2>
          <dl>
            {work.scope.map(item => <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>)}
          </dl>
        </div>
      </section>

      <section className="garden service-contact" id="contact">
        <Cloudscape />
        <div className="garden-copy">
          <h2>{content.contact}</h2>
          <Brief labels={brief} locale={locale} />
        </div>
        <Flowers />
        <SiteFooter locale={locale} />
      </section>
    </main>
    <VisualEffects labels={motion} />
  </div>;
}
