// Vercel 서버리스 함수: /api/callsign/CCA140
// 브라우저 대신 공개 ADS-B 서버에 물어보고 결과를 돌려줘요.
const UPSTREAMS = (process.env.FT_UPSTREAM ||
  'https://api.adsb.lol/v2/callsign/{cs},https://opendata.adsb.fi/api/v2/callsign/{cs}').split(',');

export default async function handler(req, res) {
  const cs = String(req.query.cs || '').toUpperCase();
  if (!/^[A-Z0-9]{2,8}$/.test(cs)) {
    return res.status(400).json({ error: 'bad callsign' });
  }
  for (const tpl of UPSTREAMS) {
    const url = tpl.trim().replace('{cs}', cs);
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': 'my-flight-tracker/1.0 (personal, ad-free)', Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) { console.log('upstream', url, r.status); continue; }
      const d = await r.json();
      res.setHeader('Cache-Control', 's-maxage=5, stale-while-revalidate=5');
      return res.status(200).json({ ac: d.ac || d.aircraft || [] });
    } catch (e) {
      console.log('upstream fail', url, String(e));
    }
  }
  return res.status(502).json({ error: 'upstream' });
}
