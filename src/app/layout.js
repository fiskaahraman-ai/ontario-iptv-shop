import { Lexend, Mulish } from 'next/font/google';
import Link from 'next/link';
import { site, waLink } from '@/config/site';
import './globals.css';

const head = Lexend({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Mulish({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const metadata = { metadataBase: new URL(site.url) };
export const viewport = { themeColor: '#0A1B26' };

const menu = [['/pricing/', 'Plans'], ['/channels/', 'Channels'], ['/free-trial/', 'Free trial'], ['/setup/', 'Setup'], ['/blog/', 'Blog'], ['/support/', 'Help']];
const towns = [['/iptv-toronto/', 'Toronto'], ['/iptv-ottawa/', 'Ottawa'], ['/iptv-mississauga/', 'Mississauga'], ['/iptv-hamilton/', 'Hamilton'], ['/iptv-brampton/', 'Brampton'], ['/iptv-london-ontario/', 'London'], ['/iptv-kitchener-waterloo/', 'Kitchener-Waterloo'], ['/iptv-windsor-ontario/', 'Windsor'], ['/iptv-northern-ontario/', 'Northern Ontario']];
const more = [['/leafs-game-on-iptv/', 'Maple Leafs'], ['/senators-game-on-iptv/', 'Senators'], ['/raptors-iptv/', 'Raptors'], ['/blue-jays-iptv/', 'Blue Jays'], ['/toronto-fc-iptv/', 'Toronto FC'], ['/french-tv-ontario-iptv/', 'French TV'], ['/toronto-news-channels-iptv/', 'Toronto news']];
const lines = [['/devices/', 'Devices'], ['/rogers-internet-iptv/', 'Rogers internet'], ['/bell-internet-iptv/', 'Bell internet'], ['/ontario-internet-speed-iptv/', 'Internet speed'], ['/rural-ontario-iptv/', 'Rural Ontario'], ['/replace-rogers-tv-with-iptv/', 'Replace cable TV']];
const shop = [['/about/', 'About'], ['/contact/', 'Contact'], ['/faq/', 'FAQ'], ['/reseller/', 'Reseller'], ['/privacy-policy/', 'Privacy policy'], ['/terms/', 'Terms'], ['/refund-policy/', 'Refund policy'], ['/dmca/', 'DMCA']];
const cols = [['Towns we serve', towns], ['Teams and channels', more], ['Lines and devices', lines], ['The shop', shop]];

const Mark = () => (
  <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2EC4D6" /><path d="M12 18h40v26H12z" fill="#0A1B26" /><path d="M27 23l14 8-14 8z" fill="#fff" /><path d="M20 50h24v4H20z" fill="#0A1B26" /></svg>
);

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" className={`${head.variable} ${body.variable}`}>
      <body>
        <a className="lk-skip" href="#main">Skip to content</a>
        <header className="lk-top">
          <Link href="/" className="lk-logo"><Mark /><span>Ontario IPTV Shop</span></Link>
          <nav aria-label="Main"><ul>{menu.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></nav>
        </header>
        <main id="main">{children}</main>
        <footer className="lk-foot">
          <p className="lk-foot-line">Ontario IPTV Shop: plain answers for Ontario living rooms, from Windsor to Thunder Bay.</p>
          <div className="lk-foot-cols">
            {cols.map(([title, list]) => (
              <nav key={title} aria-label={title}><p className="lk-foot-title">{title}</p><ul>{list.map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></nav>
            ))}
          </div>
          <p>Team, channel and company names belong to their owners and only describe what to look for.</p>
        </footer>
        <a className="lk-float" href={waLink('Hi, I have a question.')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="#06281a" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.5-.3z" /></svg>
        </a>
      </body>
    </html>
  );
}
