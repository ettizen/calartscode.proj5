/* =========================================================
   CENTER OF GRAVITY — script.js

   1  Settings + small helpers
   2  Example data + saving
   3  City search (built-in list + Open-Meteo for small towns)
   4  The math: turn places into numbers
   5  Drawing the constellation
   6  Tooltip
   7  Timeline + play button
   8  Number cards + dot charts
   9  Popup: open / close / edit the list
   10 Map outline toggle
   11 Save as image
   12 Start
   ========================================================= */
'use strict';


/* ---------- 1. SETTINGS + SMALL HELPERS ---------- */

// The map's projection (must match the dotted map in index.html):
// equirectangular, 1200 × 480, longitude −180 → 180, latitude 84°N → 60°S.
const MAP_W = 1200;
const LAT_TOP = 84;
const project = (lat, lon) => [(lon + 180) * MAP_W / 360, (LAT_TOP - lat) * MAP_W / 360];

const DAYS_PER_MONTH = 365.25 / 12;
const EARTH_KM = 40075;     // once around the equator
const MOON_KM = 384400;     // Earth → Moon
const STORAGE_KEY = 'center-of-gravity:places';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SVG_NS = 'http://www.w3.org/2000/svg';

// Months are handled as one number: year × 12 + month index. "2014-03" → 24170.
const today = new Date();
const NOW = today.getFullYear() * 12 + today.getMonth();
const NOW_ISO = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
const toNum = iso => { const [y, m] = iso.split('-').map(Number); return y * 12 + (m - 1); };
const monthLabel = n => `${MONTHS[n % 12]} ${Math.floor(n / 12)}`;
const yearOf = n => Math.floor(n / 12);

const $ = id => document.getElementById(id);
const fmt = n => Math.round(n).toLocaleString('en-US');
const plural = (n, word, many = word + 's') => `${n} ${n === 1 ? word : many}`;
const trimZero = n => String(n).replace(/\.0$/, '');

// distance between two places along the Earth's surface, in km (haversine formula)
function distanceKm(a, b) {
  const rad = d => d * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

const fmtLat = lat => `${Math.abs(lat).toFixed(1)}°${lat >= 0 ? 'N' : 'S'}`;
const fmtLon = lon => `${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`;
const fmtTz = h => `UTC${h >= 0 ? '+' : '−'}${trimZero(Math.abs(h).toFixed(1))}`;
const fmtDuration = days => {
  const years = days / 365.25;
  if (years >= 1) return `${trimZero(years.toFixed(1))} ${years >= 1.05 ? 'years' : 'year'}`;
  const months = Math.max(1, Math.round(days / DAYS_PER_MONTH));
  return plural(months, 'month');
};

// "Edgewater, NJ" for US places, "Seoul" elsewhere
const shortName = p => p.region ? `${p.city}, ${p.region}` : p.city;
// "Edgewater, NJ" / "Seoul, South Korea" for headlines
const longName = p => p.region ? `${p.city}, ${p.region}` : `${p.city}, ${p.country}`;
// the same city should always be the same star
const placeKey = p => `${p.city}|${p.cc}|${p.lat.toFixed(1)}|${p.lon.toFixed(1)}`;

function svgEl(tag, attrs = {}, parent) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (parent) parent.appendChild(el);
  return el;
}

// a 4-point star shape centered on (cx, cy) with radius r
function starPath(cx, cy, r) {
  const i = r * 0.25 / Math.SQRT2;
  const pts = [[cx, cy - r], [cx + i, cy - i], [cx + r, cy], [cx + i, cy + i],
               [cx, cy + r], [cx - i, cy + i], [cx - r, cy], [cx - i, cy - i]];
  return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L') + ' Z';
}


/* ---------- 2. EXAMPLE DATA + SAVING ---------- */

// Loaded by the "Load example" button in the popup. Homes are real; the trips are made-up examples.
const EXAMPLE = [
  { type: 'lived', city: 'Edgewater', region: 'NJ', country: 'United States', cc: 'US', lat: 40.827, lon: -73.976, tz: -5, from: '2004-07', to: '2009-01' },
  { type: 'lived', city: 'Seoul', region: '', country: 'South Korea', cc: 'KR', lat: 37.566, lon: 126.978, tz: 9, from: '2009-01', to: '2018-12' },
  { type: 'lived', city: 'Frankfurt', region: '', country: 'Germany', cc: 'DE', lat: 50.111, lon: 8.682, tz: 1, from: '2019-01', to: '2022-06' },
  { type: 'lived', city: 'Seoul', region: '', country: 'South Korea', cc: 'KR', lat: 37.566, lon: 126.978, tz: 9, from: '2022-06', to: '2025-05' },
  { type: 'lived', city: 'Atlanta', region: 'GA', country: 'United States', cc: 'US', lat: 33.749, lon: -84.388, tz: -5, from: '2025-05', to: '2025-08' },
  { type: 'lived', city: 'Los Angeles', region: 'CA', country: 'United States', cc: 'US', lat: 34.052, lon: -118.244, tz: -8, from: '2025-08', to: '' },
  { type: 'traveled', city: 'Tokyo', region: '', country: 'Japan', cc: 'JP', lat: 35.676, lon: 139.650, tz: 9, month: '2012-08', days: 5 },
  { type: 'traveled', city: 'Bangkok', region: '', country: 'Thailand', cc: 'TH', lat: 13.756, lon: 100.502, tz: 7, month: '2016-01', days: 6 },
  { type: 'traveled', city: 'Paris', region: '', country: 'France', cc: 'FR', lat: 48.857, lon: 2.352, tz: 1, month: '2019-04', days: 4 },
  { type: 'traveled', city: 'Prague', region: '', country: 'Czechia', cc: 'CZ', lat: 50.076, lon: 14.438, tz: 1, month: '2019-12', days: 3 },
  { type: 'traveled', city: 'Barcelona', region: '', country: 'Spain', cc: 'ES', lat: 41.387, lon: 2.169, tz: 1, month: '2021-09', days: 5 },
  { type: 'traveled', city: 'Taipei', region: '', country: 'Taiwan', cc: 'TW', lat: 25.033, lon: 121.565, tz: 8, month: '2023-10', days: 4 },
  { type: 'traveled', city: 'New York', region: 'NY', country: 'United States', cc: 'US', lat: 40.713, lon: -74.006, tz: -5, month: '2025-07', days: 3 },
  { type: 'traveled', city: 'Mexico City', region: '', country: 'Mexico', cc: 'MX', lat: 19.433, lon: -99.133, tz: -6, month: '2026-03', days: 5 },
];

