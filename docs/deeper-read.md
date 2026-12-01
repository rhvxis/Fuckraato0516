# Deeper read — transport layout, snapshots, interactions

## Room transport (RTDB paths under the room base)

| Path | Content |
|---|---|
| `<base>s/<uid>` | Per-player state stream (child added/changed subscriptions) |
| `<base>c` | Host channel — `bin` bundles from the host |
| `<base>snap` | Host snapshot; only consumed when the client has **no P2P link** to the host (relay fallback) |
| `<base>m` | Room messages (chat/roster/rq/…) |
| `<base>sig/` | WebRTC signaling |

Relayed payloads are prefixed `L|` so direct and relayed traffic can be
told apart in the receive path.

## Snapshot anatomy (`applySnap`, excerpt in `data/code/`)

The host broadcasts the full match state; clients apply it **verbatim**:

- `rem` remaining time, `fz` freeze timer, `done[]` terminal flags,
  `gb` broken-glass list, `ex` exits-open flag
- `mi` mission: kind, timer, objectives as `[x, z, done, y]` tuples, the
  card drop position, hunter objective
- `rp` rescue progress per point — the one place with a sanity rule:
  progress may not *decrease* by more than 0.15 per snapshot locally
  (`Math.max(snap, local − 0.15)`)
- `rn` runner notes, `it` items as `[x, z, typeIdx, on, y]`
- `e[]` per-ent arrays: `[st, prize, items, fxBits, catches, picked,
  zombie, card]` — **prize is taken from the snapshot as-is**; effects are
  a bitfield (stealth 1, invincible 2, stun 4, boost 8, shield 16) applied
  with a 0.6 s floor so remote effects don't flicker

Positions are *not* in the snapshot — they stream separately over P2P
(or the `s` paths), which is why a snap-only client still needs the state
stream to see anyone move.

## Interaction system (`ix`, infection-mode medical/research)

Interactions are declared per context with a label, a gauge and a
completion callback that fires the matching `rq` kind:

- Valid only for runners with `st === 'free'`; proximity is
  `hypot(dx, dz) < range && |dy| < 1.5`
- A gauge fills over `need` seconds (research uses the constant `RS_T`);
  multiple rescuers/channelers stack progress (the rescue `rp` values in
  the snapshot)
- Actions found: 治療 (treatment), 研究 (research, `ixRs`/`ixStop`),
  抗ウイルス薬を使う (antivirus, `ixAd`), 応急手当 (first aid, `ixKit`),
  治療ステーション (treatment station, `ixSt`, limited `uses` count),
  plus skill objects (`ixSk`)
- `ixLock` marks the actor currently channeling; `ixGauge` drives the
  HUD progress bar (purple for research, green otherwise)

## Where rq kinds execute

There is no single dispatch table: each kind's effect lives in the game
class next to the system it belongs to (punch in the combat code, task in
the terminal code, ix* in the interaction code above). The declarations
fire `this.req(ent, kind, i)` — executed locally when the caller is the
host, otherwise sent as an `rq` message for the host to run after `rqOk`.
