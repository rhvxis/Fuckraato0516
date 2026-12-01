# Neon Escape — Economy / Save-Data Vulnerability Audit (build 1.0.1+202612011211)

Source: decoded game chunk `build-live-2146/chunk-VXXKEJTP.dec.js`
(string-table decoded; bracket-notation property access; hex literals).
Offsets below are character offsets into that file. Analysis only — the
live service was not contacted for this audit. Cross-checked against
`github/docs/rewards-and-requests.md`, `complete-systems.md`,
`admin-surface.md`.

**CONFIRMED-IN-CODE** = the behaviour is directly visible in the client
source. **INFERRED** = follows from the client code plus the previously
measured RTDB rules behaviour, but the deciding logic sits server-side
(RTDB rules / Pages Functions) and was not read.

## Executive summary

The entire soft-currency economy lives in one client-owned JSON blob.
The client writes its whole profile — coins, gems, XP, lifetime prize
total, owned items, gacha pity, battle-pass state, LP, tickets, gift
inbox — to `users/<uid>/save` with a plain RTDB root `update()`, and the
same write also publishes the player's ranking entry. There is no
checksum, HMAC, or server recomputation anywhere in the client. The
only brakes are (a) client-side "ecoWin" gain caps that park excess
gains for ~24 h — computed by the client, from client state, and stored
in the same writable record — and (b) a cloud-conflict guard that only
decides *which* copy of the save wins, never whether the winning copy
is honest. Everything purchasable with real money is, by contrast,
properly server-gated (`/api/pay` + server-owned `wallet/<uid>` and
`ent/<uid>` nodes).

---

## 1. Save write path and economy caps

### 1.1 The write shape — CONFIRMED

`push()` (chunk @~635600–638800) persists with **one root multi-path
update**:

```js
let My = MQ + 1;                                   // cloud rev + 1
Mj = {
  [MY+"save"]: MN,          // MN = JSON.stringify(this.syncable())
  [MY+"rev"]:  My,
  [MY+"t"]:    serverTimestamp(),
  [MY+"eco"]:  Mk,          // Mk = {...this.ecoWin(...), rev: My}
  ["rank/"+uid]: { name, total: Mk.total, ss: seasonKey, ic, ...rb },
  ["backups/"+uid+"/"+key]: { save: MN, eco: Mk, rev: My, t }
};
await D.update(ref("/"), Mj);
```

where `MY = "users/"+uid+"/"`. `syncable()` (@~625100) is the profile
object `EL` minus only the local bookkeeping keys
`$c = ["_rev","_dirty","_force","_bk","_uid","installHide","friendCode","debug"]`
(@612989). Everything else syncs verbatim: `coins`, `gems`, `xp`,
`total`, `owned[]`, `gp` (gacha pity), `bp` (battle pass), `lp`,
`tix`, `bpt`, `gifts[]`, `slb`/`lb` (login-bonus state), mission state,
settings.

A second client write, `pubWrite()` (@624600), `set()`s the public
profile node with the same self-asserted numbers:

```js
D.set(ref("pub/"+uid), { name, code, char, skin,
  total: Math.floor(EL.total||0), lv: levelFrom(EL.xp||0), ... });
```

### 1.2 Cloud-conflict guard — CONFIRMED (client-side only)

Before writing, `push()`/`pull()` (@628472, @~636000) read
`users/<uid>` and adopt the cloud copy instead of pushing when:

- cloud `force` > local `_force` (operator force-push wins), or
- the cloud save is not "mine" (`mine()`: `_uid` mismatch), or
- cloud `rev` is newer **and** the cloud copy shows more progress
  (higher `xp`, `total`, or `stats.games`, same season), or
- the rollback guard fires: cloud `xp` exceeds local `xp` by
  **> 2,000 (0x7d0)** while local `xp` is **< 50 %** of cloud `xp`
  (`console.warn("save: skip shrink")` → adopt cloud).

