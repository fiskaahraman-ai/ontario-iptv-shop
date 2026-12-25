import Link from 'next/link';
import { byPath, posts } from '@/data';
import { waLink } from '@/config/site';
import Img from './Img';
import Rich from './Rich';
import PlanCards from './PlanCards';
import StreetCheck from './StreetCheck';
import { cardText } from '@/data/labels';

export default function Blocks({ blocks, self }) {
  const rich = (t) => <Rich text={t} self={self} />;
  return blocks.map(([kind, a, b], i) => {
    switch (kind) {
      case 'h2': return <h2 key={i}>{a}</h2>;
      case 'p': return <p key={i}>{rich(a)}</p>;
      case 'ul': return <ul key={i} className="lk-list">{a.map((x) => <li key={x}>{rich(x)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="lk-steps">{a.map((x) => <li key={x}>{rich(x)}</li>)}</ol>;
      case 'table': return (
        <div key={i} className="lk-tablebox">
          <table>
            <thead><tr>{a.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{rich(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      case 'img': return <figure key={i} className="lk-figure"><Img name={a} alt={b} /></figure>;
      case 'plans': return <PlanCards key={i} />;
      case 'check': return <StreetCheck key={i} />;
      case 'wa': return <p key={i}><a className="lk-btn" href={waLink(b)} target="_blank" rel="noopener">{a}</a></p>;
      case 'faq': return <div key={i} className="lk-faq">{a.map(([q, ans]) => <details key={q}><summary>{q}</summary><p>{rich(ans)}</p></details>)}</div>;
      case 'cards': return <div key={i} className="lk-cards">{a.map(([t, body]) => <div key={t} className="lk-card"><h3>{t}</h3><p>{rich(body)}</p></div>)}</div>;
      case 'links': return (
        <ul key={i} className="lk-cards lk-linkcards">
          {a.map((path) => <li key={path} className="lk-card"><Link href={path}>{byPath[path].crumb}</Link><span>{cardText[path]}</span></li>)}
        </ul>
      );
      case 'posts': return (
        <div key={i} className="lk-cards">
          {posts.map((p) => (
            <article key={p.path} className="lk-card">
              <Img name={p.img[0]} alt={`Preview picture: ${p.img[1]}`} />
              <h3><Link href={p.path}>{p.h1}</Link></h3>
              <p>{p.lead.split('. ')[0]}. Published <time dateTime={p.published}>{p.published}</time></p>
            </article>
          ))}
        </div>
      );
      case 'strip': return (
        <div key={i} className="lk-strip">
          <div className="lk-strip-run">
            {a.map((n, j) => <Img key={n} name={n} alt={b[j]} />)}
            {a.map((n) => <div key={`r-${n}`} className="lk-strip-echo" aria-hidden="true" style={{ backgroundImage: `url(/img/${n}.webp)` }} />)}
          </div>
        </div>
      );
      default: return null;
    }
  });
}
