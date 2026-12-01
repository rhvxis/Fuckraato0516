'use strict';
const fs = require('fs');
const cfg = fs.readFileSync('/home/hatch/workspace/neon-escape-re/assets/config.js', 'utf8');
const apiKey = cfg.match(/apiKey:\s*["']([^"']+)["']/)[1];
(async () => {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' },
    body: JSON.stringify({ returnSecureToken: true }) });
  const { idToken } = await r.json();
  const H = { 'content-type': 'application/json', 'Authorization': 'Bearer ' + idToken, 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' };
  for (const p of ['season/mine', 'match/open', 'match/join', 'season/prize', 'dr/rib']) {
    const res = await fetch('https://neon-escape.pages.dev/api/' + p, { method: 'POST', headers: H, body: '{}' });
    console.log(p, '->', res.status, (await res.text()).slice(0, 160));
  }
})().catch(e => console.error('FATAL', e.message));