Otherwise the local copy wins and is written at `rev = cloudRev + 1`.
Every one of these checks runs **in the client, over data the client
fetched itself**. A modified client (or a hand-rolled RTDB client using
the same write shape — already demonstrated feasible by the reference
client in `validation-1211.md`) simply skips the guard and writes
`rev = cloudRev + 1` with arbitrary contents. Nothing in the client
signs the save, and no server component recomputes it from match
history: match results reach the profile only through this same save
write (the `/api/match/result` endpoint gates the *room result layer*,
not the profile — see rewards doc).

There is one partial safety net: if the big root update **fails**, the
client retries with balances clamped to
`cloudEco + {coins: 300,000 (0x493e0), gems: 20,000 (0x4e20), xp: 100,000 (0x186a0), total: 5,000,000 (0x4c4b40)}`
(@~637600). That clamp is also client-side, applies only on the failure
path, and still permits a large fabricated balance.

**What stops arbitrary coins/gems/XP/level/items in a hand-crafted
save? Nothing in the shipped client.** Whether the RTDB rules cap the
`save` string or the `eco`/`rank` children is INFERRED-negative: the
measured rules matrix (guest write tests, `wire-capture-2.md`) showed
`users/<own uid>` writes accepted in exactly this shape, and the game
itself depends on this write succeeding for every honest player.

- **Severity: critical. Exploitability: any signed-in player (free
  guest account suffices) with a modified client or a raw RTDB client;
  gains unlimited coins/gems/XP/items and the top ranking slot (see
  §4). No skill barrier beyond replaying the documented write shape.**

### 1.3 ecoWin caps (Ao / Bi) — CONFIRMED client-side only

Tables @612989:

```js
Bi = { coins:["gc",150000], gems:["gg",10000], xp:["gx",200000], total:["gt",20000000] };  // per-window gain caps
Ao = { coins:30000, gems:2000, xp:50000, total:3000000 };                                    // window-start balance caps
```

`ecoWin()` (@627007) runs **in the client** during `push()`:

- It compares current `EL` balances against the eco counters stored in
  the previous cloud `eco` record (`gc/gg/gx/gt` = gains this window;
  window length 0x5266f88 ms = 24 h).
- Gains above the `Bi` caps are **subtracted from the live profile**
  and parked in `EL._hold`; when the 24 h window rolls, the parked
  amounts are credited back. The player sees the toast
  「今日の獲得上限に達しました。超えた分は24時間後に受け取れます」.
- On a fresh window, balances above the `Ao` caps are likewise trimmed
  into `_hold`.

So the caps **withhold** (defer) excess gains rather than destroying
them — but every input (`EL` balances, `_hold`, the stored eco
counters, `d0` window start) is client state inside the same writable
save/eco records. A crafted write sets the eco counters to zero-gain
and the balances to anything; the honest client on the same account
would then faithfully enforce caps only on *future* gains measured
from the fabricated baseline.

- **Severity: high (as a failed mitigation).** The caps stop an honest
  client from *displaying* runaway gains from a single legit session;
  they are not a server control and do not bind a modified client.

---

## 2. Gacha — CONFIRMED fully local for soft currency

`gachaRoll()` (@910031):

```js
let MB = Math.random() * totalRate;         // rarity pick
...
return dup ? (EL.gems += MY[rarity])        // duplicate → gems, locally
           : (EL.owned.push(id), {...});    // new item → owned, locally
```

Pull handler (@919697–920900):

- Pity is local state: `EL.gp[bannerId]` counter; at `ceil` the roll is
  forced SSR (`gachaRoll(banner, guar, ceil && ceilPu)`); the 10-pull
  SR-or-better guarantee (`g10`) is likewise computed locally.
- Coins/gems banners: balance check then **`EL[cur] -= cost`** locally,
  then roll. Ticket banners: `EL.tix[kind] -= n` locally.
- Paid-coin banners are the exception: `Ce(net,"spend",{item:"pg1"|"pg10", rid})`
  (POST `/api/pay/spend`, ID-token auth) must succeed first and returns
  the authoritative `paid` balance — but **the roll itself still runs
  locally afterwards**, and its outcome persists through the §1 save.

So for coins/gems/tickets the outcome is decided locally end-to-end:
a modified client can force every roll to SSR, set the pity counter,
or skip the deduction entirely — and §1 means it doesn't even need the
gacha: it can write `owned[]` directly.

