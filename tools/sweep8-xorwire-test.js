// Sweep 8 — xorWire / wire-codec interoperability test (offline, no network).
//
// Implementation A: verbatim transcription of the build-1608 codec from
//   live-1608-dec/chunk-ZPEZXDSR.dec.js, Game class:
//   wireKey() / xorWire(buf) / encode(kind, ents) / the parsing half of netBin().
//   Note: 1608 calls DataView setInt16/getInt16 with NO littleEndian argument,
//   i.e. the wire format is BIG-ENDIAN (DataView default).
// Implementation B: the PATCHED reference-client codec proposed in
//   analysis/sweep8-reference-client-fix.md (xorWire + BE + 17-entry ANIM_TABLE).
// Implementation C: the CURRENT (pre-patch) reference-client codec from
//   client.js (plaintext, little-endian) — expected to FAIL against A.
// Implementation P: an independent Python-style re-implementation of wireKey
//   written from the algorithm description only (see sweep8 test log; the
//   Python version is embedded in the report and was run separately).
'use strict';

// ---------------------------------------------------------------- A (1608)
const qu = 0x2; // chunk-ZPEZXDSR.dec.js: `qu=0x2`
const Tf = Object.freeze(['idle', 'run', 'jump', 'task', 'caught', 'sit', 'dance',
  'wave', 'win', 'slide', 'flip', 'zip', 'stun', 'punch', 'shoot', 'crouch', 'spunch']);
const cO = (v, a, b) => v < a ? a : v > b ? b : v;

function wireKey1608(roomCode) {
  const cR = (roomCode || '') + '|w' + qu;
  let cw = 0x9e3779b9 ^ cR.length;
  for (let cP = 0; cP < cR.length; cP++) cw = Math.imul(cw ^ cR.charCodeAt(cP), 0x85ebca77) >>> 0;
  let cA = cw || 0x2545f491;
  const cm = new Uint8Array(0x40);
  for (let cN = 0; cN < cm.length; cN++) {
    cA ^= cA << 0xd; cA >>>= 0; cA ^= cA >>> 0x11; cA ^= cA << 0x5; cA >>>= 0;
    cm[cN] = cA & 0xff;
  }
  return cm;
}
function xorWire1608(buf, roomCode) { // mutates and returns buf (ArrayBuffer)
  const key = wireKey1608(roomCode);
  const u = new Uint8Array(buf);
  for (let i = 0; i < u.length; i++) u[i] ^= key[i & 0x3f];
  return buf;
}
function encode1608(kind, ents, roomCode) { // ents: [{slot, a:{x,y,z,yaw,anim,vx,vz,ground}, ctl, raw, pl}]
  const buf = new ArrayBuffer(2 + ents.length * 12);
  const dv = new DataView(buf);
  const u8 = new Uint8Array(buf);
  dv.setUint8(0, kind);
  dv.setUint8(1, ents.length);
  let off = 2;
  for (const e of ents) {
    if (e.ctl === 'remote' && e.raw) { u8.set(e.raw, off); off += 12; continue; }
    const a = e.a;
    dv.setUint8(off, e.slot);
    dv.setInt16(off + 1, Math.round(a.x * 0x190)); // no LE arg => big-endian
    dv.setInt16(off + 3, Math.round(a.y * 0x190));
    dv.setInt16(off + 5, Math.round(a.z * 0x190));
    dv.setUint8(off + 7, Math.round(((a.yaw % 6.2832 + 6.2832) % 6.2832) / 6.2832 * 0xff));
    dv.setUint8(off + 8, Math.max(0, Tf.indexOf(a.anim)));
    dv.setInt8(off + 9, cO(Math.round(a.vx * 0xa), -0x7f, 0x7f));
    dv.setInt8(off + 10, cO(Math.round(a.vz * 0xa), -0x7f, 0x7f));
    dv.setUint8(off + 11, (a.ground ? 0 : 1) | (e.pl && e.rescue ? 2 : 0));
    off += 12;
  }
  return xorWire1608(buf, roomCode);
}
function netBinParse1608(buf, roomCode) { // the record-decoding half of netBin()
  if (!(buf instanceof ArrayBuffer) || buf.byteLength < 2) return null;
  xorWire1608(buf, roomCode);
  const dv = new DataView(buf);
  const count = dv.getUint8(1);
  if (buf.byteLength < 2 + count * 12) return null; // 1608 drops the frame whole
  const recs = [];
  let off = 2;
  for (let i = 0; i < count; i++, off += 12) {
    recs.push({
      slot: dv.getUint8(off),
      x: dv.getInt16(off + 1) / 0x190,
      y: dv.getInt16(off + 3) / 0x190,
      z: dv.getInt16(off + 5) / 0x190,
      yaw: dv.getUint8(off + 7) / 0xff * 6.2832,
      an: dv.getUint8(off + 8),
      vx: dv.getInt8(off + 9) / 0xa,
      vz: dv.getInt8(off + 10) / 0xa,
      f: dv.getUint8(off + 11),
    });
  }
  return recs;
}

