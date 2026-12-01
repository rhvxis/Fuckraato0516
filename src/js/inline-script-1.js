(function(){
  var done=0,show=function(m){
    var t=document.getElementById("lt");
    if(t&&!window.__neBoot)t.textContent=String(m||"").slice(0,140)
  },fix=function(){
    if(window.__neBoot||done)return;
    done=1;
    var n=0;
    try{
      n=+sessionStorage.getItem("ne_rl")||0;
      sessionStorage.setItem("ne_rl",n+1)
    }catch(e){
    }if(n>=3){
      show("読み込めませんでした。アプリを完全に閉じてから開き直してください");
      return
    }show("最新のデータを読み込み直しています…");
    var go=function(){
      location.replace("/?r="+Date.now())
    };
    var p=window.caches?caches.keys().then(function(k){
      return Promise.all(k.filter(function(x){
        return x!=="ne-assets"
      }).map(function(x){
        return caches.delete(x)
      }))
    }):Promise.resolve();
    if(n>=1&&navigator.serviceWorker)p=p.then(function(){
      return navigator.serviceWorker.getRegistrations()
    }).then(function(r){
      return Promise.all(r.map(function(x){
        return x.unregister()
      }))
    });
    p.then(function(){
      setTimeout(go,n?2500:0)
    },go)
  };
  addEventListener("error",function(e){
    if(window.__neBoot)return;
    var t=e.target;
    if(t&&t.tagName==="SCRIPT"){
      fix();
      return
    }show("読み込みエラー: "+(e.message||"")+(e.filename?" @"+e.filename.split("/").pop()+":"+e.lineno:""))
  },true);
  addEventListener("unhandledrejection",function(e){
    if(!window.__neBoot)show("読み込みエラー: "+(e.reason&&e.reason.message||e.reason))
  });
  if("serviceWorker"in navigator)addEventListener("load",function(){
    navigator.serviceWorker.register("/sw.js").catch(function(){
    })
  });
  setTimeout(fix,12000)
})()
