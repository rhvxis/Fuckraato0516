# Neon Escape — send-side netcode spec (0822 build, cross-checked against 04:09)

Sources:
- `build-0822/src/chunk-KXRN6QC6.dec.js` (0822 game chunk, decoded; single line —
  citations below give character offsets into that file as `@char N`, plus line
  numbers in the pretty-printed copy `spec-work/kxrn.pretty.js` as `kxrn L N`).
- `src/js/chunk-MHM54P6O.js` (04:09 build; pretty copy `spec-work/mhm0409.pretty.js`
  as `mhm L N`). Every format below was verified identical in 04:09 unless noted.

Classes: the RTDB/room layer is one class (call it **Net**, methods `send`,
`sendBin`, `route`, `inMsg`…), the WebRTC layer is class `en` (**Hub**), the game
layer holds `encode` / `netBin` / `netOut` / `hostOut` / `req` / `doReq`.

---

## 1. The binary position frame (`encode` / `netBin`)

`encode(kind, ents)` — kxrn L16103, mhm L29090. Byte-identical in both builds.

```
offset 0:  kind  u8        (see §1.3)
offset 1:  count u8        (number of records)
offset 2:  count × record[12]
```

Record (12 bytes, all little-endian), verbatim from the packer:

| off | field | type | encoding |
|----:|-------|------|----------|
| +0 | slot | u8 | entity slot |
| +1 | x | i16 | `round(x * 400)` (0x190) |
| +3 | y | i16 | `round(y * 400)` |
| +5 | z | i16 | `round(z * 400)` |
| +7 | yaw | u8 | `round(((yaw mod 2π)+2π) mod 2π / 2π * 255)` — full turn in one byte |
| +8 | anim | u8 | index into anim table `c0` (below); `max(0, indexOf(anim))` |
| +9 | vx | i8 | `clamp(round(vx * 10), -127, 127)` |
| +10 | vz | i8 | `clamp(round(vz * 10), -127, 127)` |
| +11 | flags | u8 | bit0 = airborne (`ground ? 0 : 1`); bit1 = rescue-holding (`ent.pl && this.hold && this.hold.rescue !== undefined`) |

Anim table `c0` (16 entries, @char 1106815):
`["idle","run","jump","task","caught","sit","dance","wave","win","slide","flip","zip","stun","punch","shoot","crouch"]`

Special case: an entity with `ctl === "remote"` and a stored `raw` record is
packed by **copying its raw 12 bytes verbatim** — the host never re-quantizes a
remote client's record when re-broadcasting it.

### 1.1 Reconciliation with the live capture

The captured relay frames (14 or 26 bytes) are exactly this format:
`[0]=0x03` kind, `[1]=count` (1 or 2), then 12-byte records. There is **no
trailing byte**: what looked like a trailing byte is the last record's flags
byte (+11), which is 0 for a grounded, non-rescue-holding entity. Likewise the
"yaw i16 + 3 zero bytes" reading resolves to yaw u8, anim u8 (idle = 0), vx i8,
vz i8, flags u8.

### 1.2 Receive side (`netBin(data, fromUid)`) — kxrn L16117, mhm L29115

- The receiver **ignores byte 0 entirely**; it reads only the count at byte 1
  and walks 12-byte records from offset 2. The kind byte is informational.
- Each record is decoded into the entity's interpolation buffer `nb`:
  `{t: now, x, y, z, yaw: u8/255*2π, an: u8, vx: i8/10, vz: i8/10, f: flags}`,
  capped at 12 entries (oldest shifted out). `ground = !(f & 1)`.
- Host mode, per record: the entity is looked up by slot; the record is
  dropped unless the entity exists, is not the local player, is not a
  "movable", and — when the frame's sender uid is known — `ent.uid === sender`
  (a client can only move its own entity). `mvCheck` runs for `st === "free"`
  entities; verdict `"tpw"` drops the record silently, other verdicts add a
  strike + `sus`, and `badN >= 3` teleports the entity back to its last good
  sample. Accepted records are stored verbatim as `ent.raw` (for §1
  passthrough), `ent.nv++`, and flags bit1 sets `ent.rhold = now + 900 ms`
  (this is how the host detects an in-progress rescue hold, §7 "rescue").
