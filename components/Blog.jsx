import Brief, { BriefTrigger } from './Brief';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ArrowUpRight from './ArrowUpRight';
import StructuredData from './StructuredData';
import { blogPath, posts, journal, published } from '@/lib/blog';
import { messages, localePath } from '@/lib/i18n';
import { servicePath } from '@/lib/services';
import { blogStructuredData } from '@/lib/structured-data';
import './Blog.css';

function Plate({ post }) {
  return <img className="plate" width="1200" height="630" src={post.image} alt="" loading={post.number === '01' ? 'eager' : 'lazy'} />;
}

function Index({ locale, entries, ui }) {
  return <>
    <div className="journal-mast">
      <h1>{ui.title}<sup className="mono">[ {entries.length} ]</sup></h1>
      <p>{ui.intro}</p>
    </div>
    <div className="journal-grid">{entries.map(item =>
      <a className="journal-card" key={item.slug} href={blogPath(locale, item.slug)}>
        <Plate post={item} />
        <div>
          <span className="mono">{item.number} / {item.topic} <ArrowUpRight /></span>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      </a>
    )}</div>
  </>;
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

function Article({ locale, post, ui, next }) {
  const service = messages[locale].studio.services.find(item => item.slug === post.service);
  const toc = post.sections.map(({ heading }, i) => <a key={heading} href={'#s'+i}>{heading}</a>);
  return <article>
    <header className="journal-intro">
      <div>
        <span className="mono">[ {post.number} ] / {post.topic}</span>
        <h1>{post.title}</h1>
        <div className="mono">rootforce · <time dateTime={published}>{new Date(published).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })}</time></div>
      </div>
      <Plate post={post} />
    </header>
    <div className="journal-layout">
      <nav className="journal-toc">
        <p className="mono">{ui.contents}</p>
        {toc}
      </nav>
      <div className="journal-copy">
        <p className="journal-lead">{post.answer}</p>
        <details className="journal-mobile-toc"><summary className="mono">{ui.contents}</summary>{toc}</details>
        {post.sections.map(({ heading, paragraphs, list, table }, i) =>
          <section key={heading} id={'s'+i}>
            <h2>{heading}</h2>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
            {table && <Comparison rows={table} heading={heading} />}
            {list?.length > 0 && <ol start={1 + post.sections.slice(0,i).reduce((n,s) => n+s.list.length,0)}>
              {list.map(text => <li key={text}>{text}</li>)}
            </ol>}
          </section>
        )}
        {post.sources.length > 0 && <aside className="journal-sources"><span className="mono">{ui.sources}</span>
          {post.sources.map(([name, href]) => <a key={href} href={href} referrerPolicy="no-referrer">{name} <ArrowUpRight /></a>)}
        </aside>}
        <section className="journal-offer">
          <h2>{post.topic}</h2>
          <p>{post.prompt}</p>
          <BriefTrigger className="button light">{ui.discuss} <ArrowUpRight /></BriefTrigger>
          <a href={servicePath(locale, post.service)}>{ui.related} / {service.title} <ArrowUpRight /></a>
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
  return <Brief locale={locale} labels={t.brief} topic={post?.topic}>
    <StructuredData data={blogStructuredData(locale, index, entries, post && { ...post, date: published })} />
    <SiteHeader locale={locale} page={slug ? 'blog/'+slug : 'blog'} contactAction={<BriefTrigger className="nav-cta">{t.nav.contact} <ArrowUpRight /></BriefTrigger>} />
    <main className="journal">
      <a className="journal-back mono" href={slug ? index : localePath(locale)}>← {slug ? ui.all : t.nav.home}</a>
      {post ? <Article {...{ locale, post, ui }} next={entries.find(item => item.slug === post.next)} /> : <Index {...{ locale, entries, ui }} />}
    </main>
    <SiteFooter locale={locale} document="blog" />
  </Brief>;
}
