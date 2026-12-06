# Sweep 8 — reference client (`FuckNeonEscape/client.js`) vs build 1608: full R3 verification, a new endianness break (R7), and fix patches for R1–R5 + R3

Eighth pass, narrow scope: (1) verify every R3 protocol-staleness item
from sweep 5 §4 against the decoded build-1608 code, down to exact
constants; (2) present concrete fix patches for R1, R2, R4, R5 and
for the R3 breaks — **patches only: `client.js` was not modified and
nothing was pushed**; (3) prove the patched stream codec interoperates
with the 1608 codec by a local, offline unit test.

**Build check first:** `GET https://neon-escape.pages.dev/version.json`
on 2026-12-07 (JST) returned
`{"build":"1.1.6+202612061608","v":202612061608,"at":"2026-12-06T16:08:02.904Z"}` —
the live build is still **202612061608**, unchanged from sweep 5.
Everything below is against that build. No account was created, no
room was joined, nothing was written to the service; live contact was
the single `version.json` GET above.

Sources: `client.js` (555 lines, repo root of `rhvxis/FuckNeonEscape`),
`live-1608-dec/chunk-ZPEZXDSR.dec.js` (decoded main chunk; positions
below are character offsets into that one-line file),
`live-1608-dec/inline-1.dec.js` (the UI module inlined in
`index.html`, where `startOnline` lives), `spec-repo/src/js/chunk-MHM54P6O.js`
(the 0822 game chunk preserved in the spec repo, used for the
endianness cross-check), `spec-repo/docs/spec-netcode.md` and
`spec-repo/docs/validation-1211.md` (the spec set's own claims).
Ratings follow the sweep conventions: **CONFIRMED** = directly visible
in shipped code or executed locally; **INFERRED** = depends on the
unshipped RTDB rules / server; **UNTESTED** = not exercised.

---

## 1. R3 verified in full — every difference between `client.js` and build 1608

### 1.1 Room codes: 6 digits, always — CONFIRMED

`Net.rcode()` (chunk-ZPEZXDSR.dec.js @724242):

```js
["rcode"](){ return String(0x186a0 + crypto["getRandomValues"](new Uint32Array(0x1))[0x0] % 0xdbba0); }
```

i.e. `String(100000 + CSPRNG % 900000)` → always exactly 6 digits,
100000–999999. The join-by-code UI accepts `/^\d{5,6}$/` (inline-1,
@≈1596148) but no 1608 code path *creates* a 5-digit code, so a
5-digit input can only name a pre-1608 room. `client.js` line 37
validates `/^\d{5}$/` and exits on every current room. Patch P3.1.

### 1.2 `xorWire` — the complete specification — CONFIRMED

All three functions are methods of the Game class in
chunk-ZPEZXDSR.dec.js, adjacent at @1467478–1468236. Transcribed
verbatim (identifiers de-obfuscated):

```js
// qu is a module-level constant: `Tf = Object.freeze([...]), Gr = 0xf, qu = 0x2, ...` (@1242186)
wireKey() {
  const room = this.net && this.net.room;
  const tag = ((room && room.code) || '') + "|w" + qu;      // "<roomCode>|w2"
  if (this._wkTag === tag && this._wk) return this._wk;    // cached per tag
  let h = 0x9e3779b9 ^ tag.length;
  for (let i = 0; i < tag.length; i++)
    h = Math.imul(h ^ tag.charCodeAt(i), 0x85ebca77) >>> 0;
  let st = h || 0x2545f491;
  const key = new Uint8Array(0x40);                        // 64 bytes
  for (let i = 0; i < key.length; i++) {
    st ^= st << 0xd; st >>>= 0;                            // xorshift32: <<13
    st ^= st >>> 0x11;                                     //           >>>17
    st ^= st << 0x5;  st >>>= 0;                           //           <<5
    key[i] = st & 0xff;                                    // low byte only
  }
  return (this._wkTag = tag, this._wk = key, key);
}
xorWire(buf) {                                             // in place, returns buf
  const key = this.wireKey();
  const u = new Uint8Array(buf);
  for (let i = 0; i < u.length; i++) u[i] ^= key[i & 0x3f]; // key[i mod 64]
  return buf;
}
```

Precisely:

- **Key input string:** `room.code + "|w" + qu` with `qu = 2`, i.e.
  the literal string `"<6-digit code>|w2"` (9 chars for a current
  room). No uid, no build stamp, no secret.
- **Seed hash:** FNV-style multiply-xor: `h = 0x9e3779b9 ^ len`,
  then per char `h = imul(h ^ charCode, 0x85ebca77) >>> 0`;
  a zero hash is replaced by `0x2545f491`.
- **Keystream:** 64 bytes; each byte advances a xorshift32 state by
  one step (`^<<13`, `^>>>17`, `^<<5`, all on the unsigned 32-bit
  state) and emits `state & 0xff`. The stream **repeats every 64
  bytes** within a frame (`i & 0x3f`); frames longer than 64 bytes
  (≥ 6 records) wrap — verified in the unit test (§4).
- **Direction / symmetry:** XOR is its own inverse; the same
  `xorWire` call encodes on send and decodes on receive.
- **Where it is applied (both directions, exactly one layer):**
  - `Game.encode(kind, ents)` builds the plain frame and returns
    `this.xorWire(buf)` — so **every** binary frame is XORed,
    regardless of kind: the guest self frame (`encode(0x1, [player])`,
    `Game.netOut`) and the host broadcast frame
    (`encode(0x3, filteredEnts)`, `Game.hostOut`).
  - `Game.netBin(buf, fromUid)` calls `this.xorWire(buf)` as its
    first operation, then parses. In host mode it stores each remote
    record's **post-XOR (plaintext)** 12 bytes as `ent.raw`, and
    `encode()` copies `raw` verbatim into the broadcast frame before
    the single whole-frame XOR — a guest record is never double-XORed.
  - On the RTDB relay path the XORed bytes are base64-wrapped by
    `wh()` (bytes → binary string → `btoa`) and written by
    `Net.sendBin` → `rooms/<code>/s/<uid>` (guest) and
    `Net.sendRelay` → `rooms/<code>/c` (host). Receivers decode with
    `zh()` (safe `atob`, sweep 5 §1.8) and hand the buffer to
    `netBin`. On the WebRTC hub path the same XORed `ArrayBuffer`
    is sent raw over the data channels. There is no transport on
    which frames travel un-XORed.
- **Where it is NOT applied:** `snap` (a JSON object written to the
  `snap` node, §1.7), `start` (JSON), all `m` messages (JSON), and
  the pre-start lobby-position strings `"L|…"` that guests write
  into `s/<uid>` — the host's `s` handler explicitly skips values
  starting with `"L|"` before any `zh()` decode (`Net.route`,
  @739765). `client.js` never sends lobby positions; that remains
  cosmetic-only.

Known-answer (from §4): for code `123456` the 64-byte keystream is
`ff52fb286f318fd2ba000d597d0e47a078279f92eb2d92a871bd1c1e68ce925f7b0c2960babcf2bdf9d05e24b9ebc324d90aaed2aa434db95864bf4a585b4c37`.

Patch P3.4 implements this for `client.js`.

### 1.3 NEW — R7: the record integers are big-endian; the spec and `client.js` say little-endian — CONFIRMED in code (1608 and 0822), spec claim contradicted

This is a fourth, previously unrecorded protocol break, found while
transcribing `encode()`:

```js
dv["setInt16"](off + 1, Math["round"](a["x"] * 0x190));   // encode(), @1467960 area
dv["getInt16"](off + 1) / 0x190                            // netBin(), same region
```

Neither `setInt16` nor `getInt16` is ever passed a `littleEndian`
argument, in any of the 3 write sites or 9 read sites in the 1608
chunk. `DataView` defaults to **big-endian**. The 0822 chunk
preserved in the spec repo (`spec-repo/src/js/chunk-MHM54P6O.js`,
`Lm.setInt16(Lp+1, Math.round(LJ.x*400))`, `LM.getInt16(LF+1)/400`)
has the identical shape — no endian argument anywhere. So the
shipped wire format for x/y/z has, on this evidence, always been
big-endian i16 ÷400.

That contradicts two spec-set documents:

- `spec-netcode.md` §1: "Record (12 bytes, **all little-endian**)".
- `validation-1211.md`: a live 1211 client frame "decoded" as
  `pos=(15.36, 30.72, -30.18)` is said to confirm "x/y/z i16 **LE**
  ÷400".

Both cannot be true of the same bytes: a BE-encoded 15.36
(6144 = 0x1800, wire bytes `18 00`) read as LE is 0.06, and vice
versa (§4, test 7 demonstrates exactly this pair). The 1211 live
claim cannot be re-checked from local materials (no 1211/1349
decoded chunk is kept locally — only string tables), so the
historical question — whether 1211 differed, or the validation
decode was misreported — is **UNTESTED / unresolved**. For 1608 the
code is unambiguous, and `client.js`'s `writeInt16LE`/`readInt16LE`
codec byte-swaps every coordinate even after the XOR is fixed.
Host-side consequence: a LE guest's positions land byte-swapped in
the host's `mvCheck` (e.g. x = 15.36 arrives as 0.06; most real
positions arrive as tens-of-metres garbage → `speed`/`oob` strikes,
teleport-back at `badN >= 3`). Rating: **CONFIRMED** for 1608.
Patch P3.3 switches the codec to BE.

