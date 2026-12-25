import Link from 'next/link';
import Blocks from './Blocks';
import Img from './Img';
import Schema from './Schema';
import Rich from './Rich';
import { graph } from '@/lib/schema';
import { byPath } from '@/data';
import { anchors } from '@/data/labels';
import { waLink } from '@/config/site';

// A related link is dropped when the page text already links to that target.
function related(page) {
  const text = JSON.stringify(page.blocks);
  const n = [...page.path].reduce((s, c) => s + c.charCodeAt(0), 0);
  return (page.rel || []).filter((t) => !text.includes(`](${t})`) && anchors[t]).map((t) => [t, anchors[t][n % anchors[t].length]]);
}

export function Closing() {
  return (
    <section className="lk-closing">
      <h2>Try it on your own screen first</h2>
      <p>Send us a message and we will set up a free trial.</p>
      <a className="lk-btn" href={waLink('Hi, I would like a free trial.')} target="_blank" rel="noopener">Ask for a trial</a>
    </section>
  );
}

export default function PageView({ path }) {
  const page = byPath[path];
  const rel = related(page);
  const dated = page.type === 'guide' || page.type === 'post';
  return (
    <>
      <Schema data={graph(page)} />
      <nav className="lk-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {page.type === 'post' && <><span aria-hidden="true">/</span><Link href="/blog/">Blog</Link></>}
        <span aria-hidden="true">/</span><span aria-current="page">{page.crumb}</span>
      </nav>
      <article className="lk-article">
        <header className={page.img ? 'lk-head lk-head-split' : 'lk-head'}>
          <div>
            <h1>{page.h1}</h1>
            <p className="lk-lead"><Rich text={page.lead} self={path} /></p>
            {dated && (
              <p className="lk-byline">By <Link href="/about/">Support team</Link>. Published <time dateTime={page.published || page.updated}>{page.published || page.updated}</time>, updated <time dateTime={page.updated}>{page.updated}</time>.</p>
            )}
          </div>
          {page.img && <Img name={page.img[0]} alt={page.img[1]} lead className="lk-head-img" />}
        </header>
        <Blocks blocks={page.blocks} self={path} />
        {rel.length > 0 && (
          <aside className="lk-related">
            <h2>Related pages for your household</h2>
            <p>These pages answer the next questions households tend to ask.</p>
            <ul>{rel.map(([t, label]) => <li key={t}><Link href={t}>{label}</Link></li>)}</ul>
          </aside>
        )}
      </article>
      {!page.noindex && <Closing />}
    </>
  );
}