- **Severity: critical (soft-currency banners) / low (paid banners —
  spend is server-gated, outcome still local but the input currency is
  real and server-counted). Exploitability: any player; gains every
  gacha item and unbounded duplicate-gem income.**

---

## 3. Battle pass — CONFIRMED client-gated, one-way server entitlement

State lives in the save: `zs()` (@923363)
`EL.bp = { s: seasonKey, xp: 0, buy: false, f: [], p: [] }`
(`f`/`p` = claimed free/premium levels). Claim gate `ra()` (@925698):

```js
ra = (bp, track, lv) => claimable(lv) && lv <= levelFrom(bp.xp)
                     && !bp[track].includes(lv) && (track==="f" || bp.buy);
```

Claims (`Go()` claim-all, per-level tap) apply rewards straight into
`EL` (coins/gems/tickets/items) and call `EN()` (save). `bp.xp` itself
is save-resident, so level, ownership and claim history are all
craftable in one write.

Purchase paths (@939716, @927377, @942466):

- **BP ticket**: `EL.bpt -= 1; bp.buy = true` — purely local.
- **Free coins**: `kd(price, cur)` (@927377) deducts from `EL.coins`
  (or the local `paid` mirror when the pay system is off) — purely
  local.
- **Paid coins**: `Ce(net,"spend",{item:"bp", season:"s"+key})` —
  server-gated spend; on success the client sets `bp.buy = true`.
- **Level purchase**: `Ce(net,"spend",{item:"bplv", n, rid})` —
  server-gated; returns the new `paid` balance.

One genuine server touch: `ec()` (@581227) subscribes to
`ent/<uid>` (server-written entitlements, entries with `st==="ok"`),
and the season page forces `bp.buy = true` when
`ent["bp_s"+seasonKey]` exists (@930469). This only ever **grants**
`buy` (recovering a legit paid purchase into a fresh save); nothing
clears `buy` when the entitlement is absent, and the free-coin/ticket
paths never create an entitlement. So the server record is advisory,
not a gate.

- **Severity: high. Exploitability: any player; gains the full premium
  track (50 levels of items/currency) via a crafted save or a local
  `buy` flip — no payment involved. The paid-coin purchase path itself
  is sound (server spend), it just isn't the only way in.**

---

## 4. LP and ranking

### 4.1 Ranking submission — CONFIRMED client-asserted

The leaderboard entry is a side effect of the §1 save write:
`rank/<uid> = { name, total: eco.total, ss: seasonKey, ic, rb? }`,
where `eco.total` is `Math.floor(EL.total)` — the client's own
lifetime prize counter (`eco()` @~628000). `pub/<uid>` mirrors the
same numbers. Current-season ranking is read from this RTDB node;
season prizes are then paid by the server from it (§5.3).

The `rb` (ranked-battle rib) field has a partial cross-check:
`rbPub()` (@624793) publishes `EL.rib` only if it also appears in
`ribSrv`, a server-fetched list (`/api/dr/rib`). The `total` field has
no equivalent check.

A related hygiene routine, `rankPurge` (@~656100), has every client
`update(rank, {otherUid: null, ...})` for entries whose `ss` is not
the current season — i.e. the client is *expected* to delete other
players' stale entries. **INFERRED:** if the rules permit that (the
game depends on it), the same permission likely allows deleting or
rewriting *current* entries of other players; rules not read.

- **Severity: critical for ranking integrity (own total is arbitrary
  via §1; season prizes are real rewards paid against this number —
  §5.3). Exploitability: any player; gains rank #1 and the associated
  season prizes. Cross-user tampering: medium, INFERRED.**

### 4.2 LP (login points) — CONFIRMED local

- Balance `EL.lp` and the day stamp `EL.lpGot` are save fields; the
  daily +1 pt is granted by the local login-bonus flow keyed on
  `EL.lpGot === EA()` (today) (UI @741891/@744123; the season login
  bonus `EL.slb` and daily bonus state are likewise save-resident and
  their rewards are auto-delivered into the local gift box).
