// ▼ Firebase の設定をここに貼り付けてください（Firebaseコンソール → プロジェクトの設定 → マイアプリ → SDKの設定と構成 → 「構成」）
// 未設定のままでもオフライン（CPU戦・一人用）で遊べます。
window.NE_FIREBASE = {
  apiKey: "AIzaSyAjI252iaN3f_6hPoUFFTJK6GSH9lF-S-g",
  authDomain: "neon-escape-a9df5.firebaseapp.com",
  databaseURL: "https://neon-escape-a9df5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "neon-escape-a9df5",
  appId: "1:618261439404:web:cd9736b69808ca9ad09009"
};
// ▼（任意）TURN 中継用 Worker のURL。直接つながらない回線の人も P2P で遊べるようになります（README「TURN」参照）
// 空のままでもOK：その場合、つながらない人は自動で Firebase 経由の中継になります。
window.NE_TURN_URL = "";
// ▼（任意）App Check 用の reCAPTCHA v3 サイトキー。公式サイト以外からデータベースを使えなくします（README「セキュリティ」参照）
window.NE_APPCHECK = "6LcWlR0uAAAAANHgibKr8ud-8iWzEegDb33_y3iS";
// ▼ 効果音・BGM のファイルを audio/ フォルダに入れたら true にしてください（README「効果音・BGM」参照）
window.NE_AUDIO = false;
window.NE_GOOGLE_CLIENT_ID = "618261439404-4tp5gm3uhc2a8r1fqbmmrihurv5h5fob.apps.googleusercontent.com";
