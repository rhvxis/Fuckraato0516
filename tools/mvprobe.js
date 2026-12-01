// Neon Escape — minimal reference client, implemented FROM THE SPEC SET.
// Purpose: validate that the published reimplementation spec
// (github/docs/spec-*.md, wire-capture-3.md) is precise enough to build a
// working alternative client against the real service.
//
//   node client.js <5-digit room code> [seconds=240]
//
// Behaviour: anonymous sign-in -> join room (players/<uid> in the
// documented join format) -> ok:true -> on `start`, find own slot in
// cfg.roster, load the map JSON, decode the host's `c` binary stream and
// `snap` snapshots with the spec formats, and walk a small square around
// the spawn point at spec speed while streaming its own position in the
// spec self-frame format (kind 0x01) to rooms/<code>/s/<uid>.
// It has no WebRTC hub, so the host serves it over the RTDB relay,
// exactly like the probe in wire-capture-3.md.
//
// Every game-format decision cites the spec document it came from; see
// README.md for the mapping and for the list of things the spec does NOT
// specify (filled in from tools/wire/probe4.js plumbing or heuristics).
'use strict';
const fs = require('fs');
const path = require('path');

// ws / https-proxy-agent live in tools/wire/node_modules (plumbing reuse).
let WebSocket, HttpsProxyAgent;
try {
  ({ WebSocket } = require(path.join(__dirname, '..', 'wire', 'node_modules', 'ws')));
  ({ HttpsProxyAgent } = require(path.join(__dirname, '..', 'wire', 'node_modules', 'https-proxy-agent')));
} catch {
  WebSocket = require('ws');
  ({ HttpsProxyAgent } = require('https-proxy-agent'));
}

const CODE = process.argv[2];
const DURATION = parseInt(process.argv[3] || '240', 10) * 1000;
if (!/^\d{5}$/.test(CODE || '')) {
  console.error('usage: node client.js <5-digit room code> [seconds]');
  process.exit(1);
}

// --- Firebase config + guest auth (plumbing: probe4.js pattern) -----------
const cfgText = fs.readFileSync(path.join(__dirname, '..', '..', 'assets', 'config.js'), 'utf8');
const apiKey = cfgText.match(/apiKey:\s*["']([^"']+)["']/)[1];
const dbURL = cfgText.match(/databaseURL:\s*"([^"]+)"/)[1];
const dbHost = new URL(dbURL).host;
const agent = new HttpsProxyAgent(process.env.https_proxy);
const ORIGIN = 'https://neon-escape.pages.dev';

// Presence version constant written into the join payload (0822 build).
// NOT in the spec set — taken from probe4.js. See README gap list #1.
const BUILD_V = 202612011349; // players-entry v = build number (real client shape)

// --- Spec constants ---------------------------------------------------------
// spec-netcode.md §1: anim table c0 (16 entries).
const ANIM_TABLE = ['idle', 'run', 'jump', 'task', 'caught', 'sit', 'dance',
  'wave', 'win', 'slide', 'flip', 'zip', 'stun', 'punch', 'shoot', 'crouch'];
// spec-physics.md §4: base ground speeds; §5: accel rate 30 (ground, input);
// §8: gravity 24, step-up 0.45, sub-step 0.25 m, ground snap 0.04;
// §3: body radius 0.32 runner / 0.36 hunter, height 1.5 / 1.9.
const SPEED = { runner: 6.0, hunter: 6.3 };
const ACCEL_RATE = 30;
const GRAVITY = 24;
const STEP_UP = 0.45;
const RADIUS = { runner: 0.32, hunter: 0.36 };
const HEIGHT = { runner: 1.5, hunter: 1.9 };
// spec-netcode.md §2: client tick 0.1 s; send when Manhattan > 0.02,
// anim changed, yaw delta > 0.05 rad, or heartbeat 0.5 s.
const SEND_TICK_MS = 100;
const SEND_MOVE_EPS = 0.02;
const SEND_YAW_EPS = 0.05;
const SEND_HEARTBEAT_MS = 500;