- Exchange shop (@981962): `if (EL.lp < cost) reject; EL.lp -= cost;`
  then grant the BGM/item locally. No server call.

- **Severity: medium standalone (LP only buys BGM/items), but it is
  not really standalone: `EL.lp` is arbitrary via §1, so the exchange
  catalogue is free. Exploitability: any player.**

### 4.3 Login bonuses / daily shop freebie — CONFIRMED local

Daily login bonus (7-day cycle, day 7 = 10 gems) and the season
cumulative bonus (day 5 = 50 gems, day 10 = 100 gems) are granted by
client date checks against save-resident state (`EL.lb*`, `EL.slb`,
`EL.lpGot`). The shop's daily free item (@983242) unshifts a local
gift `{rw:{gems:10}, got:true}` and applies it immediately; its
once-per-day gate is a local gift id. All bypassable by editing the
save or the local date state — and all subsumed by §1 anyway.

- **Severity: low (small fixed amounts), CONFIRMED client-gated.**

---

## 5. Invites, gifts/mail, season prizes

### 5.1 Invite rewards — CONFIRMED server-gated (the healthy exception)

`Ih()` (@944123) POSTs `/api/invite/code` and `/api/invite/use {code}`
with the Firebase ID token. The server owns every check — the client
maps server error codes: `late` (after first 24 h), `notfound`,
`self`, `used` (one redemption per account), `full` (inviter cap),
`newer`, `format`, `ban`. The reward (coins 1,000 / gems 50 / gacha
tickets ×10 to both parties) is delivered to the gift box by the
server. No client path grants it.

- **Severity: low / no client-side finding.** Residual risk is
  server-side only (sybil accounts are an account-creation problem,
  mitigated by the 24 h / once-only / inviter-cap rules visible in the
  error taxonomy).

### 5.2 Gifts / mail claims — CONFIRMED mixed; local gifts are forgeable

`watchGifts()` (@817287) copies two server sources into the local
inbox `EL.gifts[]`: per-user `gifts/<uid>` (child-added, `cloud:"one"`)
and a global gifts node (`cloud:"all"`), skipping entries already
`got` or already present locally. `claim()` (@817600):

```js
if (gift.cloud==="one") await D.set(ref("gifts/"+uid+"/"+cid+"/got"), true);
if (gift.cloud==="all") EL.giftAllGot = [...EL.giftAllGot, cid].slice(-200);
Oo(gift.rw);            // apply reward locally
gift.got = true; EN();  // save
```

Findings:

- The reward application `Oo(rw)` trusts the `rw` object **in the local
  save**. A hand-crafted save can contain invented gift entries with
  arbitrary `rw` and no `cloud` flag; `claim()` applies them with no
  server interaction at all. (Subsumed by §1, but notable: even a
  player who never touches their balances can mint currency here.)
- Global ("all") gifts are re-claimable by truncating `EL.giftAllGot`
  in a crafted save — the only record of the claim is local.
- Per-user ("one") gifts are properly anchored: the RTDB `got` flag is
  set server-side-visible and `watchGifts` will not re-import a `got`
  gift. Re-claim requires the §1 save forgery, not just claim replay.

**Secret codes** (`redeem()` @818693): the client reads `secret/<CODE>`
from RTDB (reward table `rw`, `used`, `max`, `until` all in the node),
checks expiry/quota/per-user `redeem/<CODE>/<uid>` locally, then does a
plain root `update()` incrementing `secret/<CODE>/used` and writing
its redemption marker. The check and the increment are **not a
transaction** — **INFERRED:** concurrent redemptions can race past the
`max` quota; and if `secret/` is listable under the measured rules,
unpublished codes are enumerable. The per-user marker does stop simple
repeat claims by the same account through the honest client.

- **Severity: high for fabricated local gifts (via §1); medium for
  the global-gift re-claim and the secret-code race (INFERRED).**

### 5.3 Season prizes — CONFIRMED server-gated payout, poisoned input