// ---------------------------------------------------------------- B (patched client)
const ANIM_TABLE_PATCHED = ['idle', 'run', 'jump', 'task', 'caught', 'sit', 'dance',
  'wave', 'win', 'slide', 'flip', 'zip', 'stun', 'punch', 'shoot', 'crouch', 'spunch'];
function wireKeyPatched(code) {
  const tag = String(code || '') + '|w2';
  let h = 0x9e3779b9 ^ tag.length;
  for (let i = 0; i < tag.length; i++) h = Math.imul(h ^ tag.charCodeAt(i), 0x85ebca77) >>> 0;
  let st = h || 0x2545f491;
  const key = Buffer.alloc(64);
  for (let i = 0; i < 64; i++) {
    st ^= st << 13; st >>>= 0; st ^= st >>> 17; st ^= st << 5; st >>>= 0;
    key[i] = st & 0xff;
  }
  return key;
}
function xorWirePatched(buf, code) {
  const key = wireKeyPatched(code);
  const out = Buffer.from(buf);
  for (let i = 0; i < out.length; i++) out[i] ^= key[i & 63];
  return out;
}
function encodeSelfFramePatched({ slot, x, y, z, yaw, animName, vx, vz, ground }, code) {
  const anim = Math.max(0, ANIM_TABLE_PATCHED.indexOf(animName));
  const yawU8 = Math.round(((((yaw % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * 255);
  const buf = Buffer.alloc(14);
  buf[0] = 0x01; buf[1] = 1; buf[2] = slot;
  buf.writeInt16BE(Math.max(-32768, Math.min(32767, Math.round(x * 400))), 3);
  buf.writeInt16BE(Math.max(-32768, Math.min(32767, Math.round(y * 400))), 5);
  buf.writeInt16BE(Math.max(-32768, Math.min(32767, Math.round(z * 400))), 7);
  buf[9] = yawU8; buf[10] = anim;
  buf.writeInt8(Math.max(-127, Math.min(127, Math.round(vx * 10))), 11);
  buf.writeInt8(Math.max(-127, Math.min(127, Math.round(vz * 10))), 12);
  buf[13] = ground ? 0 : 1;
  return xorWirePatched(buf, code).toString('base64'); // Net.sendBin: wh(frame) -> s/<uid>
}
function decodeFramePatched(b64, code) {
  const buf = xorWirePatched(Buffer.from(b64, 'base64'), code);
  if (buf.length < 2) throw new Error('frame too short');
  const count = buf[1];
  if (buf.length < 2 + 12 * count) throw new Error(`bad frame length ${buf.length} for count ${count}`);
  const recs = [];
  for (let i = 0; i < count; i++) {
    const o = 2 + 12 * i;
    recs.push({
      slot: buf[o],
      x: buf.readInt16BE(o + 1) / 400,
      y: buf.readInt16BE(o + 3) / 400,
      z: buf.readInt16BE(o + 5) / 400,
      yaw: (buf[o + 7] / 255) * 2 * Math.PI,
      anim: buf[o + 8],
      vx: buf.readInt8(o + 9) / 10,
      vz: buf.readInt8(o + 10) / 10,
      flags: buf[o + 11],
    });
  }
  return recs;
}

// ---------------------------------------------------------------- C (current client.js)
function decodeFrameCurrent(b64) { // verbatim logic of client.js decodeFrame (LE, no XOR)
  const buf = Buffer.from(b64, 'base64');
  if (buf.length < 2) throw new Error('frame too short');
  const count = buf[1];
  if (buf.length !== 2 + 12 * count) throw new Error(`bad frame length ${buf.length} for count ${count}`);
  const recs = [];
  for (let i = 0; i < count; i++) {
    const o = 2 + 12 * i;
    recs.push({
      slot: buf[o], x: buf.readInt16LE(o + 1) / 400, y: buf.readInt16LE(o + 3) / 400,
      z: buf.readInt16LE(o + 5) / 400, yaw: (buf[o + 7] / 255) * 2 * Math.PI,
      anim: buf[o + 8], vx: buf.readInt8(o + 9) / 10, vz: buf.readInt8(o + 10) / 10, flags: buf[o + 11],
    });
  }
  return recs;
}

// ---------------------------------------------------------------- test rig
let pass = 0, fail = 0;
function ok(cond, label) { if (cond) { pass++; console.log('PASS', label); } else { fail++; console.log('FAIL', label); } }
const near = (a, b, eps = 0.0026) => Math.abs(a - b) <= eps; // 1/400 quantization + yaw quantization

// 1) Keystream known-answer: A vs B for several codes (incl. legacy 5-digit and empty)
for (const code of ['123456', '100000', '999999', '042069', '12345', '']) {
  const ka = Buffer.from(wireKey1608(code)).toString('hex');
  const kb = wireKeyPatched(code).toString('hex');
  ok(ka === kb && ka.length === 128, `keystream match code=${JSON.stringify(code)}`);
  if (code === '123456') console.log('  keystream[123456] =', ka);
}

// 2) Host -> patched client: 1608 encode(kind 0x03, 3 records) -> base64 -> B decode
const code = '654321';
const hostEnts = [
  { slot: 0, a: { x: 15.36, y: 30.72, z: -30.18, yaw: 1.234, anim: 'run', vx: 6.0, vz: -3.2, ground: true } },
  { slot: 1, a: { x: -0.0025, y: 0, z: 81.9, yaw: 6.28, anim: 'spunch', vx: -12.7, vz: 12.7, ground: false } },
  { slot: 7, a: { x: -81.9, y: -4.5, z: 0.5, yaw: 0, anim: 'crouch', vx: 0, vz: 0, ground: true }, pl: true, rescue: true },
];
const hostWire = Buffer.from(encode1608(0x03, hostEnts, code)).toString('base64');
const decB = decodeFramePatched(hostWire, code);
ok(decB.length === 3, 'B decodes 1608 host frame: count');
hostEnts.forEach((e, i) => {
  const r = decB[i];
  ok(r.slot === e.slot && near(r.x, e.a.x) && near(r.y, e.a.y) && near(r.z, e.a.z) &&
     r.anim === Tf.indexOf(e.a.anim) && near(r.vx, e.a.vx, 0.051) && near(r.vz, e.a.vz, 0.051) &&
     r.flags === ((e.a.ground ? 0 : 1) | (e.pl && e.rescue ? 2 : 0)),
     `B decodes 1608 record slot=${e.slot} anim=${e.a.anim}(idx ${Tf.indexOf(e.a.anim)})`);
});
ok(ANIM_TABLE_PATCHED[decB[1].anim] === 'spunch', 'anim index 16 resolves to spunch in patched table');

// 3) Patched client -> host: B self frame -> 1608 netBin parse; byte-exact vs A encode
const self = { slot: 2, x: -12.345, y: 1.5, z: 42.42, yaw: 3.7, animName: 'run', vx: 4.2, vz: -5.9, ground: false };
const bB64 = encodeSelfFramePatched(self, code);
const aB64 = Buffer.from(encode1608(0x01, [{ slot: self.slot, a: { x: self.x, y: self.y, z: self.z, yaw: self.yaw, anim: self.animName, vx: self.vx, vz: self.vz, ground: self.ground } }], code)).toString('base64');
ok(bB64 === aB64, 'B self frame is byte-identical to 1608 encode(0x01, ...)');
const parsedA = netBinParse1608(new Uint8Array(Buffer.from(bB64, 'base64')).buffer, code);
ok(parsedA && parsedA.length === 1 && parsedA[0].slot === 2 && near(parsedA[0].x, self.x) &&
   near(parsedA[0].y, self.y) && near(parsedA[0].z, self.z) && parsedA[0].an === 1 && parsedA[0].f === 1,
   '1608 netBin parse accepts B self frame with correct fields');

// 4) XOR is an involution and key repeats every 64 bytes (frame > 64 B: 6 records = 74 B)
const big = [];
for (let i = 0; i < 6; i++) big.push({ slot: i, a: { x: i * 3.25 - 8, y: i, z: -i * 2.5, yaw: i, anim: 'idle', vx: 0, vz: 0, ground: true } });
const bigWire = Buffer.from(encode1608(0x03, big, code));
const bigDec = decodeFramePatched(bigWire.toString('base64'), code);
ok(bigDec.length === 6 && big.every((e, i) => near(bigDec[i].x, e.a.x) && near(bigDec[i].z, e.a.z)),
   'multi-record 74-byte frame survives keystream wrap at 64 bytes');

// 5) Wrong code => garbage (keystream is code-bound), right code => fine
let wrongOk = false;
try { const w = decodeFramePatched(hostWire, '111111'); wrongOk = near(w[0].x, 15.36); } catch { wrongOk = false; }
ok(!wrongOk, 'decoding with the wrong room code does not yield the original positions');

// 6) Pre-patch client (C) against a real 1608 frame: must fail / garble
let cResult;
try { cResult = decodeFrameCurrent(hostWire); } catch (e) { cResult = 'threw: ' + e.message; }
const cGarbled = typeof cResult === 'string' || !near(cResult[0].x, 15.36) || cResult[0].slot !== 0;
ok(cGarbled, 'pre-patch client codec (LE, no XOR) cannot decode a 1608 frame');
console.log('  pre-patch decode of 1608 frame ->', typeof cResult === 'string' ? cResult : JSON.stringify(cResult[0]));

// 7) Endianness isolation: XOR applied correctly but LE kept => x/y/z byte-swapped
const leBuf = xorWirePatched(Buffer.from(hostWire, 'base64'), code);
const leX = leBuf.readInt16LE(3) / 400, beX = leBuf.readInt16BE(3) / 400;
ok(near(beX, 15.36) && !near(leX, 15.36), `endianness: BE reads x=${beX}, LE reads x=${leX} (byte-swapped)`);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