const copy = list => list.map(p => ({ ...p }));

// localStorage can be missing or blocked (private mode, some embeds), so always try/catch
// First visit = nothing saved yet = start empty (the popup opens on its own, see section 12)
function loadPlaces() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) { /* ignore and start empty */ }
  return [];
}
function savePlaces(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* not saved, still works */ }
}

let places = loadPlaces();   // the list the page shows
let draft = [];              // the list being edited in the popup (committed on "Find my center")


/* ---------- 3. CITY SEARCH ---------- */

// remove accents + lowercase, so "sao paulo" finds "São Paulo"
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Parse the built-in list from cities.js (one city per line)
const CITIES = (typeof CITY_DATA === 'string' ? CITY_DATA.split('\n') : []).map(line => {
  const [city, cc, region, lat, lon, tz, popK] = line.split('|');
  return { city, cc, region, country: COUNTRY_NAMES[cc] || cc, lat: +lat, lon: +lon, tz: +tz, pop: +popK, n: norm(city) };
});

function searchLocal(query) {
  const q = norm(query.split(',')[0]);
  if (!q) return [];
  const hits = [];
  for (const c of CITIES) {
    let score = -1;
    if (c.n.startsWith(q)) score = 0;                       // "seo" → Seoul
    else if (c.n.includes(' ' + q)) score = 1;               // "york" → New York City
    else if (q.length >= 3 && c.n.includes(q)) score = 2;    // anywhere in the name
    if (score >= 0) hits.push({ c, score });
  }
  // best match first, then biggest city (the list is already sorted by population)
  return hits.sort((a, b) => a.score - b.score).slice(0, 8).map(h => h.c);
}

// US state names → codes, for small towns found online
const US_STATES = { Alabama: 'AL', Alaska: 'AK', Arizona: 'AZ', Arkansas: 'AR', California: 'CA', Colorado: 'CO', Connecticut: 'CT', Delaware: 'DE', 'District of Columbia': 'DC', Florida: 'FL', Georgia: 'GA', Hawaii: 'HI', Idaho: 'ID', Illinois: 'IL', Indiana: 'IN', Iowa: 'IA', Kansas: 'KS', Kentucky: 'KY', Louisiana: 'LA', Maine: 'ME', Maryland: 'MD', Massachusetts: 'MA', Michigan: 'MI', Minnesota: 'MN', Mississippi: 'MS', Missouri: 'MO', Montana: 'MT', Nebraska: 'NE', Nevada: 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', Ohio: 'OH', Oklahoma: 'OK', Oregon: 'OR', Pennsylvania: 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD', Tennessee: 'TN', Texas: 'TX', Utah: 'UT', Vermont: 'VT', Virginia: 'VA', Washington: 'WA', 'West Virginia': 'WV', Wisconsin: 'WI', Wyoming: 'WY' };

// standard (non-daylight-saving) UTC offset of a time zone like "America/New_York"
function standardOffset(timeZone, lon) {
  try {
    const offsets = [0, 6].map(month => {
      const part = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
        .formatToParts(new Date(Date.UTC(2026, month, 15, 12)))
        .find(p => p.type === 'timeZoneName').value;          // e.g. "GMT+5:30"
      const m = part.match(/GMT([+-])(\d+)(?::(\d+))?/);
      return m ? (m[1] === '-' ? -1 : 1) * (+m[2] + (+m[3] || 0) / 60) : 0;
    });
    return Math.min(...offsets);
  } catch (e) {
    return Math.round(lon / 15);   // rough fallback: 15° of longitude ≈ 1 hour
  }
}

// Small towns aren't in the built-in list, so ask Open-Meteo's free geocoding search (no key needed)
async function searchOnline(query, signal) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.split(',')[0].trim())}&count=8&language=en&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.results || []).map(r => ({
    city: r.name,
    cc: r.country_code || '',
    region: r.country_code === 'US' ? (US_STATES[r.admin1] || '') : '',
    country: COUNTRY_NAMES[r.country_code] || r.country || '',
    lat: r.latitude, lon: r.longitude,
    tz: standardOffset(r.timezone, r.longitude),
    sub: r.country_code !== 'US' && r.admin1 ? r.admin1 : '',   // helps tell same-named towns apart
  }));
}

const cityInput = $('city-input');
const suggestionList = $('city-suggestions');
let suggestions = [];
let activeIndex = -1;
let selectedCity = null;
let onlineTimer = null;
let onlineAbort = null;

function showSuggestions(list) {
  suggestions = list;
  activeIndex = list.length ? 0 : -1;
  suggestionList.innerHTML = '';
  list.forEach((c, i) => {
    const li = document.createElement('li');
    li.id = `city-option-${i}`;
    li.setAttribute('role', 'option');
    li.innerHTML = `<span class="s-city"></span><span class="s-country"></span>`;
    li.querySelector('.s-city').textContent = shortName(c);
    li.querySelector('.s-country').textContent = [c.sub, c.country].filter(Boolean).join(', ');
    // mousedown (not click) so it fires before the input loses focus
    li.addEventListener('mousedown', e => { e.preventDefault(); chooseCity(c); });
    suggestionList.appendChild(li);
  });
  const open = list.length > 0;
  suggestionList.hidden = !open;
  cityInput.setAttribute('aria-expanded', String(open));
  highlight();
}

function highlight() {
  [...suggestionList.children].forEach((li, i) => li.classList.toggle('is-active', i === activeIndex));
  if (activeIndex >= 0) {
    cityInput.setAttribute('aria-activedescendant', `city-option-${activeIndex}`);
    suggestionList.children[activeIndex].scrollIntoView({ block: 'nearest' });
  } else {
    cityInput.removeAttribute('aria-activedescendant');
  }
}