- Client mode receiving the host's frame: for the host's own entity, a speed
  check against the newest `nb` sample ≥ 350 ms old — horizontal speed
  `> 16 m/s` and not `mvExempt` increments the local witness counter
  `this.wit.mv`. (Note: this contradicts the earlier "wit.mv is never assigned"
  finding — in the 0822 `netBin` the increment is present in the non-host
  branch, @char ≈1321400.)

### 1.3 Kind bytes

Only two values are ever produced (searched all `encode(` call sites):

- `0x01` — a client's self frame: `encode(1, [player])`, exactly one record.
- `0x03` — a host broadcast frame: `encode(3, filteredEnts)` (§3).

No `0x02` exists.

---

## 2. Client → host position stream

Driver: `netOut(dt)` — mhm L29204, kxrn @char ≈1321500.

- Tick: `netT` counts down; host → `hostOut()` every **0.1 s**; client →
  every **0.1 s**, or **0.15 s** when the battery-saver setting
  (`CH.set.saver`) is on.
- A client sends `encode(1, [player])` via `net.sendBin(...)` when **any** of:
  - nothing sent yet (`lastSent == null`);
  - Manhattan displacement since last send `|Δx|+|Δy|+|Δz| > 0.02`;
  - `anim` changed;
  - yaw delta (shortest-arc) `> 0.05 rad`;
  - time since last send `> 0.5 s` (heartbeat) — `> 0.3 s` while
    rescue-holding;
  - the rescue-hold flag itself changed.
- Suppressed while spectating (`watch`) or when own state is `escaped`/`out`.
- Transport (`Net.sendBin`, kxrn L3936):
  1. If the hub is linked to the host and `hub.sendU(host, buf)` succeeds →
     done (raw ArrayBuffer on the unreliable channel, §4).
  2. Else: base64-encode (`Lc` = `btoa` over the binary string, standard
     alphabet with padding; inverse `Ac` = `atob`, @char 600976) and
     **`set()` (overwrite) `rooms/<code>/s/<own uid>`** with the string;
     sets `room.sWrote = true`.
- Host reception is via the route subscription (§5): values on `s/` whose key
  ≠ host's own uid and which do **not** start with `"L|"` are base64-decoded
  and fed to `netBin(buf, senderUid)`.

### 2.1 The `"L|"` prefix (lobby positions)

The same `s/<uid>` node carries lobby-phase avatar positions as a **string**:

- `Net.lobbyPos(str)` (kxrn L3784) writes `"L|" + str` to `s/<own uid>`,
  only when the string changed since the last write (`lpLast` dedup).
- `str` is built by the game (kxrn L15258) as
  `x.toFixed(2) + "|" + y.toFixed(2) + "|" + z.toFixed(2) + "|" + yaw.toFixed(2) + "|" + anim`
  — e.g. `L|12.30|0.00|-4.25|1.57|idle`.
- `Net.lobbyWatch` delivers other players' `L|` strings (payload = value
  minus the 2-char prefix) to the lobby renderer. The in-match `s/` handler
  (§2) explicitly skips `L|` values, and the lobby watcher ignores non-`L|`
  values — the two protocols share the node safely.
- When a hub link to the host forms mid-match, `route()` deletes the client's
  own `s/<uid>` node if it had written one (`sWrote`).

---

## 3. Host → clients position broadcast

Driver: `hostOut()` — mhm L29231, kxrn @char ≈1322300; runs on the host's
0.1 s tick, incrementing `netK` each call.

1. Candidate set: all entities except `st === "escaped"` / `"out"`.
   - Remote entities are included **only if they have a `raw` record** (§1).
   - Host/CPU entities go through quantization dedup against `ent.lq`
     (last quantized state): if Manhattan move `> 0.02`, anim changed, or
     yaw delta `> 0.05`, then `lq` is updated and `ent.nv++` (version bump).
2. Per-recipient filter `Ej(recipientKey, recipientEnt)` produces the record
   list for one recipient:
   - the recipient's own entity is always excluded;
   - **anti-wallhack**: if the recipient is alive (not escaped/out) and the
     entity is on the opposing team and `hideFrom(recipient, ent)` holds,
     the entity is excluded and its sent-cache entry is deleted;
   - per-slot sent cache `peerSent[key][slot] = {k: tick, v: nv}`:
     - never sent, or last sent ≥ **10 ticks** ago → **send** (full refresh
       at 1 Hz);
     - cached version `v === ent.nv` (unchanged) → skip;
     - otherwise send only if the recipient is escaped/out (spectators see
       everything), or ≥ **3 ticks** since last send, or
       distance(recipient, ent) **< 26 m**.
   - Returns `encode(3, list)` or `null` when the list is empty (nothing is
     transmitted for an empty delta).