### 1.4 `ANIM_TABLE`: 17 entries, `spunch` appended at index 16 — CONFIRMED

`Tf` (chunk-ZPEZXDSR.dec.js @1242186), the table `encode`/`netBin`
index into:

```js
Tf = Object.freeze(["idle","run","jump","task","caught","sit","dance","wave",
  "win","slide","flip","zip","stun","punch","shoot","crouch","spunch"])
```

Order is identical to the 16-entry table in `client.js` lines 60–61
with exactly one append: index 16 = `"spunch"`. No existing index
moved, so pre-1608 anim indices decode unchanged; only frames
carrying anim 16 were unresolvable (the reference client only stores
the raw index, so the practical effect was nil beyond logging — but
its own `encodeSelfFrame` could never emit 16, which it never needs
to). Patch P3.2 appends the entry.

### 1.5 `BUILD_V`: current value is 202612061608 — CONFIRMED

chunk-ZPEZXDSR.dec.js @656823:

```js
ee = "1.1.6+202612061608", Be = 0x2f2c9eb5a8   // 0x2f2c9eb5a8 === 202612061608
```

`Be` is the numeric build stamp written into the join payload as
`v: Be` and sent as the `X-NE-V` header (`String(202612061608)`).
`client.js` line 54 has `BUILD_V = 202612011211` (the 1211 build).
As sweep 5 noted, the only roster-side consumer is a one-time
"a newer peer exists" notice (`lobbyOld()`), so the stale stamp
alone never blocked joining — but the honest shape is the current
stamp. Patch P3.1 sets `BUILD_V = 202612061608`.

