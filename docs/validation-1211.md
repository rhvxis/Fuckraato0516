# Validation by construction — build 1.0.1+202612011211 (2026-12-01)

The reimplementation spec was tested by building a reference client and a
reference host purely from the spec documents plus the live server, and
interoperating both with the real 1211 client.

## Reference client (tools/spec-client/client.js)

Anonymous sign-in → join room by code → per-subpath listens → on `start`,
find own slot in `cfg.roster`, load the map JSON, walk with the spec physics
constants against the map colliders, stream kind-0x01 self frames to
`s/<uid>`, decode `c`/`snap` per spec-netcode.md / spec-snapshot.md.

Verified working (synthetic host, and lobby phase against the real host):

- Join accepted; all 9 subpath listens ACK `ok` (players, meta/opts,
  meta/bots, start, m, snap, c, s, sig/<uid>).
- `start` received and parsed; roster → own slot/team; map JSON loaded
  (bay: 1,256 solids); physics sim runs at the spec constants.
- Own stream published to `s/<uid>` (write ACK `ok`).
- Host `c` frames and `snap` decoded with zero errors.

## Reference host (tools/wire/room-writer.js)

A from-spec host: `mkRoom` root update → join own room → detect joiner →
start update → publish `snap`/`c`. The **real 1211 client** joined this
host by code, entered the match (countdown → HUNT START), rendered the
map and the other entity, counted the match timer down, and streamed its
own netBin self frames to `s/<uid>`. Its decoded frame:

```
kind=0x01 count=1 slot=1 pos=(15.36, 30.72, -30.18) yaw=0 anim=0 v=(0,0) flags=0
```

This **confirms the spec record layout** (slot u8, x/y/z i16 LE ÷400,
yaw u8, anim u8, vx/vz i8 ÷10, flags u8) against a live 1211 client, and
resolves the earlier open contradiction: the y = 30.72 m record in the
81149 capture is a genuine spawn position, not a parse offset error.

Note: the real client could not move in this test because the host
replayed a frozen capture snapshot whose fx bitmask holds a permanent
EMP/stun state for that slot — an artifact of replaying a static snap,
not a protocol mismatch.

## New protocol facts established by the validation

1. **Room creation is a root multi-path update** (`mkRoom`): one `update()`
   at `/` writing `rooms/<code>/meta` (plus `lobby/<code>` for quick
   rooms) and `rlim/<uid> = serverTimestamp`. Single-path `set()` writes
   to `rooms/<code>/meta` are `permission_denied`.
2. **Host claim node**: the elected host writes `rooms/<code>/host = <uid>`
   (also set by the start update). `snap`/`c` writes are
   `permission_denied` for everyone until the writer has claimed this
   node; afterwards both `set()` and root/room merges succeed.
3. **Match start is a single atomic root update** (net `send({t:"start"})`):
   `{ rooms/<code>/start, rooms/<code>/host, rooms/<code>/meta/phase:
   "game", lobby/<code>: null }`.
4. **Players-entry `v` is the build number** (e.g. `202612011211`), not
   the `Ni` presence constant. Real entry shape: `acc: ""` (string),
   `pri: <small int>`, `hc: false`.
5. `users/<uid>` single-path writes are denied for fresh guests; the
   profile write uses another shape (not needed for match interop).

## Regression found: private-room match start is broken server-side

In two live private rooms on the 1211 build, the real host's start update
never landed: guests received the lobby and one `m` event, but no
`start`, no `snap`, no `c`, and no signaling — while the host played the
match locally with the guests as puppets. A passive probe client in the
same room confirmed the absence (control experiment).

Root cause, bisected against the live rules with a synthetic room:

- `lobby/<code>: null` (deleting a lobby entry that does not exist for a
  private room) is `permission_denied` on its own.
- The other three paths of the start update succeed individually and as a
  3-path update.
- Because the start update is atomic, the denied lobby delete **rejects
  the whole update**; the client swallows the error (`.catch(() => {})`),
  so the host plays on alone and guests wait in the lobby forever.

The identical client code shipped in the 0822 build, where the same
update succeeded in a private room (capture 81149), so the breakage
comes from a server-side rules change that accompanied the 1211
hardening release (room-creation rate limit `rlim`, economy caps).
Quick-match rooms create a `lobby/<code>` entry; deleting that existing
entry succeeds (verified with the same synthetic setup), so the full
4-path start update lands and **public/quick rooms are unaffected** —
the regression is specific to private (code-join) rooms.

## Still unvalidated

- Host `mvCheck` corrections against the moving reference client: this
  needs a real host whose start update lands, which the regression above
  currently prevents in private rooms. Everything short of that step is
  verified, including the host-side write path the corrections travel on.

**Update (build 1.0.1+202612011349, live by 2026-12-02): the regression
is fixed.** The start update now carries only the three room paths; the
lobby cleanup is a separate fire-and-forget remove, skipped entirely
for private rooms (`room.priv || remove("lobby/"+code).catch(()=>{})`).
See build-1349-diff.md. The mvCheck-under-a-real-host check is
therefore unblocked, though not yet performed. None of the
vulnerability-sweep findings were addressed in 1349.

**Update (2026-12-02): performed.** See
[mvcheck-validation.md](mvcheck-validation.md). The classic
continuous-validation picture was not observed on the RTDB relay path:
the host ignored the relay guest's stream for an opening window, adopted
its current position once mid-match (a +25 m teleport included), and
never applied it again — sustained 12/20 m/s drew no correction, while
a +20 m vertical was never adopted.