// --- Validation counters ----------------------------------------------------
const stats = {
  cFrames: 0, cRecords: 0, snaps: 0, sent: 0, mMsgs: 0,
  corrections: 0, decodeErrors: 0, maxDivergence: 0,
};
let decodeErr = (what, e) => {
  stats.decodeErrors++;
  if (stats.decodeErrors <= 5) console.error('DECODE ERROR', what, e && e.message);
};

// --- RTDB tree store --------------------------------------------------------
// RTDB WS protocol (plumbing, probe4.js): server pushes {a:'d'} (set at
// path) and {a:'m'} (merge of subpaths) data messages; ACKs carry no value.
const tree = {};
function setPath(p, v) {
  const parts = p.split('/');
  let o = tree;
  for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]] || (o[parts[i]] = {});
  o[parts[parts.length - 1]] = v;
}
function getPath(p) {
  let o = tree;
  for (const part of p.split('/')) {
    if (o == null || typeof o !== 'object') return undefined;
    o = o[part];
  }
  return o;
}

// --- Session state ----------------------------------------------------------
let uid = '', token = '';
let ws = null, reqId = 0;
const pending = new Map();
let started = false;          // saw rooms/<code>/start
let hostUid = null;
let mapId = null, mapData = null;
let ownSlot = -1, ownTeam = 'runner';
let solids = [], solidGrid = new Map();
let spawn = null;             // {x, y, z}
// simulated own entity
const me = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, yaw: 0, ground: true, gy: 0 };
let waypoints = [], wpIndex = 0;
let lastSnapE = null;
const seenPaths = new Set();         // latest snap e[ownSlot]
let lastC = undefined, lastSnapRef = undefined;
let hostOwnRecord = null;     // latest record the host broadcast for my slot
const sentHistory = [];       // {t, x, y, z} of positions I have streamed
let inDivergence = false;
let lastSent = null;          // {x,y,z,yaw,anim,t}
let finished = false;

const now = () => Date.now();
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function send(a, b) {
  return new Promise(resolve => {
    const r = ++reqId;
    pending.set(r, resolve);
    ws.send(JSON.stringify({ t: 'd', d: { r, a, b } }));
  });
}
const put = (p, d) => send('p', { p, d });
const merge = (p, d) => send('m', { p, d });

// --- Map physics helpers (spec-physics.md §8) -------------------------------
function buildGrid() {
  solidGrid = new Map();
  solids.forEach((s, i) => {
    const x0 = Math.floor(s[0] / 4), x1 = Math.floor(s[3] / 4);
    const z0 = Math.floor(s[2] / 4), z1 = Math.floor(s[5] / 4);
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const k = cx + ',' + cz;
      if (!solidGrid.has(k)) solidGrid.set(k, []);
      solidGrid.get(k).push(i);
    }
  });
}
function nearbySolids(x, z, pad) {
  const out = new Set();
  const x0 = Math.floor((x - pad) / 4), x1 = Math.floor((x + pad) / 4);
  const z0 = Math.floor((z - pad) / 4), z1 = Math.floor((z + pad) / 4);
  for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
    const cell = solidGrid.get(cx + ',' + cz);
    if (cell) for (const i of cell) out.add(i);
  }
  return [...out].map(i => solids[i]);
}
// Ground height at (x,z) for an entity currently at height yRef:
// max top of solids with top <= yRef + step + 0.01, footprint radius r*0.75.
function groundHeight(x, z, yRef, r) {
  let best = null;
  for (const s of nearbySolids(x, z, r + 0.5)) {
    const top = s[4];
    if (top > yRef + STEP_UP + 0.01) continue;
    const dx = Math.max(s[0] - x, 0, x - s[3]);
    const dz = Math.max(s[2] - z, 0, z - s[5]);
    if (Math.hypot(dx, dz) <= r * 0.75 && (best === null || top > best)) best = top;
  }
  return best;
}
// Circle-vs-AABB positional push-out, 2 relaxation passes (spec §8).
// Solids whose top <= y+step are stepped onto; bottom >= y+h are overhead.
function pushOut(r, h) {
  for (let pass = 0; pass < 2; pass++) {
    for (const s of nearbySolids(me.x, me.z, r + 0.5)) {
      if (s[4] <= me.y + STEP_UP) continue;
      if (s[1] >= me.y + h) continue;
      const cx = clamp(me.x, s[0], s[3]);
      const cz = clamp(me.z, s[2], s[5]);
      let dx = me.x - cx, dz = me.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 > r * r) continue;
      if (d2 > 1e-12) {
        const d = Math.sqrt(d2), push = (r - d) / d;
        me.x += dx * push; me.z += dz * push;
      } else {
        // centre inside the box: push along the smallest XZ penetration
        const pl = me.x - s[0], pr = s[3] - me.x, pb = me.z - s[2], pf = s[5] - me.z;
        const m = Math.min(pl, pr, pb, pf);
        if (m === pl) me.x = s[0] - r; else if (m === pr) me.x = s[3] + r;
        else if (m === pb) me.z = s[2] - r; else me.z = s[5] + r;
      }
    }
  }
}