function chooseCity(c) {
  selectedCity = c;
  cityInput.value = longName(c);
  showSuggestions([]);
  hideError();
}

cityInput.addEventListener('input', () => {
  selectedCity = null;
  const q = cityInput.value;
  const local = searchLocal(q);
  showSuggestions(local);

  // not many matches? also look online after a short pause in typing
  clearTimeout(onlineTimer);
  if (onlineAbort) onlineAbort.abort();
  if (local.length < 5 && norm(q).length >= 3) {
    onlineTimer = setTimeout(async () => {
      onlineAbort = new AbortController();
      try {
        const online = await searchOnline(q, onlineAbort.signal);
        if (cityInput.value !== q) return;                       // user kept typing
        const seen = new Set(local.map(placeKey));
        const merged = [...local, ...online.filter(c => !seen.has(placeKey(c)))].slice(0, 8);
        showSuggestions(merged);
      } catch (e) { /* offline or blocked: the built-in list still works */ }
    }, 350);
  }
});

cityInput.addEventListener('keydown', e => {
  if (suggestionList.hidden) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex = (activeIndex + 1) % suggestions.length; highlight(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex = (activeIndex - 1 + suggestions.length) % suggestions.length; highlight(); }
  else if (e.key === 'Enter' && activeIndex >= 0) { e.preventDefault(); chooseCity(suggestions[activeIndex]); }
  else if (e.key === 'Escape') { e.stopPropagation(); showSuggestions([]); }   // close the list, not the popup
});

// close the list when you click away (but not if you've already clicked back into the box)
cityInput.addEventListener('blur', () => setTimeout(() => {
  if (document.activeElement !== cityInput) showSuggestions([]);
}, 120));


/* ---------- 4. THE MATH: TURN PLACES INTO NUMBERS ---------- */

function stayMonths(p) {
  const end = p.to ? toNum(p.to) : NOW;
  return Math.max(1, end - toNum(p.from));   // a stay inside one month still counts as one month
}

function calculate(list) {
  const homes = list.filter(p => p.type === 'lived')
    .map(p => ({ ...p, start: toNum(p.from), end: p.to ? toNum(p.to) : NOW, days: stayMonths(p) * DAYS_PER_MONTH }))
    .sort((a, b) => a.start - b.start);
  const trips = list.filter(p => p.type === 'traveled')
    .map(p => ({ ...p, start: toNum(p.month), days: Number(p.days) || 1 }))
    .sort((a, b) => a.start - b.start);

  if (!homes.length && !trips.length) return null;

  // --- one star per city: add up every stay / visit in the same place ---
  // (same country + less than 15 km apart = the same place, e.g. "Frankfurt" and "Frankfurt am Main")
  const stars = new Map();
  const starFor = p => {
    for (const s of stars.values()) if (s.cc === p.cc && distanceKm(s, p) < 15) return s;
    const key = placeKey(p);
    stars.set(key, { ...p, key, homeDays: 0, tripDays: 0, stays: [], visits: [], start: Infinity, lastEnd: -Infinity });
    return stars.get(key);
  };
  homes.forEach(h => {
    const s = starFor(h);
    h.key = s.key;
    s.homeDays += h.days; s.stays.push(h);
    s.start = Math.min(s.start, h.start); s.lastEnd = Math.max(s.lastEnd, h.end);
  });
  trips.forEach(t => {
    const s = starFor(t);
    t.key = s.key;
    s.tripDays += t.days; s.visits.push(t);
    s.start = Math.min(s.start, t.start); s.lastEnd = Math.max(s.lastEnd, t.start);
  });
  const starList = [...stars.values()];
  starList.forEach(s => { s.isHome = s.homeDays > 0; s.days = s.homeDays + s.tripDays; });

  // --- North Star = the city you lived in the longest (tie → the most recent one) ---
  const pool = starList.some(s => s.isHome) ? starList.filter(s => s.isHome) : starList;
  const north = pool.reduce((best, s) => {
    const sDays = s.isHome ? s.homeDays : s.tripDays, bDays = best.isHome ? best.homeDays : best.tripDays;
    if (Math.abs(sDays - bDays) < 1) return s.lastEnd > best.lastEnd ? s : best;
    return sDays > bDays ? s : best;
  });
  north.isNorth = true;

  // --- totals ---
  const livedDays = homes.reduce((sum, h) => sum + h.days, 0);
  const tripDays = trips.reduce((sum, t) => sum + t.days, 0);
  const totalDays = livedDays + tripDays;
  const homeCities = starList.filter(s => s.isHome).length;
  const countries = new Set(starList.map(s => s.cc || s.country));
  const homeCountries = new Set(homes.map(h => h.cc || h.country));

  // --- furthest place from the North Star ---
  let furthest = null;
  starList.forEach(s => {
    if (s === north) return;
    const km = distanceKm(north, s);
    if (!furthest || km > furthest.km) furthest = { star: s, km };
  });

  // --- average time zone, weighted by days ---
  const avgTz = [...homes, ...trips].reduce((sum, p) => sum + p.tz * p.days, 0) / totalDays;

  // --- moves: every time your home city changed ---
  const moves = [];
  for (let i = 1; i < homes.length; i++) {
    if (homes[i].key !== homes[i - 1].key) moves.push(yearOf(homes[i].start));
  }

  // --- distance traveled: moving between homes + going to each trip and back ---
  let distance = 0;
  for (let i = 1; i < homes.length; i++) if (homes[i].key !== homes[i - 1].key) distance += distanceKm(homes[i - 1], homes[i]);
  const homeAt = month => {
    if (!homes.length) return north;
    const inside = homes.find(h => h.start <= month && month < h.end);
    if (inside) return inside;
    return homes.reduce((best, h) => Math.abs(h.start - month) < Math.abs(best.start - month) ? h : best);
  };
  trips.forEach(t => { distance += 2 * distanceKm(homeAt(t.start), t); });

  // --- the life path: every stay and trip, in time order ---
  const path = [...homes, ...trips]
    .sort((a, b) => a.start - b.start)
    .map(p => ({ key: p.key, month: p.start }));

  const firstMonth = Math.min(...starList.map(s => s.start));

  return {
    homes, trips, stars: starList, north, path, firstMonth,
    livedDays, tripDays, totalDays, homeCities, countries, homeCountries,
    furthest, avgTz, moves, distance,
  };
}


