import ArticleBudget from './ArticleBudget';
import ArticleTool from './ArticleTool';
import Brief, { BriefTrigger } from './Brief';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ArrowUpRight from './ArrowUpRight';
import StructuredData from './StructuredData';
import { blogPath, posts, journal } from '@/lib/blog';
import { messages, localePath } from '@/lib/i18n';
import { servicePath } from '@/lib/services';
import { agencyPilot } from '@/lib/service-offers';
import { blogStructuredData } from '@/lib/structured-data';
import './Blog.css';

function Plate({ post, eager }) {
  return <img className="plate" width="1200" height="630" src={post.image} alt="" loading={eager ? 'eager' : 'lazy'} />;
}

function ReadingTime({ locale, minutes }) {
  const unit = { en: 'min read', de: 'Min. Lesezeit', ru: 'мин чтения' }[locale];
  return <time dateTime={`PT${minutes}M`}>{minutes} {unit}</time>;
}

function Index({ locale, entries, ui }) {
  return <>
    <div className="journal-mast">
      <h1>{ui.title}<sup className="mono">[ {entries.length} ]</sup></h1>
      <p>{ui.intro}</p>
    </div>
    <div className="journal-grid">{entries.map((item, i) =>
      <a className="journal-card" key={item.slug} href={blogPath(locale, item.slug)}>
        <Plate post={item} eager={i === 0} />
        <div>
          <span className="mono"><span>{item.number} / {item.topic} · <ReadingTime locale={locale} minutes={item.minutes} /></span><ArrowUpRight /></span>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      </a>
    )}</div>
  </>;
}

function ArticleFigure({ diagram, locale, number }) {
  const { title, steps, footer, calculator, labels, widget } = diagram;
  return <figure className="article-figure">
    <figcaption className="mono"><span>Fig. {number} — {title}</span><span aria-hidden="true">{widget ? '[ + ]' : calculator ? '[ € ]' : '01 → 02 → 03'}</span></figcaption>
    {widget ? <ArticleTool tool={diagram} locale={locale} /> : calculator
      ? <ArticleBudget locale={locale} calculator={calculator} labels={labels} />
      : <div className="article-flow">
        <div className="flow-steps">
          {steps.map(({ label, text }, i) => <div className="flow-step" key={label}>
            <span className="flow-number mono">0{i + 1}</span>
            <span className="flow-node mono">{label}</span>
            <p>{text}</p>
          </div>)}
        </div>
        <div className="flow-return mono"><span>{footer}</span></div>
      </div>}
  </figure>;
}

