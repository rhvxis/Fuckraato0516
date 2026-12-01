// Probe 2: (a) RTDB read-permission matrix for all 31 known roots as a fresh
// guest — records status + data SHAPE only (child count / type), never values.
// (b) /api/match open (+ join with a second own guest) — records status + keys.
// Usage: node probe2.js
'use strict';
const fs = require('fs');
const WebSocket = require('ws');
const { HttpsProxyAgent } = require('https-proxy-agent');

const cfg = fs.readFileSync('/home/hatch/workspace/neon-escape-re/assets/config.js', 'utf8');
const apiKey = cfg.match(/apiKey:\s*["']([^"']+)["']/)[1];
const dbURL = cfg.match(/databaseURL:\s*"([^"]+)"/)[1];
const host = new URL(dbURL).host;
const agent = new HttpsProxyAgent(process.env.https_proxy);
const OUT = '/home/hatch/workspace/neon-escape-re/data/wire/probe2-result.json';
const ROOTS = ['admins','backups','bans','blocks','codes','devBans','devs','ent','friends','gifts','inqs','inquiries','invites','limits','lobby','news','newsImg','players','pub','pushsubs','rank','redeem','ribs','rooms','secret','seen','sess','sig','status','users','wallet'];
const result = { roots: {}, api: {} };

async function signUp() {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  const j = await res.json();
  if (!j.idToken) throw new Error('signUp failed: ' + JSON.stringify(j).slice(0, 120));
  return j;
}
const shape = d => d === null || d === undefined ? 'null'
  : Array.isArray(d) ? `array(${d.length})`
  : typeof d === 'object' ? `object(${Object.keys(d).length} children)`
  : typeof d;

async function matrix(token) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`wss://${host}/.ws?v=5`, { agent });
    let reqId = 0; const byReq = {};
    const send = o => ws.send(JSON.stringify(o));
    ws.on('message', raw => {
      let msg; try { msg = JSON.parse(raw.toString()); } catch { return; }
      if (msg.t === 'c' && msg.d && msg.d.t === 'h') {
        send({ t: 'd', d: { r: ++reqId, a: 'auth', b: { cred: token } } });
        setTimeout(() => {
          for (const p of ROOTS) { const r = ++reqId; byReq[r] = p; send({ t: 'd', d: { r, a: 'l', b: { p, h: '' } } }); }
          setTimeout(() => { ws.close(); resolve(); }, 7000);
        }, 700);
        return;
      }
      if (msg.t === 'd' && msg.d) {
        const { r, a, b } = msg.d;
        if (r && byReq[r] && b) result.roots[byReq[r]] = { status: b.s, shape: b.s === 'ok' ? shape(b.d) : undefined };
        if (a === 'd' && b && b.p !== undefined) {
          const root = String(b.p).split('/')[0];
          if (result.roots[root] && result.roots[root].status === 'ok' && !result.roots[root].dataShape)
            result.roots[root].dataShape = shape(b.d);
        }
      }
    });
    ws.on('error', reject);
    setTimeout(() => { try { ws.close(); } catch {} resolve(); }, 15000);
  });
}

(async () => {
  const g1 = await signUp();
  console.log('guest1 uid', g1.localId);
  await matrix(g1.idToken);
  for (const p of ROOTS) console.log('root', p, JSON.stringify(result.roots[p] || { status: '(no reply)' }));

  // /api/match open + join (own guests only)
  const call = async (path, token, body) => {
    const res = await fetch(`https://neon-escape.pages.dev/api/match/${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'Authorization': 'Bearer ' + token, 'Referer': 'https://neon-escape.pages.dev/' },
      body: JSON.stringify(body || {}),
    });
    const text = await res.text();
    let j = null; try { j = JSON.parse(text); } catch {}
    return { status: res.status, keys: j ? Object.keys(j) : null, raw: j ? undefined : text.slice(0, 120), body: j };
  };
  const open = await call('open', g1.idToken, {});
  result.api.open = { status: open.status, keys: open.keys, raw: open.raw };
  console.log('api open', open.status, open.keys || open.raw);
  const mid = open.body && (open.body.mid || open.body.m);
  if (mid) {
    const g2 = await signUp();
    const join = await call('join', g2.idToken, { mid });
    result.api.join = { status: join.status, keys: join.keys, raw: join.raw };
    console.log('api join', join.status, join.keys || join.raw);
  }
  fs.writeFileSync(OUT, JSON.stringify(result, null, 1));
  console.log('saved ->', OUT);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