/* ---------- 5. DRAWING THE CONSTELLATION ---------- */

const sky = $('sky');
const groupPath = $('sky-path');
const groupStars = $('sky-stars');
const groupNorth = $('sky-north');
let model = null;
let skyItems = [];      // everything that appears over time: { el, start }
let pathPoints = [];    // [{ x, y, month }]
let pathLine = null;

// rough size of a label in map units (Iosevka at 12px ≈ 7.2px per character)
const labelBox = (text, x, y, anchor) => {
  const w = text.length * 7.2, h = 12;
  const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
  return { x1: left, y1: y - h + 2, x2: left + w, y2: y + 3 };
};
const overlaps = (a, b) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
// does a line segment pass through a box? (checks points every 4 map units along the line)
function crossesBox(p, q, box) {
  const steps = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / 4));
  for (let i = 0; i <= steps; i++) {
    const x = p.x + (q.x - p.x) * i / steps, y = p.y + (q.y - p.y) * i / steps;
    if (x > box.x1 && x < box.x2 && y > box.y1 && y < box.y2) return true;
  }
  return false;
}

function drawSky(m) {
  groupPath.innerHTML = groupStars.innerHTML = groupNorth.innerHTML = '';
  skyItems = []; pathPoints = []; pathLine = null;
  if (!m) return;

  const maxHomeDays = Math.max(1, ...m.stars.filter(s => s.isHome).map(s => s.homeDays));
  const pos = new Map();
  m.stars.forEach(s => {
    const [x, y] = project(s.lat, s.lon);
    s.x = x; s.y = y;
    s.r = s.isNorth ? 10 : s.isHome ? 4 + 6 * Math.sqrt(s.homeDays / maxHomeDays) : 2.6;
    pos.set(s.key, s);
  });

  // the path, in time order
  pathPoints = m.path.map(p => ({ x: pos.get(p.key).x, y: pos.get(p.key).y, month: p.month }));
  pathLine = svgEl('polyline', { class: 'life-path' }, groupPath);

  // trips first (underneath), then homes, North Star last (on top)
  const ordered = [...m.stars].sort((a, b) => (!!a.isHome - !!b.isHome) || (!!a.isNorth - !!b.isNorth));
  ordered.forEach(s => {
    if (s.isHome) {
      const glow = svgEl('circle', { class: 'star-glow', cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: (s.r * 2.2).toFixed(1) }, groupStars);
      skyItems.push({ el: glow, start: s.start });
    }
    if (s.isNorth) return;   // drawn as a star shape below
    const dot = svgEl('circle', {
      class: `star ${s.isHome ? 'star--home' : 'star--trip'}`,
      cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: s.r.toFixed(1),
      tabindex: 0, role: 'button', 'aria-label': `${shortName(s)}: ${starDetail(s)}`,
    }, groupStars);
    dot.dataset.key = s.key;
    skyItems.push({ el: dot, start: s.start });
  });

  const n = m.north;
  const northEl = svgEl('path', {
    class: 'north-star', d: starPath(n.x, n.y, 17),
    tabindex: 0, role: 'button', 'aria-label': `North Star, ${shortName(n)}: ${starDetail(n)}`,
  }, groupNorth);
  northEl.dataset.key = n.key;
  skyItems.push({ el: northEl, start: n.start });

  // labels: North Star first, then homes by size; try 4 spots and take the first free one
  const taken = m.stars.map(s => ({ x1: s.x - s.r, y1: s.y - s.r, x2: s.x + s.r, y2: s.y + s.r }));
  const labelled = [n, ...m.stars.filter(s => s.isHome && !s.isNorth).sort((a, b) => b.homeDays - a.homeDays)];
  labelled.forEach(s => {
    const text = s.isNorth ? `${shortName(s)} ✦ North Star` : shortName(s);
    const gap = s.isNorth ? 22 : s.r * 2.2;
    const spots = [
      { x: s.x, y: s.y - gap - 4, anchor: 'middle' },          // above
      { x: s.x + s.r + 6, y: s.y + 4, anchor: 'start' },       // right
      { x: s.x - s.r - 6, y: s.y + 4, anchor: 'end' },         // left
      { x: s.x, y: s.y + gap + 12, anchor: 'middle' },         // below
    ];
    if (!s.isNorth) spots.push(spots.shift());                 // homes prefer the right side
    const fits = sp => { const b = labelBox(text, sp.x, sp.y, sp.anchor); return b.x1 > 0 && b.x2 < MAP_W && b.y1 > 0 && !taken.some(t => overlaps(t, b)); };
    const clearOfPath = sp => { const b = labelBox(text, sp.x, sp.y, sp.anchor); return !pathPoints.some((pt, i) => i && crossesBox(pathPoints[i - 1], pt, b)); };
    // best: free spot that the line doesn't cross · then: any free spot · last resort: the first spot
    const spot = spots.find(sp => fits(sp) && clearOfPath(sp)) || spots.find(fits) || spots[0];
    taken.push(labelBox(text, spot.x, spot.y, spot.anchor));
    const label = svgEl('text', {
      class: `star-label${s.isNorth ? ' north-label' : ''}`,
      x: spot.x.toFixed(1), y: spot.y.toFixed(1), 'text-anchor': spot.anchor,
    }, s.isNorth ? groupNorth : groupStars);
    label.textContent = text;
    skyItems.push({ el: label, start: s.start });
  });
}

