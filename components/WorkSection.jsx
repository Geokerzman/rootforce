import './WorkSection.css';

const screenshotPath = '/images/work/albina';

export default function WorkSection({ copy }) {
  return <section id="work" className="work-section" aria-labelledby="work-title">
    <div className="work-inner">
      <h2 className="work-title" id="work-title">{copy.title}</h2>
      <article aria-labelledby="albina-title">
        <div className="work-project">
          <div>
            <p className="work-project-type mono">{copy.projectType}</p>
            <h3 id="albina-title">Albina Beauty Concept</h3>
          </div>
          <p className="work-description">{copy.description}</p>
        </div>
        <div className="work-comparison">
          {['before', 'after'].map(version => <figure className={`work-version work-version--${version}`} key={version}>
            <figcaption className="mono">{copy[version]}</figcaption>
            <div className="work-preview">
              <img className="work-desktop" src={`${screenshotPath}/${version}-desktop.webp`}
                width="1440" height="900" loading="lazy" decoding="async" alt={`${copy[version]} — ${copy.desktop}`} />
              <img className="work-mobile" src={`${screenshotPath}/${version}-mobile.webp`}
                width="390" height="844" loading="lazy" decoding="async" alt={`${copy[version]} — ${copy.mobile}`} />
            </div>
          </figure>)}
        </div>
        <dl className="work-scope">
          {copy.scope.map(item => <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.description}</dd>
          </div>)}
        </dl>
      </article>
    </div>
  </section>;
}
