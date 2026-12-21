import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const SITE_URL = 'https://ahmedmmahmoud460-hub.github.io';

// 1. Always write 404.html fallback for GitHub Pages SPA routing
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

// 2. Write dedicated static index.html with tailored Open Graph tags for EVERY shareable route
//    so Facebook / LinkedIn / WhatsApp get HTTP 200 OK + exact titles & images!
const routes = [
  // Coach Reports
  { path: 'coach-reports/ahly-vs-zamalek', title: 'Al Ahly 2–1 Zamalek (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'CAF Champions League Final Coach Match Performance Analysis with 8 phase videos and iQStats data.' },
  { path: 'coach-reports/zamalek-vs-ahly', title: 'Zamalek 1–2 Al Ahly (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'CAF Champions League Final Coach Match Analysis (4-2-3-1 / 5-4-1) with 8 phase videos and iQStats maps.' },
  { path: 'coach-reports/real-madrid-vs-leipzig', title: 'Real Madrid 4–1 RB Leipzig (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'UEFA Champions League 5-phase Coach Report with full video evidence and iQStats data.' },
  { path: 'coach-reports/chelsea-vs-brighton', title: 'Chelsea 4–3 Brighton (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'Premier League Tactical Match Report (3-4-2-1) with 6 phase videos and 3D spatial towers.' },
  { path: 'coach-reports/aluminium-vs-sohag', title: 'Aluminium FC 3–2 Sohag FC (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'Match Performance Analysis with 8 embedded tactical video cases and iQStats networks.' },
  { path: 'coach-reports/liverpool-vs-man-city', title: 'Liverpool 0–3 Manchester City (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'Premier League Tactical Match Report (4-2-3-1) with 5 phase videos and verified iQStats data.' },
  { path: 'coach-reports/psg-vs-man-city', title: 'PSG 4–2 Manchester City (Coach Report) — Ahmed Mahmoud | Football Analyst', desc: 'UEFA Champions League Tactical Match Report (4-3-3) with 5 phase videos and verified iQStats telemetry.' },
  // Tactical Analysis (Voiced)
  { path: 'tactical-analysis/psg-vs-barcelona', title: 'PSG vs Barcelona (Voiced Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Original voiced tactical video analysis by Ahmed Mahmoud (Sahib Aldaftar | The Analyst).' },
  { path: 'tactical-analysis/pyramids-vs-ahly', title: 'Pyramids vs Al Ahly (Extended Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Extended 10:36 voiced tactical breakdown by Ahmed Mahmoud (Sahib Aldaftar | The Analyst).' },
  { path: 'tactical-analysis/ahly-vs-pyramids', title: 'Al Ahly vs Pyramids (Voiced Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Voiced tactical match breakdown by Ahmed Mahmoud (Sahib Aldaftar | The Analyst).' },
  { path: 'tactical-analysis/barcelona-vs-galatasaray', title: 'Barcelona vs Galatasaray (Voiced Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Voiced tactical video breakdown by Ahmed Mahmoud (Sahib Aldaftar | The Analyst).' },
  { path: 'tactical-analysis/real-madrid-vs-roma', title: 'Real Madrid vs Roma (Tactical Reel) — Ahmed Mahmoud | Football Analyst', desc: 'Vertical 9:16 voiced tactical breakdown by Ahmed Mahmoud (Sahib Aldaftar | The Analyst).' },
  { path: 'tactical-analysis/sami-komsan-al-ahly', title: 'Sami Komsan at Al Ahly (Voiced Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Tactical breakdown of what Sami Komsan changed at Al Ahly across 4 matches by Ahmed Mahmoud (Sahib Aldaftar).' },
  { path: 'tactical-analysis/brighton-build-up', title: 'Brighton Build-Up Play (Voiced Tactical Analysis) — Ahmed Mahmoud | Football Analyst', desc: 'Voiced tactical breakdown of Brighton build-up play against Chelsea by Ahmed Mahmoud (Sahib Aldaftar).' },
  // Data Reports
  { path: 'data-reports/chelsea-brighton-data', title: 'Chelsea vs Brighton (Data Report · 17p) — Ahmed Mahmoud | Football Analyst', desc: '279-event Sahib Aldaftar Data Report with pass networks, heatmaps, 3D towers, and full PDF.' },
  { path: 'data-reports/real-madrid-leipzig-data', title: 'Real Madrid vs Leipzig (iQStats Data Report · 15p) — Ahmed Mahmoud | Football Analyst', desc: 'Full 15-page iQStats UCL match data report with 419 passes, heatmaps, and interactive tables.' },
  { path: 'data-reports/aluminium-sohag-data', title: 'Aluminium vs Sohag (iQStats Data Report · 15p) — Ahmed Mahmoud | Football Analyst', desc: 'Full 15-page iQStats match data report with player telemetry and full PDF viewer.' },
  { path: 'data-reports/liverpool-man-city-data', title: 'Liverpool vs Man City (Data Report · 17p) — Ahmed Mahmoud | Football Analyst', desc: '587-event Sahib Aldaftar Data Report with pressure heatmaps, pass networks, 3D towers, and full PDF.' },
  { path: 'data-reports/psg-man-city-data', title: 'PSG vs Man City (Data Report · 21p) — Ahmed Mahmoud | Football Analyst', desc: '739-event Sahib Aldaftar Bilingual Data Report with xG race, pressing traps, transitions funnel, 3D towers, and full PDF.' },
  // Player Analysis
  { path: 'player-analysis/arda-guler-real-madrid-leipzig', title: 'Arda Güler — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Real Madrid 4–1 RB Leipzig) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/federico-valverde-real-madrid-leipzig', title: 'Federico Valverde — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Real Madrid 4–1 RB Leipzig) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/eduardo-camavinga-real-madrid-leipzig', title: 'Eduardo Camavinga — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Real Madrid 4–1 RB Leipzig) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/alvaro-carreras-real-madrid-leipzig', title: 'Álvaro Carreras — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Real Madrid 4–1 RB Leipzig) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/vinicius-jr-real-madrid-leipzig', title: 'Vinícius Jr. — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Real Madrid 4–1 RB Leipzig) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/cole-palmer-chelsea-brighton', title: 'Cole Palmer — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Chelsea 4–3 Brighton) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/morgan-rogers-chelsea-brighton', title: 'Morgan Rogers — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Chelsea 4–3 Brighton) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/joao-pedro-chelsea-brighton', title: 'Joao Pedro — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Chelsea 4–3 Brighton) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/jorrel-hato-chelsea-brighton', title: 'Jorrel Hato — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Chelsea 4–3 Brighton) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/romeo-lavia-chelsea-brighton', title: 'Romeo Lavia — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Chelsea 4–3 Brighton) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/alisson-liverpool-man-city', title: 'Alisson Becker — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Liverpool 0–3 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/van-dijk-liverpool-man-city', title: 'Virgil van Dijk — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Liverpool 0–3 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/gravenberch-liverpool-man-city', title: 'Ryan Gravenberch — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Liverpool 0–3 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/mac-allister-liverpool-man-city', title: 'Alexis Mac Allister — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Liverpool 0–3 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/wirtz-liverpool-man-city', title: 'Florian Wirtz — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card (Liverpool 0–3 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/vitinha-psg-man-city', title: 'Vitinha — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card with xG/xT & 6-Axis Radar (PSG 4–2 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/hakimi-psg-man-city', title: 'Achraf Hakimi — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card with xG/xT & 6-Axis Radar (PSG 4–2 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/nuno-mendes-psg-man-city', title: 'Nuno Mendes — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card with xG/xT & 6-Axis Radar (PSG 4–2 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/dembele-psg-man-city', title: 'Ousmane Dembélé — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card with xG/xT & 6-Axis Radar (PSG 4–2 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'player-analysis/safonov-psg-man-city', title: 'Matvey Safonov — Player Analysis | Ahmed Mahmoud', desc: 'Individual match data card with xG/xT & 6-Axis Radar (PSG 4–2 Manchester City) by Ahmed Mahmoud — Sahib Aldaftar.' },
  // Positional References
  { path: 'positions/defenders', title: 'Center-Backs References (12 Clips) — Ahmed Mahmoud | Football Analyst', desc: 'Annotated positional reference video archive for center-backs by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'positions/fullbacks', title: 'Full-Backs References (15 Clips) — Ahmed Mahmoud | Football Analyst', desc: 'Annotated positional reference video archive for full-backs by Ahmed Mahmoud — Sahib Aldaftar.' },
  { path: 'positions/midfielders', title: 'Midfielders References (27 Clips) — Ahmed Mahmoud | Football Analyst', desc: 'Annotated positional reference video archive for midfielders by Ahmed Mahmoud — Sahib Aldaftar.' },
];

for (const r of routes) {
  const fullUrl = `${SITE_URL}/${r.path}`;
  let html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${r.title}</title>`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${r.title}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${r.title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${r.desc}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${r.desc}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${fullUrl}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${fullUrl}$2`);

  const targetDir = path.join(distDir, r.path);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

// Write .nojekyll so GitHub Pages serves everything raw without Jekyll filtering
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');
console.log(`Generated 404.html, .nojekyll, and ${routes.length} HTTP-200 shareable route HTML pages!`);