// show only what had happened by a given month
function showUpTo(month) {
  skyItems.forEach(item => item.el.classList.toggle('is-future', item.start > month));
  if (pathLine) {
    pathLine.setAttribute('points', pathPoints.filter(p => p.month <= month).map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
  }
}


/* ---------- 6. TOOLTIP ---------- */

const tooltip = $('tooltip');
const mapWrap = $('map-wrap');

function starDetail(s) {
  const parts = [];
  if (s.stays.length) {
    const ranges = s.stays.map(h => `${yearOf(h.start)}–${h.to ? yearOf(h.end) : 'now'}`);
    parts.push(`lived ${ranges.join(', ')} · ${fmtDuration(s.homeDays)}`);
  }
  if (s.visits.length) {
    parts.push(s.visits.length === 1
      ? `visited ${monthLabel(s.visits[0].start)} · ${plural(s.visits[0].days, 'day')}`
      : `visited ${s.visits.length}× · ${plural(s.tripDays, 'day')}`);
  }
  return parts.join(' · ');
}

function showTooltip(el) {
  const s = model && model.stars.find(st => st.key === el.dataset.key);
  if (!s) return;
  $('tooltip-city').textContent = s.isNorth ? `${shortName(s)} ✦ North Star` : shortName(s);
  $('tooltip-detail').textContent = starDetail(s);

  // convert the star's map position into pixels inside .map-wrap
  const svgBox = sky.getBoundingClientRect(), wrapBox = mapWrap.getBoundingClientRect();
  const scale = svgBox.width / MAP_W;
  const x = svgBox.left - wrapBox.left + s.x * scale;
  const y = svgBox.top - wrapBox.top + s.y * scale;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.hidden = false;
  // flip to the left side if it would run off the right edge of the screen
  const flip = wrapBox.left + x + tooltip.offsetWidth + 24 > document.documentElement.clientWidth;
  tooltip.classList.toggle('tooltip--left', flip);
}
const hideTooltip = () => { tooltip.hidden = true; };

// hover (mouse), focus (keyboard) and tap (touch) all show the tooltip
// (touch fires pointerout as soon as the finger lifts, so touch only uses tap)
sky.addEventListener('pointerover', e => { if (e.pointerType !== 'touch' && e.target.dataset.key) showTooltip(e.target); });
sky.addEventListener('pointerout', e => { if (e.pointerType !== 'touch' && e.target.dataset.key) hideTooltip(); });
sky.addEventListener('focusin', e => { if (e.target.dataset.key) showTooltip(e.target); });
sky.addEventListener('focusout', hideTooltip);
sky.addEventListener('click', e => { if (e.target.dataset.key) showTooltip(e.target); else hideTooltip(); });
document.addEventListener('click', e => { if (!sky.contains(e.target)) hideTooltip(); });


/* ---------- 7. TIMELINE + PLAY BUTTON ---------- */

const slider = $('timeline');
const playBtn = $('play');
const timelineDate = $('timeline-date');
let playFrame = null;

function setupTimeline(m) {
  stopPlaying();
  const first = m ? m.firstMonth : NOW;
  const span = Math.max(1, NOW - first);
  slider.min = 0;
  slider.max = span;
  slider.value = span;
  slider.disabled = !m;
  playBtn.disabled = !m;

  // 6 evenly spaced year labels from your first place to now (none when empty)
  const ticks = $('timeline-ticks');
  ticks.innerHTML = '';
  for (let i = 0; m && i < 6; i++) {
    const span1 = document.createElement('span');
    span1.textContent = yearOf(first + Math.round(span * i / 5));
    ticks.appendChild(span1);
  }
  onSlide();
}

function onSlide() {
  const value = Number(slider.value), max = Number(slider.max) || 1;
  const month = (model ? model.firstMonth : NOW) + value;
  slider.style.setProperty('--progress', `${value / max * 100}%`);   // fills the track (style.css)
  timelineDate.textContent = !model ? 'No places yet' : value >= max ? 'Now' : monthLabel(month);
  showUpTo(month);
}
slider.addEventListener('input', () => { stopPlaying(); onSlide(); });

function stopPlaying() {
  if (playFrame) cancelAnimationFrame(playFrame);
  playFrame = null;
  playBtn.textContent = '▶';
  playBtn.setAttribute('aria-label', 'Play timeline');
  playBtn.classList.remove('is-playing');
}

playBtn.addEventListener('click', () => {
  if (playFrame) { stopPlaying(); return; }                // second click = pause
  const max = Number(slider.max);
  if (Number(slider.value) >= max) slider.value = 0;       // at the end? start over
  const startValue = Number(slider.value);
  const duration = 8000 * (max - startValue) / max;        // whole story ≈ 8 seconds
  const t0 = performance.now();
  playBtn.textContent = '❚❚';
  playBtn.setAttribute('aria-label', 'Pause timeline');
  playBtn.classList.add('is-playing');
  const step = now => {
    const t = Math.min(1, (now - t0) / duration);
    slider.value = Math.round(startValue + (max - startValue) * t);
    onSlide();
    if (t < 1) playFrame = requestAnimationFrame(step);
    else stopPlaying();
  };
  playFrame = requestAnimationFrame(step);
});


/* ---------- 8. NUMBER CARDS + DOT CHARTS ---------- */

// a small SVG chart: width 380 units, scales to the card
function vizSvg(id, height) {
  const box = $(id);
  box.innerHTML = '';
  return svgEl('svg', { viewBox: `0 0 380 ${height}`, 'aria-hidden': 'true' }, box);
}
// lit dots share one glow filter (one group = fast)
function dotGroups(svg) {
  return { dim: svgEl('g', { class: 'dim' }, svg), lit: svgEl('g', { class: 'lit', filter: 'url(#glow-dot)' }, svg) };
}
function vizText(svg, text, x, y, anchor = 'start', cls = '') {
  const t = svgEl('text', { x, y, 'text-anchor': anchor, class: cls }, svg);
  t.textContent = text;
  return t;
}

function renderNumbers(m) {
  const set = (id, text) => { $(id).textContent = text; };

  if (!m) {
    set('origin', 'Add a place');
    set('north-star-coords', '✦ Your North Star will be the city you’ve lived in the longest.');
    ['value-roots', 'value-countries', 'value-furthest', 'value-timezone', 'value-moves', 'value-distance'].forEach(id => set(id, '—'));
    set('desc-roots', 'days living somewhere vs. days traveling');
    set('desc-countries', 'cities you’ve called home · countries you’ve been to');
    set('desc-furthest', 'the furthest you’ve been from your North Star');
    set('desc-moves', 'times you packed up and moved');
    set('desc-distance', 'every move and trip, added up');
    ['viz-roots', 'viz-countries', 'viz-furthest', 'viz-timezone', 'viz-moves', 'viz-distance'].forEach(id => { $(id).innerHTML = ''; });
    return;
  }

  // --- headline: the North Star ---
  const n = m.north;
  set('origin', longName(n));
  if (n.isHome) {
    const share = Math.round(n.homeDays / m.livedDays * 100);
    set('north-star-coords', `✦ ${fmtLat(n.lat)}, ${fmtLon(n.lon)} — ${fmtDuration(n.homeDays)} over ${plural(n.stays.length, 'stay')}, ${share}% of the time you’ve tracked`);
  } else {
    set('north-star-coords', `✦ ${fmtLat(n.lat)}, ${fmtLon(n.lon)} — your longest trip so far. Add the places you’ve lived to find your real North Star.`);
  }

  // --- 1. roots vs. footprints (500 dots, each = 0.2%) ---
  const rootsPct = m.livedDays / m.totalDays * 100;
  const pctText = v => `${trimZero(v.toFixed(1))}%`;
  set('value-roots', `${pctText(rootsPct)} / ${pctText(100 - rootsPct)}`);
  set('desc-roots', `${fmt(m.livedDays)} days living somewhere vs. ${plural(Math.round(m.tripDays), 'day')} traveling`);
  {
    const svg = vizSvg('viz-roots', 64), g = dotGroups(svg);
    const lit = Math.round(rootsPct * 5);
    for (let i = 0; i < 500; i++) {
      svgEl('circle', { cx: 2.5 + (i % 50) * 7.6, cy: 2.5 + Math.floor(i / 50) * 6.4, r: 2.1 }, i < lit ? g.lit : g.dim);
    }
  }

  // --- 2. homes · countries (195 dots, one per country) ---
  set('value-countries', `${m.homeCities} · ${m.countries.size}`);
  set('desc-countries', `${plural(m.homeCities, 'city', 'cities')} over ${plural(m.homes.length, 'stay')} · ${m.countries.size} of 195 countries (${Math.round(m.countries.size / 195 * 100)}% of the world)`);
  {
    const svg = vizSvg('viz-countries', 56), g = dotGroups(svg);
    for (let i = 0; i < 195; i++) {
      svgEl('circle', { cx: 4 + (i % 39) * 9.9, cy: 4 + Math.floor(i / 39) * 11, r: 2.6 }, i < m.countries.size ? g.lit : g.dim);
    }
  }

  // --- 3. furthest from home ---
  {
    const svg = vizSvg('viz-furthest', 64);
    const ax = 40, bx = 340, y = 26;
    const star = svgEl('path', { d: starPath(ax, y, 12), class: 'viz-star', filter: 'url(#glow-dot)' }, svg);
    star.style.fill = '#fff';
    vizText(svg, shortName(m.north), ax, y + 30, 'middle');
    if (m.furthest) {
      set('value-furthest', `${fmt(m.furthest.km)} km`);
      set('desc-furthest', `${shortName(m.furthest.star)} — the furthest you’ve been from your North Star, ${shortName(m.north)}`);
      svgEl('line', { x1: ax + 18, y1: y, x2: bx - 10, y2: y, class: 'viz-line' }, svg);
      svgEl('circle', { cx: bx, cy: y, r: 4.5, filter: 'url(#glow-dot)' }, svg);
      vizText(svg, shortName(m.furthest.star), bx, y + 30, 'middle');
    } else {
      set('value-furthest', '0 km');
      set('desc-furthest', `You haven’t been anywhere else yet — add more places`);
    }
  }

  // --- 4. average time zone (24 dots, UTC−11 → UTC+12) ---
  set('value-timezone', fmtTz(m.avgTz));
  {
    const svg = vizSvg('viz-timezone', 64), g = dotGroups(svg);
    const you = Math.max(0, Math.min(23, Math.round(m.avgTz) + 11));
    for (let i = 0; i < 24; i++) {
      const x = 6 + i * 368 / 23;
      svgEl('circle', { cx: x, cy: 28, r: i === you ? 7 : 3 }, i === you ? g.lit : g.dim);
      if (i === you) vizText(svg, 'you', x, 10, 'middle', 'viz-strong');
    }
    vizText(svg, 'UTC−11', 0, 58); vizText(svg, 'UTC+12', 380, 58, 'end');
  }

  // --- 5. moves (one dot per year, move years lit) ---
  set('value-moves', String(m.moves.length));
  set('desc-moves', m.moves.length
    ? `${m.moves.length === 1 ? 'time' : 'times'} you packed up and moved — across ${plural(m.homeCountries.size, 'country', 'countries')}`
    : 'you haven’t moved yet — add the places you’ve lived');
  {
    const svg = vizSvg('viz-moves', 64), g = dotGroups(svg);
    const y0 = yearOf(m.firstMonth), y1 = yearOf(NOW), years = Math.max(1, y1 - y0);
    const count = {};
    m.moves.forEach(y => { count[y] = (count[y] || 0) + 1; });
    for (let yr = y0; yr <= y1; yr++) {
      const x = 6 + (yr - y0) * 368 / years, c = count[yr] || 0;
      svgEl('circle', { cx: x, cy: 28, r: c ? (c > 1 ? 8 : 6) : 3 }, c ? g.lit : g.dim);
      if (c > 1) vizText(svg, `×${c}`, x, 10, 'middle', 'viz-strong');
    }
    vizText(svg, String(y0), 0, 58); vizText(svg, String(y1), 380, 58, 'end');
  }

  // --- 6. distance traveled (Earth → Moon) ---
  set('value-distance', `${fmt(m.distance)} km`);
  const laps = m.distance / EARTH_KM, moon = m.distance / MOON_KM;
  const lapText = laps >= 1 ? `≈ ${trimZero(laps.toFixed(1))}× around the Earth` : `≈ ${Math.round(laps * 100)}% of the way around the Earth`;
  const moonText = moon >= 1 ? `${trimZero(moon.toFixed(1))}× the way to the Moon` : `${Math.round(moon * 100)}% of the way to the Moon`;
  set('desc-distance', `${lapText} · ${moonText}`);
  {
    const svg = vizSvg('viz-distance', 64), g = dotGroups(svg);
    const ax = 10, bx = 372, steps = 34, done = Math.min(1, moon);
    svgEl('circle', { cx: ax, cy: 28, r: 10 }, g.lit);                     // Earth
    svgEl('circle', { cx: bx, cy: 28, r: 6 }, moon >= 1 ? g.lit : g.dim);  // Moon
    for (let i = 1; i < steps; i++) {
      svgEl('circle', { cx: ax + i * (bx - ax) / steps, cy: 28, r: 2.2 }, i / steps <= done ? g.lit : g.dim);
    }
    vizText(svg, 'Earth', 0, 58); vizText(svg, 'Moon', 380, 58, 'end');
  }
}


/* ---------- 9. POPUP: OPEN / CLOSE / EDIT THE LIST ---------- */

const body = document.body;
const popup = $('popup');
const placeForm = $('place-form');
const formError = $('form-error');
let lastOpener = null;

function openPopup(event) {
  lastOpener = event ? event.currentTarget : null;
  draft = copy(places);              // edit a copy; Cancel throws it away
  renderLists();
  hideError();
  popup.hidden = false;
  body.classList.add('popup-open');
  cityInput.focus();
}

function closePopup() {
  popup.hidden = true;
  body.classList.remove('popup-open');
  showSuggestions([]);
  if (lastOpener) lastOpener.focus();
}

[$('open-popup'), $('edit-places')].forEach(btn => btn.addEventListener('click', openPopup));
[$('close-popup'), $('cancel-popup')].forEach(btn => btn.addEventListener('click', closePopup));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !popup.hidden) closePopup(); });

