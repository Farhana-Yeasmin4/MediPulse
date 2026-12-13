import { Link } from 'react-router-dom';
import { PageHero } from '../components/ui';
import { posts } from '../data/content';

export const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Blog() {
  return (
    <>
      <PageHero
        title="Patient guides"
        intro="Practical guides on visas, costs and travelling for treatment, written by our coordinators. They help you prepare questions for your doctors and do not replace medical advice."
        crumbs={[{ label: 'Patient guides' }]}
      />
      <section className="section">
        <h2 className="sr-only">All guides</h2>
        <div className="container post-grid">
          {posts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="post">
              <span className="tag" style={{ alignSelf: 'flex-start' }}>
                {p.tag}
              </span>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <span className="post__meta">
                {fmtDate(p.date)}, {p.minutes} min read
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