### 1.6 Join payload: 1608 shape — CONFIRMED; `client.js` is missing `pri` semantics and the `jlim` sibling write

The honest 1608 join entry (`Net.joinRoom`, chunk-ZPEZXDSR.dec.js
@730351) is:

```js
pdata = {
  ...(xm ? { xm } : {}),                 // xm: comma-joined rule keys the client can play (Object.keys(Qz).join(","))
  name: se(v.name), char: v.char,
  skin: v.skin[v.char] || "default",
  pet: v.pet || "none",
  acc: G(v.acc), ...Na(G(v.acc)),       // Na("hat|body") -> { ah, ab } accessory split
  lv: tn(), ok: false, hc: false, vote: "",
  at: serverTimestamp(), act: true,
  pri: Math.max(-10, Zd() - (lp ? 6 : 0)),
  v: Be,                                  // 202612061608
  ...(rbPub() ? { rb: rbPub() } : {}),   // optional ribbon string
};
await update(root, {
  ["rooms/<code>/players/<uid>"]: pdata,
  ["jlim/<uid>"]: serverTimestamp(),     // root-level sibling write, atomic with the join
});
```

`Zd()` (@746886) is the capability score sweep 5 §1.2 described,
verbatim:

```js
function Zd() {
  const conn = navigator.connection || {};
  let s = 0;
  try { if (!matchMedia("(pointer: coarse)").matches) s += 3; } catch {}
  if (conn.type === "wifi" || conn.type === "ethernet") s += 1;
  else if (conn.type === "cellular") s -= 2;
  if (conn.saveData) s -= 2;
  if (settings.saver) s -= 4;                       // v.set.saver, the data-saver setting
  if ((navigator.hardwareConcurrency || 4) >= 8) s += 1;
  return s;                                          // range [-8, 5]
}
```

and `lp` is the Net object's **long-polling fallback flag**
(`useLongPoll()` @666264 sets `this.lp = true` and calls
`forceLongPolling()` when WebSocket transport fails) — a client on
long polling declares `pri` 6 lower. The consumer clamp is
`Lh = e => Math.max(-8, Math.min(5, Math.floor(+e.pri || 0)))`.

Field-by-field impact on `client.js` (its join block, lines 507–511):

| Field | client.js today | 1608 honest shape | Matters? |
|---|---|---|---|
| `pri` | constant `4` | `max(-10, Zd() − (lp?6:0))`, consumed clamped to [−8, 5] | Cosmetic for a guest; `4` is inside the honest band, so no functional break. Patch P3.5 ports `Zd()` for shape fidelity. |
| `v` | `202612011211` | `202612061608` | Notice-only consumer; patch P3.1. |
| `jlim/<uid>` | **absent** — client does a bare `put` of `players/<uid>` only | root multi-path `update()` writing `jlim/<uid> = serverTimestamp` atomically with the entry | The client-side shape difference is CONFIRMED. Whether the RTDB **rules** reject a join without `jlim` is **INFERRED** (rules unshipped; `jlim` reads as a join-rate-limit stamp, and the honest client writes it on *every* join, room and party alike — party join @1726289 has the identical pair). Patch P3.5 adds it as a root merge. |
| `xm` | absent | present when non-empty | **INFERRED, minor:** `App.startOnline` (inline-1.dec.js @≈200400) refuses to start *special* (`Q3`-table) rules if any non-spectator's `xm` does not list the rule. Absent `xm` reads as `""`, so a reference-client guest can block those lobbies from starting; ordinary `escape` starts are unaffected. Optional in patch P3.5 notes. |
| `ah` / `ab` | absent (`acc: ''` only) | spread from `Na(acc)`; `Na('')` yields `{ah: null, ab: null}` | No consumer reads them from the roster except display; harmless either way. |
| `rb`, `spec`, `go`, `job`, `xp` | absent | optional / via `lobbySet` | `spec: true` is how a spectator joins; the reference client never spectates. The rest are lobby cosmetics. |
| `name/char/skin/pet/lv/ok/hc/vote/at/act` | present, same names | same | The roster consumer defaults every missing field (`pri || 0`, `floor(+v || 0)`, `act !== false`, `lv || 1`, …), so the client's entry parses fine. |