// "Find my center →": keep the edited list, recalculate, show the results
$('find-center').addEventListener('click', () => {
  if (!draft.length) { showError('Add at least one place first.'); return; }
  places = copy(draft);
  savePlaces(places);
  renderAll();
  closePopup();
  $('numbers').scrollIntoView({ behavior: 'smooth' });
});

$('load-example').addEventListener('click', () => { draft = copy(EXAMPLE); renderLists(); hideError(); });
$('clear-all').addEventListener('click', () => { draft = []; renderLists(); hideError(); cityInput.focus(); });

// Lived / Traveled switch
const livedFields = $('lived-fields');
const traveledFields = $('traveled-fields');
const currentType = () => document.querySelector('input[name="type"]:checked').value;
function updateFields() {
  livedFields.hidden = currentType() !== 'lived';
  traveledFields.hidden = currentType() !== 'traveled';
  hideError();
}
document.querySelectorAll('input[name="type"]').forEach(r => r.addEventListener('change', updateFields));

// month pickers can't go past this month
['from-month', 'to-month', 'trip-month'].forEach(id => { $(id).max = NOW_ISO; });

function showError(text) { formError.textContent = text; formError.hidden = false; }
function hideError() { formError.hidden = true; }

// "+ Add place"
placeForm.addEventListener('submit', e => {
  e.preventDefault();

  // typed but didn't pick from the list? use the top match
  if (!selectedCity && suggestions.length) selectedCity = suggestions[0];
  if (!selectedCity) { showError('Pick a city from the list.'); cityInput.focus(); return; }
  const base = { city: selectedCity.city, region: selectedCity.region || '', country: selectedCity.country,
                 cc: selectedCity.cc, lat: selectedCity.lat, lon: selectedCity.lon, tz: selectedCity.tz };

  if (currentType() === 'lived') {
    const from = $('from-month').value, to = $('to-month').value;
    if (!from) { showError('Pick the month you moved there.'); $('from-month').focus(); return; }
    if (to && to < from) { showError('“To” can’t be before “From”.'); $('to-month').focus(); return; }
    if (from > NOW_ISO) { showError('That month hasn’t happened yet.'); return; }
    draft.push({ type: 'lived', ...base, from, to });
    $('from-month').value = to || '';
    $('to-month').value = '';
  } else {
    const month = $('trip-month').value, days = Math.round(Number($('trip-days').value));
    if (!month) { showError('Pick the month of the trip.'); $('trip-month').focus(); return; }
    if (!days || days < 1) { showError('How many days? (1 or more)'); $('trip-days').focus(); return; }
    draft.push({ type: 'traveled', ...base, month, days });
    $('trip-days').value = '';
  }

  cityInput.value = '';
  selectedCity = null;
  hideError();
  renderLists();
  cityInput.focus();
});

