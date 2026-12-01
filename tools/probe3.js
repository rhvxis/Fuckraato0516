// Probe 3: sys/ subtree + own-uid nodes + /api/season/mine (own data only).
// Records status and SHAPE only — for sys/owner, whether a value is set and
// its type/length, never the value itself.
// Usage: node probe3.js
'use strict';
const fs = require('fs');
const WebSocket = require('ws');
const { HttpsProxyAgent } = require('https-proxy-agent');

const cfg = fs.readFileSync('/home/hatch/workspace/neon-escape-re/assets/config.js', 'utf8');
const apiKey = cfg.match(/apiKey:\s*["']([^"']+)["']/)[1];
const dbURL = cfg.match(/databaseURL:\s*"([^"]+)"/)[1];
const host = new URL(dbURL).host;
const agent = new HttpsProxyAgent(process.env.https_proxy);
const OUT = '/home/hatch/workspace/neon-escape-re/data/wire/probe3-result.json';
const result = { paths: {}, api: {} };

async function signUp() {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  const j = await res.json();
  if (!j.idToken) throw new Error('signUp failed');
  return j;
}
const shapeOf = d => d === null || d === undefined ? 'null'
  : typeof d === 'string' ? `string(len ${d.length})`
  : Array.isArray(d) ? `array(${d.length})`
  : typeof d === 'object' ? `object(${Object.keys(d).length} children: ${Object.keys(d).slice(0, 8).join(',')})`
  : typeof d;

(async () => {
  const g = await signUp();
  const PATHS = ['sys', 'sys/owner', 'sys/upd', 'sys/maint',
    'admins/' + g.localId, 'devs/' + g.localId, 'sess/' + g.localId,
    'bans/' + g.localId, 'limits/' + g.localId, 'wallet/' + g.localId];
  await new Promise((resolve, reject) => {
    const ws = new WebSocket(`wss://${host}/.ws?v=5`, { agent });
    let reqId = 0; const byReq = {};
    const send = o => ws.send(JSON.stringify(o));
    ws.on('message', raw => {
      let msg; try { msg = JSON.parse(raw.toString()); } catch { return; }
      if (msg.t === 'c' && msg.d && msg.d.t === 'h') {
        send({ t: 'd', d: { r: ++reqId, a: 'auth', b: { cred: g.idToken } } });
        setTimeout(() => {
          for (const p of PATHS) { const r = ++reqId; byReq[r] = p; send({ t: 'd', d: { r, a: 'l', b: { p, h: '' } } }); }
          setTimeout(() => { ws.close(); resolve(); }, 6000);
        }, 700);
        return;
      }
      if (msg.t === 'd' && msg.d && msg.d.r && byReq[msg.d.r] && msg.d.b)
        result.paths[byReq[msg.d.r]] = { status: msg.d.b.s, shape: msg.d.b.s === 'ok' ? shapeOf(msg.d.b.d) : undefined };
    });
    ws.on('error', reject);
    setTimeout(() => { try { ws.close(); } catch {} resolve(); }, 14000);
  });
  for (const p of PATHS) console.log('path', p, JSON.stringify(result.paths[p] || { status: '(no reply)' }));

  const res = await fetch('https://neon-escape.pages.dev/api/season/mine', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'Authorization': 'Bearer ' + g.idToken, 'Referer': 'https://neon-escape.pages.dev/' },
    body: '{}',
  });
  const text = await res.text();
  result.api['season/mine'] = { status: res.status, body: text.slice(0, 120) };
  console.log('api season/mine', res.status, text.slice(0, 120));
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  console.log('saved ->', OUT);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