// --- mvCheck probe: phase engine -------------------------------------------
const OUT_FILE = process.argv[4] || null;
const outStream = OUT_FILE ? fs.createWriteStream(OUT_FILE) : null;
function jsonl(o) { if (outStream) outStream.write(JSON.stringify(o) + '\n'); }
const PHASES = [
  { name: 'baseline', dur: 10, speed: 6.0 },
  { name: 'burst',    dur: 8,  speed: 6.0, burstAt: 0.5 },
  { name: 'clean',    dur: 6,  speed: 6.0 },
  { name: 'mid12',    dur: 8,  speed: 12.0 },
  { name: 'clean2',   dur: 8,  speed: 6.0 },
  { name: 'fast20',   dur: 8,  speed: 20.0 },
  { name: 'vertical', dur: 6,  speed: 0, pinY: 20 },
  { name: 'final',    dur: 6,  speed: 6.0 },
];
let phaseIdx = -1, phaseT0 = 0, curPhase = 'pre';
let ccx = 0, ccz = 0, circleAng = 0, burstDone = false, pinY = null;
const phaseStats = {};
function logPhase() {
  phaseStats[curPhase] = phaseStats[curPhase] || { corr: 0, maxDiv: 0 };
  console.log(`PHASE ${curPhase} at t+${((now() - t0) / 1000).toFixed(1)}s`);
  jsonl({ type: 'phase', t: now(), phase: curPhase });
}