// draw both lists from the draft
function renderLists() {
  const lived = draft.map((p, i) => ({ p, i })).filter(x => x.p.type === 'lived').sort((a, b) => a.p.from.localeCompare(b.p.from));
  const trips = draft.map((p, i) => ({ p, i })).filter(x => x.p.type === 'traveled').sort((a, b) => a.p.month.localeCompare(b.p.month));

  const row = ({ p, i }, cls, dates) => {
    const li = document.createElement('li');
    li.className = `place ${cls}`;
    li.innerHTML = `<span class="place-dot"></span><span class="place-name"></span><span class="place-dates"></span>
                    <button type="button" class="remove-btn">×</button>`;
    li.querySelector('.place-name').textContent = shortName(p);
    li.querySelector('.place-dates').textContent = dates;
    const btn = li.querySelector('.remove-btn');
    btn.setAttribute('aria-label', `Remove ${shortName(p)}, ${dates}`);
    btn.addEventListener('click', () => { draft.splice(i, 1); renderLists(); });
    return li;
  };
  const livedList = $('lived-list'), tripList = $('traveled-list');
  livedList.replaceChildren(...lived.map(x => row(x, 'place--home',
    `${monthLabel(toNum(x.p.from))} – ${x.p.to ? monthLabel(toNum(x.p.to)) : 'Now'}`)));
  tripList.replaceChildren(...trips.map(x => row(x, 'place--trip',
    `${monthLabel(toNum(x.p.month))} · ${plural(Number(x.p.days), 'day')}`)));

  if (!lived.length) livedList.innerHTML = '<li class="place-empty">No homes yet — add where you’ve lived.</li>';
  if (!trips.length) tripList.innerHTML = '<li class="place-empty">No trips yet — switch to “Traveled”.</li>';

  const cities = new Set(lived.map(x => placeKey(x.p))).size;
  $('lived-count').textContent = `${plural(lived.length, 'stay')} in ${plural(cities, 'city', 'cities')}`;
  $('traveled-count').textContent = plural(trips.length, 'trip');
}


