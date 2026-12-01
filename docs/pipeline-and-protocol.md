# Rendering pipeline, room protocol, match economy

## Shaders — all 14, extracted verbatim to `data/shaders/`

GLSL ES 1.0 (`attribute`/`varying`/`gl_FragColor`), stored as plain string
variables in the engine chunk. Pairs in load order:

| # | Type | Role |
|---|---|---|
| 00/01 | billboard | Camera-facing quads (portraits/pictures in 3D): vertex builds the quad from camera right/up (`uR/uU/uHS`); fragment samples `uTex` with tint, image rect and `uTime` effects |
| 02/03 | **main lit** | The world shader. Vertex: model matrix `uM`, shadow VP `uSVP`, **bone matrices `uB[16]`**, env gradient `uEG[16]`. Fragment (3.9 KB): shadow map `uSh`, sun dir/color, sky/ground ambient, fog color+density, light probe `uProbe`, rim `uRim`, specular `uSpec`, culling tint |
| 04/05 | shadow depth | Depth-only pass from the sun (`uSVP` + bones), near-empty fragment |
| 06/07 | sky | Gradient dome: `uTop/uMid/uHor`, sun disc, stars `uStars`, procedural clouds (`uCloud/uCC/uCG`), moon |
| 08/09 | particles | Points with per-particle offset/target (`uOff/uTg`), size attenuation `uSz`, map glow `uMapG`, bones for attached emitters |
| 10/11 | transparent | Fog + bones vertex; fragment with intensity `uI` and `uWh` (white-out/flash control) — glass/ghost material |
| 12/13 | fade | Minimal bone shader with global alpha `uA` (spawn/despawn fades, stealth) |

Pipeline per frame: shadow pass (04/05) → sky (06/07) → lit world (02/03)
→ transparent (10/11, 12/13) → billboards/particles (00/01, 08/09).
Post touches are in the renderer state: `chr` (chromatic-aberration pair),
glow emitters, and the offscreen portrait pass (`docs/functions.md`).

Procedural content uses a small integer PRNG next to the shader block
(xorshift-style: `x ^= x>>>17; x ^= x<<5; … / 4294967296`) plus the seeded
`JA(seed)` generator for map decoration (`docs/deep-dive.md`).

## Room / match protocol (RTDB message objects, `t` = type)

| Type | Payload | Meaning |
|---|---|---|
| `roster` | roster, host | Full member list + current host slot |
| `opts` | opts | Match options sync (map, rule, time, hunters, diff) |
| `host` | host | **Host migration** — a new host slot is announced |
| `leave` | nslot, roster | Member left; roster re-issued |
| `chat` | from, x (≤60 chars) | Lobby/match chat |
| `emo` | from, e | Emote |
| `blk` | from, to | Block |
| `bin` | from | Binary state bundle (bulk snapshot channel) |
| `rq` | k, i, p, from | **Request**: kind/id/payload — the channel non-host clients use to ask the host to resolve actions (e.g. punch → `pgo`); the host is the only simulator of CPU actors and catch resolution |

WebRTC signaling rides the same database under `sig/` (`docs/deep-dive.md`);
once P2P is up, per-tick actor state (11 fields) flows there, with the
Firebase relay as fallback.

## Match economy & ranking

- **Prize money accrues per second**: while a runner is `free`,
  `prize += rate * dt` (in-game help: 100円/s). Escaping adds a bonus of
  `remaining_time × rate × 0.6`. Final prize is frozen into `ent.final`.
- **Tasks gate the exits**: terminals to complete = `need` — infection mode
  `min(4, terminals)`, escape mode scales with the map's terminal count;
  exits also force-open at half time / when 60 s remain.
- **`rank/<uid>` is a lifetime-earnings leaderboard**, not an ELO:
  `{name (≤10 chars), total (lifetime prize), ss (season key), ic (icon),
  rb (title badge when earned)}` — rewritten from the public profile at
  sync time. Season ribbons/titles come from placement in this table
  (prizes in `docs/analysis-report.md`).
