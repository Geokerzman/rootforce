import Brand from '@/components/Brand';
import { localePath, messages } from '@/lib/i18n';
import { legalPath, legalUi } from '@/lib/legal';
import { servicePath } from '@/lib/services';
import { workPath } from '@/lib/work';

export default function SiteFooter({ locale, document }) {
  const t = messages[locale];
  const ui = legalUi[locale];
  const root = localePath(locale);
  const home = document ? root : '#home';

  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <Brand label={t.homeLabel} href={root} />
        <span className="footer-tagline">{t.contact.footer}</span>
      </div>
      <nav className="footer-columns" aria-label={t.navigation}>
        <div>
          <p className="mono">{t.nav.services}</p>
          {t.studio.services.filter(service => service.slug).map(service => <a key={service.slug} href={servicePath(locale, service.slug)}>{service.title}</a>)}
        </div>
        <div>
          <p className="mono">{t.nav.pages}</p>
          <a href={root}>{t.nav.home}</a>
          <a href={`${root}#process`}>{t.nav.process}</a>
          <a href={workPath(locale)}>{t.work.title}</a>
          <a href={`${root}#contact`}>{t.nav.contact}</a>
        </div>
      </nav>
    </div>
    <nav className="footer-legal mono" aria-label={ui.navigation}>
      <span>© 2026 rootforce.dev</span>
      <a href={legalPath(locale, 'impressum')} aria-current={document === 'impressum' ? 'page' : undefined}>{ui.impressum}</a>
      <a href={legalPath(locale, 'datenschutz')} aria-current={document === 'datenschutz' ? 'page' : undefined}>{ui.datenschutz}</a>
      <a className="footer-home" href={home}>{document ? `← ${ui.home}` : t.contact.top}</a>
    </nav>
    <p className="footer-wordmark" aria-hidden="true">rootforce</p>
  </footer>;
}