`lobbySet` (the post-join updater, @736199) whitelists exactly
`["ok","hc","vote","char","skin","pet","acc","go","job","spec","xp","rb"]`
and merges into `players/<uid>` — the client's ready-up
`merge(players/<uid>, {ok: true})` is exactly this shape and is
unchanged in 1608.

### 1.7 `start` payload: one new field (`spec`), roster entries have no `sp` — CONFIRMED

1608 start (`App.startOnline`, inline-1.dec.js @≈202100;
`Net.send` "start" branch writes it to `rooms/<code>/start` together
with `rooms/<code>/host`):

```js
net.send({ t: "start", cfg, o, map, hub, spec: [spectator uids], at: net.now() });
```

vs the 1349 shape `{cfg, hub, map, o, t}` documented in
wire-capture-3: the additions are **`spec`** (uids of spectating
members) and `at` (host clock; honest guests reject a start older
than 30,000 ms — `onRoom` "start" case, inline-1 @204036 area).
`client.js` reads only `start.hub`, `start.map`, `start.cfg` — all
present, same meanings. No change needed; `spec` matters only to a
client that joined with `spec: true`.

`cfg` keys are unchanged (`roster, items, mSched, mSpots, tk, ts`,
plus optional `tr` / `jobs`). The `cfg.roster` entry builder
(@1249028 region) emits, per slot:

```js
{ team, kind, skin, name, acc, human: <lobby uid or -1>, uid, pet,
  wish?, bot?, x, z, y, yaw, rel? /* hunters only: release delay */ }
```

Two consequences for `client.js`'s `onStart`:

- **Own slot:** the real client finds its slot with
  `cfg.roster.findIndex(e => e.human === myUid)`. `client.js` finds
  by `e.uid === uid`, which also works in 1608 (`uid` carries the
  same lobby uid for human entries; `human` is the field the game
  itself uses — patch P3.6 notes the equivalence, no change
  required).
- **Spawn:** there is **no `sp` field anywhere in the 1608 roster
  entry** — spawn coordinates are the entry's own `x`/`z` (and `y`).
  The client's first spawn branch (`e.sp`, the R5-vulnerable one)
  is dead code against an honest 1608 host; its second branch
  (`Number.isFinite(e.x) && Number.isFinite(e.z)`) is the live one
  and is sound. R5 remains a hostile-host issue only (§2, patch P5).

### 1.8 `snap`: shape unchanged for everything `client.js` reads — CONFIRMED

`Game.snapshot()` (@≈1472900 region) returns

```js
{ t: "snap", rem, done: [0/1…], gb?, ex, fz, mi, it, rp, rn,
  e: ents.map(e => [e.st, round(e.prize), Nu(e.items), fxBits,
                    e.catches, e.picked ? 1 : 0, e.zombie ? 1 : 0, e.card || 0]),
  ...snapX?, ...snapInf? }
```

and the host writes it as a JSON object to `rooms/<code>/snap`
every 1 s (`Net.send` "snap" branch; `snapT = 0x1` in `netOut`).
`e[slot][0]` is still the state string (`"free"`, `"wait"`, …) and
`e[slot][1]` the prize — the two indices `client.js` consumes
(`canMove`, `logTick`) are unchanged. The new trailing `e` fields
(indices 2–7: items mask, fx bitmask, catches, picked, zombie, card)
are additive; the client ignores them safely.

### 1.9 `c` / `m` formats — CONFIRMED

- `c`: host broadcast frames are `encode(0x3, …)` — kind byte **3**,
  XORed, base64 in the `c` node. `client.js`'s `decodeFrame` ignores
  byte 0 (as does `netBin` itself), so the kind value is immaterial;
  with P3.3/P3.4 applied the stream decodes. Host frames are
  delta-filtered per peer (sweep 5 / spec §1): a frame may contain
  any subset of slots, which the client's parser already tolerates.
  One parser nuance: 1608 `netBin` drops a frame only when
  `byteLength < 2 + count*12` (trailing bytes tolerated), while
  `client.js` demands exact equality. Host-produced frames are
  always exact-length, so this is latent; patch P3.4 relaxes the
  check to match.
- `m`: envelope unchanged (`{t, from, to?, …}` pushed under
  `rooms/<code>/m`). The one new kind is `rdy` (sweep 5 §3.6), a
  pre-start ready ping the *host's* game sends/receives; the
  reference client only counts `m` messages and needs no `rdy`
  handling.

### 1.10 New nodes `hb` / `host` / `sig`: subscription verdicts — CONFIRMED

- **`rooms/<code>/host` — optional.** Honest guests subscribe it
  after `start` arrives (`Net.hostWatch`, @737581) and adopt a new
  host only if the value names a roster member with `act`
  (`adoptHost`). The reference client's data flow does not depend on
  host identity — it reads the whole `c`/`snap` nodes and writes
  only its own `s/<uid>` — so a mid-match host migration leaves only
  its `hostUid` *label* stale. Patch P3.6 adds the subscription as
  an advisory tracker; skipping it is not a protocol break.
