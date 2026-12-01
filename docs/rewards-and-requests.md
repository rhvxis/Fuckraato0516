# Rewards, request handlers, save conflicts, host migration

## Match reward conversion (`onEnd`, in the inline app script)

The prize money (`final`) converts at match end — this closes the last
unmeasured economy gap:

| | Coins | XP |
|---|---|---|
| Runner | ⌊final / 100⌋ | 30 + ⌊final / 250⌋ + 5×tasks + 10×rescues |
| Hunter | 40 + 60×catches + 150 if win | 30 + 30×catches + 60 if win |
| Infection (runner side) | + ⌊final / 100⌋ | + ⌊final / 250⌋ |

- **Online matches: XP ×1.2. Offline: XP ×0.5 and coins ×0.5.**
- Training/tutorial: no rewards at all, and the stats object is restored
  from a snapshot taken at match start.
- Gems from matches: **0** (the gems variable is never incremented here;
  gems come from gacha dupes, ranking and the LP exchange).
- XP feeds both the account level and per-character XP (charXp), and the
  battle-pass span [before, after] is reported from the same gain.
- A quest-progress event fires with per-match counters (play, win,
  escape, task, rescue, catch, prize, jump, flip, slide, zip, item,
  mobj) — this is what the 39 quests/achievements count.

## rq handlers re-validate (`doReq`, `data/code/doreq.js`)

`rqOk` checks only the envelope; the host's executor checks semantics
against its own simulation before applying anything:

| Kind | Host-side check |
|---|---|
| `glass` | Sender within pane width/2 + 2.5 m of that glass |
| `scan` | Hunter, `free`, 21 s cooldown → reveal 4.7 s |
| `task` | Terminal within **3 m**, sender `free` |
| `mobj` | Mission object within 3 m |
| `mh` | Hunter objective: hunter, `free`, within 3 m, not in wait |
| `pgo` | Hunter and `free` only |
| `rstop` | Ride stop within (radius‖1.8) + 2 m |
| infection set | Routed to `doReqInf` when the infection system is on |

Requests are wishes; effects happen only if the host's world agrees.
Combined with `mvCheck` (part 2), an honest host validates movement,
proximity, state and cooldowns for everything a client can ask for.

## Save conflict resolution (`pull()`)

Cloud record `users/<uid>` = `{save, rev, force, eco}` (rev/force are
separate RTDB children, watched live via `watchSelf` → `srvRev`):

1. Cloud `force` > local `_force` → **adopt cloud unconditionally**
   (operator force-push counter wins over everything)
2. Cloud save not "mine" (`_uid` mismatch rule) → adopt cloud
3. Cloud rev > local rev and local not dirty → adopt cloud, **except**
   the rollback guard: same season, season still current, local XP
   exceeds cloud XP by **> 300** and local games-played is higher →
   the cloud copy is judged stale/rolled-back; the device save is kept,
   its rev is bumped to the cloud rev, and it is pushed back up
4. Local dirty or no cloud save → push local

On push, the previous cloud value is kept in `_bk`. On logout, `_rev`
and `_force` reset to 0 and `_uid` clears.

## Host migration and room closure (`onRoom`)

- A `host` room message naming a new host migrates the match: the old
  host demotes itself (`mode='client'`, `auth=false`, position histories
  cleared), the named client calls `becomeHost()` (`auth=true`).
- If the room **closes mid-match** (`closed`), the match does not end:
  it converts to an offline CPU match — every non-local entity becomes
  `ctl='cpu'` with `mode='off'`, and play continues against the AI.
- A client that receives `end` submits its `srvResult` (own team/state)
  and applies the host's result object.
