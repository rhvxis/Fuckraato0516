# Function map — camera, player, physics, AI, renderer

Full machine-extracted catalog: `data/functions.tsv` — **1,499 function
definitions** (843 in the engine chunk, 463 in the main chunk, 151 in the
game-logic chunk, 31 admin, 11 lazy chunks). Identifier names were destroyed
by the minifier, so the entries below identify functions by file + line in
`src/` and by what the code does.

## Camera (engine chunk, renderer class)

State lives on the renderer instance (AMMPKXSL, ~line 2917):

- `cam` — eye position, starts `[0, 5, 10]`
- `camF` / `camR` / `camU` — forward / right / up basis vectors
- `fov` — **1.05 rad (~60°)**, `near` 0.18–0.32 (chosen by depth-buffer bits),
  `far` default **260**, `roll` for camera tilt, `chr` chromatic-aberration pair

Key methods:

- `begin(...)` (~line 3041) — per-frame setup: builds the projection with
  `Lt(P, fov, aspect, near, far)` (perspective matrix) and the view with
  `NI(V, eye, eye+forward, up)` (lookAt), then applies `roll` by rotating the
  view matrix columns.
- `offscreen(w, h, drawFn)` (~line 3020) — render-to-texture pass (cached
  framebuffer + depth renderbuffer), used for character portraits/previews;
  saves and restores cam/fov/env around the draw.
- `glReset()` — GL state reset (depth LESS, cull face, blend off).
- Frustum helper (~line 3169): `M = tan(fov/2)` for culling tests.
- Cinematic/portrait rigs are data, not code (~line 5658): e.g.
  `cam: [sin(a)*1.75, y+1.8, cos(a)*1.75], tgt: [x, y+0.95, z], fov: 1.15`,
  and a top-down rig with `fov: 1.32`. The character-select preview camera is
  fixed: `fov = 0.5`, `cam = [0, 2.05, 6.6]` (TNPEA ~line 3446).

## Physics (main chunk, `phys` object)

- `phys.move(ent, dt)` (MHM ~line 7797) — the entity physics step:
  circle-vs-AABB collision with minimum-penetration push-out against the
  map's solid boxes, then gravity `vy -= (ent.grav || 24) * dt`, ground
  detection with step-up (`step`), ceiling clamp, and `gy` (ground height)
  bookkeeping. `ground` is set when the landing gap is < 0.04.
- `phys.ray(...)` (~line 7824) — swept query over nearby solids (used for
  line-of-sight / placement checks).
- Gravity is per-entity: `ent.grav = diveIn ? 0 : 24` — diving zeroes it.

## Player controller (main chunk)

- Movement constants (~line 9503): `Kd=3.6, Gt=6, Gd=0.42, wn=6.3, Wd=4,
  l0=8.2` (runner jump), `pa=11.6`.
- Jump (~line 10412): on ground, `vy = (team==='hunter' && !zombie) ? 10.5 :
  l0 * (fx.spring > 0 ? 1.45 : 1)`; air jumps use ×0.92, max 2; `jumps` resets
  when `ground`. Slide is gated by `slideT`; spring also boosts ground speed.
- Dive mode (dive-ZFHLNJKN + MHM ~line 11638): gravity 0, `diveFall()` handles
  descent, exit restores `grav = 24` (~line 11830).
- Item effects on the player (~line 10645): `boost` 6 s, `stealth` 7 s,
  `shield` 12 s, stored in `ent.fx`.

## Hunter / CPU AI (main chunk)

- Target selection (~line 10910): per-CPU `pers.caution` scales detection —
  a runner is targeted when `d < 10.5*caution`, or `d < 17*caution` while
  approaching (`app > 1.5`), or `d < 13*caution` when visible and already the
  AI's target. `gutsy` personality flag changes chase commitment.
- Difficulty speed factors [0.9, 0.95, 1.0] multiply CPU movement (see the
  analysis report's physics section).

## Net sync (main chunk)

- State replication copies exactly these fields between the local entity and
  its network shadow (~line 13457): `x, y, z, yaw, vx, vy, vz, ground, gy,
  grav, anim`.
- Signaling/host model: see `docs/deep-dive.md`.

## Renderer internals (engine chunk)

843 definitions: the vertex-batch builder (`box`, `plane`, `sph`, `cyl`,
`ftext`…), matrix stack (`push/pop/tr/rot`), bone-weighted character
assembly, map builders (one per map, using the seeded RNG), texture/canvas
generators, and the lighting/env application of each map's `env` block.