- **`rooms/<code>/hb` — not needed.** `Net.hostBeat` (@738295 area)
  has the host write `hb = serverTimestamp` throttled to 3,000 ms
  (0xbb8), but **no code in the shipped client reads `hb`**: guest
  staleness detection uses `Game.hostAt`, a local timestamp updated
  on every host `netBin`/`onNet` receipt in client mode, with a
  15,000 ms (0x3a98) threshold calling `Net.hostStale()` (@1297489).
  `hb` is presumably rules/server-facing. No subscription required.
- **`rooms/<code>/sig/<uid>` — no impact on this client.** `sig` is
  the WebRTC signaling inbox: the Hub subscribes `sig/<own uid>`
  children and treats each child key as a sender uid
  (chunk-ZPEZXDSR.dec.js @648946 area). The 1608 throttle
  (sweep 5 §1.7) lives in `Hub.onSig`: offers with a non-string or
  > 16,000-char SDP are dropped, and per-sender rebuilds are
  throttled to one per 3,000 ms via the `sigT` map. Both guards
  trigger only on traffic *addressed to a hub peer that answers
  offers*. The reference client has no hub: it never writes `sig`
  and never answers offers, so (a) the throttle never fires on its
  account, and (b) the host simply classifies it as unlinked and
  serves it over the RTDB relay — `Net.needRelay()` (@742988) is
  true whenever any roster member is not hub-linked, and
  `route()` enables the `c`/`snap` relay subscriptions for exactly
  that case. The client's existing `sig/${uid}` subscription is
  inert (it would only ever receive offers it cannot answer) and
  may be kept or dropped; patch P3.6 keeps it and adds `host`.

### 1.11 R3 scoreboard

| Break (sweep 5 R3) | 1608 status after full verification |
|---|---|
| 5-digit room-code regex | Still fatal. Fix: P3.1 (`^\d{6}$`). |
| No `xorWire` | Still fatal both directions. Full spec §1.2; fix: P3.4. Test: §4, 17/17. |
| `BUILD_V` stale | Cosmetic (notice-only). Fix: P3.1 (`202612061608`). |
| `ANIM_TABLE` 16 vs 17 | Cosmetic for this client. Fix: P3.2 (`spunch` @16). |
| **(new) R7 endianness** | **Fatal for positions even with XOR fixed.** Fix: P3.3 (BE). |
| Join `pri` constant | Honest-band value; shape fix: P3.5. |
| Join missing `jlim` sibling | Shape difference CONFIRMED; rules impact INFERRED. Fix: P3.5. |
| `start` / `snap` / `c` / `m` formats | No breaking change for the fields the client uses (§1.7–1.9). |
| `hb` subscription | Not required (§1.10). |
| `host` subscription | Optional / advisory (P3.6). |
| `sig` throttle | No effect on a hub-less client (§1.10). |

---

## 2. Patches for R1, R2, R4, R5 (presentation only — `client.js` untouched)

### P1 — R1: harden `setPath` against prototype pollution

Replace the `setPath` function (client.js lines 104–109) with:

```js
// Hostile-path hardening (sweep 8, R1): RTDB paths and merge keys are
// host/room-controlled. Never walk or assign through prototype-chain
// keys, and never descend into an inherited (non-own) property.
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
function setPath(p, v) {
  const parts = p.split('/');
  let o = tree;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (FORBIDDEN_KEYS.has(k)) return;
    o = (Object.prototype.hasOwnProperty.call(o, k) && o[k] && typeof o[k] === 'object')
      ? o[k]
      : (o[k] = {});
  }
  const last = parts[parts.length - 1];
  if (FORBIDDEN_KEYS.has(last)) return;
  o[last] = v;
}
```

Verified locally (§4): after the patch,
`setPath('rooms/123456/m/__proto__/polluted', 'PWNED')` and the
`constructor/prototype` variant leave `({}).polluted === undefined`,
while ordinary paths still store. (The pre-patch PoC from sweep 5 §4
R1 — `({}).polluted === 'PWNED'` — no longer reproduces.)

### P2 — R2: confine `mapId` to the maps directories

Replace the map-load block inside `onStart` (client.js lines
403–413, from `// load map geometry` through the `catch`) with:

```js
  // load map geometry (github/data/maps/<map>.json)
  // Sweep 8, R2: mapId is host-authored (start.map / start.cfg.map).
  // Restrict it to a bare file name and verify the resolved path
  // stays inside one of the two known maps directories.
  try {
    if (typeof mapId !== 'string' || !/^[A-Za-z0-9_-]+$/.test(mapId)) {
      throw new Error(`refusing suspicious map id ${JSON.stringify(mapId)}`);
    }
    const mapRoots = [path.resolve(__dirname, 'maps'),
      path.resolve(__dirname, '..', '..', 'github', 'data', 'maps')];
    const mapPath = mapRoots
      .map(root => path.resolve(root, `${mapId}.json`))
      .find((p, i) => p.startsWith(mapRoots[i] + path.sep) && fs.existsSync(p));
    if (!mapPath) throw new Error(`map not found: ${mapId}`);
    mapData = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
    solids = (mapData.geometry && mapData.geometry.solids) || [];
    buildGrid();
    console.log(`MAP loaded: ${solids.length} solids`);
  } catch (e) {
    decodeErr('map load', e);
    mapData = { gameplay: {} };
    solids = [];
  }
```

