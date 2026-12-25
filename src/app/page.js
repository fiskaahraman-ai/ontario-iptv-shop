import Link from 'next/link';
import Blocks from '@/components/Blocks';
import HeroWall from '@/components/HeroWall';
import Schema from '@/components/Schema';
import { Closing } from '@/components/PageView';
import { graph, metaFor } from '@/lib/schema';
import { byPath } from '@/data';
import { waLink } from '@/config/site';

export const metadata = metaFor('/');

export default function Home() {
  const page = byPath['/'];
  return (
    <>
      <Schema data={graph(page)} />
      <section className="lk-hero">
        <div className="lk-hero-text">
          <h1>{page.h1}</h1>
          <p className="lk-lead">{page.lead}</p>
          <p className="lk-hero-actions">
            <a className="lk-btn" href={waLink('Hi, I would like a free trial. My town is: ')} target="_blank" rel="noopener">Ask for a free trial</a>
            <Link className="lk-btn lk-btn-quiet" href="/pricing/">See plan totals</Link>
          </p>
        </div>
        <HeroWall alt="Ontario IPTV wall of channel and sport tiles from our library" />
      </section>
      <div className="lk-article"><Blocks blocks={page.blocks} self="/" /></div>
      <Closing />
    </>
  );
}
