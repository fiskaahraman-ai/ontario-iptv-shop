// Builds every WebP the site uses from assets/source (Pexels originals), and writes the size manifest and image-sources.md.
import fs from 'node:fs';
import sharp from 'sharp';

// name: [pexels id, width, height, gravity]
const P = {
  'toronto-skyline-icy-lake-night': [35199526], 'toronto-waterfront-towers-from-lake': [41452327], 'toronto-condo-balconies-at-sunset': [38200486],
  'toronto-towers-under-evening-sky': [19883834, 0, 0, 'south'], 'toronto-skyline-red-dusk-lake': [19733715, 0, 0, 'south'], 'toronto-skyline-framed-by-life-ring': [2665834],
  'ottawa-parliament-east-block-tower': [12845733], 'ottawa-peace-tower-in-winter-snow': [4062517], 'ottawa-rideau-river-neighbourhoods-aerial': [18472579],
  'ottawa-clock-tower-behind-autumn-trees': [7241849], 'detroit-towers-across-river-from-windsor': [12950494], 'windsor-riverfront-view-of-detroit': [702343],
  'mississauga-curved-twin-towers-from-below': [16686238, 0, 0, 'north'], 'couple-checking-bills-with-calculator-at-table': [6964105], 'three-generations-on-sofa-watching-tv': [14798018], 'father-and-daughters-with-popcorn-watching-tv': [11378024],
  'four-children-on-floor-watching-movie-with-popcorn': [8790328], 'woman-on-sofa-watching-tv-with-popcorn': [3769016], 'white-home-router-with-four-antennas': [28348054],
  'hand-holding-slim-streaming-remote': [5427105], 'student-on-bed-with-laptop-and-book': [9159387], 'student-with-headphones-working-on-laptop': [6958509],
  'student-studying-on-floor-with-laptop': [8472979], 'woman-on-bed-reading-with-laptop': [9159690], 'snowy-suburban-street-with-bungalows': [29673860],
  'snowy-suburb-house-at-blue-dusk': [4166335], 'snowy-residential-sidewalk-in-winter': [30731305], 'brick-houses-in-falling-snow': [35637342, 0, 0, 'south'],
  'gravel-road-lightly-covered-in-snow': [10888324], 'country-road-past-barns-at-dusk': [19096566], 'wooden-maple-syrup-shed-in-snow': [6784988],
  'youth-hockey-faceoff-at-rink': [3159812], 'referee-and-players-at-hockey-faceoff': [63897], 'player-stepping-onto-empty-rink': [6468586, 0, 0, 'south'],
  'basketball-players-driving-to-the-basket': [30555514], 'basketball-dunk-attempt-indoor-game': [30986365, 0, 0, 'north'], 'indoor-basketball-layup-under-the-hoop': [38255236],
  'baseball-stadium-from-upper-seats-at-night': [9833260], 'soccer-stadium-under-floodlight-haze': [20496252], 'friends-shouting-at-game-on-sofa': [33962552],
  'fibre-patch-panel-with-blue-cables': [4339335], 'fibre-connectors-plugged-into-green-ports': [1624895], 'coiled-yellow-ethernet-cable-on-blue': [3541557],
  'television-studio-cameras-facing-green-screen': [7865064], 'lake-huron-cliff-at-sunset': [39071907], 'lakeside-canoe-dock-with-pine-forest': [38076401],
  'pine-forest-reflected-in-quiet-lake': [23938936], 'mountain-lake-with-thawing-ice': [2086267, 0, 0, 'south'],
};
// portrait crops for the movie-night strip
const STRIP = {
  'popcorn-evening-genre-tile': [3769016, 'entropy'], 'family-movie-genre-tile': [8790328, 'entropy'], 'hockey-night-genre-tile': [6468586, 'centre'],
  'courtside-genre-tile': [30986365, 'attention'], 'city-drama-genre-tile': [19733715, 'south'], 'north-woods-genre-tile': [23938936, 'centre'],
  'news-desk-genre-tile': [7865064, 'entropy'], 'kids-evening-genre-tile': [11378024, 'attention'],
};
// the 3D wall, left to right, top to bottom
export const WALL = [3159812, 35199526, 30555514, 3769016, 9833260, 7865064, 20496252, 8790328, 63897, 12845733, 38200486, 12950494];

fs.mkdirSync('public/img/wall', { recursive: true });
const src = (id) => `assets/source/${id}.jpg`;
const sizes = {}; const rows = [];
async function save(out, img, max) {
  for (let q = 78; ; q -= 6) {
    const b = await img.clone().webp({ quality: q, effort: 6 }).toBuffer();
    if (b.length < max || q <= 36) { fs.writeFileSync(out, b); return; }
  }
}
const credit = (id) => `https://www.pexels.com/photo/${id}/ (Pexels, free commercial licence)`;
for (const [name, [id, , , g]] of Object.entries(P)) {
  await save(`public/img/${name}.webp`, sharp(src(id)).resize(960, 600, { fit: 'cover', position: g || 'centre' }).modulate({ saturation: 0.95 }), 95000);
  sizes[name] = [960, 600]; rows.push([name, credit(id), 'cropped 16:10']);
}
for (const [name, [id, g]] of Object.entries(STRIP)) {
  await save(`public/img/${name}.webp`, sharp(src(id)).resize(280, 380, { fit: 'cover', position: g === 'entropy' ? sharp.strategy.entropy : g === 'attention' ? sharp.strategy.attention : g }).modulate({ brightness: 0.9 }), 40000);
  sizes[name] = [280, 380]; rows.push([name, credit(id), 'portrait crop for the genre strip']);
}
const comp = [];
for (let i = 0; i < WALL.length; i++) {
  const tile = await sharp(src(WALL[i])).resize(300, 210, { fit: 'cover', position: sharp.strategy.attention }).toBuffer();
  await save(`public/img/wall/tile-${i}.webp`, sharp(tile), 30000);
  comp.push({ input: tile, left: 6 + (i % 3) * 312, top: 6 + Math.floor(i / 3) * 222 });
}
const wall = await sharp({ create: { width: 936, height: 888, channels: 3, background: '#0A1B26' } }).composite(comp).png().toBuffer();
const tilted = await sharp(wall).affine([[0.94, 0], [-0.07, 1]], { background: '#0A1B26' }).resize(760, 720, { fit: 'cover' }).toBuffer();
await save('public/img/ontario-channel-and-sport-tile-wall.webp', sharp(tilted), 110000);
await save('public/img/ontario-channel-and-sport-tile-wall-small.webp', sharp(tilted).resize(420), 45000);
sizes['ontario-channel-and-sport-tile-wall'] = [760, 720];
rows.push(['ontario-channel-and-sport-tile-wall', `composite of Pexels photos ${WALL.join(', ')} (free commercial licence)`, 'hero still and fallback of the 3D wall']);
rows.push(['ontario-channel-and-sport-tile-wall-small', `composite of Pexels photos ${WALL.join(', ')} (free commercial licence)`, 'phone size of the hero still']);
fs.writeFileSync('src/data/sizes.json', JSON.stringify(sizes));
fs.writeFileSync('image-sources.md', `# image-sources (ontario-iptv.shop)\n\n| file | source | note |\n|---|---|---|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`);
console.log(Object.keys(sizes).length, 'pictures');
