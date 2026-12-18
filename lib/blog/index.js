import en from './en.json';
import de from './de.json';
import ru from './ru.json';
import { localePath } from '@/lib/i18n';
import { localizedAlternates, socialMetadata, absoluteUrl } from '@/lib/seo';

const sources = {
  stripe: ['Stripe · Webhooks', 'https://docs.stripe.com/webhooks#handle-duplicate-events'],
  lovable: ['Lovable · Security', 'https://docs.lovable.dev/features/security'],
  github: ['Lovable · GitHub', 'https://docs.lovable.dev/integrations/github'],
  asvs: ['OWASP ASVS', 'https://owasp.org/www-project-application-security-verification-standard/'],
  rls: ['Supabase · Row Level Security', 'https://supabase.com/docs/guides/database/postgres/row-level-security'],
  search: ['Google Search Console', 'https://support.google.com/webmasters/answer/7576553'],
  rates: ['Freelancer-Kompass 2026', 'https://www.freelancermap.de/marktstudie'],
};

const catalog = [
  ['ai-app-production-failures', 'ai-code-repair', ['stripe'], 'vibe-coding-repair-cost'],
  ['vibe-coding-repair-cost', 'ai-code-repair', ['rates'], 'refactor-or-rebuild'],
  ['lovable-launch-checklist', 'development', ['lovable','rls','github'], 'saas-security-checklist'],
  ['saas-security-checklist', 'consulting', ['asvs','rls','stripe'], 'ai-code-acceptance'],
  ['refactor-or-rebuild', 'ai-code-repair', [], 'ai-project-handover'],
  ['traffic-without-enquiries', 'redesign', ['search'], 'website-cost-germany'],
  ['backend-outsourcing-agencies', 'development', [], 'ai-project-handover'],
  ['custom-vs-off-the-shelf', 'consulting', [], 'backend-outsourcing-agencies'],
  ['website-after-launch', 'development', ['search'], 'traffic-without-enquiries'],
  ['website-cost-germany', 'design', ['rates'], 'website-after-launch'],
  ['ai-code-acceptance', 'consulting', ['asvs'], 'ai-project-handover'],
  ['ai-project-handover', 'development', ['github'], 'ai-app-production-failures'],
];

export const published = '2026-12-18';
export const blogSlugs = catalog.map(([slug]) => slug);
export const blogPath = (locale, slug) => localePath(locale) + 'blog/' + (slug ? slug + '/' : '');
export const journal = {
  en: { title: 'Blog', intro: 'What to budget, what to test and when to bring in a developer. Field notes for founders and agencies.', all: 'All articles', next: 'Read next', contents: 'In this article', related: 'Related service', sources: 'References', discuss: 'Discuss this project' },
  de: { title: 'Blog', intro: 'Was kostet das Projekt? Was muss vor dem Start funktionieren? Entscheidungshilfen für Gründer und Agenturen.', all: 'Alle Beiträge', next: 'Weiterlesen', contents: 'Inhalt', related: 'Passende Leistung', sources: 'Quellen', discuss: 'Projekt besprechen' },
  ru: { title: 'Блог', intro: 'Как оценить бюджет, принять работу и понять, когда пора подключить разработчика. Разборы для основателей и агентств.', all: 'Все статьи', next: 'Читайте дальше', contents: 'В статье', related: 'Услуга', sources: 'Источники', discuss: 'Обсудить проект' },
};

export function posts(locale) {
  return catalog.map(([slug, service, refs, next], index) => ({
    ...({ en, de, ru })[locale][slug], slug, service, next, sources: refs.map(key => sources[key]),
    number: String(index + 1).padStart(2, '0'), image: '/blog/' + slug + '.png',
  }));
}

export function blogMetadata(locale, slug) {
  const post = posts(locale).find(item => item.slug === slug);
  const title = (post?.title || journal[locale].title + ' — ' + messagesTitle[locale]) + ' | rootforce';
  const description = post?.description || journal[locale].intro;
  const social = socialMetadata(locale, blogPath(locale, slug), title, description);
  if (post) {
    const url = absoluteUrl(post.image);
    Object.assign(social.openGraph, { type: 'article', publishedTime: published, images: [{ url, width: 1200, height: 630, alt: post.title }] });
    social.twitter.images = [url];
  }
  return { title, description, alternates: localizedAlternates(locale, lang => blogPath(lang, slug)), ...social };
}
const messagesTitle = { en: 'AI code repair, web development and costs', de: 'KI-Code, Webentwicklung und Kosten', ru: 'Разработка, исправление AI-кода и цены' };