// --- Movement simulation ----------------------------------------------------
// Square patrol: 4 m legs around the spawn point (offsets ±2 m).
function makeWaypoints() {
  waypoints = [
    { x: spawn.x + 2, z: spawn.z + 2 }, { x: spawn.x - 2, z: spawn.z + 2 },
    { x: spawn.x - 2, z: spawn.z - 2 }, { x: spawn.x + 2, z: spawn.z - 2 },
  ];
  wpIndex = 0;
}
function canMove() {
  if (!started) return false;
  // Gate on the authoritative state: hunters sit in 'wait' until released
  // (spec-physics §15) and the host only mvChecks 'free' entities
  // (spec-netcode §1.2). If no snapshot has arrived yet, hold position.
  if (!lastSnapE) return false;
  return lastSnapE[0] === 'free';
}
let lastPhysT = 0;
function physStep() {
  const t = now();
  let dt = lastPhysT ? (t - lastPhysT) / 1000 : 0.05;
  lastPhysT = t;
  dt = Math.min(dt, 0.05); // spec-physics §2: dt clamped to 0.05 s
  if (!started || !mapData) return;
  const r = RADIUS[ownTeam], h = HEIGHT[ownTeam];

  // mvCheck probe: scripted phases, direct position control on a r=2m circle
  let tx = 0, tz = 0;
  let directSet = false;
  if (canMove()) {
    if (phaseIdx < 0) {
      phaseIdx = 0; phaseT0 = t; curPhase = PHASES[0].name;
      ccx = spawn.x; ccz = spawn.z; circleAng = 0; logPhase();
    }
    let el = (t - phaseT0) / 1000;
    while (phaseIdx < PHASES.length && el > PHASES[phaseIdx].dur) {
      phaseT0 += PHASES[phaseIdx].dur * 1000; el = (t - phaseT0) / 1000; phaseIdx++;
      if (phaseIdx < PHASES.length) { curPhase = PHASES[phaseIdx].name; burstDone = false; logPhase(); }
    }
    if (phaseIdx >= PHASES.length) { curPhase = 'done'; pinY = null; }
    else {
      const P = PHASES[phaseIdx];
      pinY = P.pinY ? spawn.y + P.pinY : null;
      if (P.burstAt !== undefined && !burstDone && el >= P.burstAt) {
        burstDone = true; ccx += 25; me.x += 25;
        jsonl({ type: 'burst', t, phase: curPhase, x: me.x, z: me.z });
        console.log(`BURST +25m -> (${me.x.toFixed(1)}, ${me.z.toFixed(1)})`);
      }
      if (P.speed) {
        const r = 2.0;
        circleAng += (P.speed / r) * dt;
        me.x = ccx + r * Math.cos(circleAng);
        me.z = ccz + r * Math.sin(circleAng);
        tx = -Math.sin(circleAng) * P.speed; tz = Math.cos(circleAng) * P.speed;
        me.yaw = Math.atan2(tx, tz);
      } else { me.x = ccx; me.z = ccz; }
      directSet = true;
    }
  }
  me.vx = tx; me.vz = tz;

  // horizontal integration with <=0.25 m sub-steps + push-out (spec §8)
  if (!directSet) {
    const moveLen = Math.hypot(me.vx, me.vz) * dt;
    const n = Math.max(1, Math.ceil(moveLen / 0.25));
    for (let i = 0; i < n; i++) {
      me.x += (me.vx * dt) / n;
      me.z += (me.vz * dt) / n;
      pushOut(r, h);
    }
  }
  // vertical: gravity, ground scan, 0.04 m snap (spec §8)
  me.vy -= GRAVITY * dt;
  let newY = me.y + me.vy * dt;
  const gh = groundHeight(me.x, me.z, me.y, r);
  const groundH = gh === null ? 0.15 : gh;
  if (newY <= groundH) { newY = groundH; if (me.vy < 0) me.vy = 0; me.ground = true; }
  else me.ground = (newY - groundH < 0.04 && me.vy <= 0);
  me.gy = groundH;
  me.y = newY;
  if (me.y < -5) { me.y = 1; me.vy = 0; } // out-of-world reset (spec §8)

  if (pinY !== null) { me.y = pinY; me.vy = 0; me.ground = false; }
  // map bounds clamp (spec-physics §8 keepIn, square form)
  const g = mapData.gameplay || {};
  if (Array.isArray(g.bounds) && g.bounds[0]) {
    const [bx0, bz0, bx1, bz1] = g.bounds[0];
    me.x = clamp(me.x, bx0 + 0.6, bx1 - 0.6);
    me.z = clamp(me.z, bz0 + 0.6, bz1 - 0.6);
  }
}