### P4 — R4: config parsing must not throw on deviation

Replace client.js lines 44–51 (from `const cfgPath =` through
`const dbHost =`) with:

```js
const cfgPath = [path.join(__dirname, 'config.js'), path.join(__dirname, '..', '..', 'assets', 'config.js')]
  .find(p => fs.existsSync(p));
if (!cfgPath) {
  console.error('config.js not found (looked in ./ and ../../assets/)');
  process.exit(1);
}
const cfgText = fs.readFileSync(cfgPath, 'utf8');
const apiKeyM = cfgText.match(/apiKey:\s*["']([^"']+)["']/);
const dbURLM = cfgText.match(/databaseURL:\s*"([^"]+)"/);
if (!apiKeyM || !dbURLM) {
  console.error(`config.js at ${cfgPath} lacks apiKey/databaseURL in the expected shape`);
  process.exit(1);
}
const apiKey = apiKeyM[1];
const dbURL = dbURLM[1];
const dbHost = new URL(dbURL).host;
```

### P5 — R5: finite-number check on the roster `sp` spawn branch

In `onStart` (client.js line 428), replace:

```js
  if (e && Array.isArray(e.sp) && e.sp.length >= 2) { sx = e.sp[0]; sz = e.sp[1]; }
```

with:

```js
  // Sweep 8, R5: roster entries are host-authored; a non-numeric sp
  // component would put NaN into me.x/me.z and poison the whole sim.
  // (Build 1608 emits no `sp` at all — §1.7 — so this branch is
  // legacy/defensive; the x/z branch below is the live one.)
  if (e && Array.isArray(e.sp) && e.sp.length >= 2
      && Number.isFinite(e.sp[0]) && Number.isFinite(e.sp[1])) { sx = e.sp[0]; sz = e.sp[1]; }
```

Verified locally (§4): `{sp: ["x", null]}` is rejected, `{sp: [3, 4]}`
is accepted. Note the check is deliberately `Number.isFinite` on the
raw values (no coercion): a string `"3"` from a hostile roster is
rejected and falls through to the `x`/`z` branch, matching the
existing style of that branch.

---

## 3. Patches for R3 (+R7)

### P3.1 — room-code regex and `BUILD_V`

Header comment (line 6) and the two constants:

```js
//   node client.js <6-digit room code> [seconds=240]
```

```diff
 const CODE = process.argv[2];
 const DURATION = parseInt(process.argv[3] || '240', 10) * 1000;
-if (!/^\d{5}$/.test(CODE || '')) {
-  console.error('usage: node client.js <5-digit room code> [seconds]');
+if (!/^\d{6}$/.test(CODE || '')) {
+  console.error('usage: node client.js <6-digit room code> [seconds]');
   process.exit(1);
 }
```

```diff
-// Presence version constant written into the join payload (0822 build).
+// Presence version constant written into the join payload (1608 build:
+// Be = 0x2f2c9eb5a8 in chunk-ZPEZXDSR.dec.js, = 202612061608).
 // NOT in the spec set — taken from probe4.js. See README gap list #1.
-const BUILD_V = 202612011211; // players-entry v = build number (real client shape)
+const BUILD_V = 202612061608; // players-entry v = build number (real client shape)
```

### P3.2 — `ANIM_TABLE`: append `spunch`

```diff
-// spec-netcode.md §1: anim table c0 (16 entries).
+// spec-netcode.md §1: anim table c0. Build 1608 (Tf, frozen): 17 entries,
+// "spunch" appended at index 16; indices 0-15 unchanged.
 const ANIM_TABLE = ['idle', 'run', 'jump', 'task', 'caught', 'sit', 'dance',
-  'wave', 'win', 'slide', 'flip', 'zip', 'stun', 'punch', 'shoot', 'crouch'];
+  'wave', 'win', 'slide', 'flip', 'zip', 'stun', 'punch', 'shoot', 'crouch',
+  'spunch'];
```

### P3.3 + P3.4 — big-endian codec and `xorWire`

Add after the `SEND_HEARTBEAT_MS` constant (client.js line ~76):

```js
// --- Build-1608 wire obfuscation (sweep 8, §1.2 of the sweep-8 report) -----
// Game.wireKey()/xorWire() in chunk-ZPEZXDSR.dec.js: the keystream is a
// 64-byte xorshift32 expansion of a multiply-xor hash of "<code>|w2".
// Applied to EVERY binary frame (kinds 0x01 and 0x03), exactly once,
// before the base64 wrap on the RTDB relay path. XOR is symmetric.
function wireKey(code) {
  const tag = String(code || '') + '|w2';
  let h = 0x9e3779b9 ^ tag.length;
  for (let i = 0; i < tag.length; i++) h = Math.imul(h ^ tag.charCodeAt(i), 0x85ebca77) >>> 0;
  let st = h || 0x2545f491;
  const key = Buffer.alloc(64);
  for (let i = 0; i < 64; i++) {
    st ^= st << 13; st >>>= 0;
    st ^= st >>> 17;
    st ^= st << 5;  st >>>= 0;
    key[i] = st & 0xff;
  }
  return key;
}
const WIRE_KEY = wireKey(CODE); // CODE is validated before this point
function xorWire(buf) {
  const out = Buffer.from(buf); // copy: never mutate the caller's buffer
  for (let i = 0; i < out.length; i++) out[i] ^= WIRE_KEY[i & 63];
  return out;
}
```

