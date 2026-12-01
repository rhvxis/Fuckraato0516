import{
  T as g,V as X,e as y,j as n,o as V,p as m,q as f,r as P,s as e,t as F,u as i,w as J,x as r,y as D
}from'./chunk-MHM54P6O.js';
import{
  F as s,J as d,O as v,T as h,ra as k,sa as c,ta as b,ya as x
}from'./chunk-TNPEA43H.js';
import'./chunk-AMMPKXSL.js';
import'./chunk-BWWREZFF.js';
var a=(N,I=document)=>I.querySelector(N),p=N=>String(N??'').replace(/[&<>"']/g,I=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;','\'':'&#39;'
}[I])),S=N=>{
  if(!N)return'-';
  let I=new Date(N);
  return I.getMonth()+1+'/'+I.getDate()+' '+String(I.getHours()).padStart(2,'0')+':'+String(I.getMinutes()).padStart(2,'0');
},L=N=>N?new Date(N).getTime():null,gt=(N,I)=>{
  let l=Object.values(F).filter(z=>z.n===I.n).length>1;
  return'リボン「'+I.n+'」'+(I.rank?(z=>'（'+(z&&!I.n['includes'](z)?z+' ':'')+'ランキング'+I.rank+'位）')(I.top?I.top['replace']('SEASON ','シーズン'):''):l?'（'+String(I.how||N).slice(0,24)+'）':'');
},K=()=>{
  let N=Object.entries(F).map(([I,l])=>['rib:'+I,gt(I,l)]);
  for(let I of h)N.push(['chr:'+I,'キャラ「'+b[I]+'」']);
  for(let l of v)N.push(['chr:'+l,'キャラ「'+b[l]+'」（アニメ調）']);
  for(let z in x)N.push(['acc:'+z,'アクセ「'+x[z]['n']+'」']);
  for(let u of['miko','ren',...h])for(let T in k[u])T!=='default'&&!k[u][T]['base']&&N.push([u+':'+T,b[u]+'「'+k[u][T]['n']+'」'+(k[u][T]['dev']?'（開発中）':'')]);
  for(let A in c)A!=='none'&&N.push(['pet:'+A,'ペット「'+c[A]['n']+'」']);
  for(let [o,E]of N.entries())N.filter(t=>t[1]===E[1]).length>1&&(N[o]=[E[0],E[1]+('（'+E[0]+'）')]);
  return N;
},ft=N=>'<select id=\"'+N+'\"><option value=\"\">（アイテムなし）</option>'+K().map(([I,l])=>'<option value=\"'+I+'\">'+p(l)+'</option>').join('')+'</select>',lt=N=>'<div class=\"admip\" id=\"'+N+'\"><select><option value=\"\">＋ アイテムを追加（いくつでも）</option>'+K().map(([I,l])=>'<option value=\"'+I+'\">'+p(l)+'</option>').join('')+'</select><div class=\"admipl\"></div></div>';
function ct(N,I){
  let l=N.querySelector('#'+I);
  if(!l)return;
  let z=l.querySelector('select'),A=l.querySelector('.admipl');
  z.onchange=()=>{
    let o=z.value;
    if(z.value='',!o||[...A.children]['some'](t=>t.dataset['v']===o))return;
    let E=K().find(t=>t[0]===o);
    A.insertAdjacentHTML('beforeend','<span class=\"admic\" data-v=\"'+p(o)+'\">'+p(E?E[1]:o)+'<button type=\"button\" aria-label=\"外す\">✕</button></span>');
  },A.onclick=o=>{
    let E=o.target['closest']('button');
    E&&E.parentElement['remove']();
  };
}var dt=(N,I)=>[...N.querySelectorAll('#'+I+' .admic')]['map'](l=>l.dataset['v']);
function Ct(l){
  let o=l.ui,t=l.ops,g0=l.net,g1=[['news','お知らせ'],['op','オープニング'],['gift','プレゼント'],['code','コード'],['all','全プレイヤー'],['player','プレイヤー検索'],['inq','問い合わせ'],['maint','メンテ'],['event','イベント'],['push','通知'],['staff','メンバー'],['log','操作ログ'],['sec','セキュリティ診断']],g2=o.modal('運営メニュー','<div class=\"tabs\" id=\"admt\">'+g1.map(([ge,gF],gi)=>'<button data-t=\"'+ge+'\" class=\"'+(gi?'':'on')+'\">'+gF+'</button>').join('')+'</div><div id=\"admb\"></div><p class=\"note\" id=\"admmsg\"></p>',null,'wide'),g3=(ge,gF)=>{
    a('#admmsg',g2).textContent=ge,l.snd['sfx'](gF?'ok':'ng');
  },g4=async(ge,gF)=>{
    try{
      a('#admmsg',g2).textContent='処理中…';
      let gi=await ge();
      return g3(typeof gF=='function'?gF(gi):gF,true),gi;
    }catch(gJ){
      g3('エラー: '+gJ.message);
    }
  },g5=a('#admb',g2),g6=null,g7=()=>g6||(g6=(o.friendCache?Promise.resolve(o.friendCache):g0.friends()).then(ge=>(ge.friends||[]).filter(gF=>gF.code&&!gF.bot).sort((gF,gi)=>String(gF.name).localeCompare(String(gi.name),'ja'))).catch(ge=>{
    throw g6=null,ge;
  }));
  function g8(ge,gF,gi){
    let gJ=a('#'+ge,g2);
    if(!gJ)return;
    let gw=gi?gJ:gJ.closest('.idrow, .row')||gJ;
    gw.insertAdjacentHTML('afterend','<div class=\"idrow admfr'+(gi?' afin':'')+'\"><span class=\"note\">フレンドから</span><select data-fr=\"'+ge+'\"><option value=\"\">読み込み中…</option></select></div>');
    let gr=gw.nextElementSibling['querySelector']('select');
    g7().then(gC=>{
      gr.isConnected&&(gr.innerHTML='<option value=\"\">'+(gC.length?'フレンドから選ぶ（'+gC.length+'人）':'フレンドがいません')+'</option>'+gC.map(gY=>'<option value=\"'+p(gY.code)+'\">'+p(gY.name||'?')+'（ID '+p(gY.code)+'）</option>').join(''));
    }).catch(()=>{
      gr.isConnected&&(gr.innerHTML='<option value=\"\">フレンドを読み込めませんでした</option>');
    }),gr.onchange=()=>{
      let gC=gr.value;
      gC&&(gJ.value=gC,gr.value='',l.snd['sfx']('tick'),gF&&gF(gC));
    };
  }let g9=ge=>{
    g2.querySelectorAll('#admt button').forEach(gF=>gF.classList['toggle']('on',gF.dataset['t']===ge)),a('#admmsg',g2).textContent='',{
      'news':gL,'op':gg,'gift':gB,'code':gy,'all':gO,'player':gn,'inq':gM,'maint':ga,'event':gf,'push':gm,'staff':gP,'log':gp,'sec':gX
    }[ge]();
  };
  a('#admt',g2).onclick=ge=>{
    let gF=ge.target['closest']('button');
    gF&&g9(gF.dataset['t']);
  };
  function gg(){
    g5.innerHTML=y?'<p class=\"note\">PR動画「ネオンの街を走り出せ」（3分42秒）。起動時のオープニング（イントロ＋ロゴ）とタイトルの背景映像は、シーズン1（12/1）から全員に出ます。それまでは運営アカウントだけです。PR動画の全編はここから再生できます。</p><button class=\"btn b\" id=\"admop\">▶ オープニングを再生</button>':'<p class=\"note\">オープニング動画がありません</p>';
    let ge=a('#admop',g2);
    ge&&(ge.onclick=()=>{
      l.snd['sfx']('ui'),n(l);
    });
  }async function gX(){
    g5.innerHTML='<p class=\"note\">確認中…</p>';
    let ge=[],gF=(gJ,gw,gr)=>ge.push('<div class=\"acst'+(gJ===true?' ok':'')+'\" style=\"'+(gJ===null?'background:#ffd23f22;border-color:#ffd23f88':'')+'\">'+(gJ===true?'✓':gJ===null?'⚠':'✕')+' '+p(gw)+(gr?'<div class=\"note\" style=\"font-weight:400\">'+p(gr)+'</div>':'')+'</div>');
    gF(location.protocol==='https:','HTTPS で配信',location.protocol==='https:'?'':'https:// で開いてください');
    try{
      let gJ=await fetch('/version.json?sec='+Date.now(),{
        'cache':'no-store'
      }),gw=gr=>gJ.headers['get'](gr)||'';
      gF(/frame-ancestors 'none'/['test'](gw('content-security-policy'))&&/script-src/['test'](gw('content-security-policy')),'セキュリティヘッダー（CSP）',gw('content-security-policy')?'':'_headers が反映されていません（Cloudflare Pages の出力先が public か確認）'),gF(/max-age=\d{7,}/['test'](gw('strict-transport-security')),'HSTS（常に HTTPS）'),gF(gw('x-content-type-options')==='nosniff'&&/DENY/i['test'](gw('x-frame-options')),'クリックジャッキング・MIME 対策');
    }catch(gr){
      gF(false,'ヘッダーを確認できませんでした',gr.message);
    }gF(!!g0.appCheck,'App Check（公式サイト以外からのデータベース利用を拒否）',g0.appCheck?'Firebase コンソールの App Check で Realtime Database を「適用」にしているかも確認してください':'config.js に NE_APPCHECK（reCAPTCHA v3 のサイトキー）を設定してください');
    try{
      await g0.D['set'](g0.r('__probe'),1),gF(false,'データベースのルール','書き込めてはいけない場所に書き込めました。ルールを貼り直してください'),g0.D['remove'](g0.r('__probe')).catch(()=>{
      });
    }catch(gC){
      gF(/permission/i['test'](gC.message||gC.code||''),'データベースのルール（不正な書き込みを拒否）',/permission/i['test'](gC.message||'')?'':gC.message);
    }gF(!!g0.owner,'運営オーナー登録',g0.owner?'':'設定 → その他 から登録してください');
    try{
      let gY=await fetch('https://identitytoolkit.googleapis.com/v1/projects?key='+encodeURIComponent(g0.cfg['apiKey']),{
        'referrerPolicy':'no-referrer','cache':'no-store'
      }),gW=await gY.json().catch(()=>({
      }));
      if(gY.ok){
        gF(null,'API キーのウェブサイト制限','リファラーなしでも使えます。Google Cloud → 認証情報 → ブラウザキー →「ウェブサイト」に公開URLと xxx.firebaseapp.com を登録すると、他サイトからの悪用を防げます');
        let gD=gW.authorizedDomains||[];
        gF(!gD.includes('localhost'),'承認済みドメイン',gD.includes('localhost')?'localhost が残っています（開発しないなら削除推奨）。現在: '+gD.join(', '):'現在: '+gD.join(', '));
      }else/REFERRER|referer/i.test(JSON.stringify(gW))?gF(true,'API キーのウェブサイト制限','他のサイトからはこのキーを使えません'):gF(null,'API キーのウェブサイト制限','確認できませんでした（'+gY.status+'）');
    }catch{
      gF(null,'API キーのウェブサイト制限','確認できませんでした（通信エラー）');
    }let gi=await g0.googleClientId().catch(()=>null);
    gF(gi?true:null,'Google連携の設定',gi?'':'config.js に NE_GOOGLE_CLIENT_ID を設定すると iPhone のホーム画面アプリでも Google連携できます'),g5.innerHTML=ge.join('')+'<p class=\"note\">Firebase コンソールでの確認項目: Authentication → 設定 →「メール列挙保護」をオン / 使わないログイン方法は無効 / 2段階認証（Google・GitHub・Cloudflare）。</p><div style=\"text-align:right\"><button class=\"btn b\" id=\"secre\">もう一度診断</button></div>',a('#secre',g2).onclick=gX;
  }async function gL(){
    let ge=null;
    g5.innerHTML='<input type=\"text\" id=\"nt\" maxlength=\"60\" placeholder=\"タイトル\"><textarea id=\"nb\" maxlength=\"4000\" placeholder=\"本文\"></textarea>\n<div class=\"idrow\"><select id=\"nc\" title=\"どのタブに出すか\"><optgroup label=\"アップデート情報タブ\"><option value=\"update\">アップデート</option></optgroup><optgroup label=\"キャンペーンタブ\"><option value=\"camp\">キャンペーン</option><option value=\"event\">イベント</option></optgroup><optgroup label=\"重要・不具合タブ\"><option value=\"info\">お知らせ</option><option value=\"imp\">重要</option><option value=\"bug\">不具合</option><option value=\"maint\">メンテナンス</option></optgroup></select><label class=\"sw2\"><input type=\"checkbox\" id=\"np\"><i></i><span>上に固定</span></label><span class=\"note\">掲載終了</span><input type=\"datetime-local\" id=\"nu\"></div>\n<label class=\"btn b\" style=\"display:inline-flex;margin:.4em 0\">'+i.image+' 画像<input type=\"file\" id=\"nf\" accept=\"image/*\" hidden></label><span class=\"note\" id=\"nfn\"></span>\n<div style=\"display:flex;gap:.5em;justify-content:flex-end\"><button class=\"btn b\" id=\"npv\">プレビュー</button><button class=\"btn g\" id=\"npost\">配信する</button></div>\n<div id=\"nprev\"></div><hr><b>配信中のお知らせ</b><div id=\"nlist\" class=\"note\">読み込み中…</div>';
    let gF=()=>({
      'title':a('#nt',g2).value['trim'](),'body':a('#nb',g2).value['trim'](),'cat':a('#nc',g2).value,'pin':a('#np',g2).checked,'until':L(a('#nu',g2).value),'img':ge
    });
    a('#nf',g2).onchange=async gJ=>{
      let gw=gJ.target['files'][0];
      if(gw)try{
        ge=await g(gw,1280,0.75,390000),a('#nfn',g2).textContent='画像を設定しました';
      }catch(gr){
        a('#nfn',g2).textContent=gr.message;
      }
    },a('#npv',g2).onclick=()=>{
      let gJ=gF();
      a('#nprev',g2).innerHTML='<b>プレビュー（プレイヤーにはこう見えます）</b>'+X([{
        ...gJ,'at':Date.now()
      }]);
    },a('#npost',g2).onclick=async()=>{
      let gJ=a('#npost',g2);
      if(!gJ.dataset['c']){
        a('#npv',g2).click(),gJ.dataset['c']=1,gJ.textContent='この内容で配信する';
        return;
      }await g4(()=>t.postNews(gF()),'✓ 配信しました'),gL();
    };
    let gi=await t.loadNews(true).catch(()=>[]);
    gi.some(gJ=>gJ.img)&&(await t.migrateNewsImgs(gi),gi=await t.loadNews(true).catch(()=>[])),a('#nlist',g2).innerHTML=gi.length?gi.map(gJ=>'<div class=\"row\"><div class=\"gr\"><b>'+p(gJ.title)+'</b> <span class=\"note\">'+S(gJ.at)+'</span></div><button class=\"btn x\" data-del=\"'+gJ.id+'\">削除</button></div>').join(''):'なし',a('#nlist',g2).onclick=async gJ=>{
      let gw=gJ.target['closest']('[data-del]');
      if(gw){
        if(!gw.dataset['c']){
          gw.dataset['c']=1,gw.textContent='本当に削除';
          return;
        }await g4(()=>t.delNews(gw.dataset['del']),'削除しました'),gL();
      }
    };
  }function gB(){
    g5.innerHTML='<div class=\"idrow\"><span>宛先</span><select id=\"gto\"><option value=\"one\">1人（UID / フレンドID）</option><option value=\"all\">全員</option></select><input type=\"text\" id=\"gid\" placeholder=\"UID またはフレンドID（9桁）\" style=\"flex:1\"></div>\n<input type=\"text\" id=\"gtt\" maxlength=\"40\" placeholder=\"件名（例: メンテナンスのお詫び）\"><textarea id=\"gbd\" maxlength=\"500\" placeholder=\"メッセージ（任意）\"></textarea>\n<div class=\"idrow\"><span>'+i.coin+'</span><input type=\"text\" id=\"gco\" inputmode=\"numeric\" placeholder=\"コイン\" style=\"width:7em\"><span>'+i.gem+'</span><input type=\"text\" id=\"gge\" inputmode=\"numeric\" placeholder=\"ダイヤ\" style=\"width:7em\"></div>\n'+lt('git')+'\n<div class=\"idrow\"><span>'+i.tkg+'</span><input type=\"text\" id=\"gtg\" inputmode=\"numeric\" placeholder=\"ガチャチケット\" style=\"width:8em\"><span>'+i.tkd+'</span><input type=\"text\" id=\"gtd\" inputmode=\"numeric\" placeholder=\"ダイヤガチャチケット\" style=\"width:9em\"><span>'+i.tkp+'</span><input type=\"text\" id=\"gtp\" inputmode=\"numeric\" placeholder=\"プレミアムチケット\" style=\"width:9em\"></div>\n<div class=\"idrow\"><span class=\"note\">バトルパスチケット</span><input type=\"text\" id=\"gbt\" inputmode=\"numeric\" placeholder=\"枚数（1枚でバトルパスを1回開放）\" style=\"width:16em\"></div>\n<div class=\"idrow\"><span class=\"note\">受け取り期限（全員向けのみ）</span><input type=\"datetime-local\" id=\"gun\"></div>\n<div style=\"text-align:right\"><button class=\"btn g\" id=\"gsend\">送る</button></div>',ct(g2,'git'),g8('gid',()=>{
      a('#gto',g2).value='one';
    }),a('#gsend',g2).onclick=async()=>{
      let ge=a('#gsend',g2),gF=a('#gto',g2).value,gi='all';
      if(gF==='one'){
        let gJ=a('#gid',g2).value['trim']();
        if(gi=/^\d[\d-]{8,}$/['test'](gJ)?await g0.get('codes/'+gJ.replace(/\D/g,'')):gJ,!gi)return g3('宛先が見つかりません');
      }if(!ge.dataset['c']){
        ge.dataset['c']=1,ge.textContent=gF==='all'?'全員に送る（確認）':'送る（確認）';
        return;
      }await g4(()=>t.gift(gi,{
        't':a('#gtt',g2).value,'body':a('#gbd',g2).value,'coins':a('#gco',g2).value,'gems':a('#gge',g2).value,'tix':{
          'g':a('#gtg',g2).value,'d':a('#gtd',g2).value,'p':a('#gtp',g2).value
        },'items':dt(g2,'git'),'bpt':a('#gbt',g2).value,'until':L(a('#gun',g2).value)
      }),'✓ プレゼントを送りました'),ge.dataset['c']='',ge.textContent='送る';
    };
  }async function gy(){
    g5.innerHTML='<div class=\"idrow\"><input type=\"text\" id=\"scc\" maxlength=\"20\" placeholder=\"コード（空欄で自動生成）\" style=\"flex:1\" autocapitalize=\"characters\"><span>回数</span><input type=\"text\" id=\"scm\" inputmode=\"numeric\" value=\"100\" style=\"width:6em\"></div>\n<div class=\"idrow\"><span>'+i.coin+'</span><input type=\"text\" id=\"sco\" inputmode=\"numeric\" style=\"width:7em\"><span>'+i.gem+'</span><input type=\"text\" id=\"sge\" inputmode=\"numeric\" style=\"width:7em\"></div>\n'+lt('sit')+'\n<div class=\"idrow\"><span class=\"note\">有効期限</span><input type=\"datetime-local\" id=\"sun\"><input type=\"text\" id=\"snt\" placeholder=\"メモ（運営用）\" style=\"flex:1\"></div>\n<div style=\"text-align:right\"><button class=\"btn g\" id=\"smk\">発行する</button></div><hr><b>発行済みのコード</b><div id=\"slist\" class=\"note\">読み込み中…</div>',ct(g2,'sit'),a('#smk',g2).onclick=async()=>{
      await g4(()=>t.makeSecret({
        'code':a('#scc',g2).value,'max':a('#scm',g2).value,'coins':a('#sco',g2).value,'gems':a('#sge',g2).value,'items':dt(g2,'sit'),'until':L(a('#sun',g2).value),'note':a('#snt',g2).value
      }),gF=>'✓ 発行しました: '+gF)&&gy();
    };
    let ge=await t.listSecrets().catch(()=>[]);
    a('#slist',g2).innerHTML=ge.length?ge.map(gF=>'<div class=\"row\"><div class=\"gr\"><b class=\"ox\">'+p(gF.code)+'</b> <span class=\"note\">'+(gF.used||0)+'/'+gF.max+'回 '+(gF.until?'〜'+S(gF.until):'')+' '+p(gF.note||'')+'</span><div class=\"note\">'+(gF.rw?[gF.rw['coins']?'🪙'+gF.rw['coins']:'',gF.rw['gems']?'💎'+gF.rw['gems']:'',...gF.rw['items']||[]]['join'](' '):'')+'</div></div><button class=\"btn x\" data-del=\"'+p(gF.code)+'\">削除</button></div>').join(''):'なし',a('#slist',g2).onclick=async gF=>{
      let gi=gF.target['closest']('[data-del]');
      if(gi){
        if(!gi.dataset['c']){
          gi.dataset['c']=1,gi.textContent='本当に削除';
          return;
        }await g4(()=>t.delSecret(gi.dataset['del']),'削除しました'),gy();
      }
    };
  }async function gO(ge='last'){
    g5.innerHTML='<p class=\"note\">読み込み中…</p>';
    let gF=await g4(()=>t.allPlayers(),gC=>gC.list['length']+'人');
    if(!gF)return;
    let gi=gF.cnt,gJ=[['last','最終ログイン'],['lv','レベル'],['games','試合数'],['wins','勝利数'],['total','累計賞金'],['created','登録日']],gw=gF.list['slice']().sort((gC,gY)=>ge==='last'?Math.max(gY.last,gY.t)-Math.max(gC.last,gC.t):(gY[ge]||0)-(gC[ge]||0)),gr=(gC,gY)=>'<div class=\"acb\" style=\"text-align:center;min-width:6.5em;flex:1\"><b style=\"font-size:1.5em\">'+gC+'</b><div class=\"note\">'+gY+'</div></div>';
    g5.innerHTML='<div style=\"display:flex;gap:.4em;flex-wrap:wrap\">'+gr(gi.human,'人間プレイヤー')+gr(gi.onlineHuman,'今ログイン中')+gr(gi.d1,'24時間以内')+gr(gi.d7,'7日以内')+gr(gi.d30,'30日以内')+gr(gi.played,'1試合以上')+gr(gi.banned,'BAN中')+'</div>\n<p class=\"note\">人間プレイヤー = 運営・テスター以外のアカウント（AIプレイヤーは入りません）。登録 '+gi.all+' アカウント（運営・テスター含む）。ログイン中 = ホームか試合中の端末（1台まで）。戦績は今のシーズンの分です。</p>\n<div class=\"seg\" id=\"aso\">'+gJ.map(([gC,gY])=>'<button data-v=\"'+gC+'\" class=\"'+(gC===ge?'on':'')+'\">'+gY+'</button>').join('')+'</div>\n<div style=\"overflow:auto;max-height:60vh\"><table class=\"atb\"><tr><th>名前</th><th>ID</th><th>Lv</th><th>試合</th><th>勝ち</th><th>逃走/鬼</th><th>脱出</th><th>確保</th><th>タスク</th><th>救出</th><th>累計賞金</th><th>コイン</th><th>ダイヤ</th><th>最終ログイン</th><th>登録</th><th>状態</th></tr>\n'+gw.map(gC=>'<tr data-uid=\"'+gC.uid+'\"><td><b>'+p(gC.name)+'</b>'+(gC.online?' <span style=\"color:#7affb0\">●</span>':'')+'</td><td>'+p(gC.code)+'</td><td>'+s(gC.xp).lv+'</td><td>'+gC.games+'</td><td>'+gC.wins+'</td><td>'+gC.runner+'/'+gC.hunter+'</td><td>'+gC.escapes+'</td><td>'+gC.catches+'</td><td>'+gC.tasks+'</td><td>'+gC.rescues+'</td><td>'+d(gC.total)+'</td><td>'+gC.coins+'</td><td>'+gC.gems+'</td><td>'+S(Math.max(gC.last,gC.t))+'</td><td>'+S(gC.created)+'</td><td>'+[gC.role==='admin'?'運営':gC.role==='tester'?'テスター':'',P(gC.ban)?'BAN':'',P(gC.limit)?'制限':'',gC.link?'連携':'']['filter'](Boolean).join(' ')+'</td></tr>').join('')+'</table></div>',a('#aso',g2).onclick=gC=>{
      let gY=gC.target['closest']('[data-v]');
      gY&&gO(gY.dataset['v']);
    },g5.querySelector('.atb').onclick=gC=>{
      let gY=gC.target['closest']('[data-uid]');
      gY&&gV(gY.dataset['uid']);
    };
  }function gn(){
    g5.innerHTML='<div class=\"row\"><input type=\"text\" id=\"pq\" placeholder=\"フレンドID / 名前 / UID\"><button class=\"btn g\" id=\"pgo\">検索</button></div><div id=\"pres\"></div>';
    let ge=async()=>{
      let gF=await g4(()=>t.search(a('#pq',g2).value),gi=>gi.length+'件');
      gF&&(a('#pres',g2).innerHTML=gF.map(gi=>'<div class=\"row\"><div class=\"gr\"><b>'+p(gi.pub['name']||'?')+'</b> <span class=\"note\">ID '+p(gi.pub['code']||'-')+' '+(gi.role?'［'+gi.role+'］':'')+(gi.ban?'［停止中］':'')+'</span><div class=\"note\">🪙'+(gi.eco['coins']??'-')+' 💎'+(gi.eco['gems']??'-')+' 累計'+d(gi.eco['total']||0)+'</div></div><button class=\"btn b\" data-uid=\"'+gi.uid+'\">詳細</button></div>').join('')||'<p class=\"note\">見つかりません</p>');
    };
    g8('pq',()=>ge()),a('#pgo',g2).onclick=ge,a('#pq',g2).onkeydown=gF=>{
      gF.key==='Enter'&&ge();
    },a('#pres',g2).onclick=gF=>{
      let gi=gF.target['closest']('[data-uid]');
      gi&&gV(gi.dataset['uid']);
    };
  }async function gV(ge){
    let gF=await g4(()=>t.player(ge),'読み込みました');
    if(!gF)return;
    let gi=gF.save||{
    },gJ=gF.u||{
    };
    g5.innerHTML='<button class=\"btn x\" id=\"pback\">‹ 検索に戻る</button>\n<div class=\"acb\"><b>'+p(gF.pub['name']||'?')+'</b> <span class=\"note\">ID '+p(gF.pub['code']||'-')+'</span><div class=\"note\">UID '+p(ge)+'</div>\n<div class=\"note\">作成 '+S(gJ.created)+' / 最終ログイン '+S(gJ.last)+' / 最終保存 '+S(gJ.t)+' / rev '+(gJ.rev||0)+'</div>\n<div class=\"note\">連携: '+p(gJ.acct&&gJ.acct['type']||'なし')+' / 権限: '+p(gF.role||'一般')+' / '+(P(gF.ban)?'BAN中（'+e(gF.ban['until'])+'）: '+p(gF.ban['reason']||''):gF.ban?'BAN期限切れ':'通常')+(P(gF.limit)?' / 一部制限中（'+Object.keys(gF.limit['sc']||{
    }).map(f).join('・')+' / '+e(gF.limit['until'])+'）':'')+'</div>\n<div class=\"note\">Lv'+s(gi.xp||0).lv+' / '+i.coin+(gi.coins??'-')+' / '+i.gem+(gi.gems??'-')+' / 累計 '+d(gi.total||0)+' / 試合 '+(gi.stats?gi.stats['games']:'-')+'（勝ち '+(gi.stats?gi.stats['wins']:'-')+'）</div>\n<div class=\"note\">所持: '+p((gi.owned||[]).join(', '))+'</div></div>\n<div class=\"acb\"><b>回収・付与（直接修正）</b><div class=\"idrow\"><span>'+i.coin+'±</span><input type=\"text\" id=\"dco\" style=\"width:7em\" placeholder=\"-1000\"><span>'+i.gem+'±</span><input type=\"text\" id=\"dge\" style=\"width:7em\" placeholder=\"-100\"><span>回収</span>'+ft('drm')+'</div><input type=\"text\" id=\"dwhy\" placeholder=\"理由（操作ログに残ります）\"><div style=\"text-align:right\"><button class=\"btn\" id=\"dapply\">反映する</button></div></div>\n<div class=\"acb\"><b>復旧（1日1回の自動バックアップから戻す）</b>'+(gF.backups['length']?gF.backups['slice'](0,30).map(gY=>'<div class=\"row\"><div class=\"gr\">'+gY.day['replace'](/(\d{4})(\d\d)(\d\d)/,'$1/$2/$3')+' <span class=\"note\">rev '+gY.rev+' 🪙'+(gY.eco?gY.eco['coins']:'-')+' 💎'+(gY.eco?gY.eco['gems']:'-')+' XP '+(gY.eco?gY.eco['xp']:'-')+((()=>{
      try{
        let gW=JSON.parse(gY.save||'{}');
        return' 試合'+(gW.stats&&gW.stats['games']||0)+' '+(gW.sea?'S'+gW.sea:'');
      }catch{
        return'';
      }
    })())+'</span></div><button class=\"btn b\" data-rs=\"'+gY.day+'\">この時点に戻す</button></div>').join(''):'<p class=\"note\">バックアップはまだありません</p>')+'</div>\n<div class=\"acb\"><b>BAN（ログインできなくする）</b><div class=\"idrow\"><input type=\"text\" id=\"bre\" placeholder=\"理由（本人の画面に表示）\" style=\"flex:1\" value=\"'+p(gF.ban&&gF.ban['reason']||'')+'\"></div>\n<div class=\"idrow\"><span class=\"note\">期間</span><select id=\"bper\"><option value=\"\">無期限</option><option value=\"1\">1時間</option><option value=\"24\">1日</option><option value=\"72\">3日</option><option value=\"168\">7日</option><option value=\"720\">30日</option><option value=\"x\">日時を指定</option></select><input type=\"datetime-local\" id=\"bun\" style=\"display:none\"><label class=\"sw2\"><input type=\"checkbox\" id=\"bdev\"><i></i><span>使った端末もBAN（別アカウントでも遊べない）</span></label></div>\n<div class=\"idrow\"><button class=\"btn x\" id=\"bban\">'+(P(gF.ban)?'BANを解除（端末のBANも解除）':'BANする')+'</button>'+(gF.role!=='admin'?'<button class=\"btn b\" id=\"btst\">'+(gF.role==='tester'?'テスター解除':'テスターにする')+'</button>':'')+'</div></div>\n<div class=\"acb\"><b>利用制限（一部の機能だけ使えなくする）</b><div class=\"note\">ログインはできます。チェックした機能だけ、期間中使えなくなります</div>\n<div class=\"idrow\" style=\"flex-wrap:wrap\">'+m.map(([gY,gW])=>'<label class=\"sw2\"><input type=\"checkbox\" data-lk=\"'+gY+'\" '+(gF.limit&&P(gF.limit)&&gF.limit['sc']&&gF.limit['sc'][gY]?'checked':'')+'><i></i><span>'+p(gW)+'</span></label>').join('')+'</div>\n<div class=\"idrow\"><span class=\"note\">期間</span><select id=\"lper\"><option value=\"24\">1日</option><option value=\"72\">3日</option><option value=\"168\" selected>7日</option><option value=\"720\">30日</option><option value=\"\">無期限</option><option value=\"x\">日時を指定</option></select><input type=\"datetime-local\" id=\"lun\" style=\"display:none\"><input type=\"text\" id=\"lre\" placeholder=\"理由\" style=\"flex:1\" value=\"'+p(gF.limit&&gF.limit['reason']||'')+'\"></div>\n<div class=\"idrow\"><button class=\"btn x\" id=\"lset\">この内容で制限する</button>'+(gF.limit?'<button class=\"btn b\" id=\"loff\">制限を解除</button>':'')+'</div></div>\n<div class=\"acb\"><b>端末</b><div id=\"pdev\" class=\"note\">読み込み中…</div></div>';
    let gw=(gY,gW)=>{
      let gD=a(gY,g2);
      gD&&(gD.onclick=gW);
    },gr=(gY,gW)=>gY.dataset['c']?true:(gY.dataset['c']=1,gY.textContent=gW,false);
    gw('#pback',gn),gw('#dapply',async gY=>{
      gr(gY.target,'本当に反映する')&&(await g4(()=>t.adjust(ge,{
        'coins':a('#dco',g2).value,'gems':a('#dge',g2).value,'remove':[a('#drm',g2).value]['filter'](Boolean),'why':a('#dwhy',g2).value
      }),'✓ 反映しました（本人の端末にも自動で反映されます）'),gV(ge));
    }),g5.querySelectorAll('[data-rs]').forEach(gY=>gY.onclick=async()=>{
      gr(gY,'本当に戻す')&&(await g4(()=>t.restore(ge,gY.dataset['rs']),'✓ 復旧しました'),gV(ge));
    });
    let gC=(gY,gW)=>{
      let gD=a(gY,g2).value;
      return gD==='x'?L(a(gW,g2).value):gD?Date.now()+ +gD*3600000:null;
    };
    a('#bper',g2).onchange=gY=>{
      a('#bun',g2).style['display']=gY.target['value']==='x'?'':'none';
    },a('#lper',g2).onchange=gY=>{
      a('#lun',g2).style['display']=gY.target['value']==='x'?'':'none';
    },gw('#bban',async gY=>{
      let gW=!P(gF.ban);
      if(gW&&a('#bper',g2).value==='x'&&!L(a('#bun',g2).value))return g3('期限の日時を入れてください');
      gr(gY.target,gW?'本当にBANする':'本当に解除する')&&(await g4(()=>t.setBan(ge,gW,a('#bre',g2).value,gW?gC('#bper','#bun'):null,a('#bdev',g2).checked),'✓ 変更しました'),gV(ge));
    }),gw('#lset',async gY=>{
      let gW={
      };
      if(g2.querySelectorAll('[data-lk]').forEach(gD=>{
        gD.checked&&(gW[gD.dataset['lk']]=true);
      }),!Object.keys(gW).length)return g3('制限する機能を選んでください');
      if(a('#lper',g2).value==='x'&&!L(a('#lun',g2).value))return g3('期限の日時を入れてください');
      gr(gY.target,'本当に制限する')&&(await g4(()=>t.setLimit(ge,gW,gC('#lper','#lun'),a('#lre',g2).value),'✓ 制限しました'),gV(ge));
    }),gw('#loff',async gY=>{
      gr(gY.target,'本当に解除する')&&(await g4(()=>t.setLimit(ge,{
      },null,''),'✓ 解除しました'),gV(ge));
    }),t.devices(ge).then(async gY=>{
      let gW=[...new Set(gY.flatMap(gH=>[...gH.same,...gH.like]))],gD={
      };
      await Promise.all(gW.map(async gH=>{
        let gd=await g0.get('pub/'+gH).catch(()=>null);
        gD[gH]=gd?(gd.name||'?')+'（ID '+(gd.code||'-')+'）':gH.slice(0,8);
      }));
      let gs=gH=>gH.map(gd=>'<button class=\"btn b\" data-pl=\"'+gd+'\" style=\"font-size:.8em;padding:.1em .5em\">'+p(gD[gd])+'</button>').join(' ');
      a('#pdev',g2).innerHTML=gY.length?gY.map(gH=>'<div class=\"row\"><div class=\"gr\"><b>'+p(V(gH.ua))+'</b> <span class=\"note\">最終 '+S(gH.t)+' / 端末ID '+p(gH.did['slice'](0,10))+'… '+(gH.banned?'<b style=\"color:#ff6a7a\">［この端末はBAN中］</b>':'')+'</span>\n'+(gH.same['length']?'<div class=\"note\">同じ端末で使われたアカウント: '+gs(gH.same)+'</div>':'')+(gH.like['length']?'<div class=\"note\">似た端末（機種・画面などが同じ。別人の可能性あり）: '+gs(gH.like)+'</div>':'')+'</div><button class=\"btn x\" data-dv=\"'+gH.did+'\" data-on=\"'+(gH.banned?'':1)+'\">'+(gH.banned?'端末BAN解除':'この端末をBAN')+'</button></div>').join(''):'まだ記録がありません（このアップデート以降にログインすると記録されます）',a('#pdev',g2).onclick=async gH=>{
        let gd=gH.target['closest']('button');
        if(gd){
          if(gd.dataset['pl'])return gV(gd.dataset['pl']);
          if(gd.dataset['dv']){
            if(!gr(gd,'本当に実行'))return;
            await g4(()=>t.setDevBan(gd.dataset['dv'],!!gd.dataset['on'],ge,a('#bre',g2).value),'✓ 変更しました'),gV(ge);
          }
        }
      };
    }).catch(gY=>{
      a('#pdev',g2).textContent='読み込めませんでした: '+gY.message;
    }),gw('#btst',async()=>{
      await g4(()=>t.setTester(ge,gF.role!=='tester'),'✓ 変更しました'),gV(ge);
    });
  }async function gM(ge='open'){
    g5.innerHTML='<div class=\"seg\" id=\"iqs\"><button data-v=\"open\" class=\"'+(ge==='open'?'on':'')+'\">未対応</button><button data-v=\"done\" class=\"'+(ge==='done'?'on':'')+'\">対応済み</button></div><div id=\"iql\" class=\"note\">読み込み中…</div>',a('#iqs',g2).onclick=gi=>{
      let gJ=gi.target['closest']('button');
      gJ&&gM(gJ.dataset['v']);
    };
    let gF=await t.inquiries(ge).catch(gi=>(g3(gi.message),[]));
    a('#iql',g2).innerHTML=gF.length?gF.map((gi,gJ)=>'<div class=\"acb\"><div class=\"nwh\"><span class=\"chip\">'+p(gi.cat)+'</span><b>'+p(gi.name)+'</b><span class=\"note\">ID '+p(gi.fid)+' '+S(gi.at)+'</span></div><div class=\"nwb\">'+p(gi.body).replace(/\n/g,'<br>')+'</div>'+[gi.img0,gi.img1]['filter'](Boolean).map(gw=>'<img class=\"nwi\" src=\"'+gw+'\" draggable=\"false\">').join('')+'<div class=\"note\">'+p(gi.dev)+' / '+p(gi.ver||'')+'</div>'+(gi.reply?'<div class=\"reply\">回答: '+p(gi.reply)+'</div>':'')+'<textarea data-r=\"'+gJ+'\" placeholder=\"回答（ギフトボックスに届きます）\"></textarea><div style=\"text-align:right;display:flex;gap:.4em;justify-content:flex-end\"><button class=\"btn b\" data-pl=\"'+p(gi.uid)+'\">プレイヤー詳細</button><button class=\"btn g\" data-rp=\"'+gJ+'\">回答して対応済みにする</button></div></div>').join(''):'<p>ありません</p>',a('#iql',g2).onclick=async gi=>{
      let gJ=gi.target['closest']('button');
      if(gJ){
        if(gJ.dataset['pl'])return gV(gJ.dataset['pl']);
        if(gJ.dataset['rp']){
          let gw=gF[+gJ.dataset['rp']],gr=a('[data-r=\"'+gJ.dataset['rp']+'\"]',g2).value['trim']();
          await g4(()=>t.reply(gw,gr,true),'✓ 回答しました'),gM(ge);
        }
      }
    };
  }async function gm(){
    g5.innerHTML='<p class=\"note\">読み込み中…</p>',await r(),g5.innerHTML=J()?'<p class=\"note\">ゲームを閉じている人にも、端末の通知として届きます（通知の設定で「アップデート情報」を ON にしている人だけ）。送ると取り消せません。</p>\n<input type=\"text\" id=\"pst\" maxlength=\"40\" placeholder=\"タイトル（例: v2.20 アップデート！）\"><textarea id=\"psb\" maxlength=\"120\" placeholder=\"本文（120文字まで。例: パーティとバトルパスを追加しました）\"></textarea>\n<div style=\"display:flex;justify-content:flex-end\"><button class=\"btn g\" id=\"psg\">全員に送信</button></div>':'<p class=\"note\">通知の仕組みはまだ準備中です（Cloudflare に FB_SA を登録すると使えます。docs/PUSH.md）。</p>';
    let ge=a('#psg',g2);
    ge&&(ge.onclick=async()=>{
      let gF=a('#pst',g2).value['trim'](),gi=a('#psb',g2).value['trim']();
      if(!gF)return g3('タイトルを入力してください');
      if(!ge.dataset['c']){
        ge.dataset['c']=1,ge.textContent='本当に送信する';
        return;
      }delete ge.dataset['c'],ge.textContent='全員に送信',await g4(()=>D(g0,gF,gi),gJ=>'✓ 送信しました（'+gJ.users+'人・'+gJ.sent+'台）');
    });
  }function ga(){
    let ge=g0.maint||{
    };
    g5.innerHTML='<div class=\"acst '+(ge.on?'':'ok')+'\">'+(ge.on?i.wrench+' メンテナンス中（'+S(ge.at)+' 開始）':'✓ 通常運営中')+'</div>\n<textarea id=\"mmsg\" maxlength=\"300\" placeholder=\"メンテナンス画面に表示する文\">'+p(ge.msg||'')+'</textarea><div class=\"idrow\"><span class=\"note\">終了予定</span><input type=\"datetime-local\" id=\"mun\"></div>\n<p class=\"note\">開始すると: ホーム画面の人はクラウド保存してタイトルへ戻ります。試合中の人は試合終了後に保存してタイトルへ戻ります。運営アカウントだけはタイトルから入れます（動作確認用）。新しい対戦の作成・参加はデータベースのルールでも拒否されます。</p>\n<div style=\"display:flex;gap:.5em;justify-content:flex-end\"><button class=\"btn g\" id=\"mon\">メンテナンス開始</button><button class=\"btn b\" id=\"moff\">メンテナンス終了</button></div>\n<hr><b>最低バージョン（これ未満の端末は更新しないと対戦できない）</b><div class=\"idrow\"><input type=\"text\" id=\"mv\" inputmode=\"numeric\" style=\"width:10em\" value=\"'+(g0.minVer||'')+'\"><span class=\"note\">このビルドの番号: '+202612010409+'</span><button class=\"btn\" id=\"mvs\">設定</button></div>\n<hr><b>アップデートの出し方（新しいバージョンを公開した時）</b><div class=\"seg\" id=\"updm\"><button data-v=\"force\" class=\"'+(g0.updMode==='force'?'on':'')+'\">強制（更新するまで遊べない）</button><button data-v=\"soft\" class=\"'+(g0.updMode!=='force'?'on':'')+'\">後回しOK（「あとで」を選べる）</button></div><p class=\"note\">公開するたびに選び直せます。切り替えると、すでに開いている端末にもすぐ反映されます。</p>',a('#mon',g2).onclick=async gF=>{
      let gi=gF.target;
      if(!gi.dataset['c']){
        gi.dataset['c']=1,gi.textContent='本当に開始する';
        return;
      }await g4(()=>t.setMaint(true,a('#mmsg',g2).value,L(a('#mun',g2).value)),'✓ メンテナンスを開始しました'),ga();
    },a('#moff',g2).onclick=async()=>{
      await g4(()=>t.setMaint(false,'',null),'✓ メンテナンスを終了しました'),ga();
    },a('#updm',g2).onclick=async gF=>{
      let gi=gF.target['closest']('[data-v]');
      gi&&(await g4(()=>t.setUpdMode(gi.dataset['v']),gi.dataset['v']==='force'?'✓ 強制アップデートにしました':'✓ 後回しできるアップデートにしました'),a('#updm',g2).querySelectorAll('button').forEach(gJ=>gJ.classList['toggle']('on',gJ===gi)));
    },a('#mvs',g2).onclick=async()=>{
      await g4(()=>t.setMinVer(a('#mv',g2).value),'✓ 設定しました');
    };
  }function gf(){
    g5.innerHTML='<div class=\"acst ok\">マップごちゃまぜ（準備中・非公開）</div>\n<p class=\"note\">運営アカウントでは、カスタムマッチ・ひとりで遊ぶのマップ選択に、ほかのモードのマップが「ごちゃまぜ」として並びます（テスト用）。</p>\n<p class=\"note\">ほかのプレイヤーの一覧・オンライン対戦・ルームには出ません。全員への開催は、正式リリース後のイベントのアップデートで有効にします。</p>';
  }async function gP(){
    g5.innerHTML='<p class=\"note\">読み込み中…</p>';
    let ge=await g0.get('admins').catch(()=>({
    }))||{
    },gF=Object.keys(ge),gi=await Promise.all(gF.map(async gw=>({
      'uid':gw,'role':ge[gw],'pub':await g0.get('pub/'+gw).catch(()=>null)||{
      }
    }))),gJ=g0.isOwner;
    g5.innerHTML='<div class=\"acb\"><b>メンバーを追加</b><div class=\"idrow\"><input type=\"text\" id=\"sfid\" placeholder=\"相手のフレンドID（9桁）\" inputmode=\"numeric\" style=\"flex:1\"><select id=\"srole\">'+(gJ?'<option value=\"admin\">運営</option>':'')+'<option value=\"tester\">テスター（デバッグモードのみ）</option></select><button class=\"btn g\" id=\"sadd\">追加</button></div><p class=\"note\">追加された人は、ゲームを開いたままでも自動で反映されます。'+(gJ?'':'運営の追加はオーナーだけができます。')+'</p></div>\n<b>現在のメンバー</b>'+(gi.map(gw=>'<div class=\"row\"><div class=\"gr\"><b>'+p(gw.pub['name']||'?')+'</b> <span class=\"note\">ID '+p(gw.pub['code']||'-')+' ／ '+(gw.uid===g0.owner?'オーナー':gw.role==='admin'?'運営':'テスター')+(gw.uid===g0.uid?'（あなた）':'')+'</span></div>'+(gw.uid!==g0.uid&&gw.uid!==g0.owner&&(gJ||gw.role==='tester')?'<button class=\"btn x\" data-rm=\"'+p(gw.uid)+'\">外す</button>':'')+'</div>').join('')||'<p class=\"note\">なし</p>'),g8('sfid',null,true),a('#sadd',g2).onclick=async()=>{
      let gw=a('#sfid',g2).value['replace'](/\D/g,''),gr=await g0.get('codes/'+gw).catch(()=>null);
      if(!gr)return g3('そのIDのプレイヤーが見つかりません');
      await g4(()=>g0.D['set'](g0.r('admins/'+gr),a('#srole',g2).value).then(()=>t.log('staff-add',{
        'uid':gr,'role':a('#srole',g2).value
      })),'✓ 追加しました'),gP();
    },g5.querySelectorAll('[data-rm]').forEach(gw=>gw.onclick=async()=>{
      if(!gw.dataset['c']){
        gw.dataset['c']=1,gw.textContent='本当に外す';
        return;
      }await g4(()=>g0.D['remove'](g0.r('admins/'+gw.dataset['rm'])).then(()=>t.log('staff-rm',{
        'uid':gw.dataset['rm']
      })),'外しました'),gP();
    });
  }async function gp(){
    g5.innerHTML='<p class=\"note\">読み込み中…</p>';
    let ge=await t.logs().catch(()=>[]);
    g5.innerHTML=ge.length?ge.map(gF=>'<div class=\"row\"><div class=\"gr\"><b>'+p(gF.act)+'</b> <span class=\"note\">'+S(gF.at)+' / '+p(String(gF.by).slice(0,8))+'</span><div class=\"note\">'+p(JSON.stringify(gF.detail||{
    })).slice(0,200)+'</div></div></div>').join(''):'<p>まだ操作はありません</p>';
  }g9('news');
}export{
  Ct as adminPanel
};
