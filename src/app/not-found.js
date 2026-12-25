import Link from 'next/link';

export const metadata = { title: 'Page Not Found – Ontario IPTV Shop', robots: { index: false } };

export default function NotFound() {
  return (
    <div className="lk-article">
      <h1>That page is not on our shelf</h1>
      <p className="lk-lead">The address may have a typo. Try the front page or the plan totals.</p>
      <p><Link className="lk-btn" href="/">Back to the front page</Link></p>
    </div>
  );
}
