# Neon Escape — per-map geometry extraction

One JSON per map in this directory. Produced 2026-12-01 for the
reimplementation spec.

## How the data was obtained (read this before trusting it)

The game does **not** store map geometry as data tables. Each map is:

1. a literal definition object (`def`) — gameplay anchors and metadata, and
2. a **build function** that procedurally constructs collision geometry by
   calling a builder class (`DA`): `at(x,y,z,rotY)` sets a local frame,
   `B(...)` emits a rendered box and optionally a collider, `solid(x,y,z,
   sx,sy,sz,occ?)` records a collider directly, `door()/glass()` record
   interactive elements, `end()` pops the frame.

Static text extraction therefore cannot recover the geometry — the build
code is full of loops, seeded scatter and shared prop builders. Instead,
the decoded engine chunk was **executed** in Node (browser globals
stubbed, `Math.random` replaced by a seeded PRNG — mulberry32, seed 1337 —
for reproducibility), each map's `build()` was called, and the builder's
recorded arrays were harvested. `solid()` already stores world-space
AABBs, so no frame math had to be re-derived:

- `geometry.solids[]` = `[minX, minY, minZ, maxX, maxY, maxZ]` — the exact
  collision boxes the game's own physics (`mvCheck`, spatial hash in
  `O5`) consumes. Rotation is already folded in by the builder (a frame
  rotated 90° swaps the box's x/z extents).
- `geometry.occ[]` = same AABB format; the subset of solids also used as
  occlusion blockers (`solid(..., occ=true)` — the default).
- Numbers are rounded to 4 decimal places. The harvest is deterministic:
  two runs produce byte-identical solids for every map.

Sources (char offsets; the 08:22 decoded file is a single line, so
"line 1, offset N"):

- 08:22 build: `build-0822/src/chunk-AMMPKXSL.dec.js` — per-map def/build
  offsets are recorded in each JSON's `source` field.
- 04:09 build: `src/js/chunk-AMMPKXSL.js` (beautified, dot-notation;
  semantically the easiest copy to audit by eye).

### Cross-check 04:09 vs 08:22

The same harvest was run against the 04:09 chunk. **For all 14 maps,
`def`, `solids`, `occ`, `doors` and `glass` are byte-identical between
the two builds** — the 08:22 update changed packaging/obfuscation, not
map geometry. (The earlier "331 `solid()` calls" figure is the count of
static call sites in the source; loops expand them to 28,058 runtime
colliders.)

### Rule variants

Builders read `globalThis.MAP_RULE`. The JSONs contain the default
(escape / unset) build. `ruleVariants` in each JSON records the solids
count and a hash for `infect` and `treasure` builds so the difference is
visible: e.g. in escape builds the jail building is erected at the
hunter box and rescue-card props are placed; treasure builds skip them
(port: 1650 solids default vs 1606 infect / 1607 treasure). Full
alternate-rule collider sets were not dumped — see UNRESOLVED.

## Per-map counts

| map | name | solids | occ | doors | glass | cones | rooms | bldgs | movers | cranes | lights | spawns | terminals | items | missions | exits | zips | pads | half | lim |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| port | ネオポート | 1650 | 1393 | 17 | 57 | 9 | 29 | 10 | 49 | 3 | 284 | 12 | 6 | 17 | 4 | 2 | 3 | 0 | 62 | 57 |
| bay | ネオンベイ | 1256 | 932 | 11 | 24 | 2 | 16 | 6 | 10 | 0 | 189 | 12 | 6 | 16 | 4 | 2 | 3 | 0 | 62 | 57 |
| town | ひだまりタウン | 2058 | 1473 | 18 | 81 | 0 | 38 | 17 | 38 | 0 | 250 | 12 | 6 | 19 | 4 | 2 | 3 | 5 | 62 | 57 |
| haikou | 東都学園・廃 | 1376 | 118 | 0 | 29 | 0 | 5 | 0 | 0 | 0 | 50 | 16 | 6 | 15 | 0 | 1 | 0 | 0 | 40 | 37 |
| gakkou | 東都学園 | 1431 | 114 | 0 | 39 | 0 | 5 | 0 | 0 | 0 | 87 | 8 | 0 | 10 | 0 | 0 | 0 | 0 | 40 | 37 |
| pyramid | ピラミッド | 2110 | 116 | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 81 | 8 | 0 | 15 | 0 | 0 | 0 | 0 | 40 | 37 |
| edo | 江戸城下町 | 267 | 206 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 65 | 8 | 0 | 10 | 0 | 0 | 0 | 0 | 40 | 37 |
| haioffice | 廃オフィス | 944 | 101 | 0 | 26 | 0 | 4 | 0 | 0 | 0 | 42 | 16 | 6 | 15 | 0 | 1 | 0 | 0 | 42 | 39 |
| haibyoin | 廃病院 | 994 | 78 | 0 | 29 | 0 | 4 | 0 | 0 | 0 | 41 | 16 | 6 | 15 | 0 | 1 | 0 | 0 | 42 | 39 |
| tokyo | 東都クロス | 4508 | 2662 | 29 | 61 | 0 | 85 | 29 | 93 | 0 | 889 | 12 | 8 | 17 | 4 | 2 | 0 | 0 | 90 | 86 |
| candy | シュガリア | 4253 | 508 | 0 | 76 | 0 | 0 | 0 | 4 | 0 | 87 | 12 | 8 | 16 | 4 | 2 | 1 | 6 | 90 | 86 |
| park | ファンタジアパーク | 3542 | 893 | 16 | 32 | 0 | 32 | 16 | 128 | 0 | 222 | 12 | 8 | 16 | 4 | 2 | 0 | 0 | 90 | 86 |
| mall | セントラルプラザ | 3656 | 1410 | 0 | 4 | 0 | 3 | 1 | 165 | 8 | 161 | 12 | 8 | 14 | 4 | 2 | 0 | 0 | 100 | 96 |
| cyber | サイバー待機室 | 13 | 13 | 0 | 0 | 0 | 0 | 0 | 167 | 0 | 93 | 8 | 13 | 0 | 0 | 1 | 0 | 0 | 28 | 22 |

Total runtime colliders (default rule): **28,058**.

Notes on outliers: `haikou`/`gakkou` share one builder (`Ax(school,
extraFn)`) — same school, different props/rule (`haikou` is the infect
variant, `gakkou` the treasure variant; their `terminals`/`missions`
lists are empty because those anchors come from other fields).
`cyber` is the lobby/practice room (`def.lobby: true`): a circular hall
(`circ: 22.6`) whose 13 terminals ring the wall — its geometry is mostly
animated movers, hence only 13 static colliders. `edo` is mostly open
ground with building shells, hence few colliders.

## Field semantics

### `gameplay` / `def` (verbatim from the map definition object)

- `half` — map half-extent in metres; the source's own validator checks
  exits lie within `half`. Playfield is nominally the square ±half.
- `lim` — navigable half-extent used by AI/nav: random free points are
  drawn with `|x| < lim && |z| < lim`, and the nav reach-grid is built
  over `(lim||57) − 3`. Always slightly smaller than `half`.
- `bounds` (only some maps) — explicit playable rectangles
  `[[minX, minZ, maxX, maxZ], ...]` overriding the ±half square.
- `spawns` — runner spawn points, `[x, z]` or `[x, z, y]`.
- `hunterBox` — `{x, z, r}` hunter start area (hunters are placed on a
  small circle inside it; the jail building is erected at this frame in
  escape builds).
- `jail` — `{x, z, r, y}` jail centre and radius `r` (capture hold area).
- `rescue` — rescue-card spawn points `{x, z, r}` (r = facing).
- `exits` — escape exits `{x, z, axis, dir}`: a gate on the map edge
  along `axis`, opening towards `dir`.
- `terminals` — task terminals `{x, z, r, y}` (r = facing). With
  `dynTerm: true` the game may also place terminals dynamically.
- `missions` — mission spots `[x, z]`.
- `items` — item spawn points `[x, z]` or `[x, z, y]`; `itemN` = how
  many are activated per match.
- `zips` — ziplines `{a:[x,z], b:[x,z], ga, gb, ha, hb}`. `ga`/`gb` are
  the endpoint heights (Y at a/b) — proven by the nav-point builder
  `v5`, which emits `[a.x, a.z, ga, 1.6]`. `ha`/`hb` are consumed only by
  the zipline builder `tQ` — see UNRESOLVED.
- `pads` — jump/boost pads `[x, z, p2, p3, p4]` (town, candy). The nav
  builder emits `[x, z, 0, p2 + 0.4]`, so `p2` behaves like a radius;
  `p3`/`p4` semantics UNRESOLVED (values preserved verbatim).
- `inside` — indoor zones `[[minX, minZ, maxX, maxZ], ...]` (used for
  inside/outside tests, e.g. weather/audio).
- `amb` — ambient NPC/drone spawns `[x, y, z, kind, n]`.
- `blip` — minimap blip anchor `[x, z]`.
- `xmas` — seasonal decoration anchors `[x, z, ?, scale]`.
- `tre.spots` / `tre.trucks` — treasure-mode pickup spots and truck
  (goal) positions (in `def`, maps with `rule: "treasure"`).
- `pools` (pyramid) — `[x, z, w, d]` decorative pools.
- `stZ` (haikou) — zone table: `{k: "room", b: [minX, minZ, maxX,
  maxZ], y: [floor heights]}` etc.
- `env` — lighting/sky/fog parameters (verbatim in `def`).

### `geometry` (harvested from the builder)

- `doors[]` — `{x, y, z, axis, w, h, kind, deco, trig, col}`: interactive
  doors/shutters (`kind: "shutter"` etc.). `trig` is a trigger id or
  null; `deco` marks purely decorative doors.
- `glass[]` — breakable glass panes: `{box: [AABB], x, y, z, w,
  o: [dx, dz], sill}` (centre, width, facing, sill height). The `geo`
  render buffer was replaced by `geoVerts` (vertex count).
- `cones[]` — `{x, z}` position-only records emitted by the builder's
  cone helper (light-cone / marker anchors; no size is stored).
- `rooms[]` — `[minX, minZ, maxX, maxZ, ceilH, f5]` room volumes the
  builder registers per building (last field UNRESOLVED, values kept).
- `bldgs[]` — procedural building descriptors `{x0, z0, x1, z1, gy, nF,
  up, land, ctr, inner}`: footprint, ground Y, floor count, stair paths
  (`up`: per-floor waypoint lists `[x, z, y]`), landing points, floor
  centres, interior zones. Their wall colliders are already in `solids`.
- `nav3` (multi-floor maps) — `{floors: [y...], links: [{a:[x,z,floor],
  b:[x,z,floor], via: [[x,z]...], c: cost}]}`: the stair graph the AI
  uses between floors.
- `movers[]` — animated geometry. Two shapes occur:
  `{geoVerts, fn, samples}` where `fn(t, out)` writes a 4×4 matrix
  (column-major, translation at indices 12–14) — `samples` holds the
  matrices at t = 0, 0.25, 0.5, 0.75 (t is the mover's own phase input;
  the period is set by the caller, not stored here) — and ambient prop
  records like `{kind: "fan", x, y, z, s}` (town). Candy's movers also
  carry a `bf` bone-frame function (source preserved). Crane movers in
  port/mall are stateful — see `cranes[]`.
- `cranes[]` — crane game props (port, mall): initial state
  `{x, y, z, rot, col, cx, cz, drop, open, ph, t, hold, wins, refill}`.
- `lights[]` — `[x, y, z, r, g, b, range, ?, ?]` point-light records
  (colour components are linear, may exceed 1). `glows[]` — same layout,
  additive glow sprites. Last two fields UNRESOLVED.

### Bounds / falling

There is no per-map kill height. Falling is global (game chunk
`chunk-KXRN6QC6.dec.js`, physics tick): if an entity's `y < -5` it is
reset to `y = 1, vy = 0`. Out-of-bounds for movement validation is the
`half`/`bounds` area above.

## UNRESOLVED (honest gaps)

1. **Alternate-rule collider sets** (infect/treasure) were hashed and
   counted but not dumped in full; the default-rule set is complete.
   The delta is small (≤ ~60 solids per map, mostly the jail building
   and rescue props).
2. **Zipline `ha`/`hb`** — consumed by builder `tQ` only; likely cable
   anchor heights (they exceed `ga`/`gb` by 3.6–5.8), not proven.
3. **Pad fields `p3`, `p4`** — values preserved; semantics not proven
   (`p4` is 15.5 on every town pad — plausibly launch strength).
4. **Mover periods** — `fn` sources and phase samples are included, but
   the time scaling each mover is driven with lives in the game chunk's
   entity update, not in the map build; not extracted here.
5. **`rooms[]` 6th field** and the **last two `lights`/`glows` fields**
   — preserved raw, meaning not established.
6. **`cones[]`** records carry only `{x, z}` in the builder; if they
   have gameplay extent, it is a constant in the consumer, not per-map
   data.
7. The string-table declaration of the 08:22 decoded chunk is corrupt
   (the decoder substituted string literals into binding positions), so
   the harvest ran on a repaired copy (table declaration neutralised —
   its values are unused by the code, all uses were inlined). The 04:09
   cross-check, which needed no repair, produced identical output,
   which validates the repair.
