import AsciiMark from '@/components/AsciiMark';
import MotionControl from '@/components/MotionControl';
import Brief, { BriefTrigger } from '@/components/Brief';
import './Landing.css';
import ServiceIcon from '@/components/ServiceIcon';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import WorkSection from '@/components/WorkSection';
import { messages } from '@/lib/i18n';
import { servicePath } from '@/lib/services';
import StructuredData from '@/components/StructuredData';
import { homeStructuredData } from '@/lib/structured-data';
import { Fragment } from 'react';

function Lines({ lines }) {
  return lines.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>);
}

export default function Landing({ locale }) {
  const t = messages[locale];
  return <Brief labels={t.brief} locale={locale}>
    <StructuredData data={homeStructuredData(locale)} />
    <SiteHeader locale={locale} contactAction={
      <BriefTrigger className="nav-cta">{t.nav.contact} <span aria-hidden="true">↗</span></BriefTrigger>
    } />
    <main>
      <section id="home" className="signal-hero">
        <div className="signal-frame">
          <div className="signal-stage">
            <AsciiMark />
            <span className="signal-caption mono">[ FIG. 01 ]<br />ROOTFORCE / ASCII</span>
            <div className="signal-name">rootforce</div>
          </div>
          <h1>{t.hero.intro}</h1>
          <div className="signal-actions">
            <BriefTrigger className="button light">{t.nav.contact} ↗</BriefTrigger>
            <a className="button outline" href="#approach">{t.hero.cta} ↓</a>
          </div>
          <div className="signal-foot mono"><span>[ {t.hero.journey} ]</span><MotionControl labels={t.motion} /></div>
        </div>
      </section>
      <section id="approach" className="approach studio">
        <div className="section-label mono"><span>{t.studio.chapter}</span><span>{t.studio.craft}</span></div>
        <div className="studio-intro"><AsciiMark />
          <div><p className="mono studio-kicker">{t.studio.kicker}</p><h2>{t.studio.title[0]}<br />{t.studio.title[1]}<span>{t.studio.title[2]}</span></h2><p className="studio-lead"><Lines lines={t.studio.lead} /></p></div>
        </div>
        <div className="studio-services">
          <div className="services-label mono">{t.studio.servicesLabel}<span>↓</span></div>
          {t.studio.services.map((service, index) => <article className="service-row" key={service.title} id={service.slug || 'advertising'}>
            <span className="service-number mono">{String(index + 1).padStart(2, '0')}</span>
            <h3>{service.slug ? <a className="service-title-link" href={servicePath(locale, service.slug)}>{service.title}</a> : service.title}<span className="service-en mono">{service.label}</span></h3>
            <p>{service.description}</p>
            <span className={`service-glyph${service.glyph === '</>' ? ' code-glyph' : ''}`} aria-hidden="true"><ServiceIcon glyph={service.glyph} /></span>
          </article>)}
        </div>
        <div className="studio-process" id="process">
          <div><p className="mono">{t.studio.processLabel}</p><h3><Lines lines={t.studio.processTitle} /></h3></div>
          <ol>{t.studio.steps.map(step => <li key={step.title}><span className="mono">{step.title}</span><p>{step.description}</p></li>)}</ol>
        </div>
        <div className="studio-outro"><p>{t.studio.outro[0]}<br /><span>{t.studio.outro[1]}</span></p><a href="#contact">{t.studio.cta}<span>↗</span></a></div>
      </section>
      <WorkSection locale={locale} />
      <section id="contact" className="garden">
        <AsciiMark />
        <div className="section-label mono"><span>{t.contact.chapter}</span><span>{t.contact.care}</span></div>
        <div className="garden-copy">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2>{t.contact.title[0]}<br />{t.contact.title[1]}<em>{t.contact.title[2]}</em></h2>
          <p><Lines lines={t.contact.description} /></p>
          <BriefTrigger className="button dark" id="brief-open">{t.brief.open} <span aria-hidden="true">↗</span></BriefTrigger>
          <span className="garden-note mono">{t.contact.note}</span>
        </div>
        <SiteFooter locale={locale} />
      </section>
    </main>

  </Brief>;
}