// --- Binary stream codec (spec-netcode.md §1) -------------------------------
function encodeSelfFrame() {
  const animName = Math.hypot(me.vx, me.vz) > 0.5 ? 'run' : 'idle';
  const anim = Math.max(0, ANIM_TABLE.indexOf(animName));
  const yawU8 = Math.round(((((me.yaw % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * 255);
  const buf = Buffer.alloc(14);
  buf[0] = 0x01; // kind: client self frame
  buf[1] = 1;    // count
  buf[2] = ownSlot;
  buf.writeInt16LE(clamp(Math.round(me.x * 400), -32768, 32767), 3);
  buf.writeInt16LE(clamp(Math.round(me.y * 400), -32768, 32767), 5);
  buf.writeInt16LE(clamp(Math.round(me.z * 400), -32768, 32767), 7);
  buf[9] = yawU8;
  buf[10] = anim;
  buf.writeInt8(clamp(Math.round(me.vx * 10), -127, 127), 11);
  buf.writeInt8(clamp(Math.round(me.vz * 10), -127, 127), 12);
  buf[13] = me.ground ? 0 : 1; // flags bit0 airborne; bit1 rescue-hold = 0
  return { buf, animName, yaw: me.yaw };
}
function decodeFrame(b64) {
  const buf = Buffer.from(b64, 'base64');
  if (buf.length < 2) throw new Error('frame too short');
  const count = buf[1];
  if (buf.length !== 2 + 12 * count) throw new Error(`bad frame length ${buf.length} for count ${count}`);
  const recs = [];
  for (let i = 0; i < count; i++) {
    const o = 2 + 12 * i;
    recs.push({
      slot: buf[o],
      x: buf.readInt16LE(o + 1) / 400,
      y: buf.readInt16LE(o + 3) / 400,
      z: buf.readInt16LE(o + 5) / 400,
      yaw: (buf[o + 7] / 255) * 2 * Math.PI,
      anim: buf[o + 8],
      vx: buf.readInt8(o + 9) / 10,
      vz: buf.readInt8(o + 10) / 10,
      flags: buf[o + 11],
    });
  }
  return recs;
}

// --- Own stream sender (spec-netcode.md §2) ---------------------------------
function streamTick() {
  if (!started || ownSlot < 0) return;
  const { buf, animName, yaw } = encodeSelfFrame();
  let yawDelta = 0;
  if (lastSent) {
    yawDelta = Math.abs((((yaw - lastSent.yaw + Math.PI * 3) % (2 * Math.PI)) - Math.PI));
  }
  const shouldSend = !lastSent
    || Math.abs(me.x - lastSent.x) + Math.abs(me.y - lastSent.y) + Math.abs(me.z - lastSent.z) > SEND_MOVE_EPS
    || animName !== lastSent.anim
    || yawDelta > SEND_YAW_EPS
    || now() - lastSent.t > SEND_HEARTBEAT_MS;
  if (!shouldSend) return;
  lastSent = { x: me.x, y: me.y, z: me.z, yaw, anim: animName, t: now() };
  sentHistory.push({ t: now(), x: me.x, y: me.y, z: me.z });
  jsonl({ type: 'sent', t: now(), phase: curPhase, x: me.x, y: me.y, z: me.z });
  while (sentHistory.length && now() - sentHistory[0].t > 3000) sentHistory.shift();
  stats.sent++;
  // No hub link -> base64 set() overwrite of rooms/<code>/s/<uid> (spec §2).
  put(`rooms/${CODE}/s/${uid}`, buf.toString('base64')).catch(() => {});
}

// --- Start payload handling ---------------------------------------------------
// wire-capture-3.md §2: start = {cfg, hub, map, o, t}; cfg carries items,
// mSched, mSpots, roster, tk, ts. spec-netcode.md §5: start.hub is the host.
// NOTE: the spec set does not define cfg.roster entry fields — the parser
// below is deliberately tolerant (README gap list #4/#5).
function rosterEntries(roster) {
  if (Array.isArray(roster)) return roster.map((e, i) => ({ slot: i, e }));
  if (roster && typeof roster === 'object')
    return Object.keys(roster).sort((a, b) => Number(a) - Number(b))
      .map(k => ({ slot: Number(k), e: roster[k] }));
  return [];
}
function onStart(start) {
  started = true;
  hostUid = start.hub || null;
  mapId = start.map || (start.cfg && start.cfg.map) || null;
  const cfg = start.cfg || {};
  const entries = rosterEntries(cfg.roster);
  let mine = entries.find(({ e }) => e && e.uid === uid);
  if (!mine && entries[ownSlot]) mine = entries[ownSlot];
  if (mine) {
    ownSlot = (mine.e && Number.isInteger(mine.e.slot)) ? mine.e.slot : mine.slot;
    const kindStr = String((mine.e && (mine.e.team || mine.e.kind || mine.e.orig)) || '');
    ownTeam = kindStr.includes('hunter') ? 'hunter' : 'runner';
  }
  console.log(`START map=${mapId} host=${hostUid} ownSlot=${ownSlot} team=${ownTeam} roster=${entries.length}`);
  jsonl({ type: 'start-raw', start });

  // load map geometry (github/data/maps/<map>.json)
  try {
    mapData = JSON.parse(fs.readFileSync(
      path.join(__dirname, '..', '..', 'github', 'data', 'maps', `${mapId}.json`), 'utf8'));
    solids = (mapData.geometry && mapData.geometry.solids) || [];
    buildGrid();
    console.log(`MAP loaded: ${solids.length} solids`);
  } catch (e) {
    decodeErr('map load', e);
    mapData = { gameplay: {} };
    solids = [];
  }

  // Spawn selection (README gap #5: spec does not assign spawns to slots).
  const g = mapData.gameplay || {};
  let sx = 0, sz = 0;
  const e = mine && mine.e;
  if (e && Array.isArray(e.sp) && e.sp.length >= 2) { sx = e.sp[0]; sz = e.sp[1]; }
  else if (e && Number.isFinite(e.x) && Number.isFinite(e.z)) { sx = e.x; sz = e.z; }
  else if (ownTeam === 'hunter' && g.hunterBox) { sx = g.hunterBox.x; sz = g.hunterBox.z; }
  else if (Array.isArray(g.spawns) && g.spawns.length) {
    const runnersBefore = entries.filter(({ e: en, slot }) =>
      slot < ownSlot && en && !String(en.team || en.kind || en.orig || '').includes('hunter')).length;
    const sp = g.spawns[runnersBefore % g.spawns.length];
    sx = sp[0]; sz = sp[1];
  }
  // initial ground placement: highest solid top under the spawn point
  let gy = 0.15;
  const tops = nearbySolids(sx, sz, 1);
  if (tops.length) gy = Math.max(...tops.map(s => s[4]));
  spawn = { x: sx, y: gy, z: sz };
  me.x = sx; me.y = gy; me.z = sz; me.vy = 0; me.ground = true;
  makeWaypoints();
  console.log(`SPAWN (${sx.toFixed(2)}, ${gy.toFixed(2)}, ${sz.toFixed(2)})`);
}

// --- Periodic decode of c / snap ---------------------------------------------
function pollTick() {
  const base = `rooms/${CODE}`;
  const start = getPath(`${base}/start`);
  if (start && !started) { try { onStart(start); } catch (e) { decodeErr('start', e); } }

  const c = getPath(`${base}/c`);
  if (typeof c === 'string' && c !== lastC) {
    lastC = c;
    try {
      const recs = decodeFrame(c);
      stats.cFrames++; stats.cRecords += recs.length;
      if (stats.cFrames <= 10) jsonl({ type: 'cframe', n: stats.cFrames, recs });
      const own = recs.find(r => r.slot === ownSlot);
      if (own) {
        hostOwnRecord = own;
        // Divergence: compare what the host broadcasts for my slot against
        // what I actually sent (host passes remote records through verbatim,
        // spec-netcode §1/§1.2; a mismatch means mvCheck dropped/corrected
        // my stream — the host teleports at badN>=3).
        let best = Infinity;
        for (const s of sentHistory) {
          const d = Math.hypot(own.x - s.x, own.y - s.y, own.z - s.z);
          if (d < best) best = d;
        }
        const dNow = Math.hypot(own.x - me.x, own.y - me.y, own.z - me.z);
        if (dNow > stats.maxDivergence) stats.maxDivergence = dNow;
        jsonl({ type: 'bcast', t: now(), phase: curPhase, x: own.x, y: own.y, z: own.z, best });
        const ps = phaseStats[curPhase] || (phaseStats[curPhase] = { corr: 0, maxDiv: 0 });
        if (dNow > ps.maxDiv) ps.maxDiv = dNow;
        if (best > 0.5) {
          if (!inDivergence) {
            inDivergence = true; stats.corrections++; ps.corr++;
            jsonl({ type: 'corr', t: now(), phase: curPhase, bcast: { x: own.x, y: own.y, z: own.z }, sim: { x: me.x, y: me.y, z: me.z }, best });
            console.log(`CORRECTION phase=${curPhase} bcast=(${own.x.toFixed(1)},${own.y.toFixed(1)},${own.z.toFixed(1)}) sim=(${me.x.toFixed(1)},${me.y.toFixed(1)},${me.z.toFixed(1)})`);
          }
        } else inDivergence = false;
      }
    } catch (e) { decodeErr('c frame', e); }
  }

  const snap = getPath(`${base}/snap`);
  if (snap && snap !== lastSnapRef) {
    lastSnapRef = snap;
    try {
      if (typeof snap !== 'object') throw new Error('snap not an object');
      stats.snaps++;
      const toArr = x => Array.isArray(x) ? x
        : (x && typeof x === 'object' ? Object.keys(x).sort((a, b) => Number(a) - Number(b)).map(k => x[k]) : null);
      const eArr = toArr(snap.e);
      if (eArr && ownSlot >= 0 && eArr[ownSlot]) lastSnapE = eArr[ownSlot];
      if (stats.snaps <= 3) jsonl({ type: 'snap-raw', snap });
    } catch (e) { decodeErr('snap', e); }
  }
}

// --- Summary logging -----------------------------------------------------------
const t0 = now();
function logTick() {
  const base = `rooms/${CODE}`;
  const snap = getPath(`${base}/snap`);
  let doneStr = '-';
  if (snap && Array.isArray(snap.done)) {
    doneStr = `${snap.done.reduce((a, v) => a + (v ? 1 : 0), 0)}/${snap.done.length}`;
  }
  const b = hostOwnRecord;
  const div = b ? Math.hypot(b.x - me.x, b.y - me.y, b.z - me.z).toFixed(2) : '-';
  console.log(
    `[t+${((now() - t0) / 1000).toFixed(0)}s] sim=(${me.x.toFixed(1)},${me.y.toFixed(1)},${me.z.toFixed(1)})` +
    ` bcast=${b ? `(${b.x.toFixed(1)},${b.y.toFixed(1)},${b.z.toFixed(1)})` : 'none'} div=${div}m` +
    ` state=${lastSnapE ? lastSnapE[0] : '-'} prize=${lastSnapE ? lastSnapE[1] : '-'}` +
    ` done=${doneStr} c=${stats.cFrames} snap=${stats.snaps} sent=${stats.sent}` +
    ` corr=${stats.corrections} err=${stats.decodeErrors}`);
}

// --- Main ----------------------------------------------------------------------
(async () => {
  // 1) anonymous sign-in; creds persisted so a reconnect reuses the SAME uid
  const credFile = path.join(__dirname, `mvprobe-creds-${CODE}.json`);
  let creds = null;
  try { creds = JSON.parse(fs.readFileSync(credFile, 'utf8')); } catch {}
  if (creds && creds.refreshToken) {
    const rr = await fetch(`https://securetoken.googleapis.com/v1/token?key=${apiKey}`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(creds.refreshToken)}`,
    });
    const rj = await rr.json();
    if (rj.id_token) {
      token = rj.id_token; uid = rj.user_id;
      fs.writeFileSync(credFile, JSON.stringify({ refreshToken: rj.refresh_token }));
      console.log('uid (resumed)', uid);
    } else console.error('refresh failed, falling back to signUp');
  }
  if (!token) {
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', Referer: `${ORIGIN}/`, Origin: ORIGIN },
      body: JSON.stringify({ returnSecureToken: true }),
    });
    const g = await res.json();
    if (!g.idToken) { console.error('signUp failed', JSON.stringify(g).slice(0, 200)); process.exit(1); }
    token = g.idToken; uid = g.localId;
    fs.writeFileSync(credFile, JSON.stringify({ refreshToken: g.refreshToken }));
    console.log('uid', uid);
  }

  // 2) RTDB WebSocket (protocol v5, plumbing per probe4.js)
  ws = new WebSocket(`wss://${dbHost}/.ws?v=5`, { agent });
  const base = `rooms/${CODE}`;

  const cleanup = async code => {
    if (finished) return; finished = true;
    const withTimeout = p => Promise.race([p, new Promise(r => setTimeout(r, 3000))]);
    try { await withTimeout(put(`${base}/players/${uid}`, null)); } catch {}
    try { await withTimeout(put(`${base}/s/${uid}`, null)); } catch {}
    console.log('=== VALIDATION ===');
    console.log(`room=${CODE} map=${mapId} ownSlot=${ownSlot} team=${ownTeam} host=${hostUid}`);
    console.log(`start received: ${started}`);
    console.log(`c frames decoded: ${stats.cFrames} (${stats.cRecords} records)`);
    console.log(`snapshots decoded: ${stats.snaps}`);
    console.log(`own-stream frames sent: ${stats.sent}`);
    console.log(`host corrections observed (divergence episodes >0.5m): ${stats.corrections}`);
    console.log(`max divergence vs sim position: ${stats.maxDivergence.toFixed(2)} m`);
    console.log(`decode errors: ${stats.decodeErrors}`);
    console.log('per-phase:', JSON.stringify(phaseStats));
    jsonl({ type: 'summary', phaseStats });
    try { ws.close(); } catch {}
    process.exit(code);
  };

  ws.on('message', async raw => {
    let msg; try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (msg.t === 'c' && msg.d && msg.d.t === 'h') {
      await send('auth', { cred: token });
      // read meta first (join gate), per probe4.js
      send('l', { p: `${base}/meta`, h: '' }).catch(() => {});
      const waitMeta = () => new Promise(r => {
        const iv = setInterval(() => {
          const v = getPath(`${base}/meta`);
          if (v !== undefined) { clearInterval(iv); r(v); }
        }, 100);
        setTimeout(() => { clearInterval(iv); r(getPath(`${base}/meta`) ?? null); }, 5000);
      });
      const meta = await waitMeta();
      if (!meta && process.env.MV_RESUME) { console.error('resume: room gone, exiting'); process.exit(0); }
      if (meta && meta.phase !== 'lobby') console.error('note: room phase =', meta.phase, '(continuing)');
      if (!meta) console.error('warning: meta not received, joining anyway');

      // 3) join: players/<uid> put in the documented join format
      const pdata = {
        name: 'mvprobe', char: 'miko', skin: 'default', pet: 'none', acc: '', lv: 1,
        ok: false, hc: false, vote: '', at: { '.sv': 'timestamp' }, act: true,
        pri: 4, v: BUILD_V,
      };
      const putRes = await put(`${base}/players/${uid}`, pdata);
      console.log('join put status:', putRes && putRes.b && putRes.b.s);

      // 4) subscribe the documented per-subpath set (wire-capture-3.md §1)
      const SUBS = ['players', 'meta/opts', 'meta/bots', 'start', 'm', 'snap', 'c', 's', `sig/${uid}`];
      for (const sub of SUBS) send('l', { p: `${base}/${sub}`, h: '' }).then(r => console.log('sub-ack', sub, r && r.b && r.b.s)).catch(() => {});

      // 5) ready up after 3 s
      setTimeout(() => { merge(`${base}/players/${uid}`, { ok: true }).catch(() => {}); }, 3000);

      // keepalive traffic so the egress proxy does not idle-kill the socket
      setInterval(() => { send('l', { p: `${base}/meta`, h: '' }).catch(() => {}); }, 25000);
      // loops: physics 50 ms, stream+decode poll 100 ms, summary log 2 s
      setInterval(physStep, 50);
      setInterval(() => { streamTick(); pollTick(); }, SEND_TICK_MS);
      setInterval(logTick, 2000);
      setTimeout(() => cleanup(0), DURATION);
      return;
    }
    if (msg.t === 'd' && msg.d) {
      const { r, a, b } = msg.d;
      if (r && pending.has(r)) { pending.get(r)(msg.d); pending.delete(r); return; }
      if ((a === 'd' || a === 'm') && b && b.p !== undefined) {
        if (!seenPaths.has(b.p)) { seenPaths.add(b.p); console.log('first data for path:', b.p); }
        if (a === 'd') setPath(b.p, b.d);
        else if (b.d && typeof b.d === 'object') {
          for (const sub of Object.keys(b.d)) setPath(`${b.p}/${sub}`, b.d[sub]);
        }
        if (b.p.startsWith(`${base}/m/`)) stats.mMsgs++;
      }
    }
  });
  ws.on('error', e => { console.error('WS ERROR', e.message); cleanup(1); });
  ws.on('close', (code, reason) => {
    console.error('WS CLOSE', code, String(reason || ''));
    const attempt = parseInt(process.env.MV_ATTEMPT || '0', 10);
    if (!finished && attempt < 4) {
      console.error(`reconnecting via respawn (attempt ${attempt + 1})`);
      const { spawn } = require('child_process');
      const child = spawn(process.argv[0], process.argv.slice(1), {
        stdio: 'inherit',
        env: { ...process.env, MV_ATTEMPT: String(attempt + 1), MV_RESUME: '1' },
      });
      child.on('exit', c => process.exit(c || 0));
    }
  });
  ws.on('ping', () => console.log('WS PING'));
  process.on('SIGINT', () => cleanup(0));
  setTimeout(() => cleanup(0), DURATION + 30000);
})().catch(e => { console.error('FATAL', e.message); process.exit(1); });