function Comparison({ rows, heading }) {
  const [columns, ...body] = rows;
  return <table aria-label={heading}>
    <thead><tr>{columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
    <tbody>{body.map(([name, ...values]) =>
      <tr key={name}>
        <th scope="row">{name}</th>
        {values.map((value, i) => <td key={columns[i + 1]}>{value}</td>)}
      </tr>
    )}</tbody>
  </table>;
}

// Newer articles store their content as ordered blocks.
function Block({ block: { text, list, table, diagram, source }, locale, heading, number }) {
  if (source) return <a className="journal-source" href={source.url}>{source.label} <ArrowUpRight /></a>;
  if (text) return <p>{text}</p>;
  if (list) return <ul>{list.map(item => <li key={item}>{item}</li>)}</ul>;
  if (table) return <Comparison rows={table} heading={heading} />;
  return <ArticleFigure diagram={diagram} locale={locale} number={number} />;
}

function Article({ locale, post, ui, next, links }) {
  const service = messages[locale].studio.services.find(item => item.slug === post.service);
  const pilot = post.slug === 'backend-outsourcing-agencies' ? agencyPilot[locale] : null;
  const toc = post.sections.map(({ heading }, i) => <a key={heading} href={'#s'+i}>{heading}</a>);
  const figures = post.sections.flatMap(({ blocks = [] }) => blocks.filter(block => block.diagram));
  return <article>
    <header className="journal-intro">
      <div>
        <span className="mono">[ {post.number} ] / {post.topic}</span>
        <h1>{post.title}</h1>
        <div className="mono">rootforce · <time dateTime={post.date}>{new Date(post.date).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })}</time> · <ReadingTime locale={locale} minutes={post.minutes} /></div>
      </div>
      <Plate post={post} eager />
    </header>
    <div className="journal-layout">
      <nav className="journal-toc">
        <p className="mono">{ui.contents}</p>
        {toc}
      </nav>
      <div className="journal-copy">
        <p className="journal-lead">{post.answer}</p>
        <details className="journal-mobile-toc"><summary className="mono">{ui.contents}</summary>{toc}</details>
        {post.sections.map(({ heading, blocks, paragraphs = [], list, table, diagram }, i) =>
          <section key={heading} id={'s'+i}>
            <h2>{heading}</h2>
            {blocks?.map((block, n) => <Block key={n} {...{ block, locale, heading }} number={`${post.number}.${figures.indexOf(block) + 1}`} />)}
            {paragraphs.map(text => <p key={text}>{text}</p>)}
            {table && <Comparison rows={table} heading={heading} />}
            {list?.length > 0 && <ol start={1 + post.sections.slice(0,i).reduce((n,s) => n+(s.list?.length ?? 0),0)}>
              {list.map(text => <li key={text}>{text}</li>)}
            </ol>}
            {diagram && <ArticleFigure diagram={diagram} locale={locale} number={post.number} />}
          </section>
        )}
        {(post.reference || links.length > 0) && <section className="journal-links">
          <h2>{ui.more}</h2>
          {post.reference && <a href={post.reference.url}>{post.reference.label} <ArrowUpRight /></a>}
          {links.map(item => <a key={item.slug} href={blogPath(locale, item.slug)}>{item.title} <ArrowUpRight /></a>)}
        </section>}
        <section className="journal-offer">
          <h2>{post.topic}</h2>
          <p>{post.prompt}</p>
          <BriefTrigger className="button light">{pilot?.action || ui.discuss} <ArrowUpRight /></BriefTrigger>
          <a href={servicePath(locale, post.service) + (pilot ? '#backend-agencies' : '')}>{ui.related} / {pilot?.title || service.title} <ArrowUpRight /></a>
        </section>
        <a className="journal-next" href={blogPath(locale, next.slug)}><span className="mono">{ui.next} <ArrowUpRight /></span>{next.title}</a>
      </div>
    </div>
  </article>;
}

export default function Blog({ locale, slug }) {
  const t = messages[locale];
  const entries = posts(locale);
  const post = entries.find(item => item.slug === slug);
  const ui = journal[locale];
  const index = blogPath(locale);
  const service = post?.slug === 'backend-outsourcing-agencies' ? agencyPilot[locale].title
    : post && t.studio.services.find(item => item.slug === post.service)?.title;
  return <Brief locale={locale} labels={t.brief} topic={post?.topic} service={service} repair={post?.service === 'ai-code-repair'}>
    <StructuredData data={blogStructuredData(locale, index, entries, post)} />
    <SiteHeader locale={locale} page={slug ? 'blog/'+slug : 'blog'} contactAction={<BriefTrigger className="nav-cta">{t.nav.contact} <ArrowUpRight /></BriefTrigger>} />
    <main className="journal">
      <a className="journal-back mono" href={slug ? index : localePath(locale)}>← {slug ? ui.all : t.nav.home}</a>
      {post ? <Article {...{ locale, post, ui }} next={entries.find(item => item.slug === post.next)}
        links={(post.links ?? []).map(link => entries.find(item => item.slug === link))} /> : <Index {...{ locale, entries, ui }} />}
    </main>
    <SiteFooter locale={locale} document="blog" />
  </Brief>;
}