In `encodeSelfFrame`, change the three coordinate writes to BE and
XOR the finished frame before returning it:

```diff
   const buf = Buffer.alloc(14);
   buf[0] = 0x01; // kind: client self frame
   buf[1] = 1;    // count
   buf[2] = ownSlot;
-  buf.writeInt16LE(clamp(Math.round(me.x * 400), -32768, 32767), 3);
-  buf.writeInt16LE(clamp(Math.round(me.y * 400), -32768, 32767), 5);
-  buf.writeInt16LE(clamp(Math.round(me.z * 400), -32768, 32767), 7);
+  // Build 1608 uses DataView setInt16 with NO littleEndian argument,
+  // i.e. big-endian (sweep 8, R7). The spec set's "little-endian"
+  // claim does not match the shipped code.
+  buf.writeInt16BE(clamp(Math.round(me.x * 400), -32768, 32767), 3);
+  buf.writeInt16BE(clamp(Math.round(me.y * 400), -32768, 32767), 5);
+  buf.writeInt16BE(clamp(Math.round(me.z * 400), -32768, 32767), 7);
   buf[9] = yawU8;
   buf[10] = anim;
   buf.writeInt8(clamp(Math.round(me.vx * 10), -127, 127), 11);
   buf.writeInt8(clamp(Math.round(me.vz * 10), -127, 127), 12);
   buf[13] = me.ground ? 0 : 1; // flags bit0 airborne; bit1 rescue-hold = 0
-  return { buf, animName, yaw: me.yaw };
+  return { buf: xorWire(buf), animName, yaw: me.yaw }; // 1608: encode() returns xorWire(frame)
```

Replace `decodeFrame` wholesale:

```js
function decodeFrame(b64) {
  // 1608: the base64 payload is xorWire(frame); netBin XORs first, then
  // parses, and drops the frame whole when it is shorter than the
  // count byte promises (trailing bytes are tolerated).
  const buf = xorWire(Buffer.from(b64, 'base64'));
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
```

