// Probe 4: join a room as a second player (own guest account) and record the
// whole room subtree for the duration of a match. Implements the join flow
// exactly as decoded from the client (joinRoom): pdata put on
// rooms/<code>/players/<uid>, ready flip, one listen on the room root.
// Usage: node probe4.js <5-digit room code> [seconds]
// On exit it removes its own players/<uid> node. Raw frames stay local;
// publish only redacted summaries.
'use strict';
const fs = require('fs');
const WebSocket = require('ws');
const { HttpsProxyAgent } = require('https-proxy-agent');

const CODE = process.argv[2];
const DURATION = parseInt(process.argv[3] || '600', 10) * 1000;
if (!/^\d{5}$/.test(CODE || '')) { console.error('usage: node probe4.js <5-digit code> [seconds]'); process.exit(1); }

const cfg = fs.readFileSync('/home/hatch/workspace/neon-escape-re/assets/config.js', 'utf8');
const apiKey = cfg.match(/apiKey:\s*["']([^"']+)["']/)[1];
const dbURL = cfg.match(/databaseURL:\s*"([^"]+)"/)[1];
const host = new URL(dbURL).host;
const agent = new HttpsProxyAgent(process.env.https_proxy);
const OUT = `/home/hatch/workspace/neon-escape-re/data/wire/match-capture-${CODE}.jsonl`;
const V = 0x2f2c9def46; // presence version constant of the 08:22 build (Ni)

const frames = [];
let token = '';
const redact = s => token ? s.split(token).join('<IDTOKEN>') : s;
fs.writeFileSync(OUT, '');
const save = () => {}; // appends happen per-frame in log()

(async () => {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'Referer': 'https://neon-escape.pages.dev/', 'Origin': 'https://neon-escape.pages.dev' },
    body: JSON.stringify({ returnSecureToken: true }),
  });
  const g = await res.json();
  if (!g.idToken) { console.error('signUp failed'); process.exit(1); }
  token = g.idToken;
  const uid = g.localId;
  console.log('probe uid', uid);

  const ws = new WebSocket(`wss://${host}/.ws?v=5`, { agent });
  let reqId = 0;
  const pending = new Map();
  const send = (a, b) => new Promise(resolve => {
    const r = ++reqId;
    pending.set(r, resolve);
    ws.send(JSON.stringify({ t: 'd', d: { r, a, b } }));
  });
  const log = (dir, data) => {
    const line = redact(typeof data === 'string' ? data : JSON.stringify(data));
    frames.push({ t: Date.now(), dir, data: line.slice(0, 8000) });
    fs.appendFileSync(OUT, JSON.stringify(frames[frames.length - 1]) + '\n');
  };

  const cleanup = async code => {
    try { await send('p', { p: `rooms/${CODE}/players/${uid}`, d: null }); } catch {}
    save();
    console.log('frames:', frames.length, '->', OUT);
    try { ws.close(); } catch {}
    process.exit(code);
  };

  const dataByPath = new Map();
  const getOnce = path => new Promise(resolve => {
    if (dataByPath.has(path)) return resolve(dataByPath.get(path));
    const iv = setInterval(() => {
      if (dataByPath.has(path)) { clearInterval(iv); resolve(dataByPath.get(path)); }
    }, 100);
    setTimeout(() => { clearInterval(iv); resolve(dataByPath.get(path) ?? null); }, 5000);
  });

  ws.on('message', async raw => {
    const s = raw.toString();
    let msg; try { msg = JSON.parse(s); } catch { return; }
    if (msg.t === 'd' && msg.d && (msg.d.a === 'd' || msg.d.a === 'm') && msg.d.b && msg.d.b.p !== undefined)
      dataByPath.set(msg.d.b.p, msg.d.b.d);
    if (msg.t === 'c' && msg.d && msg.d.t === 'h') {
      await send('auth', { cred: token });
      // 1) read meta first (joinCode equivalent): listen, value arrives as a data message
      send('l', { p: `rooms/${CODE}/meta`, h: '' }).then(r => log('meta-ack', r));
      const metaVal = await getOnce(`rooms/${CODE}/meta`);
      if (!metaVal || metaVal.phase !== 'lobby') { console.error('room not in lobby:', JSON.stringify(metaVal)); return cleanup(1); }
      console.log('room meta ok:', JSON.stringify(metaVal).slice(0, 160));
      // 2) join: put pdata
      const pdata = {
        name: 'probe', char: 'miko', skin: 'default', pet: 'none', acc: [], lv: 1,
        ok: false, hc: false, vote: '', at: { '.sv': 'timestamp' }, act: true,
        pri: Math.random(), v: V,
      };
      const put = await send('p', { p: `rooms/${CODE}/players/${uid}`, d: pdata });
      log('join-put', put);
      console.log('joined. put status:', put && put.b && put.b.s);
      // 3) listen per-subpath exactly like the real client (room root is denied)
      const SUBS = ['players', 'meta/opts', 'meta/bots', 'start', 'm', 'snap', 'c', 's', `sig/${uid}`];
      for (const sub of SUBS)
        send('l', { p: `rooms/${CODE}/${sub}`, h: '' }).then(r => log('sub-ack:' + sub, r));
      // 4) ready up after 3 s
      setTimeout(async () => {
        const m = await send('m', { p: `rooms/${CODE}/players/${uid}`, d: { ok: true } });
        log('ready', m);
        console.log('ready=true sent');
      }, 3000);
      setTimeout(() => cleanup(0), DURATION);
      return;
    }
    if (msg.t === 'd' && msg.d) {
      const { r, a, b } = msg.d;
      if (r && pending.has(r)) { pending.get(r)(msg.d); pending.delete(r); return; }
      if (a === 'd' || a === 'm') log('data', msg.d);
    }
  });
  ws.on('error', e => { console.error('WS ERROR', e.message); cleanup(1); });
  process.on('SIGINT', () => cleanup(0));
  setTimeout(() => cleanup(0), DURATION + 30000);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