3. Delivery:
   - Each P2P-linked peer gets **its own filtered frame**:
     `net.sendTo(uid, buf)` → `hub.sendU(uid, buf)`.
   - If any roster member is not linked (`needRelay()`), one additional
     frame is built with `Ej("_relay", null)` — recipient = null means no
     self-exclusion and no wallhack hiding (spectator semantics) — and sent
     via `net.sendRelay(buf)`: base64, **`set()` (overwrite)
     `rooms/<code>/c`**. This is the frame the live capture recorded; the
     10 Hz tick with empty-delta suppression matches the observed ≈8.1 Hz.
4. `Net.sendBin(buf)` (kxrn L3936) also has a host branch (same buffer via
   `sendU` to all linked peers + `sendRelay` if needed), but in-match the
   host path is `hostOut` → `sendTo`/`sendRelay`; no other in-match caller
   of the host branch was found. (Client branch of `sendBin` is §2.)

Snapshots: separately, the host's `netOut` resets `snapT = 1.0` s and calls
`net.send(this.snapshot())` — a `{t:"snap", …}` message (§6), ≈1 Hz,
matching the captured ≈0.9 Hz.

---

## 4. The hub (WebRTC, class `en`) — kxrn L1675

### 4.1 Topology and signaling

- **Star topology**: non-hosts connect only to the host; the host accepts a
  peer per client. Clients never connect to each other. `setHost(uid)`
  drops all existing peers and (re)connects; offers that arrive before the
  host is known are buffered (`pend`, 15 s freshness window).
- Signaling lives in RTDB at `rooms/<code>/sig/`: the hub listens with
  `onChildAdded`/`onChildChanged` on `sig/<own uid>` and only accepts
  entries with `at > joinTime − 15000 ms`. A signal node is keyed
  `sig/<recipient uid>/<sender uid>`.
- **Offer** (non-host → host): nonce `n` = 6 chars, `Math.random()
  .toString(36).slice(2,8)`. The offerer creates both data channels
  *before* the offer (§4.2), `createOffer` → `setLocalDescription` →
  ICE-gather wait (§4.3) → `set(sig/<host>/<me>, {o: sdp, n, at:
  serverTimestamp})`.
- **Answer** (host): on an offer, build the peer, take channels via
  `ondatachannel`, `setRemoteDescription({type:"offer", sdp})` →
  `createAnswer` → ICE wait → `set(sig/<offerer>/<me>, {a: sdp, n: <same
  nonce>, at: serverTimestamp})`.
- The offerer applies an answer only if `n` matches its outstanding nonce
  and `signalingState === "have-local-offer"`.
- A peer counts as **open only when both channels are open**; on open it
  deletes its own signal node `sig/<peer>/<me>` and fires `cb.change()`
  (which re-runs `route()`, §5).

### 4.2 Channels

Created by the offerer, in this order (kxrn L1713–1715):

| label | config | carries |
|-------|--------|---------|
| `"u"` | `{ordered: false, maxRetransmits: 0}` | binary position frames (raw ArrayBuffer) |
| `"r"` | `{ordered: true}` | JSON text messages (`rq`, `snap`, `ev`, `end`) |

`binaryType = "arraybuffer"` on both. Inbound dispatch: string → `JSON.parse`
→ `cb.msg(fromUid, obj)`; binary → `cb.bin(fromUid, ArrayBuffer)`.

### 4.3 ICE, timeouts, retries

- ICE servers are fetched by a helper (`bf(net)`): POST to a server endpoint
  with the Firebase ID token as Bearer, 3000 ms abort timeout; the response
  JSON's `iceServers` array is used after stripping any URL containing
  `:53`. A built-in fallback list is used on failure; fallback cache TTL
  60 s (0xea60), fetched-list TTL 1 h (0x36ee80).
- `iceTransportPolicy`: `room.relayOnly ? "relay" : "all"`. `relayOnly` is
  initialized `false` when the room is joined; **no setter was found in the
  game chunk** — UNRESOLVED where (if anywhere) the UI toggles it.
- ICE-gather wait (`zc`): resolves on `iceGatheringState === "complete"`,
  or 350 ms after the first `srflx`/`relay` candidate, with a hard cap of
  2500 ms.
