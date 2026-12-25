'use client';
import { useState } from 'react';
import { waLink } from '@/config/site';

const towns = {
  Toronto: { stations: 'CP24, CTV Toronto and the Buffalo networks', team: 'Leafs, Raptors, Jays' },
  Ottawa: { stations: 'CTV Ottawa, ICI Télé and RDS', team: 'Senators' },
  Mississauga: { stations: 'Toronto locals plus your community channel', team: 'Raptors 905 and the Toronto clubs' },
  Hamilton: { stations: 'CHCH and the Buffalo networks', team: 'Hammers, Forge and the Leafs' },
  Brampton: { stations: 'OMNI and the South Asian channels you name', team: 'Steelheads and the Leafs' },
  London: { stations: 'CTV London and Rogers TV', team: 'Knights' },
  'Waterloo Region': { stations: 'CTV Kitchener and Rogers TV', team: 'Rangers' },
  Windsor: { stations: 'Detroit affiliates, CBC Windsor and CTV 2', team: 'Spitfires and Detroit teams' },
  'Northern Ontario': { stations: 'CTV Northern Ontario or Thunder Bay locals', team: 'Wolves, Greyhounds or the Battalion' },
};
const nets = {
  Bell: 'Join the 5 GHz network by name, or run a cable from the Giga Hub.',
  Rogers: 'Check the TV in the Xfinity app and move the gateway into the open.',
  Cogeco: 'Test beside the modem first, then add a mesh node if the TV is far.',
  'Another company': 'Run a speed test at the TV at 8 p.m. and keep the lowest result.',
  'Satellite or wireless': 'Start with one screen in Full HD and test during bad weather.',
};
const homes = { Condo: 'Neighbouring routers crowd the air, so prefer a cable.', House: 'The basement is the usual dead spot.', 'Shared student house': 'Everyone shares one line, so test at night.', Farm: 'Metal roofs and siding block the signal.' };

function Pick({ label, value, onChange, list }) {
  return (
    <label className="lk-pick">{label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>{list.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );
}

export default function StreetCheck() {
  const [town, setTown] = useState('Toronto');
  const [net, setNet] = useState('Rogers');
  const [home, setHome] = useState('Condo');
  const [screens, setScreens] = useState('1');
  const t = towns[town];
  const msg = `Hi, street check: ${town}, ${net}, ${home}, ${screens} screen(s). Please start my free trial.`;
  return (
    <div className="lk-check-panel">
      <div className="lk-check-form">
        <Pick label="Your area" value={town} onChange={setTown} list={Object.keys(towns)} />
        <Pick label="Your provider" value={net} onChange={setNet} list={Object.keys(nets)} />
        <Pick label="Your home" value={home} onChange={setHome} list={Object.keys(homes)} />
        <Pick label="Screens at once" value={screens} onChange={setScreens} list={['1', '2', '3']} />
      </div>
      <div className="lk-check-result" aria-live="polite">
        <p><strong>Stations to test:</strong> {t.stations}.</p>
        <p><strong>Team nights:</strong> {t.team}.</p>
        <p><strong>Wi-Fi advice:</strong> {nets[net]} {homes[home]}</p>
        <p><strong>Plan size:</strong> {screens === '1' ? 'A one-screen card is enough.' : `Pick the ${screens}-screen price on any card.`} Allow about {Number(screens) * 15} Mbps if you want 4K.</p>
        <a className="lk-btn" href={waLink(msg)} target="_blank" rel="noopener">Send my street check</a>
      </div>
    </div>
  );
}
