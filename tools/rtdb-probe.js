// Neon Escape wire probe: anonymous auth (REST) + RTDB WebSocket frames for
// THIS session only. Tokens are redacted before anything is written to disk.
// Usage: node rtdb-probe.js
'use strict';
const fs = require('fs');
const WebSocket = require('ws');
const { HttpsProxyAgent } = require('https-proxy-agent');

const cfg = fs.readFileSync('/home/hatch/workspace/neon-escape-re/assets/config.js', 'utf8');
const apiKey = cfg.match(/apiKey:\s*["']([^"']+)["']/)[1];
const dbURL = cfg.match(/databaseURL:\s*"([^"]+)"/)[1];
const host = new URL(dbURL).host;
const OUT = '/home/hatch/workspace/neon-escape-re/data/wire/rtdb-frames.jsonl';
const frames = [];
let token = '', uid = '';
const redact = s => token ? s.split(token).join('<IDTOKEN:' + token.slice(0, 8) + '…>') : s;
const log = (dir, data) => {
  const line = redact(typeof data === 'string' ? data : JSON.stringify(data));
  frames.push({ t: Date.now(), dir, data: line.slice(0, 4000) });
  console.log(dir, line.slice(0, 220));
};

(async () => {
  // 1) Anonymous sign-in, exactly what the game does for every visitor
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  const auth = await res.json();
  if (!auth.idToken) { console.error('AUTH FAILED', JSON.stringify(auth).slice(0, 200)); process.exit(1); }
  token = auth.idToken; uid = auth.localId;
  log('rest', { step: 'anonymous signUp', status: res.status, uid, expiresIn: auth.expiresIn });

  // 2) RTDB WebSocket
  const ws = new WebSocket(`wss://${host}/.ws?v=5`, { agent: new HttpsProxyAgent(process.env.https_proxy) });
  let reqId = 0;
  const send = obj => { const s = JSON.stringify(obj); log('send', s); ws.send(s); };
  const done = code => {
    try { ws.close(); } catch {}
    fs.mkdirSync(require('path').dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, frames.map(f => JSON.stringify(f)).join('\n'));
    console.log('saved', frames.length, 'frames ->', OUT);
    process.exit(code);
  };
  ws.on('open', () => log('event', 'ws open'));
  ws.on('message', raw => {
    const s = raw.toString();
    log('recv', s);
    let msg; try { msg = JSON.parse(s); } catch { return; }
    if (msg.t === 'c' && msg.d && msg.d.t === 'h') {
      // server hello -> authenticate, then listen on boot paths + own node
      send({ t: 'd', d: { r: ++reqId, a: 'auth', b: { cred: token } } });
      setTimeout(() => {
        for (const p of ['news', 'status', 'users/' + uid]) {
          send({ t: 'd', d: { r: ++reqId, a: 'l', b: { p, h: '' } } });
        }
      }, 800);
      setTimeout(() => done(0), 12000);
    }
  });
  ws.on('error', e => { console.error('WS ERROR', e.message); done(1); });
  setTimeout(() => done(0), 25000);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