- Open deadlines: offerer fails the attempt if not open within **12000 ms**;
  answerer drops if not open within **15000 ms**.
- Retry (`fail`): reconnect after **2500 ms** while `tries < 3`, else
  **20000 ms**. `connectionState === "failed"/"closed"` → fail;
  `"disconnected"` → 4000 ms grace, then fail.
- Inbound guards per peer: more than **80 messages in a 1000 ms window**
  increments a `bad` counter (message dropped); `bad > 3` drops the peer.
  Strings longer than 65536 chars and binaries longer than **480 bytes**
  are dropped silently.
- `sendU(peer, buf)`: returns false when the peer/channel isn't open;
  **if `bufferedAmount > 32768` it returns true without sending** (silent
  drop treated as success — congestion does not trigger the RTDB
  fallback). `sendR(peer, str)`: same minus the bufferedAmount check.

### 4.4 Heartbeat / keepalive

There are **no application-level heartbeat or ping messages** on either
data channel or on RTDB. Liveness is: RTC `connectionState` monitoring
(§4.3), the position stream's ≤ 0.5 s cadence (§2), and the room layer's
`.info/connected` listener (re-registers `onDisconnect` cleanup and
refreshes own player node on reconnect).

### 4.5 Inbound acceptance (`Net.inBin` kxrn L3825, `Net.inMsg` L3830)

- `inBin(room, from, buf)`: a non-host accepts binary **only from the
  host's uid**; the host accepts from any peer. Forwarded to the game as
  `{t:"bin", from}`.
- `inMsg(room, from, obj)`:
  - If I am host: only `t === "rq"` is processed, through the same gate as
    the RTDB path (§7); gate failure → `sus(from, "badrq")`. Valid requests
    are delivered as `{t:"rq", k, i, p: p||null, from}`.
  - If I am not host: only `t ∈ {"snap","ev","end"}` **and** `from ===
    host` are delivered; `ev` additionally passes the `q` dedup (§6).

---

## 5. Route decision (p2p vs relay) — `Net.route(room)`, kxrn L3758

Re-evaluated on every hub change, roster change, and host change. It is a
**per-room** decision on the client, driven by one boolean: `linked(host)`.

- Client, hub linked to host → **p2p**: unsubscribe from `c` and `snap`;
  if own `s/<uid>` was written, delete it (§2.1).
- Client, not linked → **relay**: subscribe `onValue rooms/<code>/c`
  (→ `{t:"bin", from: host}`) and `onValue rooms/<code>/snap` (delivered
  only if still unlinked at delivery time).
- Host: always subscribes to `s/` children (§2). The host has no route
  choice — it serves both transports simultaneously (§3).
- `linkMode()` (for the HUD): host → `"p2p"` if no relay-needed peer,
  `"mix"` if some peers linked and some not, `"relay"` if none linked;
  client → `"p2p"` / `"relay"` by `linked(host)`.
- `needRelay()` (host) = roster contains any member ≠ me that is not
  hub-linked. Host election itself: `pickHost` — after start, the host is
  `start.hub` (the uid recorded in the start message) if still present,
  else the earliest-joined active member (`Co()`).

---

## 6. Message routing — `Net.send(obj)`, kxrn L3897

One entry point for all JSON messages; behavior by `obj.t`:

- **`snap` / `ev`** (host only; non-host calls return silently):
  `ev` is stamped `q = ++room.q` (per-room host sequence, starting at 1).
  The JSON string is sent with `hub.sendR` to **every linked peer**. If
  `needRelay()`: `snap` → `set(rooms/<code>/snap, <object>)`; `ev` →
  `push(rooms/<code>/m, {...obj, from: me})`.
- **`rq`** (client → host): stamped `n = ++room.rqN` (per-client sequence,
  starting at 1). If not host and hub linked to host and `sendR(host, …)`
  succeeds → sent P2P only. Otherwise `push(rooms/<code>/m, {...obj,
  from: me, to: host})`.
- **`end`**: `sendR` to all linked peers, **and** `set(meta/phase,
  "ended")`, **and** `push(rooms/<code>/m, {...obj, from: me, to: null})`.
- **`start`**: multi-path root update — `rooms/<code>/start = obj`,
  `rooms/<code>/host = obj.hub || me`, `rooms/<code>/meta/phase =
  "game"`, `lobby/<code> = null`.