`seasonPrize()` (@656253) POSTs `/api/season/prize {key}` and
`/api/season/mine {key}` with the ID token after the season ends; the
server answers `{done}` and delivers the prize (via the gift system).
The client cannot mint a prize — **but** the server's ranking input is
the §4.1 `rank/<uid>.total`, which is client-asserted. The 1211 build
also added a client-side eligibility note ("10+ online matches vs
other players required; CPU/practice don't count") whose enforcement
is server-side and was not verifiable from the client.

- **Severity: high (composition of §1 + §4.1): the payout path is
  sound, the standings it pays on are not.**

---

## 6. Shop and real-money purchases

- **Coin/gem item shop** (@983600): `EL.gems -= price` /
  `EL.coins -= price`, then `EL.owned.push(id)` — purely local, like
  everything else in the soft economy. **Severity: high, subsumed by
  §1/#2.**
- **Real-money packs**: `Ce(net,"checkout",{pack, test})` (@~582500)
  returns a checkout URL and the browser navigates to it; crediting
  lands in the server-owned `wallet/<uid>` node (`paid`, `lots`),
  which `ec()` mirrors into `EL.paid` read-only. `/api/pay/status`
  returns only store config (`on`, `packs`, `open`, `admin`, `age`) —
  no user state. `Ce(net,"age",{band})` handles age declaration. The
  `test` flag corresponds to the admin test checkout
  (「テスト決済（お金は動きません）」); whether the server restricts
  `test:true` to admins is server-side — **INFERRED** sound, flagged
  for server-side review since a test checkout that credits a real
  wallet would be critical.
- **Paid balance spending** (`spend` for pg1/pg10/bp/bplv) is
  server-executed with client-generated `rid` idempotency keys and
  returns the authoritative balance — the one correctly-built flow.
  Note the asymmetry it creates: `EL.paid` in the *save* is ignored
  (the wallet subscription overwrites it), so paid coins are the only
  currency a crafted save cannot mint. **INFERRED:** anything priced
  in *free* coins that `kd()` charges against the local `paid` mirror
  while the pay system is off (@927377) spends a number the wallet
  will later re-assert — a minor accounting wart, not a mint.
- **Ads**: no ad SDK, no ad-reward code, and no `NE_AD`-style hook
  exists in this chunk (0 hits). Nothing to audit.
- **Account deletion** is server-side (`/api/acct/delete`, ID token) —
  not economy-relevant beyond completeness.

---

## Findings table

| # | Item | Gate | Severity | Status |
|---|------|------|----------|--------|
| 1.1 | Arbitrary save (coins/gems/XP/items/level) via `users/<uid>` root update | none | **critical** | CONFIRMED |
| 1.3 | ecoWin Ao/Bi caps (30 k/2 k/50 k/3 M; window gains 150 k/10 k/200 k/20 M, excess parked 24 h) | client only | high (failed mitigation) | CONFIRMED |
| 2 | Gacha rolls + pity + deduction (coins/gems/tickets) | client only | **critical** | CONFIRMED |
| 3 | Battle-pass `buy`, `xp`, claims | client only (ent/ is grant-only) | high | CONFIRMED |
| 4.1 | Ranking `total` self-asserted in save write | none | **critical** | CONFIRMED |
| 4.1b | Cross-user rank deletion via `rankPurge` pattern | rules-dependent | medium | INFERRED |
| 4.2/4.3 | LP balance/exchange, login bonuses, daily free gems | client only | medium/low | CONFIRMED |
| 5.1 | Invite rewards | **server** (`/api/invite`) | low — sound | CONFIRMED |
| 5.2 | Fabricated local gift entries; global-gift re-claim | client only | high / medium | CONFIRMED / INFERRED |
| 5.2b | Secret-code quota race (check-then-update, no transaction) | weak | medium | INFERRED |
| 5.3 | Season prizes paid on poisoned ranking input | server payout, client input | high | CONFIRMED (composition) |
| 6 | Paid packs / wallet / paid spends | **server** (`/api/pay`, `wallet/`, `ent/`) | low — sound | CONFIRMED |
| 6b | `checkout {test:true}` restriction | server | unknown — review | INFERRED |

Root cause of every critical/high above is the same: the profile is a
client-writable document and the server never recomputes it. Fixing
any single row without fixing §1 changes nothing.