(`streamTick` needs no change: it already base64s `buf`, which is
now the XORed frame — exactly `Net.sendBin`'s `wh(encode(...))`.)

### P3.5 — join payload: `Zd()`-shaped `pri` and the `jlim` sibling write

Add near `BUILD_V`:

```js
// Port of Zd() (chunk-ZPEZXDSR.dec.js): device/network capability
// score behind the join payload's `pri`. Browser-only inputs are
// approximated for Node: no matchMedia -> fine pointer (+3); no
// navigator.connection -> no adjustment; no data-saver -> 0;
// hardwareConcurrency -> os.cpus().length. The result only needs to
// sit in the honest band: the consumer clamps pri to [-8, 5] anyway
// (Lh in the 1608 chunk), and the writer floors at -10.
function zdScore() {
  let s = 3; // desktop (non-coarse) pointer
  try { if ((require('os').cpus() || []).length >= 8) s += 1; } catch {}
  return s;
}
```

Replace the join block (client.js lines 506–512):

```js
      // 3) join: players/<uid> in the documented join format, plus the
      // 1608 sibling write jlim/<uid> (join rate-limit stamp), issued
      // as one root merge — the WS equivalent of the real client's
      // root update() (Net.joinRoom, chunk-ZPEZXDSR.dec.js).
      const pdata = {
        name: 'specprobe', char: 'miko', skin: 'default', pet: 'none', acc: '', lv: 1,
        ok: false, hc: false, vote: '', at: { '.sv': 'timestamp' }, act: true,
        pri: Math.max(-10, zdScore()), // lp (long-polling fallback) is false: WS connected
        v: BUILD_V,
      };
      const putRes = await send('m', {
        p: '/',
        d: { [`${base}/players/${uid}`]: pdata, [`jlim/${uid}`]: { '.sv': 'timestamp' } },
      });
      console.log('join update status:', putRes && putRes.b && putRes.b.s);
```

Notes: (a) the root-merge transport form is how the Firebase WS
protocol carries a multi-path `update()`; whether the *rules*
require `jlim` is INFERRED (§1.6) — the patch matches the honest
client's write shape either way. (b) Optional for full shape
fidelity: add `xm` (comma-joined playable rule keys) — without it,
lobbies running special (`Q3`) rules will refuse to start
(INFERRED, §1.6); ordinary escape lobbies are unaffected.

### P3.6 — subscriptions: add `host` (advisory), keep the rest

```diff
-      const SUBS = ['players', 'meta/opts', 'meta/bots', 'start', 'm', 'snap', 'c', 's', `sig/${uid}`];
+      // 1608 additions: 'host' (host-claim node; honest guests watch it
+      // via Net.hostWatch and adopt validated claims). 'hb' is written
+      // by the host but read by NO shipped client code (guest staleness
+      // uses local hostAt timing), so it is deliberately not subscribed.
+      const SUBS = ['players', 'meta/opts', 'meta/bots', 'start', 'm', 'snap', 'c', 's', 'host', `sig/${uid}`];
```

and in `pollTick`, after the `start` handling:

```js
  // Advisory only: track host-claim changes so hostUid does not go
  // stale across a mid-match migration. The real client additionally
  // validates the claimant against the roster (adoptHost); this probe
  // has no live roster, so the value is logged, not trusted for I/O —
  // its data flow (whole-node c/snap reads) does not depend on it.
  const hostNode = getPath(`${base}/host`);
  if (typeof hostNode === 'string' && hostNode && hostNode !== hostUid) {
    hostUid = hostNode;
    console.log('host claim node now names', hostUid);
  }
```

---

## 4. Interoperability test — patched codec vs the 1608 codec (offline)

Test file: `analysis/tools/sweep8-xorwire-test.js` (kept in the
workspace; run with `node analysis/tools/sweep8-xorwire-test.js`).
No network. It contains three independent implementations:

- **A** — a verbatim transcription of 1608's `wireKey` / `xorWire` /
  `encode` / the parsing half of `netBin` from
  chunk-ZPEZXDSR.dec.js (including the no-endian-argument DataView
  calls);
- **B** — the patched reference-client codec from §3 (P3.2–P3.4);
- **C** — the current `client.js` codec (plaintext, LE), as the
  control that must fail;
- plus a fourth, **Python** re-implementation of `wireKey` written
  from the algorithm description, run separately as a transcription
  cross-check.

Results (2026-12-07, Node, exit code 0): **17 passed, 0 failed.**

| # | Check | Result |
|---|---|---|
| 1–6 | Keystream A ≡ B for codes `123456`, `100000`, `999999`, `042069`, legacy `12345`, and `""` | PASS (Python implementation produces the identical 64 bytes for all six; KAT for `123456` in §1.2) |
| 7–10 | A-encode (kind 0x03, 3 records incl. negative coords, anim 16 `spunch`, flags bit1) → base64 → B-decode: all fields within quantization (1/400, 1/10) | PASS |
| 11 | Anim index 16 resolves to `spunch` in the patched table | PASS |
| 12 | B self frame is **byte-identical** to A `encode(0x01, …)` for the same entity | PASS |
| 13 | A's `netBin` parse accepts B's self frame with correct slot/coords/anim/flags | PASS |
| 14 | 6-record (74-byte) frame survives the 64-byte keystream wrap | PASS |
| 15 | Decoding with the wrong room code does not yield the original positions | PASS |
| 16 | Control: pre-patch codec C against a genuine A frame | FAILS as expected — the XORed count byte reads as 70, so C throws `bad frame length 38 for count 70` (on other frames it would silently byte-swap/garble) |
| 17 | Endianness isolation: with XOR correctly applied, BE reads x = 15.36 while LE reads x = 0.06 for the same record | PASS — R7 demonstrated concretely |

Bonus checks run with the same rig (not in the test file): the P1
`setPath` rejects both `__proto__` and `constructor/prototype`
delivery paths (`({}).polluted === undefined`, normal paths still
store), and the P5 spawn guard rejects `{sp: ["x", null]}` while
accepting `{sp: [3, 4]}`.

**Conclusion:** with patches P3.1–P3.5 applied, the reference
client's stream codec is byte-for-byte interoperable with build
1608's in both directions, for both frame kinds, including the
keystream wrap and the `spunch` index. This is a *codec-level*
proof: end-to-end interoperability against the live service
(join acceptance under the real RTDB rules, `jlim` enforcement,
host `mvCheck` behavior on the patched stream) remains
**UNTESTED-BY-POLICY** — no live join was attempted in this sweep.

---

## 5. Open items and honesty notes

- **R7 vs the spec set:** sweep 8 reports the shipped code as ground
  truth for 1608 (BE, CONFIRMED in two independent artifacts: the
  1608 decoded chunk and the 0822 chunk in the spec repo). The spec
  set's LE claim (`spec-netcode.md` §1, `validation-1211.md`) should
  be corrected or the 1211 discrepancy explained; from local
  materials it cannot be resolved further.
- **`jlim`:** the honest client's atomic `jlim/<uid>` write is
  CONFIRMED; its necessity is INFERRED (rules unshipped). If the
  rules do enforce it, the pre-patch client's bare `put` join would
  have failed even with the code/XOR/endian fixes — one more reason
  the join path, not just the stream, needed this pass.
- **`xm`:** absence can block special-rule lobbies from starting
  (INFERRED from `App.startOnline`); not patched beyond a note in
  P3.5 because the honest value is the client's rule-capability set,
  which a spec probe can legitimately declare as the base rules.
- **Not re-audited here:** R6's negative results from sweep 5 §4
  stand (no new receiver-side issues were found in `client.js`
  during this pass; `decodeFrame`'s length handling was aligned to
  `netBin` in P3.4 as a side effect).
- `client.js` was **not** modified and nothing was pushed to
  `rhvxis/FuckNeonEscape`; all patches above are presentation-only,
  and the test file lives under `analysis/tools/` in this workspace
  only.