- **`opts`** → `set(rooms/<code>/meta/opts, obj.opts)`.
  **`resign`** → `update(players/<me>, {act: false})`.
  Anything else → `push(rooms/<code>/m, {...obj, from: me, to: null})`.

Receiving `ev` (either transport) dedups on `(from, q)` with a seen-set
capped at 400 entries (trimmed to the last 200).

---

## 7. `rq` requests — the 19 kinds

### 7.1 Envelope and gate

Sender side: game method `req(ent, kind, i, p)` (def kxrn @char 1170756)
builds, for a non-authoritative client:

```js
p !== undefined ? {t:"rq", k:kind, i:i, p:p} : {t:"rq", k:kind, i:i}
```

(`p` is omitted entirely when undefined.) `Net.send` then adds `n`
(§6); on the RTDB path the stored record is `{t, k, i, p?, n, from, to:
host}`; on the hub path the JSON is `{t, k, i, p?, n}` and `from` is the
channel peer.

Host gate (both transports, kxrn L3684 / L3833):

- `k` ∈ `Cc` = `["task","rescue","call","mobj","use","lock","punch",
  "shoot","card","pgo","ixKit","ixSt","ixRs","ixAd","ixStop","ixSk",
  "scan","lift","ride"]` (kxrn L1903, @char 602904);
- `i` is null/undefined or an integer with `0 ≤ i < 32`;
- `p` passes `Pc` (@char 603231): `null`, or an array of **exactly 4**
  finite numbers each with `|v| < 10000`;
- `rqOk` (kxrn L3843): flood — more than `wf = 15` requests in a 1 s
  window → `sus "flood"`, reject; replay — `n` must be an integer ≥ 1,
  not ≤ `top − 64`, and not in the seen set (cap 128, pruned to
  `> top − 64`) → else `sus "replay"`, reject.

On the host (or offline), `req()` skips the network and calls
`doReq(ent, kind, i, p)` directly (kxrn L13064; infection kinds first via
`doReqInf`, kxrn L5531). Per-kind host validation is summarized below —
it defines what `i`/`p` mean.

### 7.2 Per-kind payloads (send sites are verbatim)

