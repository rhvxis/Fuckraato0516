// オフライン対応 & 2回目以降の通信量ほぼゼロ（ゲーム本体はキャッシュから起動）
// 更新はゲーム側が /version.json を確認し、キャッシュを消して再読み込みする
// フォント・ロゴは別キャッシュ（ne-assets）に保存し、更新時も消さない → 仮フォントが表示されない
const C = 'neon-escape-202612010409', A = 'ne-assets', F = ['/', '/manifest.webmanifest', '/icon-192.png', '/apple-touch-icon.png', '/favicon-32.png', "/js/admin-DLZV7EY5.js","/js/chunk-MHM54P6O.js","/js/gachacine-FHCVKXZH.js","/js/chunk-TNPEA43H.js","/js/dive-ZFHLNJKN.js","/js/chunk-AMMPKXSL.js","/js/chunk-BWWREZFF.js"], PRE = ["/fonts/ne.woff2?v=14508139c1","/fonts/sfui.woff2?v=7bf1e1b7e5","/fonts/nk.woff2?v=476489b0f5","/fonts/aux.woff2?v=c284edf70b","/fonts/kk-regular.woff2?v=60198d7b66","/fonts/kk-bold.woff2?v=1083e1ee55","/fonts/kk-black.woff2?v=b9e6843c23","/fonts/sym.woff2?v=4a90b3083d","/fonts/exo2i.woff2?v=d23c2d2340","/logo.webp?v=fc69466809"];
// 音声もファイル名にハッシュが付いていて中身が変わらないので、更新しても消さない場所に保存する（更新のたびに読み直さない）
const HASHED = /\.[0-9a-f]{8}\.(mp3|m4a|ogg|wav|webm)$/;
// Firebase の部品（URL にバージョンが入っていて中身は変わらない）も消さない場所へ。回線が弱くても2回目からはダウンロード不要でログインが早い
const FBJS = ['firebase-app.js', 'firebase-auth.js', 'firebase-database.js', 'firebase-app-check.js'].map(n => 'https://www.gstatic.com/firebasejs/10.12.2/' + n);
const isFb = u => u.host === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/');
const isAsset = u => isFb(u) || u.origin === location.origin && (u.pathname.startsWith('/fonts/') || /\.webp$/.test(u.pathname) || (u.pathname.startsWith('/audio/') && HASHED.test(u.pathname)));
// Cloudflare は /index.html を / へリダイレクトする。リダイレクトを経た応答をそのまま返すと
// Safari が「Response served by service worker has redirections」で開けなくなるので、中身だけの応答に作り直す
const clean = r => r && r.redirected ? r.blob().then(b => new Response(b, {
  status: r.status, statusText: r.statusText, headers: r.headers
})) : r;
// 同じファイルの古いバージョン（?v= が違うもの）を削除
const stem = p => p.replace(/\.[0-9a-f]{8}(\.\w+)$/, '$1');
const prune = async (c, url) => {
  const u = new URL(url, location.origin);
  for (const r of await c.keys()) {
    const k = new URL(r.url);
    if ((k.pathname === u.pathname && k.search !== u.search) || (HASHED.test(u.pathname) && k.pathname !== u.pathname && stem(k.pathname) === stem(u.pathname))) await c.delete(r);
  }
};
self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    caches.open(C).then(c => Promise.all(F.map(async u => {
    try {
      const r = await fetch(new Request(u, {
        cache: 'reload'
      }));
      if (r.ok) await c.put(u, await clean(r));
    } catch (er) {
    }
  }))),
    caches.open(A).then(c => Promise.all(FBJS.map(async p => {
    if (await c.match(p)) return;
    try {
      const r = await fetch(p, {
        mode: 'cors'
      });
      if (r.ok) await c.put(p, r);
    } catch (er) {
    }
  }))),
    caches.open(A).then(c => Promise.all(PRE.map(async p => {
    if (await c.match(p)) return;
    try {
      const r = await fetch(p, {
        cache: 'no-cache'
      });
      if (r.ok) {
        await c.put(p, r);
        await prune(c, p);
      }
    } catch (er) {
    }
  }))),
  ]));
  self.skipWaiting();
});
// 古いバージョンのキャッシュは1つ前の分だけ残す: 更新の瞬間に古いページがまだ古い部品（/js/chunk-*.js）を読んでいる途中でも
// 見つかるように（すぐ消すと、サーバーにも無い古い部品が読めずに起動画面 0% のまま止まっていた）
// 新しい版に入れ替わった時: 開いているページは古い版（前のキャッシュから起動したもの）なので、新しい版で開き直す
//  （起動時に起きる。しばらく起動していなかった人が古い版のままログインして、
//  シーズンの切り替えなどを古いやり方でしてしまわないように。初めて入れた時（前の版が無い）・ゲームの「更新」で開き直した時（キャッシュを消してある）は何もしない
self.addEventListener('activate', e => {
  let upd = false;
  e.waitUntil(caches.keys().then(k => {
    const old = k.filter(x => x !== C && x !== A && x.startsWith('neon-escape-')).sort(), keep = old.slice(-3);
    upd = old.length > 0;
    return Promise.all(k.filter(x => x !== C && x !== A && !keep.includes(x)).map(x => caches.delete(x)));
  })
  .then(() => self.clients.claim()).then(() => upd ? self.clients.matchAll({
    type: 'window'
  }).then(cs => Promise.all(cs.map(stale))) : 0).catch(() => {
  }));
});
// 今の版のページは「ne-swup」に返事をする（更新は自分で確認して、試合中などは後回しにする）。返事が無いのは古い版のページなので開き直す
const stale = c => new Promise(ok => {
  let done = false;
  const fin = v => {
    if (!done) {
      done = true;
      ok(v);
    }
  };
  try {
    const ch = new MessageChannel();
    ch.port1.onmessage = () => fin(true);
    c.postMessage('ne-swup', [ch.port2]);
  } catch (e) {
  }
  setTimeout(() => fin(false), 2000);
}).then(alive => {
  if (!alive) c.navigate(c.url).catch(() => {
  });
});
// 開き直しは待たない（入れ替わりの完了を待って読み込むので、待つと止まってしまう）
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // オープニング動画は保存しない（大きい・途中から読む再生なので、ブラウザに直接任せる）
  if (e.request.method !== 'GET' || u.pathname === '/version.json' || u.pathname.startsWith('/__/') || (u.origin === location.origin && u.pathname.startsWith('/video/')) || (u.origin === location.origin && u.pathname.startsWith('/api/'))) return;
  // フォント・ロゴ: 端末に保存したものを優先（URL にハッシュが付いているので中身は変わらない）
  if (isAsset(u)) {
    e.respondWith(caches.open(A).then(async c => {
      const hit = await c.match(e.request.url);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) {
        await c.put(e.request.url, res.clone());
        prune(c, e.request.url);
      } return res;
    }));
    return;
  }
  // 設定ファイルは常に最新を優先（オフライン時だけキャッシュ）
  if (u.origin === location.origin && u.pathname === '/config.js') {
    e.respondWith(fetch(e.request).then(res => {
      const cp = res.clone();
      caches.open(C).then(c => c.put(e.request, cp));
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  // 利用規約・特定商取引法に基づく表記・プライバシーポリシーは、ゲームではなくそのページを開く
  if (u.origin === location.origin && /^\/(legal|privacy|terms)(\.html)?$/.test(u.pathname)) return;
  // ページ本体（/・/index.html・?pwa=1 など）はすべて / として扱う
  const nav = e.request.mode === 'navigate' || (u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html'));
  const key = nav ? '/' : e.request;
  // ページ本体は「ネット優先」: 古いページが、もう無い古い部品を読みに行って起動画面で止まるのを防ぐ。3.5秒で返事が無い・オフラインの時だけ保存したページ
  if (nav) {
    e.respondWith(caches.match('/').then(hit => {
      const net = fetch('/', {
        cache: 'no-store'
      }).then(async res => {
        if (res.ok) {
          const ok = await clean(res.clone());
          caches.open(C).then(c => c.put('/', ok));
          return clean(res);
        } return hit ? clean(hit) : res;
      });
      if (!hit) return net;
      return Promise.race([net.catch(() => clean(hit)), new Promise(r => setTimeout(() => r(clean(hit)), 3500))]);
    }));
    return;
  }
  e.respondWith(caches.match(key).then(async hit => {
    const net = fetch(nav ? '/' : e.request).then(async res => {
      if (res.ok && (u.origin === location.origin || u.host === 'www.gstatic.com')) {
        const ok = await clean(res.clone());
        caches.open(C).then(c => c.put(key, ok));
      } return clean(res);
    }).catch(() => hit && clean(hit));
    return hit ? clean(hit) : net;
  }));
});
// ---------- ゲームを閉じていても届く通知 ----------
self.addEventListener('push', e => {
  let d = {
  };
  try {
    d = e.data ? e.data.json() : {
    };
  } catch (er) {
    d = {
      b: e.data && e.data.text()
    };
  }
  e.waitUntil(self.registration.showNotification(d.t || 'ネオンエスケープ', {
    body: d.b || '', icon: '/icon-192.png', badge: '/favicon-32.png', tag: d.tag || undefined, renotify: !!d.tag, data: {
      url: d.url || '/'
    }
  }));
});
// 通知をタップ: 開いているゲームがあればそれを前に、なければ開く
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({
    type: 'window', includeUncontrolled: true
  }).then(L => {
    for (const c of L) if ('focus' in c) return c.focus();
    return self.clients.openWindow(u);
  }));
});