/* ---------- 10. MAP OUTLINE TOGGLE ---------- */

const mapToggle = $('toggle-outline');
function setMap(isOn) {
  mapWrap.classList.toggle('map-off', !isOn);
  mapToggle.setAttribute('aria-pressed', String(isOn));
  mapToggle.textContent = (isOn ? '● ' : '○ ') + 'Map outline';
}
mapToggle.addEventListener('click', () => setMap(mapToggle.getAttribute('aria-pressed') !== 'true'));


/* ---------- 11. SAVE AS IMAGE ---------- */
// Draws a 1080 × 1350 poster on a <canvas> (the Instagram portrait size), then downloads it as a PNG.

async function makePoster() {
  await document.fonts.ready;
  const W = 1080, H = 1350, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const DOT = '"Bitcount Single", monospace', UI = '"Iosevka Charon", monospace';

  // background + vignette
  // (two separate gradients: blending white straight into black would pass through gray)
  ctx.fillStyle = '#101010'; ctx.fillRect(0, 0, W, H);
  const light = ctx.createRadialGradient(W / 2, H * 0.3, 0, W / 2, H * 0.3, W * 0.7);
  light.addColorStop(0, 'rgba(255,255,255,0.04)'); light.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = light; ctx.fillRect(0, 0, W, H);
  const dark = ctx.createRadialGradient(W / 2, H / 2, W * 0.45, W / 2, H / 2, H * 0.85);
  dark.addColorStop(0, 'rgba(0,0,0,0)'); dark.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = dark; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#fff'; ctx.font = `300 34px ${DOT}`; ctx.fillText('Center of Gravity', 64, 96);

  // map + constellation, scaled from the 1200 × 480 map
  const scale = 952 / MAP_W, ox = 64, oy = 170;
  ctx.save();
  ctx.translate(ox, oy); ctx.scale(scale, scale);
  if (!mapWrap.classList.contains('map-off')) {
    ctx.strokeStyle = '#5a5a5a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.stroke(new Path2D(document.querySelector('.map-dots').getAttribute('d')));
  }
  if (model) {
    const pos = new Map(model.stars.map(s => [s.key, s]));
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.4; ctx.shadowColor = '#fff'; ctx.shadowBlur = 6;
    ctx.beginPath();
    model.path.forEach((p, i) => { const s = pos.get(p.key); i ? ctx.lineTo(s.x, s.y) : ctx.moveTo(s.x, s.y); });
    ctx.stroke();
    ctx.fillStyle = '#fff';
    model.stars.forEach(s => {
      if (s.isNorth) return;
      for (const blur of [26, 12, 4]) {            // layered blurs = bloom
        ctx.shadowBlur = blur; ctx.beginPath(); ctx.arc(s.x, s.y, s.isHome ? s.r : 3, 0, Math.PI * 2); ctx.fill();
      }
    });
    const n = model.north;
    for (const blur of [40, 18, 6]) { ctx.shadowBlur = blur; ctx.fill(new Path2D(starPath(n.x, n.y, 20))); }
  }
  ctx.restore();
  ctx.shadowBlur = 0;

  // headline
  let y = oy + 480 * scale + 90;
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `500 26px ${UI}`;
  ctx.fillText('Your North Star — where you’ve lived the longest', 64, y);
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(255,255,255,0.4)'; ctx.shadowBlur = 16;
  let size = 76;                                        // shrink long city names to fit
  do { ctx.font = `300 ${size}px ${DOT}`; size -= 4; } while (ctx.measureText($('origin').textContent).width > W - 128 && size > 30);
  ctx.fillText($('origin').textContent, 64, y + 92);
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `400 22px ${UI}`;
  ctx.fillText($('north-star-coords').textContent.split(' — ')[0], 64, y + 136);

  // 6 numbers in a 3 × 2 grid
  const stats = [
    ['ROOTS VS. FOOTPRINTS', 'value-roots'], ['HOMES · COUNTRIES', 'value-countries'], ['FURTHEST FROM HOME', 'value-furthest'],
    ['AVERAGE TIME ZONE', 'value-timezone'], ['MOVES', 'value-moves'], ['DISTANCE TRAVELED', 'value-distance'],
  ];
  y += 200;
  stats.forEach(([label, id], i) => {
    const x = 64 + (i % 3) * 330, yy = y + Math.floor(i / 3) * 150;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x, yy, 310, 128, 14); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `700 17px ${UI}`; ctx.fillText(label, x + 22, yy + 38);
    ctx.fillStyle = '#fff';
    const v = $(id).textContent;
    let fs = 40;                                        // shrink the number until it fits the box
    do { ctx.font = `300 ${fs}px ${DOT}`; fs -= 2; } while (ctx.measureText(v).width > 270 && fs > 18);
    ctx.fillText(v, x + 22, yy + 96);
  });

  // footer
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.moveTo(64, H - 96); ctx.lineTo(W - 64, H - 96); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.font = `400 20px ${UI}`;
  ctx.fillText('Find your North Star — Center of Gravity', 64, H - 56);
  ctx.textAlign = 'right'; ctx.fillText(monthLabel(NOW), W - 64, H - 56); ctx.textAlign = 'left';
  return c;
}

$('save-image').addEventListener('click', async () => {
  const btn = $('save-image'), label = btn.textContent;
  btn.textContent = 'Saving…'; btn.disabled = true;
  try {
    const canvas = await makePoster();
    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    // a temporary link with the "download" attribute saves the file instead of opening it
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'center-of-gravity.png';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);   // free the memory afterwards
  } catch (e) {
    console.error(e);
  } finally {
    btn.textContent = label; btn.disabled = false;
  }
});


/* ---------- 12. START ---------- */

function renderAll() {
  model = calculate(places);
  drawSky(model);
  renderNumbers(model);
  setupTimeline(model);
  hideTooltip();
  $('save-image').disabled = !model;   // nothing to save yet
}

setMap(true);
updateFields();
renderAll();
if (!places.length) openPopup();   // first visit: go straight to "Where have you been?"
