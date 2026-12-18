import { blogPath, journal } from '@/lib/blog';
import CookieConsent from '@/components/CookieConsent';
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
          <a href={blogPath(locale)}>{journal[locale].title}</a>
          <a href={`${root}#contact`}>{t.nav.contact}</a>
        </div>
        <div>
          <p className="mono">{t.nav.socialMedia}</p>
          <a className="footer-social" href="https://www.linkedin.com/company/rootforce-dev" target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2ZM5.3 3.2a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2ZM3.5 9v11.5h3.6V9Zm5.8 0v11.5h3.6v-5.7c0-1.5.3-2.9 2.1-2.9s1.9 1.6 1.9 3v5.6h3.6v-6.3c0-3.1-.7-5.5-4.3-5.5-1.7 0-2.9.9-3.4 1.9V9Z" />
            </svg>
            LinkedIn
          </a>
          <a className="footer-social" href="https://wa.me/491602318360" target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M12 0a11.9 11.9 0 0 0-10.3 17.85L0 24l6.3-1.65A11.9 11.9 0 1 0 12 0Zm0 2a9.9 9.9 0 1 1-5.4 18.2l-3.75.99 1.02-3.66A9.9 9.9 0 0 1 12 2Z" />
              <path d="M8.6 6.4c.3 0 .5.1.7.6l1.1 2.6c.1.3 0 .5-.2.8l-.9 1.1c-.2.2-.2.4 0 .7a10 10 0 0 0 4.5 3.8c.3.1.5.1.7-.2l1.3-1.6c.2-.3.5-.3.8-.2l2.5 1.2c.3.2.4.3.4.5 0 1.8-1.7 3.1-3.5 3-3.9-.3-9.9-5.3-10.1-9 0-1.3.5-2.2 1.3-3 .3-.3.6-.3 1.4-.3Z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </nav>
    </div>
    <nav className="footer-legal mono" aria-label={ui.navigation}>
      <span>© 2026 rootforce.dev</span>
      <a href={legalPath(locale, 'impressum')} aria-current={document === 'impressum' ? 'page' : undefined}>{ui.impressum}</a>
      <a href={legalPath(locale, 'datenschutz')} aria-current={document === 'datenschutz' ? 'page' : undefined}>{ui.datenschutz}</a>
      <CookieConsent locale={locale} privacy={legalPath(locale, 'datenschutz')} />
      <a className="footer-home" href={home}>{document ? `← ${ui.home}` : t.contact.top}</a>
    </nav>
    <p className="footer-wordmark" aria-hidden="true">rootforce</p>
  </footer>;
}
