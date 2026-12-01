# Wire capture — a live guest session, observed (2026-12-01)

Static analysis gives the protocol's blueprint. This document records the
protocol **as actually spoken** by a fresh guest session, captured with a
small protocol-level probe (`tools/wire/rtdb-probe.js`) that performs the
same steps the game client performs for every visitor: anonymous sign-in,
then a Realtime Database WebSocket connection. No game server was modified,
no other player's data was read — every listen below targets public boot
paths or the probe's own account node. ID tokens are redacted in the saved
frames (`data/wire/rtdb-frames.jsonl`, local only).

## 1. Anonymous sign-in (REST)

```
POST https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=<public apiKey>
{ "returnSecureToken": true }        (+ Referer of the game origin)
→ 200 { localId: <guest uid>, idToken: <JWT>, expiresIn: "3600" }
```

- The API key enforces **HTTP referrer restrictions**: the same request
  without a `Referer` is refused with `403 "Requests from referer <empty>
  are blocked"`. With the game origin as referrer it succeeds.
- A brand-new uid is issued per sign-up; there is no device binding at this
  step (the FNV-1a device id is a separate, client-side value used for
  `devBans/`).

## 2. RTDB WebSocket handshake

```
wss://neon-escape-a9df5-default-rtdb.asia-southeast1.firebasedatabase.app/.ws?v=5
← {"t":"c","d":{"t":"h","d":{"ts":1796122752928,"v":"5",
     "h":"s-gke-apse1-nssi4-8.asia-southeast1.firebasedatabase.app",
     "s":"<session id>"}}}
→ {"t":"d","d":{"r":1,"a":"auth","b":{"cred":"<idToken>"}}}
← {"t":"d","d":{"r":1,"b":{"s":"ok","d":{"auth":{"provider":"anonymous",
     "user_id":"<guest uid>", …}}}}}
```

The logical host resolves to a **GKE shard** (`s-gke-apse1-nssi4-8…`) —
the RTDB backend for asia-southeast1. Protocol version is 5, matching the
Firebase JS SDK 10.12.2 identified in the static pass.

## 3. Boot listens — and the first empirical rules data point

| Listen | Result | Note |
|---|---|---|
| `news` | `ok`, empty payload | No server-side news override at capture time; the announcements shipped in the client bundle are the live ones. |
| `status` | **`permission_denied`** | A fresh anonymous guest may **not** read `status/`. First direct evidence of the (unshipped) RTDB security rules: they are not guest-open. |
| `users/<own uid>` | `ok`, empty | No save exists until the client first pushes one — consistent with the `pull()` rules reconstructed statically. |

## 4. Static vs. wire — verdict

Everything observable at this layer matches the static reconstruction:
endpoint, protocol version, auth flow, path layout. The one thing static
analysis could never show — **what the rules actually permit** — is now
partially answered: at minimum, `status/` is closed to fresh guests.

Not captured (by design): in-match traffic. Room streams (`rooms/…/s/`,
`snap`, WebRTC) require entering the multiplayer flow; the binary position
format (12 bytes/entity, int16÷400) remains verified only against the code.
