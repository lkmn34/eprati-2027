import fs from 'fs';
import { feature } from 'topojson-client';
import { geoNaturalEarth1, geoContains, geoBounds, geoCentroid } from 'd3-geo';

const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
const countries = feature(topo, topo.objects.countries).features.filter(f => f.properties.name !== 'Antarctica');
const EXPORT = ['United States of America','United Kingdom','Sweden','France','Germany','Poland','Hungary','Romania','Bulgaria','Serbia','Georgia','Azerbaijan','Iraq','Libya','Mongolia','Kyrgyzstan'];
const HOME = 'Turkey';
const W = 1000, H = 500;
const proj = geoNaturalEarth1().fitExtent([[10, 10], [W - 10, H - 10]], { type: 'FeatureCollection', features: countries });
const boxes = countries.map(f => ({ f, b: geoBounds(f), n: f.properties.name }));
const missing = EXPORT.concat(HOME).filter(n => !boxes.some(x => x.n === n));
if (missing.length) console.error('Bulunamadı:', missing);
const STEP = 5.6, R = 1.95;
let dots = [];
for (let y = STEP / 2; y < H; y += STEP) for (let x = STEP / 2; x < W; x += STEP) {
  const ll = proj.invert([x, y]); if (!ll || isNaN(ll[0])) continue;
  const [lon, lat] = ll;
  const back = proj(ll); if (!back || Math.hypot(back[0] - x, back[1] - y) > 0.5) continue;
  if (lat < -57) continue;
  let hit = null;
  for (const c of boxes) {
    const [[x0, y0], [x1, y1]] = c.b;
    const inLon = x0 <= x1 ? (lon >= x0 && lon <= x1) : (lon >= x0 || lon <= x1);
    if (!inLon || lat < y0 || lat > y1) continue;
    if (c.n === 'United States of America' && lat < 24) continue;
    if (c.n === 'France' && lon < -20) continue;
    if (geoContains(c.f, ll)) { hit = c.n; break; }
  }
  if (hit) dots.push([x, y, hit, lon, lat]);
}
const cls = n => n === HOME ? 'h' : EXPORT.includes(n) ? 'e' : 'l';
const home = proj(geoCentroid(countries.find(f => f.properties.name === HOME)));
home[0] += 4; home[1] -= 2; // İstanbul tarafına
const targets = EXPORT.map(n => {
  let c = geoCentroid(countries.find(f => f.properties.name === n));
  if (n === 'United States of America') c = [-97, 39];
  return proj(c);
});
const arcs = targets.map(([x, y], i) => {
  const mx = (home[0] + x) / 2, my = (home[1] + y) / 2;
  const d = Math.hypot(x - home[0], y - home[1]);
  const lift = Math.min(150, d * 0.35 + 10);
  return `<path class="a" style="animation-delay:${(i * 0.35).toFixed(2)}s" d="M${home[0].toFixed(1)} ${home[1].toFixed(1)} Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
}).join('');
const pins = targets.map(([x, y], i) => `<circle class="p" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" style="animation-delay:${(i * 0.35 + 1.2).toFixed(2)}s"/>`).join('');
const group = c => dots.filter(d => cls(d[2]) === c).map(d => `M${d[0].toFixed(1)} ${d[1].toFixed(1)}h0`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 28 ${W-110} ${H-80}" role="img" aria-label="Eprati'nin ihracat yaptığı ülkeleri gösteren dünya haritası">
<style>
.d{fill:none;stroke-linecap:round;stroke-width:${R * 2}}
.l{stroke:#D5DAEA}.e{stroke:#33AA47}.h{stroke:#2B3787}
.a{fill:none;stroke:#2B3787;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:4 5;opacity:.45;animation:dash 2.6s linear infinite}
@keyframes dash{to{stroke-dashoffset:-36}}
.p{fill:#33AA47;stroke:#fff;stroke-width:2}
.r{fill:none;stroke:#2B3787;stroke-width:2;transform-origin:${home[0].toFixed(1)}px ${home[1].toFixed(1)}px;animation:pulse 2.4s ease-out infinite}
@keyframes pulse{from{transform:scale(.4);opacity:.9}to{transform:scale(3.2);opacity:0}}
@media (prefers-reduced-motion:reduce){.a,.r{animation:none}}
</style>
<path class="d l" d="${group('l')}"/>
<path class="d e" d="${group('e')}"/>
<path class="d h" d="${group('h')}"/>
${arcs}
<circle class="r" cx="${home[0].toFixed(1)}" cy="${home[1].toFixed(1)}" r="8"/>
<circle cx="${home[0].toFixed(1)}" cy="${home[1].toFixed(1)}" r="7" fill="#2B3787" stroke="#fff" stroke-width="2.5"/>
</svg>`;
fs.writeFileSync('/home/claude/eprati-2027/assets/ihracat-haritasi.svg', svg);
const odd=dots.filter(d=>cls(d[2])==='e'&&(d[0]>880||(d[1]>300&&d[0]<520)));console.log(odd.slice(0,5).map(d=>d.map(v=>typeof v==='number'?v.toFixed(1):v).join(' ')));
const VB=[60,28,W-110,H-80];
const TR={'United States of America':'ABD','United Kingdom':'Birleşik Krallık','Sweden':'İsveç','France':'Fransa','Germany':'Almanya','Poland':'Polonya','Hungary':'Macaristan','Romania':'Romanya','Bulgaria':'Bulgaristan','Serbia':'Sırbistan','Georgia':'Gürcistan','Azerbaijan':'Azerbaycan','Iraq':'Irak','Libya':'Libya','Mongolia':'Moğolistan','Kyrgyzstan':'Kırgızistan'};
const pj=EXPORT.map((n,i)=>({ad:TR[n],x:+((targets[i][0]-VB[0])/VB[2]*100).toFixed(2),y:+((targets[i][1]-VB[1])/VB[3]*100).toFixed(2)}));
pj.push({ad:'İstanbul — üretim tesisimiz',x:+((home[0]-VB[0])/VB[2]*100).toFixed(2),y:+((home[1]-VB[1])/VB[3]*100).toFixed(2),ev:1});
fs.writeFileSync('/tmp/pins.json',JSON.stringify(pj));
console.log('dots', dots.length, 'bytes', svg.length, 'export dots', dots.filter(d => cls(d[2]) === 'e').length);
