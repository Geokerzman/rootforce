import AsciiMark from '@/components/AsciiMark';
import AsciiObject from '@/components/AsciiObject';
import MotionControl from '@/components/MotionControl';
import Brief, { BriefTrigger } from '@/components/Brief';
import './Landing.css';
import ServiceIcon3D from '@/components/ServiceIcon3D';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import WorkSection from '@/components/WorkSection';
import { messages } from '@/lib/i18n';
import { servicePath } from '@/lib/services';
import { asciiTerrain } from '@/lib/ascii3d';
import StructuredData from '@/components/StructuredData';
import { homeStructuredData } from '@/lib/structured-data';
import { Fragment } from 'react';

const terrain = asciiTerrain(320, 40, 0);

function Lines({ lines }) {
  return lines.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>);
}

function Terrain({ className }) {
  return <div className={`rf-terrain ${className}`} aria-hidden="true"><pre>{terrain}</pre></div>;
}

export default function Landing({ locale }) {
  const t = messages[locale];
  const steps = t.studio.steps.map(step => {
    const [number, name] = step.title.split(' / ');
    return { ...step, number, name };
  });

  return <Brief labels={t.brief} locale={locale}>
    <StructuredData data={homeStructuredData(locale)} />
    <SiteHeader locale={locale} contactAction={
      <BriefTrigger className="nav-cta">{t.nav.contact} <span aria-hidden="true">↗</span></BriefTrigger>
    } />
    <main className="rf">
      <section id="home" className="rf-hero">
        <div className="rf-frame">
          <span className="rf-cross" aria-hidden="true" /><span className="rf-cross" aria-hidden="true" />
          <span className="rf-cross" aria-hidden="true" /><span className="rf-cross" aria-hidden="true" />
          <div className="rf-stage">
            <AsciiObject shape="knot" motion="knot" cols={132} rows={66} scale={66 / 7.6} follow className="rf-knot" />
            <span className="rf-bit b1" aria-hidden="true" /><span className="rf-bit b2" aria-hidden="true" /><span className="rf-bit b3" aria-hidden="true" />
            <p className="rf-wordmark" aria-hidden="true">rootforce</p>
            <p className="rf-figure mono" aria-hidden="true"><span className="rf-pointer" /><span><b>[ FIG. 01 ]</b><br />{t.hero.figure[0]}<br />{t.hero.figure[1]}</span></p>
          </div>
          <h1>{t.hero.intro}</h1>
          <div className="rf-actions">
            <BriefTrigger className="button light">{t.nav.contact} <span aria-hidden="true">↗</span></BriefTrigger>
            <a className="button outline" href="#services">{t.hero.cta} <span aria-hidden="true">↓</span></a>
          </div>
          <div className="rf-hero-foot mono">
            <span>[ {t.hero.journey} ]</span>
            <span className="rf-tags"><span>{t.hero.studio}</span><span>{t.hero.motto}</span></span>
            <MotionControl labels={t.motion} />
          </div>
        </div>
      </section>

      <section id="approach" className="rf-statement">
        <div className="rf-label mono"><span>{t.studio.chapter}</span><span>{t.studio.craft}</span></div>
        <div className="rf-statement-body">
          <AsciiMark cols={56} rows={28} className="rf-statement-mark" />
          <p className="mono rf-kicker">{t.studio.kicker}</p>
          <h2>{t.studio.title[0]} {t.studio.title[1]}<span>{t.studio.title[2]}</span></h2>
          <p className="rf-lead"><Lines lines={t.studio.lead} /></p>
        </div>
      </section>

      <section id="services" className="rf-services" aria-labelledby="services-title">
        <div className="rf-wrap">
          <div className="rf-head">
            <div><p className="rf-label-inline mono">{t.studio.servicesLabel}</p><h2 id="services-title">{t.nav.services}</h2></div>
            <p className="mono rf-head-note">{t.studio.seed}</p>
          </div>
          <div className="rf-service-list">
            {t.studio.services.map((service, index) => <article className="rf-service" key={service.title} id={service.slug || 'advertising'}>
              <span className="rf-service-number mono">{String(index + 1).padStart(2, '0')}</span>
              <div className="rf-service-title">
                <h3>{service.slug ? <a href={servicePath(locale, service.slug)}>{service.title}</a> : service.title}</h3>
                <span className="mono">{service.label}</span>
              </div>
              <p>{service.description}</p>
              <ServiceIcon3D glyph={service.glyph} phase={index * 1.3} />
            </article>)}
          </div>
        </div>
      </section>

      <section id="process" className="rf-process" aria-labelledby="process-title">
        <div className="rf-head">
          <div><p className="rf-label-inline mono">{t.studio.processLabel}</p><h2 id="process-title"><Lines lines={t.studio.processTitle} /></h2></div>
          <p className="rf-head-copy"><Lines lines={t.studio.lead} /></p>
        </div>
        <div className="rf-diagram">
          <div className="rf-diagram-bar mono" aria-hidden="true"><span>FIG. 02 — {t.studio.processLabel}</span><span>{t.hero.journey}</span></div>
          <ol>
            {steps.map(step => <li key={step.title}>
              <span className="mono rf-node-number">{step.number}</span>
              <span className="rf-node mono">{step.name}</span>
              <p>{step.description}</p>
            </li>)}
          </ol>
          <span className="rf-loop mono">{t.studio.loop}</span>
        </div>
      </section>

      <section className="rf-principle">
        <Terrain className="rf-principle-terrain" />
        <div className="rf-principle-copy">
          <p className="rf-label-inline mono">{t.hero.motto}</p>
          <p className="rf-principle-text">{t.studio.outro[0]} <span>{t.studio.outro[1]}</span></p>
          <a href="#contact" className="rf-principle-link mono">{t.studio.cta} <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <WorkSection locale={locale} />

      <section id="contact" className="rf-contact">
        <div className="rf-contact-band" aria-hidden="true">
          <Terrain className="rf-contact-terrain" />
          <span className="rf-bit b1" /><span className="rf-bit b2" /><span className="rf-bit b3" />
        </div>
        <div className="rf-label mono"><span>{t.contact.chapter}</span><span>{t.contact.care}</span></div>
        <div className="rf-contact-grid">
          <div className="rf-contact-copy">
            <p className="rf-label-inline mono">{t.contact.eyebrow}</p>
            <h2>{t.contact.title[0]} {t.contact.title[1]}{t.contact.title[2]}</h2>
            <p><Lines lines={t.contact.description} /></p>
            <span className="mono rf-note">{t.contact.note}</span>
          </div>
          <div className="rf-brief-card">
            <div className="rf-brief-bar mono" aria-hidden="true"><span>~/rootforce — brief</span><span>− □ ×</span></div>
            <p className="mono rf-label-inline">{t.brief.eyebrow}</p>
            <p className="rf-brief-title">{t.brief.title}</p>
            <ol className="rf-brief-fields">
              {[t.brief.project, t.brief.email, t.brief.idea].map((field, index) => <li key={field}><span className="mono">{String(index + 1).padStart(2, '0')}</span>{field}</li>)}
            </ol>
            <BriefTrigger className="button dark" id="brief-open">{t.brief.open} <span aria-hidden="true">↗</span></BriefTrigger>
          </div>
        </div>
        <SiteFooter locale={locale} />
      </section>
    </main>
  </Brief>;
}