| kind | send site (0822) | `i` | `p` | host interpretation (`doReq`) |
|------|------------------|-----|-----|-------------------------------|
| task | interact prompt `done` | task terminal index | — | `T[i]` within 3 m (horizontal), sender `st==="free"` → `taskDone(i)` |
| rescue | **none found** | — | — | **no `doReq` branch** — see §7.3 |
| call | **none found** | — | — | **no `doReq` branch** — see §7.3 |
| mobj | interact prompt `done` | mission objective index | — | `mission.objs[i]` within 3 m → `missionObj`. Sender side effect: `mobjN++` for the local player |
| use | item keys / Q key | item slot index (`items[i]`, 0–2) | — | `useItem(ent, i)`. Sender predicts locally: applies fx timers (boost 6 s, stealth 7 s, radar 10 s, shield 12 s, spring 10 s), splices the item, `useLock = 0.8 s`, `itemsUsed++` |
| lock | **none found** | — | — | **no `doReq` branch** — see §7.3 |
| punch | punch timer (`punchHit` 0.15 s after start) | predicted target slot, or `null` | `[x, y, z, yaw]` of puncher, `toFixed(2)` (yaw `toFixed(3)`) | hunter + free + not stunned + cooldown `punchOk = t + 0.8 s`. For a remote sender, `p` is accepted as the punch origin only if within 3 m horizontal / 2 m vertical of the server-side position. Target = `ents[i]` if it is a valid victim (non-hunter, free, not invulnerable, within `0.95+0.35+0.5+min(1, targetSpeed*0.12)` of the punch point `pos + facing*1.05, +1y`), else `punchBest` search (remote senders get +0.25 range). A `pgo` (§below) is sent first at punch start |
| pgo | punch start | punch side `pside` ∈ {0,1} (toggles per punch) | — | animation relay only: `fx "pgo" {h: sender slot, s: i?1:0}`; requires hunter + free |
| shoot | gun fire (card mission) | mission objective index | — | mission `k==="card"`, `objs[i]` not done, runner + free, within **45 m** → `capBreak`. Sender: tracer fx, `shots++` |
| card | mission UI button (`data-s`) | target slot (jailed teammate) | — | sender `card > 0`, target jailed, same team → `useCard` (rescue-by-card) |
| scan | Q / item button (hunter) | `0` | — | hunter + free, **21 s** cooldown (`scanAt`) → `revT = t + 4.7` (position reveal). Send site is guarded `mode === "client"` — the host applies its own scan locally without an rq |
| lift | elevator call button / floor picker | `0` | `[building, car, floor, aux]` — call: `[b, -1, f, (nearFloor\|0)+1]`; floor pick: `[b, car, floor, 0]` | `liftCmd(p[0], p[1], p[2], p[3]-1)`; `p[1] === -1` is the "call the car" form |
| ride | `rideStart` / `rideLeave` | ride index (start) / `0` (leave) | start: `[0,0,0,0]`; leave: `[1,0,0,0]` | `p[0] === 1` → `rideEnd(ent)`; else `rideAssign(ent, i)`. `rideStart` throttled by `rideAsk = t + 1.2 s` |
| ixKit | infection interact / CPU | target ally slot | — | (doReqInf) starts treatment `{k:"kit", h: sender slot, r: target slot, si: -1, need: KIT_T=8 (medic: 6)}`. Requires sender `kits > 0`, sender not infected, target an infected free runner, dist ≤ `KIT_R + 0.3`, `|Δy| ≤ 1.5`, neither party already in a treatment |
| ixSt | infection interact / CPU | station index | — | treatment `{k:"st", h: r: sender slot, si: i, need: ST_T=10 (medic: 7)}`. Sender must be infected; station `uses > 0`; dist ≤ `ST_R + 0.3`, `|Δy| ≤ 1.5` |
| ixRs | infection interact / CPU | `0` (ignored) | — | treatment `{k:"rs", r: sender slot, si: -1, need: RS_T, sp: researcher ? RES_SPD : 1}`. Requires antidote not yet produced (`ix.ad` falsy), dist ≤ `RS_R + 0.3` |
| ixAd | infection interact / CPU | target slot (self or ally) | — | **immediate** cure (no treatment): requires `ix.ad === 1`; sets `ix.ad = 2`, cancels the target's non-`rs` treatments, `ixCure(target)`. Ally form requires dist ≤ `KIT_R + 0.3` |
| ixStop | infection interact | `0` | — | cancels every treatment where sender is `h` or `r` (`ixEnd(..., "cancel")`) |
| ixSk | skill button (`ixSkillPress`) | guardian: target ally slot; scout: `0` | — | `ixSkill`: scout → `skCd = SCOUT_CD`, `fx "ixSc"`; guardian → guard shield on `ents[i]` (must be a free runner ally in range, not already guarded) |

All `ix*` kinds are validated inside `doReqInf`, which runs **only when
infection mode is on** (`ixOn`); when it is on, an `ix*` request that
fails validation is silently consumed (no `sus`, no fallback). When
`ixOn` is off, `ix*` kinds fall through to the main `doReq` chain, which
has no branch for them — silently ignored.

### 7.3 Whitelisted but unused kinds, and non-whitelisted kinds

- **`rescue`, `call`, `lock`** are in the `Cc` whitelist but in the 0822
  client **no send site and no `doReq` branch exist** for any of them.
  - Rescue is actually driven by the position stream: the rescuer's
    client sets `this.hold.rescue = <rescue-point index>` while holding,
    which sets flags bit1 in its §1 records; the host converts that to
    `ent.rhold = now + 900 ms` and its `rescueTick` / `isRescuing`
    (which reads `rhold` for remote entities) advances the rescue.
  - `req()` does contain a local side effect for `"lock"`
    (`ent.picked = true`) — dead code in this build as far as any caller
    shows. UNRESOLVED: whether `call`/`lock` are legacy kinds kept in the
    whitelist for older clients, or used by a game mode not present in
    this chunk. No other references were found.
- Three kinds are sent through `req()` but are **not in `Cc`**, so from a
  remote client they always fail the host gate (`sus "badrq"`, dropped);
  they only ever take effect via the host's own local `doReq` path
  (host player / CPU):
  - `glass` — `i` = glass panel index as passed by the sender's loop;
    `doReq` reads `world.glass[i - 1]` and requires horizontal distance
    `< w/2 + 2.5` → `glassBreak`. Sender throttles repeats to 0.4 s per
    panel. (The apparent 1-based indexing is as written in the code.)
  - `mh` — `i = 0`; hunter mission objective: `mission.hobj` within 3 m,
    hunter + free, `mhWait() ≤ 0` → `hunterObj`.
  - `rstop` — `i` = ride index; hunter within `(ride.br || 1.8) + 2` m of
    the ride base → `rideStop`.

