import ArrowUpRight from '@/components/ArrowUpRight';
import { blogPath, journal } from '@/lib/blog';
import Brand from '@/components/Brand';
import { BriefTrigger } from '@/components/Brief';
import HeaderState from '@/components/HeaderState';
import LanguageSelect from '@/components/LanguageSelect';
import NavigationMenu from '@/components/NavigationMenu';
import { localePath, messages } from '@/lib/i18n';
import { legalPath, legalUi } from '@/lib/legal';
import { servicePath, serviceUi } from '@/lib/services';
import { workPage, workPath } from '@/lib/work';
import './SiteHeader.css';

export default function SiteHeader({ locale, service, document, page, contactAction }) {
  const t = messages[locale];
  const legal = legalUi[locale];
  const home = localePath(locale);
  const pagePath = service ? `services/${service}` : document || page;
  const variant = service || page ? 'service' : document ? 'legal' : 'landing';

  return <header className={`site-header ${variant}-header`}>
    <HeaderState />
    <Brand label={t.homeLabel} href={pagePath ? home : undefined} />
    <nav className={document ? 'legal-header-nav' : undefined} aria-label={t.navigation}>
      {service && <a className="service-header-home" href={`${home}#approach`}>{serviceUi[locale].back}</a>}
      {document && <a className="legal-home-link" href={home}>{legal.homeShort} <ArrowUpRight /></a>}
      {variant === 'landing' && <div className="landing-shortcuts">
        <a href="#approach" data-sections="approach services"><span className="nav-index">01</span>{t.nav.services}</a>
        <a href="#process" data-sections="process"><span className="nav-index">02</span>{t.nav.process}</a>
        <a href="#work" data-sections="work"><span className="nav-index">03</span>{t.work.title}</a>
        <a href={blogPath(locale)}><span className="nav-index">04</span>{journal[locale].title}</a>
      </div>}
      {contactAction}
      <LanguageSelect locale={locale} label={t.language} pagePath={pagePath} />
      <NavigationMenu label={t.nav.menu}>
        <div>
          <p className="site-menu-label mono">{t.nav.services}</p>
          <ul aria-label={t.nav.services}>
            <li><a href={`${home}#approach`}>{serviceUi[locale].back}</a></li>
            {t.studio.services.map(({ slug, title }) => <li key={slug || 'advertising'}>
              <a href={slug ? servicePath(locale, slug) : `${home}#advertising`}
                aria-current={slug && service === slug ? 'page' : undefined}>{title}</a>
            </li>)}
          </ul>
        </div>
        <div>
          <p className="site-menu-label mono">{t.nav.pages}</p>
          <ul aria-label={t.nav.pages}>
            <li><a href={home} aria-current={!pagePath ? 'page' : undefined}>{t.nav.home}</a></li>
            <li><a href={`${home}#process`}>{t.nav.process}</a></li>
            <li><a href={workPath(locale)} aria-current={page === workPage ? 'page' : undefined}>{t.work.title}</a></li>
            <li><a href={blogPath(locale)} aria-current={page === 'blog' ? 'page' : undefined}>{journal[locale].title}</a></li>
            <li>{service ? <BriefTrigger>{t.nav.contact}</BriefTrigger> : <a href={`${home}#contact`}>{t.nav.contact}</a>}</li>
          </ul>
          <p className="site-menu-label mono">{legal.navigation}</p>
          <ul aria-label={legal.navigation}>
            {['impressum', 'datenschutz'].map(item => <li key={item}>
              <a href={legalPath(locale, item)} aria-current={document === item ? 'page' : undefined}>{legal[item]}</a>
            </li>)}
          </ul>
        </div>
      </NavigationMenu>
    </nav>
  </header>;
}
