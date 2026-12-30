import en from './en.json';
import de from './de.json';
import ru from './ru.json';
import { localePath } from '@/lib/i18n';
import { localizedAlternates, socialMetadata } from '@/lib/seo';

const catalog = [
  ['ai-app-production-failures', 'ai-code-repair', 'vibe-coding-repair-cost'],
  ['vibe-coding-repair-cost', 'ai-code-repair', 'refactor-or-rebuild'],
  ['lovable-launch-checklist', 'development', 'saas-security-checklist'],
  ['saas-security-checklist', 'consulting', 'ai-code-acceptance'],
  ['refactor-or-rebuild', 'ai-code-repair', 'ai-project-handover'],
  ['traffic-without-enquiries', 'redesign', 'website-cost-germany'],
  ['backend-outsourcing-agencies', 'development', 'ai-project-handover'],
  ['custom-vs-off-the-shelf', 'consulting', 'backend-outsourcing-agencies'],
  ['website-after-launch', 'development', 'traffic-without-enquiries'],
  ['website-cost-germany', 'design', 'website-after-launch'],
  ['ai-code-acceptance', 'consulting', 'ai-project-handover'],
  ['ai-project-handover', 'development', 'ai-app-production-failures'],
  ['website-timeline', 'design', 'website-preparation', '2026-12-22'],
  ['website-preparation', 'design', 'freelancer-or-studio', '2026-12-22'],
  ['freelancer-or-studio', 'consulting', 'diy-website-or-hire', '2026-12-22'],
  ['website-or-instagram', 'design', 'website-timeline', '2026-12-22'],
  ['diy-website-or-hire', 'design', 'website-or-instagram', '2026-12-22'],
  ['when-to-redesign', 'redesign', 'redesign-without-losing-google', '2026-12-22'],
  ['redesign-without-losing-google', 'redesign', 'before-advertising', '2026-12-22'],
  ['app-development-cost', 'development', 'app-idea-first-steps', '2026-12-22'],
  ['app-idea-first-steps', 'development', 'app-development-cost', '2026-12-22'],
  ['developer-disappeared', 'development', 'ai-website-fix', '2026-12-22'],
  ['ai-website-fix', 'ai-code-repair', 'developer-disappeared', '2026-12-22'],
  ['before-advertising', 'consulting', 'when-to-redesign', '2026-12-22'],
  ['will-ai-replace-workers', 'ai-automation', 'why-hire-developers', '2026-12-30'],
  ['why-hire-developers', 'development', 'ai-code-acceptance', '2026-12-30'],
];

const firstPublished = '2026-12-18';
const editorialUpdate = '2026-12-27';
export const blogDates = Object.fromEntries(catalog.map(([slug, , , date = firstPublished, modified]) =>
  [slug, modified ?? (date > editorialUpdate ? date : editorialUpdate)]));
export const blogUpdated = Object.values(blogDates).sort().at(-1);
export const blogSlugs = catalog.map(([slug]) => slug);
export const blogPath = (locale, slug) => localePath(locale) + 'blog/' + (slug ? slug + '/' : '');
export const journal = {
  en: { title: 'Blog', intro: 'What to budget, what to test and when to bring in a developer. Field notes for founders and agencies.', all: 'All articles', next: 'Read next', contents: 'In this article', related: 'Related service', discuss: 'Discuss this project', more: 'Related articles' },
  de: { title: 'Blog', intro: 'Was kostet das Projekt? Was muss vor dem Start funktionieren? Entscheidungshilfen für Gründer und Agenturen.', all: 'Alle Beiträge', next: 'Weiterlesen', contents: 'Inhalt', related: 'Passende Leistung', discuss: 'Projekt besprechen', more: 'Passende Beiträge' },
  ru: { title: 'Блог', intro: 'Как оценить бюджет, принять работу и понять, когда пора подключить разработчика. Разборы для основателей и агентств.', all: 'Все статьи', next: 'Читайте дальше', contents: 'В статье', related: 'Услуга', discuss: 'Обсудить проект', more: 'По теме' },
};

// Count visible prose in both article formats. Time spent using widgets varies by reader.
function readingMinutes({ answer, sections }) {
  const parts = [answer];
  for (const section of sections) {
    parts.push(section.heading);
    for (const block of section.blocks ?? [section]) {
      if (block.text) parts.push(block.text);
      parts.push(...(block.paragraphs ?? []), ...(block.list ?? []), ...(block.table ?? []).flat());
    }
  }
  const words = parts.join(' ').match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) ?? [];
  return Math.max(1, Math.ceil(words.length / 200));
}

export function posts(locale) {
  const entries = catalog.map(([slug, service, next, date = firstPublished], index) => {
    const article = ({ en, de, ru })[locale][slug];
    return {
      ...article, slug, service, next, date, modified: blogDates[slug], minutes: readingMinutes(article),
      number: String(index + 1).padStart(2, '0'), image: '/blog/' + slug + '.png',
    };
  });
  // Newest first; articles from the same day keep the catalog order.
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export function blogMetadata(locale, slug) {
  const post = posts(locale).find(item => item.slug === slug);
  const title = (post?.seoTitle || post?.title || journal[locale].title + ' — ' + messagesTitle[locale]) + ' | rootforce';
  const description = post?.description || journal[locale].intro;
  const social = socialMetadata(locale, blogPath(locale, slug), title, description);
  if (post) {
    Object.assign(social.openGraph, { type: 'article', publishedTime: post.date, modifiedTime: post.modified });
  }
  return { title, description, alternates: localizedAlternates(locale, lang => blogPath(lang, slug)), ...social };
}
const messagesTitle = { en: 'AI code repair, web development and costs', de: 'KI-Code, Webentwicklung und Kosten', ru: 'Разработка, исправление AI-кода и цены' };