---

## 8. `rooms/<code>/m` message envelopes

`m` is a push-key list. Subscribers use `onChildAdded` with a
`startAfter(<push key taken at join>)` watermark, so only post-join
messages arrive. Delivery filter (kxrn L3684 region): skip own `from`;
skip if `to` is set and `to !== me`. Then, by `t`:

- `blk` → §8.3; `chat` → §8.1; `emo` → §8.2; `rq` → §7 gate;
- any other type: dropped unless `from === host` — **except `t ===
  "end"`, which passes the filter from any sender** (the condition is
  `t !== "rq" && from !== host && t !== "end"` → drop; this is as
  written in the code);
- `ev` additionally passes the `(from, q)` dedup (§6).
- Every delivered message adds 60 to the room's `rt.down` traffic meter.

### 8.1 chat — `Net.chat(x)`, kxrn L3711

```js
push(m, {t:"chat", from: <uid>, x: <string>, at: serverTimestamp})
```

Sent only pre-start (the send is suppressed once `started`; the receiver
also only delivers pre-start). Receiver: `x` must be a string, is
truncated to **60 chars**, senders on the local block list are dropped;
delivered to the game as `{t:"chat", from, x}`.

### 8.2 emo — `Net.emote(e)`, kxrn L3703

```js
push(m, {t:"emo", from: <uid>, e: <emote id string>, at: serverTimestamp})
```

No started-check on either side (works in-match). Receiver: `e` must be
a string with `length < 16`, blocked senders dropped; delivered as
`{t:"emo", from, e}`.

### 8.3 blk — block notification, @char 640186

```js
push(m, {t:"blk", from: <uid>, to: <blocked uid>})   // note: no "at" field
```

Sent by the *blocking* player when they block someone who is currently
in the same not-yet-started room (it is part of the block-list write
flow, not a host action). The addressed recipient, on receipt pre-start,
leaves the room (`leave()` + lobby close + toast). Post-start receipts
are ignored.

### 8.4 Host-originated messages on `m`

- `ev`: `{t:"ev", f: <event name>, a?: <payload>, c?: …, s?: …, q:
  <host seq>, from: <host uid>}` (fields beyond `t/f/q/from` depend on
  the `fx()` call; e.g. `f:"task"` carries `a:{i, n, s}`).
- `end`: `{t:"end", r: {hunterWin, why, perfect, rule, list:{…}},
  from: <host uid>, to: null}` (§6).
- `rq` records also appear on `m` (§7.1) — they are the only client→host
  messages stored here.
- **Binary never travels on `m`.** Position data uses the hub `"u"`
  channel (raw) or the `s/` / `c` RTDB nodes (base64 strings, §2/§3);
  the only string payload on `s/` is the `"L|"` lobby position (§2.1).

---

## 9. Cross-check vs the 04:09 build

Verified identical in `src/js/chunk-MHM54P6O.js`: the `encode` record
layout and all constants (mhm L29090), `netBin` structure (L29115),
`netOut` tick rates and send gating (L29204: host 0.1 s; client 0.1 /
0.15 s saver; same 0.02 / 0.05 / 0.3 / 0.5 thresholds), `hostOut`
(L29231), hub channel configs (`"u"` unordered/maxRetransmits 0, `"r"`
ordered), `iceTransportPolicy` from `room.relayOnly`, `sendBin` /
`sendTo` / `sendRelay` bodies. The 0822 packer changed only *how the
source is obfuscated*, not the wire format.

## 10. UNRESOLVED

1. Where `room.relayOnly` can be set to `true` — initialized `false` at
   join and read by the hub; no setter exists in the game chunk (it may
   live in the UI chunk or be vestigial).
2. The purpose of whitelisted kinds `call` and `lock` (§7.3) — no
   sender, no handler in this build.
3. The exact server endpoint URL that returns ICE servers (§4.3) — the
   fetch helper `bf()` posts with a Bearer token and reads
   `{iceServers}`; the URL constant was not isolated in this pass.
4. `Net.sendBin`'s host branch (§3.4) has no identified in-match caller;
   `hostOut` uses `sendTo`/`sendRelay` directly.
