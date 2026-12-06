import { Link, useParams } from 'react-router-dom';
import { CtaBand, PageHero } from '../components/ui';
import { posts } from '../data/content';
import { fmtDate } from './Blog';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const others = posts.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero title={p.title} intro={`${fmtDate(p.date)}, ${p.minutes} min read`} crumbs={[{ label: 'Patient guides', to: '/blog' }, { label: p.tag }]} />
      <section className="section">
        <div className="container">
          <article className="prose">
            <p className="lede">{p.excerpt}</p>
            {p.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </article>
          <div style={{ margin: '3rem 0' }}>
            <CtaBand />
          </div>
          <h2>More guides</h2>
          <div className="post-grid">
            {others.map((o) => (
              <Link key={o.slug} to={`/blog/${o.slug}`} className="post">
                <h3>{o.title}</h3>
                <p>{o.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
