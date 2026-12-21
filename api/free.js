// Nächste freie Zeiten aus Adams Setmore-Kalender (für die Anzeige «Heute noch frei» auf der Startseite).
// Läuft als Vercel-Funktion unter /api/free. Fragt Setmore serverseitig ab, ohne Daten der Besucher.
// Nutzt dieselbe Schnittstelle wie Setmores eigene Buchungsseite. Ändert Setmore sie, liefert die
// Funktion { ok: false } und die Startseite zeigt wieder «Rund um die Uhr buchbar».

const URL_GQL = 'https://cbphandlers.setmore.com/handlers/graphql';
const COMPANY = 'd893dd6c-0b55-452c-9a66-8c44cfe47585';
const STAFF = '9061fa84-4a80-4346-8ead-e60372576e51';
const SERVICE = 'b7a7730b-8c34-4df9-ae31-f7206ef2452a'; // Cut & Go, 30 Min.
const MINS = 30;
const TZ = 'Europe/Zurich';
const GAP_MS = 60 * 60 * 1000; // gezeigte Zeiten mindestens 1 Std. auseinander
const QUERY = 'query GetSlots($allStaff: Boolean, $companyId: ID!, $durationMins: Int!, $endDateISO: String!, $serviceIds: [ID!]!, $staffId: ID, $startDateISO: String!, $timeZone: String!) { slots(where: {companyId: $companyId, durationMins: $durationMins, endDateISO: $endDateISO, serviceIds: $serviceIds, staffId: $staffId, startDateISO: $startDateISO, timeZone: $timeZone, allStaff: $allStaff}) { ms } }';

const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const timeFmt = new Intl.DateTimeFormat('de-CH', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

function pick(msList, now) {
  const list = msList.filter((ms) => ms > now).sort((a, b) => a - b);
  if (!list.length) return null;
  const day = dayFmt.format(list[0]);
  const times = [];
  let last = -Infinity;
  for (const ms of list) {
    if (dayFmt.format(ms) !== day) break;
    if (ms - last >= GAP_MS) { times.push(timeFmt.format(ms)); last = ms; }
    if (times.length === 3) break;
  }
  return { day, times };
}

async function handler(req, res) {
  const now = Date.now();
  const body = {
    operationName: 'GetSlots',
    query: QUERY,
    variables: {
      companyId: COMPANY, staffId: STAFF, serviceIds: [SERVICE], durationMins: MINS, timeZone: TZ,
      startDateISO: new Date(now).toISOString(),
      endDateISO: new Date(now + 8 * 86400000).toISOString(),
    },
  };
  let out = { ok: false };
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 6000);
    const r = await fetch(URL_GQL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://fakechspe.setmore.com', referer: 'https://fakechspe.setmore.com/' },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
    clearTimeout(timer);
    const j = await r.json();
    const slots = j && j.data && j.data.slots;
    if (Array.isArray(slots)) {
      const found = pick(slots.map((s) => Number(s.ms)).filter(Boolean), now);
      out = found ? { ok: true, ...found } : { ok: true, day: null, times: [] };
    }
  } catch (e) { /* Fallback auf der Startseite */ }
  res.setHeader('Cache-Control', out.ok ? 's-maxage=60, stale-while-revalidate=300' : 's-maxage=30');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.statusCode = 200;
  res.end(JSON.stringify(out));
}

module.exports = handler;
module.exports.pick = pick;
