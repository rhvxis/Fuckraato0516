import{
  A as y,B as O,C as V,D as M,J as P,L as F,M as J,U as C,V as Y,W,X as d,Y as v,a as k,aa as G,ba as N,d as I,e as z,f as U,g as u,h as A,i as S,n as E,z as R
}from'./chunk-AMMPKXSL.js';
var It='ne.prev1.save',$0='ne.prev1',La=Date.parse('2026-12-01T00:00:05+09:00'),Pt=((()=>{
  try{
    return sessionStorage.getItem($0)==='1';
  }catch{
    return false;
  }
})());
if(Pt){
  let t=Date,e=0;
  try{
    e=+sessionStorage.getItem($0+'.t')||0;
  }catch{
  }if(!e){
    e=t.now();
    try{
      sessionStorage.setItem($0+'.t',String(e));
    }catch{
    }
  }let a=La-e;
  class o extends t{
    constructor(...j){
      j.length?super(...j):super(t.now()+a);
    }static['now'](){
      return t.now()+a;
    }
  }o.parse=t.parse,o.UTC=t.UTC,globalThis.Date=o,window.NE_PREVIEW=true;
}function a1(j){
  try{
    let g2=JSON.parse(localStorage.getItem(j)||'{}');
    g2.sea='b',g2._prevSim=1,localStorage.setItem(It,JSON.stringify(g2)),sessionStorage.setItem($0,'1'),sessionStorage.removeItem($0+'.t');
  }catch{
    return false;
  }return location.reload(),true;
}function Na(){
  try{
    localStorage.removeItem(It),sessionStorage.removeItem($0),sessionStorage.removeItem($0+'.t');
  }catch{
  }location.reload();
}function o1(){
  if(!Pt||document.getElementById('prevbar'))return;
  let j=document.createElement('div');
  j.id='prevbar',j.innerHTML='<b>プレビュー中</b><span id=\"prevclk\"></span><button id=\"prevx\">終わる</button>',document.body['appendChild'](j),j.querySelector('#prevx').onclick=Na;
  let g2=()=>{
    let g3=new Date();
    j.querySelector('#prevclk').textContent=g3.getMonth()+1+'/'+g3.getDate()+' '+String(g3.getHours()).padStart(2,'0')+':'+String(g3.getMinutes()).padStart(2,'0')+':'+String(g3.getSeconds()).padStart(2,'0');
  };
  g2(),setInterval(g2,1000);
}var Xa='neonEscape.v1',bt=Pt?It:Xa,qt=[{
  'key':'b','n':1,'lbl':'β','name':'シーズンβ','start':new Date('2026-11-18T00:00:00+09:00'),'end':new Date('2026-11-30T23:59:59+09:00'),'label':'11/30 23:59','beta':true
},{
  'key':'1','n':1,'lbl':'1','name':'シーズン1','start':new Date('2026-12-01T00:00:00+09:00'),'end':new Date('2027-01-31T23:59:00+09:00'),'label':'1/31 23:59'
}],Va=(j=Date.now())=>qt.find(g2=>j<=g2.end['getTime']())||qt[qt.length-1],P0=Va(),_0=()=>!!P0.beta,Ne=['opsong','game','game2','game3','map_tokyo','map_town','map_mall','map_park','map_candy','map_pyramid','map_edo','map_gakkou','map_haikou','map_haioffice','map_haibyoin'],c1=j=>!!j&&(w.owned||[]).includes('bgm:'+j),h1=['q','fps','bgm','se','voice','shadow','shake','blink','glow','res','dist','cloud','fx','blob','hud','view','autoQ','autoGpu','vvol','vo2'],_t=()=>({
  'name':'プレイヤー','char':'miko','skin':{
    'miko':'default','ren':'default'
  },'pet':'none','owned':['miko:default','ren:default','pet:none'],'drChars':[],'dr':{
    'on':false,'name':'','at':0
  },'emotes':[],'emoteSet':[],'coins':P0.beta?500:0,'paid':0,'gems':0,'tix':{
    'g':0,'d':0,'p':0
  },'xp':0,'claimedLv':1,'charXp':{
    'miko':0,'ren':0
  },'total':0,'best':0,'stats':{
    'games':0,'wins':0,'runner':0,'runnerWins':0,'hunter':0,'hunterWins':0,'catches':0,'tasks':0,'escapes':0,'rescues':0
  },'day':'','cq':{
  },'gifts':[],'news':0,'friendCode':String(Math.floor(100000000+Math.random()*900000000)),'mode':0,'set':{
    'q':'auto','fps':60,'bgm':0.7,'se':0.8,'sens':1,'inv':false,'voice':true,'shadow':true,'plock':true,'plockV':1,'saver':false,'shake':true,'punchR':true,'compass':true,'blink':true,'glow':'mid','res':'auto','dist':'mid','cloud':true,'fx':'mid','blob':true,'streamer':false,'hud':{
    },'view':'tp','vvol':0.9,'opAll':false,'nUpd':true,'nFr':true,'nInv':true
  },'acc':{
    'head':'none','back':'none'
  },'room':{
    'time':300,'hunters':2,'runners':6,'diff':1
  },'sea':P0.key,'welcomed':false,'play':0,'map':'random','role':'random','tut':{
    'home':false,'game':false
  },'installHide':0,'_rev':0,'_dirty':false
}),Xe=j=>{
  let g2=_t();
  return{
    ...g2,...j,'set':{
      ...g2.set,...j.set
    },'stats':{
      ...g2.stats,...j.stats
    },'room':{
      ...g2.room,...j.room
    },'skin':{
      ...g2.skin,...j.skin
    },'tix':{
      ...g2.tix,...j.tix
    },'charXp':{
      ...g2.charXp,...j.charXp
    },'tut':{
      ...g2.tut,...j.tut
    },'acc':{
      ...g2.acc,...j.acc
    }
  };
},Fa=['bpHist','charXp','seaPlayed','seaTot','name','nameSet','nameAskDay','hudCloud','friendCode','set','tut','social','dr','installHide','frAt','frAtV','botFr','giftAllGot','paid','newsSeen','_force','debug'];
function $a(j,g2){
  !g2||!g2.s||g2.s===P0.key||(j.bpHist={
    ...j.bpHist||{
    }
  },j.bpHist[g2.s]||(j.bpHist[g2.s]={
    'xp':g2.xp||0,'buy':!!g2.buy,'f':(g2.f||[]).slice(),'p':(g2.p||[]).slice()
  }));
}var Ve=2;
function Fe(j){
  if(!j||j.sea===P0.key)return null;
  let g2=_t();
  for(let g3 of Fa)j[g3]!==void 0&&(g2[g3]=j[g3]);
  return g2.sea=P0.key,g2.sfv=Ve,g2.set={
    ...g2.set,...j.set||{
    }
  },$a(g2,j.bp),g2.tix={
    'g':0,'d':0,'p':j.tix&&j.tix['p']||0
  },g2.coins=0,g2.gems=0,g2.ribs=[],g2.rib='',g2.icon='',g2.drChars=[],g2.drSent=[],j.sea&&(g2.seaPlayed=[...new Set([...Array.isArray(j.seaPlayed)?j.seaPlayed:[],j.sea])],g2.seaTot={
    ...j.seaTot||{
    },[j.sea]:Math.floor(j.total||0)
  }),j.dr&&j.dr['on']&&Array.isArray(j.drChars)&&j.drChars['length']&&Ya(g2,j.drChars),j._prevSim&&j.sea==='b'&&(g2.gifts['unshift']({
    'id':'sa-b','t':'シーズンβ 参加記念','body':'シーズンβに参加してくれてありがとうございました！\n記念に、リボン「シーズンβテスター」・背中アクセサリー「βテスターフラッグ」・ログインポイント30ptをプレゼントします。リボンはプロフィール、アクセサリーはロッカーでつけられます。','rw':{
      'rib':'beta','items':['acc:betaflag'],'lp':30
    },'got':false,'at':Date.now()
  }),j.dr&&j.dr['on']&&g2.gifts['unshift']({
    'id':'drrib-1','t':'ドットラッシュ！連携の報酬','body':'ドットラッシュ！と連携してくれてありがとう！\nリボン「ドットラッシャー」をプレゼントします。プロフィールでつけられます。','rw':{
      'rib':'dotrusher'
    },'got':false,'at':Date.now()
  })),g2;
}function i1(j,g2){
  let g3={
    ...j,'sfv':Ve
  },g4=g2&&g2.sea&&g2.sea!==P0.key?Fe(g2):null;
  if(!g4)return g3;
  g3.charXp={
    ...g4.charXp||{
    }
  };
  for(let [g8,g9]of Object.entries(j.charXp||{
  }))g3.charXp[g8]=Math.max(g3.charXp[g8]||0,g9||0);
  g3.bpHist={
    ...g4.bpHist||{
    },...j.bpHist||{
    }
  },g3.seaPlayed=[...new Set([...g4.seaPlayed||[],...Array.isArray(j.seaPlayed)?j.seaPlayed:[]])],g3.seaTot={
    ...g4.seaTot||{
    },...j.seaTot||{
    }
  };
  for(let gg of['nameSet','nameAskDay','hudCloud'])j[gg]===void 0&&g4[gg]!==void 0&&(g3[gg]=g4[gg]);
  g3.tix={
    ...j.tix||{
    },'p':Math.max(j.tix&&j.tix['p']||0,g4.tix&&g4.tix['p']||0)
  };
  let g5=new Set(Array.isArray(g2.ribs)?g2.ribs:[]);
  g3.ribs=(Array.isArray(j.ribs)?j.ribs:[]).filter(gX=>!g5.has(gX)),g3.rib&&!g3.ribs['includes'](g3.rib)&&(g3.rib=''),g2.icon&&j.icon===g2.icon&&(g3.icon='');
  let g6=new Set(Array.isArray(g2.drChars)?g2.drChars:[]);
  g3.drChars=(Array.isArray(j.drChars)?j.drChars:[]).filter(gX=>!g6.has(gX)),g4.drSent&&g4.drSent['length']&&(g3.drSent=[...new Set([...j.drSent||[],...g4.drSent])]);
  let g7=new Set((j.gifts||[]).map(gX=>gX.id));
  return g3.gifts=[...(g4.gifts||[]).filter(gX=>!g7.has(gX.id)),...j.gifts||[]],g3;
}function Ya(j,g2){
  j.drSent=Array.isArray(j.drSent)?j.drSent:[],j.gifts=Array.isArray(j.gifts)?j.gifts:[];
  let g3=[...new Set(g2)]['filter'](g4=>typeof g4=='string'&&!j.drSent['includes'](g4)&&!(j.drChars||[]).includes(g4));
  return g3.length?(j.drSent['push'](...g3),j.gifts['unshift']({
    'id':'dr-'+P0.key+'-'+j.drSent['length'],'t':'ドットラッシュ！連携の報酬','body':'ドットラッシュ！で持っているキャラ '+g3.length+'体（アイコンつき）が届きました。受け取るとロッカーで使えます','rw':{
      'items':g3.map(g4=>'drc:'+g4)
    },'got':false,'at':Date.now()
  }),g3.length):0;
}var $e=false;
function Wa(){
  try{
    let j=JSON.parse(localStorage.getItem(bt));
    if(j){
      let g2=Fe(j);
      return g2&&($e=true,g2._rev=0,g2._dirty=false),Xe(g2||j);
    }
  }catch{
  }return _t();
}var w=Wa();
if($e)try{
  localStorage.setItem(bt,JSON.stringify(w));
}catch{
}var l1=j=>!!(w.tut&&w.tut[j])||w.stats&&w.stats['games']>0||w.play>0,x1=()=>_t().set,xt=null;
function b1(j){
  xt=j;
}function pt(){
  try{
    localStorage.setItem(bt,JSON.stringify(w));
  }catch{
  }xt&&xt();
}function p1(j,g2){
  w=Xe(j);
  try{
    localStorage.setItem(bt,JSON.stringify(w));
  }catch{
  }!g2&&xt&&xt();
}function d1(){
  try{
    localStorage.removeItem(bt),localStorage.removeItem('ne.token'),localStorage.removeItem('ne.uid');
  }catch{
  }location.reload();
}var u1=j=>String(j).replace(/β/g,'<i class=\"bti\">β</i>'),Ga=()=>{
  let j=new Date();
  return j.getFullYear()+'-'+(j.getMonth()+1)+'-'+j.getDate();
},Ka=[{
  'coins':100
},{
  'coins':150
},{
  'gems':3
},{
  'coins':200
},{
  'gems':5
},{
  'coins':300
},{
  'gems':10
}],Ba=j=>j.getFullYear()+'-'+(j.getMonth()+1)+'-'+j.getDate(),m1={
  'b':[{
    'rib':'beta1'
  },{
    'rib':'beta2'
  },{
    'rib':'beta3'
  }],1:[{
    'gems':100,'tix':{
      'p':10
    },'rib':'s1_1'
  },{
    'gems':50,'tix':{
      'p':5
    },'rib':'s1_2'
  },{
    'gems':10,'tix':{
      'p':1
    },'rib':'s1_3'
  },{
    'gems':5,'coins':1000,'rib':'s1_top'
  },{
    'gems':1,'coins':500,'rib':'s1_top'
  }]
},J0={
  'key':'1','name':'シーズン1開始記念ログインボーナス','start':new Date('2026-12-01T00:00:00+09:00'),'end':new Date('2027-01-31T23:59:59+09:00'),'rw':[{
    'coins':300
  },{
    'tix':{
      'g':1
    }
  },{
    'bpxp':300
  },{
    'coins':500
  },{
    'gems':50
  },{
    'tix':{
      'g':2
    }
  },{
    'bpxp':500
  },{
    'tix':{
      'd':1
    }
  },{
    'coins':1000
  },{
    'gems':100
  }]
};
function M1(){
  w.gifts=Array.isArray(w.gifts)?w.gifts:[];
  let j=g3=>w.gifts['some'](g4=>g4&&g4.id===g3),g2=false;
  j('adm-beta')||(w.gifts['unshift']({
    'id':'adm-beta','t':'シーズンβ 参加記念（運営・先行配布）','body':'リボン「シーズンβテスター」と背中アクセサリー「βテスターフラッグ」です','rw':{
      'items':['rib:beta','acc:betaflag']
    },'got':false,'at':Date.now()
  }),g2=true),j('adm-drrib')||(w.gifts['unshift']({
    'id':'adm-drrib','t':'ドットラッシュ！連携の報酬（運営・先行配布）','body':'リボン「ドットラッシャー」です','rw':{
      'items':['rib:dotrusher']
    },'got':false,'at':Date.now()
  }),g2=true),g2&&pt();
}var gt={
  'start':Date.parse('2026-12-01T00:00:00+09:00'),'end':Date.parse('2026-12-07T23:59:59+09:00'),'rw':{
    'coins':5000,'gems':300,'tix':{
      'p':5
    }
  }
},Ua=(j=Date.now())=>j>=J0.start['getTime']()&&j<=J0.end['getTime'](),y1=()=>{
  let j=w.lb||{
  };
  return j.n?(j.n-1)%7+1:1;
};
function k1(){
  let j=Ga();
  if(w.day===j)return false;
  w.day=j,delete w.ch,w.lp=(w.lp||0)+1,w.lpGot=j;
  {
    let g2=new Date();
    g2.setDate(g2.getDate()-1);
    let g3=w.lb&&typeof w.lb=='object'?w.lb:{
    };
    if(g3.last!==j){
      g3.n=g3.last===Ba(g2)?(g3.n||0)+1:1,g3.last=j,w.lb=g3;
      let g4=(g3.n-1)%7+1,g5=Ka[g4-1];
      g5.coins&&(w.coins+=g5.coins),g5.gems&&(w.gems+=g5.gems),w.gifts['unshift']({
        'id':'login-'+j,'t':'ログインボーナス（'+g4+'日目）','rw':g5,'got':true,'at':Date.now()
      }),w.lbShow=j;
    }
  }if(Ua()){
    let g6=w.slb&&w.slb['k']===J0.key?w.slb:w.slb={
      'k':J0.key,'n':0,'last':''
    };
    if(g6.last!==j&&g6.n<J0.rw['length']){
      g6.n++,g6.last=j;
      let g7=J0.rw[g6.n-1];
      Ye(g7),w.gifts['unshift']({
        'id':'slb-'+j,'t':'シーズン1開始記念ログインボーナス（'+g6.n+'日目）','rw':g7,'got':true,'at':Date.now()
      }),w.slbShow=j;
    }
  }w.welcomed||(w.welcomed=true,w.gifts['unshift']({
    'id':'welcome','t':'スタートダッシュ報酬','body':'ネオンエスケープ！へようこそ！スタートダッシュに使ってね','rw':{
      'coins':1000,'gems':50
    },'got':false,'at':Date.now()
  }));
  {
    let g8=Date.now();
    g8>=gt.start&&g8<=gt.end&&!w.early1&&(w.early1=1,w.gifts['unshift']({
      'id':'early1','t':'早期登録キャンペーン','body':'12月7日までに遊んでくれた人へのプレゼントです','rw':gt.rw,'got':false,'at':g8
    }));
  }return Qa(),pt(),true;
}function Qa(){
  let j=0;
  w.gifts=w.gifts['filter'](g2=>!g2.got||j++<40);
}function w1(j){
  Ye(j),pt();
}function Ye(j={
}){
  if(j.coins&&(w.coins+=j.coins),j.gems&&(w.gems+=j.gems),j.lp&&(w.lp=(w.lp||0)+Math.floor(j.lp)),j.tix){
    w.tix=w.tix||{
      'g':0,'d':0,'p':0
    };
    for(let g2 of['g','d','p'])w.tix[g2]=Math.max(0,(w.tix[g2]||0)+(Math.floor(j.tix[g2])||0));
  }j.bpxp&&((!w.bp||w.bp['s']!==P0.key)&&(w.bp={
    's':P0.key,'xp':0,'buy':false,'f':[],'p':[]
  }),w.bp['xp']=Math.min(29900,(w.bp['xp']||0)+Math.floor(j.bpxp)));
}var S1=j=>{
  let g2=1,g3=100;
  for(;
  j>=g3;
  )j-=g3,g2++,g3=100+g2*20;
  return{
    'lv':g2,'cur':j,'need':g3
  };
},v1=30,R1=250,dt=j=>Math.min(100,Math.floor(Math.sqrt(j/60))+1),z1=j=>(j=Math.floor(j),j>=100000000?Math.floor(j/100000000)+'億'+(Math.floor(j/10000)%10000?Math.floor(j/10000)%10000+'万':'')+'円':j>=10000?Math.floor(j/10000)+'万'+(j%10000?String(j%10000).padStart(4,'0'):'')+'円':j+'円'),Ke={
  'on':false
},We={
  'from':Date.parse('2026-12-01T00:00:00+09:00'),'to':Date.parse('2027-01-01T00:00:00+09:00')
},E1=(j=false,g2=Date.now())=>g2<We.to&&(g2>=We.from||j),Ge=j=>parseInt(String(j).slice(1),16),r0=(j,g2)=>{
  let g3=g4=>Math.max(0,Math.min(255,Math.round(g4*g2)));
  return g3(j>>16&255)<<16|g3(j>>8&255)<<8|g3(j&255);
},h0=(j,g2,g3)=>{
  let g4=g5=>Math.round((j>>g5&255)+((g2>>g5&255)-(j>>g5&255))*g3);
  return g4(16)<<16|g4(8)<<8|g4(0);
},T0=2365496,Ja=[['noel','ノエル','電脳ネコの配信者','pc',{
  'hair':'twin','set':'cat','wear':'jacket','bottom':'skirt','legs':'asym','face':'calm','emo':{
    'happy':'gt','sad':'cry','smug':'cat'
  }
},{
  'skin':'#ffdccb','hair':'#c9c2ff','hair2':'#7fe2ff','hair3':'#a98aff','eye':'#8a5cff','eye2':'#c8a8ff','mouth':'#d0566a','top':'#17141f','jacket':'#1b1826','jacket2':'#e9e6f2','trim':'#eeeaf6','acc':'#a45cff','acc2':'#4fe0ff','skirt':'#1c1a26','skirt2':'#2a2638','legs':'#1a1622','shoes':'#7c4dff','shoes2':'#1e1a2a','sole':'#f4f4fa','set':'#16131e'
},{
  'white':['ホワイトノイズ','SSR',{
    'hair':'#f2f0ff','hair3':'#cfd8ff','jacket':'#f4f2fa','jacket2':'#9a86ff','top':'#ecebf5','skirt':'#e6e4ef','skirt2':'#cfcbe0','legs':'#f2f0f8','set':'#f4f2fa','shoes':'#9a86ff'
  }]
}],['lumina','ルミナ','星の歌姫','pc',{
  'hair':'long','set':'tiara','wear':'dress','bottom':'skirt','legs':'thigh','face':'smile','emo':{
    'happy':'star','sad':'teary','smug':'wink'
  }
},{
  'skin':'#ffe0d0','hair':'#ffd2e8','hair2':'#ffffff','hair3':'#ff9ccc','eye':'#ff5aa8','eye2':'#ffd36b','eyeR':'#4ab8ff','mouth':'#e0506a','top':'#ffffff','jacket':'#ffffff','jacket2':'#ff7ac0','trim':'#ffd36b','acc':'#ff6ab8','acc2':'#ffe066','skirt':'#ff8cc8','skirt2':'#ffffff','legs':'#ffffff','shoes':'#ff7ac0','shoes2':'#ffffff','sole':'#ffffff','set':'#ffffff'
},{
  'night':['ミッドナイトステージ','SSR',{
    'hair':'#3a3478','hair2':'#9ad8ff','hair3':'#6a5cd8','jacket':'#1c1a3a','top':'#2a2650','skirt':'#4a3ab8','skirt2':'#9ad8ff','legs':'#1c1a3a','shoes':'#4a3ab8','acc':'#7a6aff','acc2':'#9ad8ff','set':'#1c1a3a','eye':'#4ac8ff'
  }]
}],['kuro','クロ','ダウナーゲーマー','gem',{
  'hair':'bob','set':'phones','wear':'hoodie','bottom':'shorts','legs':'socks','face':'jito','hoodEars':true,'emo':{
    'happy':'soft','sad':'flat','smug':'jito'
  }
},{
  'skin':'#ffdccb','hair':'#2a2a36','hair2':'#4fe0b8','hair3':'#3e3e50','eye':'#3fe0a8','eye2':'#c8fff0','mouth':'#c0505e','top':'#3a3a4a','jacket':'#4a4a5c','jacket2':'#3fe0a8','trim':'#e8ecf2','acc':'#3fe0a8','acc2':'#ff5aa8','skirt':'#22222c','skirt2':'#3a3a48','legs':'#f2f2f6','shoes':'#22222c','shoes2':'#3fe0a8','sole':'#f4f4fa','set':'#22222c'
},{
  'pink':['ピンクグリッチ','SSR',{
    'hair':'#ffd6ea','hair2':'#ff5aa8','hair3':'#ffb0d4','jacket':'#ff8ac0','top':'#fff0f6','jacket2':'#ffffff','acc':'#ff5aa8','eye':'#ff5aa8','set':'#ffffff','shoes2':'#ff5aa8'
  }]
}]],D0={
},mt=[],ce={
};
for(let [t,e,a,o,f,s,r]of Ja){
  let c={
  };
  for(let x in s)c[x]=Ge(s[x]);
  let n='v_'+t;
  D0[n]={
    'id':t,'n':e,'role':a,'how':o,'r':'SSR','look':f,'p':c
  },mt.push(n);
  let h={
    'default':{
      'n':'スタンダード','r':'SSR','p':c
    }
  };
  for(let x in r){
    let [i,l,p]=r[x],b={
      ...c
    };
    for(let m in p)b[m]=Ge(p[m]);
    h[x]={
      'n':i,'r':l,'p':b
    };
  }ce[n]=h;
}var Be=j=>!!D0[j],oe=0.205,fe=0.16,q0=0.8,Ue={
  'head':[0,0.86,0],'armL':[fe,q0,0],'armR':[-fe,q0,0],'legL':[0.09,0.47,0],'legR':[-0.09,0.47,0],'tailL':[0.27,1.2,-0.06],'tailR':[-0.27,1.2,-0.06],'elbL':[oe+0.008,0.67,0],'elbR':[-oe-0.008,0.67,0],'kneeL':[0.09,0.26,0],'kneeR':[-0.09,0.26,0]
},te=(j,g2)=>[j[0]-g2[0],j[1]-g2[1],j[2]-g2[2]],At=(j,g2)=>[j[1]*g2[2]-j[2]*g2[1],j[2]*g2[0]-j[0]*g2[2],j[0]*g2[1]-j[1]*g2[0]],ee=j=>{
  let g2=Math.hypot(j[0],j[1],j[2])||1;
  return[j[0]/g2,j[1]/g2,j[2]/g2];
},qa=j=>j.c[0]<<16|j.c[1]<<8|j.c[2],O0=0.0065,Qe=j=>h0(r0(j,0.32),2758712,0.35);
function he(j,g2){
  if(!O0)return;
  let g3=j.c['slice'](),g4=j.e;
  j.hex(Qe(qa(j)),235),g2(),j.c=g3,j.e=g4;
}function X(j,g2,g3,g4=7,g5=1,g6=1,g7=[0,0,1],g8=true){
  let g9=typeof g8=='number'?g8:0,gg=(gX,gL)=>{
    let gB=g2.length,gy=[],gO=[];
    for(let gm=0;
    gm<gB;
    gm++){
      let gP=g2[Math.max(0,gm-1)],gp=g2[Math.min(gB-1,gm+1)],gF=ee(te(gp,gP)),gi=At(gF,g7);
      Math.hypot(...gi)<0.0001&&(gi=At(gF,[1,0,0])),gi=ee(gi);
      let gJ=At(gi,gF),gw=gL&&gm<g9?-0.004:gX,gr=g3[gm],gC=(Array.isArray(gr)?gr[0]:gr*g5)+gw,gY=(Array.isArray(gr)?gr[1]:gr*g6)+gw;
      for(let gW=0;
      gW<=g4;
      gW++){
        let gD=gW/g4*Math.PI*2,gs=Math.cos(gD),gH=Math.sin(gD);
        gy.push([g2[gm][0]+gi[0]*gs*gC+gJ[0]*gH*gY,g2[gm][1]+gi[1]*gs*gC+gJ[1]*gH*gY,g2[gm][2]+gi[2]*gs*gC+gJ[2]*gH*gY]);
        let gd=ee([gi[0]*gs/gC+gJ[0]*gH/gY,gi[1]*gs/gC+gJ[1]*gH/gY,gi[2]*gs/gC+gJ[2]*gH/gY]);
        gO.push(gL?[-gd[0],-gd[1],-gd[2]]:gd);
      }
    }let gn=j.n;
    for(let gv=0;
    gv<gy.length;
    gv++)j.vert(gy[gv][0],gy[gv][1],gy[gv][2],gO[gv][0],gO[gv][1],gO[gv][2]);
    let gV=At(te(gy[1],gy[0]),te(gy[g4+1],gy[0])),gM=gV[0]*gO[0][0]+gV[1]*gO[0][1]+gV[2]*gO[0][2]>=0!==gL;
    for(let gh=0;
    gh<gB-1;
    gh++)for(let gk=0;
    gk<g4;
    gk++){
      let gc=gn+gh*(g4+1)+gk,gb=gc+g4+1;
      gM!==gL?j.idx['push'](gc,gc+1,gb,gc+1,gb+1,gb):j.idx['push'](gc,gb,gc+1,gc+1,gb,gb+1);
    }
  };
  gg(0,false),g8&&he(j,()=>gg(O0,true));
}function c0(j,g2,g3,g4,g5,g6,g7,g8=14,g9=10,gg=true){
  j.sph(g2,g3,g4,g5,g6,g7,g8,g9),gg&&he(j,()=>j.sph(g2,g3,g4,-(g5+O0),g6+O0,g7+O0,g8,g9));
}var g0=(j,g2,g3,g4)=>Array.from({
  'length':g4
},(g5,g6)=>{
  let g7=g6/(g4-1),g8=1-g7;
  return[g8*g8*j[0]+2*g8*g7*g2[0]+g7*g7*g3[0],g8*g8*j[1]+2*g8*g7*g2[1]+g7*g7*g3[1],g8*g8*j[2]+2*g8*g7*g2[2]+g7*g7*g3[2]];
}),tt=(j,g2,g3,g4=1)=>Array.from({
  'length':j
},(g5,g6)=>g2+(g3-g2)*Math.pow(g6/(j-1),g4));
function A0(j,g2,g3,g4,g5,g6=0.45,g7=7,g8=0.006,g9=[0,0,1],gg=true){
  X(j,g0(g2,g3,g4,g7),tt(g7,g5,g8,1.3),6,1,g6,g9,gg);
}function m0(j,g2,g3,g4,g5,g6,g7,g8){
  for(let g9=0;
  g9<g7;
  g9++){
    let gg=-g5+2*g5*g9/g7,gX=-g5+2*g5*(g9+1)/g7,gL=(gg+gX)/2,gB=g4*Math.sqrt(Math.max(0,1-(gL/g5)**2));
    if(gB<0.0001)continue;
    let [gy,gO]=g8(g9/Math.max(1,g7-1));
    j.hex(gy,gO||0),j.quad([g2-gB,g3-gX,g6],[g2+gB,g3-gX,g6],[g2+gB,g3-gg,g6],[g2-gB,g3-gg,g6],[0,0,1]);
  }
}function S0(j,g2,g3,g4,g5,g6,g7,g8,g9,gg=10,gX=g8){
  for(let gL=0;
  gL<gg;
  gL++){
    let gB=g6+(g7-g6)*gL/gg,gy=g6+(g7-g6)*(gL+1)/gg,gO=g8+(gX-g8)*gL/gg,gn=g8+(gX-g8)*(gL+1)/gg,gV=(gM,gm)=>[g2+Math.cos(gM)*(g4+gm),g3+Math.sin(gM)*(g5+gm),g9];
    j.quad(gV(gB,0),gV(gy,0),gV(gy,gn),gV(gB,gO),[0,0,1]);
  }
}function ut(j,g2,g3,g4,g5){
  j.quad([g2-g5,g3,g4],[g2,g3+g5*0.22,g4],[g2+g5,g3,g4],[g2,g3-g5*0.22,g4],[0,0,1]),j.quad([g2,g3-g5,g4],[g2+g5*0.22,g3,g4],[g2,g3+g5,g4],[g2-g5*0.22,g3,g4],[0,0,1]);
}function Tt(j,g2,g3,g4,g5,g6=0.012){
  for(let g7=0;
  g7<5;
  g7++){
    let g8=g7/5*Math.PI*2,g9=(gg,gX,gL)=>[g2+Math.sin(gg)*gX,g3+Math.cos(gg)*gX,g4+gL];
    for(let gg of[-1,1])j.tri(g9(g8,g5,0),g9(g8+gg*0.63,g5*0.42,0),[g2,g3,g4+g6],[0,0,1]),j.tri(g9(g8,g5,0),g9(g8+gg*0.63,g5*0.42,0),[g2,g3,g4-g6],[0,0,-1]);
  }
}function Je(j,g2,g3,g4,g5,g6,g7){
  j.hex(g6);
  for(let g8 of[-1,1])X(j,[[g2,g3,g4],[g2+g8*g5*0.5,g3+g5*0.22,g4+0.004],[g2+g8*g5,g3+g5*0.05,g4]],[0.006,g5*0.32,0.01],8,1,0.35,[0,0,1]),X(j,[[g2,g3-0.004,g4],[g2+g8*g5*0.35,g3-g5*0.55,g4+0.006],[g2+g8*g5*0.5,g3-g5*0.85,g4+0.002]],[g5*0.14,g5*0.16,0.006],6,1,0.3,[0,0,1]);
  j.hex(g7??r0(g6,0.85)),c0(j,g2,g3,g4+0.004,g5*0.16,g5*0.16,g5*0.12,8,6);
}function qe(j,g2,g3,g4){
  for(let g5=0;
  g5<g2.length;
  g5++)j.tri(g2[g5],g2[(g5+1)%g2.length],g3);
  g4&&j.quad(g2[0],g2[1],g2[2],g2[3],g4);
}var H=1.11,se=0.25,ne=0.24,re=0.226,ge=[[0,H,-0.005,se,ne,re],[0,H-0.13,0.05,0.12,0.085,0.13]],j0=(j,g2)=>{
  let g3=0.05;
  for(let [g4,g5,g6,g7,g8,g9]of ge){
    let gg=1-((j-g4)/g7)**2-((g2-g5)/g8)**2;
    gg>0&&(g3=Math.max(g3,g6+g9*Math.sqrt(gg)));
  }return g3+0.002;
};
function ga(j,g2,g3,g4){
  let g5=j.f,g6=j.u8;
  for(let g7=g2;
  g7<j.n;
  g7++){
    let g8=g7*6,g9=g8*4,gg=[g5[g8],g5[g8+1],g5[g8+2]],gX=(gg[0]-g3[0])*g4[0]+(gg[1]-g3[1])*g4[1]+(gg[2]-g3[2])*g4[2],gL=gg[0]-gX*g4[0],gB=gg[1]-gX*g4[1],gy=j0(gL,gB)-0.002,gO=gL/(se*se),gn=(gB-H)/(ne*ne),gV=(gy+0.005)/(re*re),gM=Math.hypot(gO,gn,gV)||1;
    gO/=gM,gn/=gM,gV/=gM;
    let gm=0.0035+Math.max(0,gX);
    g5[g8]=gL+gO*gm,g5[g8+1]=gB+gn*gm,g5[g8+2]=gy+gV*gm,g6[g9+12]=gO*127&255,g6[g9+13]=gn*127&255,g6[g9+14]=gV*127&255;
  }
}function to(j,g2,g3,g4){
  let g5=g4==='happy'?'happy':g4==='sad'?'sad':g4==='smug'?'smug':g3.face,g6=H-0.05,g7=g4?(g3.emo||{
  })[g4]||{
    'happy':'arc','sad':'teary','smug':'jito'
  }[g4]:'',g8=(gL,gB,gy,gO,gn,gV)=>{
    let gM=gy-gL,gm=gO-gB,gP=Math.hypot(gM,gm)||1,gp=-gm/gP*gn/2,gF=gM/gP*gn/2;
    j.quad([gL+gp,gB+gF,gV],[gy+gp,gO+gF,gV],[gy-gp,gO-gF,gV],[gL-gp,gB-gF,gV],[0,0,1]);
  };
  for(let gL of[-1,1]){
    let gB=gL*0.102,gy=j0(gB,g6)+0.003,gO=gL>0&&g2.eyeR?g2.eyeR:g2.eye,gn=g2.eye2,gV=j.n;
    j.push().tr(gB,g6,gy).rotY(gL*0.42);
    let gM=j.mat,gm=[gM[6],gM[7],gM[8]],gP=[gM[9],gM[10],gM[11]],gp=g7==='arc'||g7==='gt'||g7==='soft'||g7==='cry'||g7==='flat'||g7==='cat'||g7==='wink'&&gL>0;
    if(g7==='arc'||g7==='wink'&&gL>0)j.hex(T0),S0(j,0,-0.026,0.054,0.05,0.22,Math.PI-0.22,0.016,0.004,14);
    else{
      if(g7==='gt'||g7==='cry'){
        j.hex(T0);
        let gC=-gL*0.026,gY=gL*0.04;
        g8(gY,0.034,gC,0,0.017,0.004),g8(gC,0,gY,-0.034,0.017,0.004),g7==='cry'&&(j.hex(10476799,160),X(j,[[gL*0.012,-0.02,0.01],[gL*0.03,-0.07,0.016],[gL*0.034,-0.13,0.01]],[0.012,0.016,0.006],6,1,0.5,[0,0,1],false));
      }else g7==='soft'||g7==='cat'?(j.hex(T0),S0(j,0,g7==='cat'?0.012:0.03,0.052,g7==='cat'?0.022:0.042,Math.PI+0.3,Math.PI*2-0.3,0.015,0.004,14),g7==='cat'&&g8(-gL*0.05,0.012,-gL*0.062,0.026,0.012,0.004)):g7==='flat'?(j.hex(T0),g8(-gL*0.048,0.006,gL*0.05,-0.008,0.015,0.004),gL>0&&(j.hex(10476799,140),m0(j,gL*0.07,0.07,0.012,0.02,0.006,4,()=>[10476799,140]))):g7==='star'&&(j.hex(h0(r0(gO,0.45),T0,0.3),60),ut(j,0,-0.004,0.003,0.075),j.hex(gO,160),ut(j,0,-0.004,0.004,0.06),j.hex(h0(gO,16777215,0.6),230),ut(j,0,-0.004,0.005,0.03),j.hex(h0(gn,16777215,0.2),230),ut(j,gL*0.042,0.048,0.004,0.02));
    }if(!(gp||g7==='star')){
      m0(j,0,-0.002,0.058,0.074,0,10,()=>[16777215,60]),m0(j,gL*0.003,-0.008,0.058*0.9,0.074*0.94,0.001,12,gD=>[h0(r0(gO,0.3),T0,0.3),30]),m0(j,gL*0.003,-0.01,0.058*0.8,0.074*0.86,0.0018,12,gD=>[gD<0.5?h0(r0(gO,0.42),gO,gD*2):h0(gO,h0(gO,gn,0.75),(gD-0.5)*2),50+gD*110]),m0(j,gL*0.003,-0.044,0.058*0.55,0.016,0.0024,4,()=>[h0(gn,16777215,0.45),200]),m0(j,gL*0.003,0,0.019,0.034,0.0028,8,()=>[h0(T0,gO,0.25),20]),j.hex(16777215,255),ut(j,-gL*0.018,0.026,0.0036,0.026),m0(j,-gL*0.018,0.026,0.008,0.008,0.0037,3,()=>[16777215,255]),m0(j,gL*0.021,-0.026,0.008,0.009,0.0036,3,()=>[16777215,255]);
      let gW=g7==='jito'?0.46:g7==='wink'?0.18:g5==='jito'?0.36:0;
      gW&&m0(j,0,0.074*(1-gW*0.5),0.058+0.006,0.074*gW*0.56,0.0042,3,()=>[g2.skin,0]),j.hex(T0),S0(j,0,0.074-0.074*gW*1.05-0.006,0.058+0.002,0.014+0.006*(1-gW),0.06,Math.PI-0.1,0.013,0.0045,14,0.021),j.push().tr(gL*(0.058+0.01),0.074-0.022-0.074*gW*0.8,0.0045).rotZ(gL*-0.55),j.box(gL*0.01,0,0,0.026,0.011,0.002),j.pop(),j.hex(r0(g2.skin,0.72)),S0(j,0,0.074-0.074*gW*1.05+0.006,0.058*0.86,0.012,0.3,Math.PI-0.35,0.0035,0.004,8),j.hex(h0(T0,g2.skin,0.35)),S0(j,0,-0.004,0.058*0.86,0.074*0.97,Math.PI*1.3,Math.PI*1.7,0.0045,0.003,6),g7==='teary'&&(m0(j,gL*0.03,-0.086,0.009,0.016,0.005,3,()=>[12577023,200]),j.hex(16777215,255),m0(j,-gL*0.006,-0.03,0.03,0.006,0.0038,2,()=>[16777215,220]));
    }j.hex(r0(g2.hair,0.55));
    let gF=g5==='sad'?0.098:0.106,gi=g5==='sad'?-0.32:g5==='smug'?0.2:0.05;
    j.push().tr(-gL*0.002,gF,0.003).rotZ(gL*gi),S0(j,0,-0.022,0.042,0.02,0.55,Math.PI-0.45,0.0065,0,8,0.004),j.pop(),j.pop(),ga(j,gV,gP,gm);
    let gJ=H-0.118,gw=gL*0.142,gr=j0(gw,gJ)+0.002;
    j.push().tr(gw,gJ,gr).rotY(gL*0.55),m0(j,0,0,0.036,0.017,0,4,()=>[h0(g2.skin,16743066,0.5),25]),j.hex(h0(g2.skin,16734842,0.75),40);
    for(let gD=-1;
    gD<=1;
    gD++)j.push().tr(gD*0.012,0,0.001).rotZ(-0.9),j.box(0,0,0,0.003,0.016,0.001),j.pop();
    j.pop();
  }j.hex(r0(g2.skin,0.8)),j.box(0.004,H-0.105,j0(0,H-0.105)+0.001,0.007,0.005,0.003);
  let g9=g2.mouth,gg=H-0.155,gX=j0(0,gg)+0.003;
  if(j.push().tr(0,gg,gX),g5==='happy'||g5==='smile')m0(j,0,0,g5==='happy'?0.028:0.02,g5==='happy'?0.02:0.014,0,5,gs=>[gs>0.55?16747168:r0(g9,0.6),0]),j.hex(r0(g9,0.5)),S0(j,0,0.002,g5==='happy'?0.028:0.02,0.004,Math.PI*0.05,Math.PI*0.95,0.003,0.001,6);
  else{
    if(g5==='sad')j.hex(g9),S0(j,0,-0.012,0.016,0.01,Math.PI*0.2,Math.PI*0.8,0.005,0,5);
    else{
      if(g5==='smug')j.hex(g9),j.push().tr(0.008,0.008,0).rotZ(0.25),S0(j,0,0.01,0.02,0.012,Math.PI*1.1,Math.PI*1.85,0.005,0,6),j.pop();
      else{
        j.hex(g9);
        for(let gs of[-1,1])S0(j,gs*0.009,0.01,0.009,0.007,Math.PI*1.05,Math.PI*1.95,0.004,0,4);
      }
    }
  }j.pop();
}function eo(j,g2,g3,g4){
  j.bone=1,j.hex(g2.skin),ge.forEach(([g5,g6,g7,g8,g9,gg],gX)=>c0(j,g5,g6,g7,g8,g9,gg,gX?16:24,gX?10:18)),j.hex(r0(g2.skin,0.96)),X(j,[[0,0.8,-0.005],[0,0.95,-0.005]],[0.044,0.042],10),to(j,g2,g3,g4);
}function ao(j,g2,g3){
  let g4=g2.hair,g5=g2.hair2,g6=g2.hair3,g7=h0(g4,16777215,0.35),g8=r0(g4,0.86);
  j.bone=1,j.hex(g4),c0(j,0,H+0.035,-0.035,0.268,0.262,0.256,24,18);
  for(let gX=0;
  gX<11;
  gX++){
    let gL=Math.PI*(0.08+gX*0.084),gB=Math.cos(gL)*0.27,gy=-Math.sin(gL)*0.25-0.03;
    j.hex(gX%2?g4:g8),A0(j,[gB*0.4,H+0.24,gy*0.4],[gB*1.05,H+0.08,gy*1.1],[gB*1,H-0.16,gy*1.05],0.085,0.45,8,0.03,[-gy,0,gB]);
  }(g3.hair==='bob'?[-0.2,-0.13,-0.065,0,0.065,0.13,0.2]:[-0.215,-0.155,-0.095,-0.033,0.033,0.095,0.155,0.215]).forEach((gO,gn)=>{
    let gV=Math.abs(gO),gM=H+0.058-gV*0.42+gn%2*0.012,gm=j0(gO*0.9,H+0.17)+0.02,gP=j0(gO,gM+0.02)+0.03,gp=Math.sign(gO||1)*(0.015+gV*0.1);
    j.hex(gn%3===1?g8:g4),A0(j,[gO*0.7,H+0.25,0.08],[gO*0.95,H+0.17,gm+0.022],[gO+gp*0.4,gM,gP],0.056-gV*0.05,0.38,7,0.01,[0,1,0]);
  });
  for(let gO of[-1,1]){
    let gn=g3.hair==='bob'?0.84:0.74;
    j.hex(g4),A0(j,[gO*0.215,H+0.12,0.08],[gO*0.272,H-0.06,0.11],[gO*0.235,gn,0.12],0.054,0.45,9,0.01,[1,0,0]),j.hex(g6),A0(j,[gO*0.185,H+0.06,0.13],[gO*0.23,H-0.08,0.16],[gO*0.2,gn+0.1,0.15],0.032,0.45,7,0.006,[1,0,0]);
  }if(g3.hair==='bob'){
    for(let gV=0;
    gV<9;
    gV++){
      let gM=Math.PI*(0.15+gV*0.0875),gm=Math.cos(gM)*0.25,gP=-Math.sin(gM)*0.22-0.02;
      j.hex(gV%2?g4:g8),A0(j,[gm*0.8,H+0.1,gP*0.8],[gm*1.1,H-0.08,gP*1.12],[gm*1.25,H-0.2,gP*1.2],0.07,0.5,7,0.01,[-gP,0,gm]);
    }j.hex(g5,120),A0(j,[-0.24,H-0.02,-0.08],[-0.28,H-0.12,-0.1],[-0.3,H-0.2,-0.12],0.025,0.5,6,0.004,[0,0,1],false);
    return;
  }let g9=g3.hair==='long'?11:9,gg=g3.hair==='long'?0.36:0.48;
  for(let gp=0;
  gp<g9;
  gp++){
    let gF=gp/(g9-1)-0.5,gi=gF*0.46,gJ=Math.sin(gp*2.3)*0.03,gw=gg+Math.abs(gF)*0.12+gp%3*0.03;
    j.hex(gp%4===3?g6:gp%2?g4:g8),A0(j,[gi*0.8,H+0.05,-0.2],[gi*1.25+gJ,0.82,-0.29-Math.abs(gF)*0.02],[gi*1.4-gJ,gw,-0.22],0.075,0.42,10,0.012,[0,0,1]);
  }j.hex(g5,140);
  for(let gr of[-1,1])A0(j,[gr*0.15,H-0.05,-0.23],[gr*0.24,0.8,-0.3],[gr*0.27,gg+0.1,-0.24],0.025,0.4,8,0.004,[0,0,1],false);
  if(g3.hair==='twin'){
    for(let [gC,gY]of[[6,1],[7,-1]]){
      j.bone=gC;
      let gW=gY*0.255,gD=H+0.13,gs=-0.07;
      for(let gH=0;
      gH<4;
      gH++){
        let gd=(gH-1.5)*0.03,gv=gH===1||gH===2?0.07:0.05;
        j.hex(gH===3?g6:gH===0?g8:g4),X(j,g0([gW,gD,gs+gd],[gY*0.45,H-0.05,-0.1+gd],[gY*(0.37+gH*0.012),0.36+gH*0.03,-0.08+gd*1.5],11),tt(11,gv*1.25,0.012,1.2),8,1,0.62,[0,0,1]);
      }j.hex(g5,150),X(j,g0([gW,gD-0.02,gs+0.03],[gY*0.42,H-0.08,-0.06],[gY*0.36,0.42,-0.04],10),tt(10,0.022,0.004),5,1,0.6,[0,0,1],false),j.hex(g2.set),c0(j,gW,gD,gs,0.045,0.045,0.045,10,8),j.hex(g2.acc,200),j.cyl(gW+gY*0.03,gD-0.012,gs,0.028,0.028,0.024,10,3),j.hex(g2.acc);
      for(let gh of[-0.6,0.5])A0(j,[gW,gD-0.02,gs-0.02],[gW+gY*0.02,gD-0.1,gs-0.05+gh*0.03],[gW+gY*0.03,gD-0.2,gs-0.06+gh*0.05],0.022,0.25,5,0.012,[1,0,0]);
    }j.bone=1;
  }else{
    for(let gk of[-1,1])j.hex(g4),X(j,g0([gk*0.24,H-0.02,0],[gk*0.33,0.84,0.06],[gk*0.27,0.5,0.1],12).map((gc,gb)=>[gc[0]+Math.sin(gb*1.1)*0.018*gk,gc[1],gc[2]+Math.cos(gb*1.1)*0.012]),tt(12,0.06,0.012,1.2),8,1,0.55,[1,0,0]),j.hex(g6),A0(j,[gk*0.22,H-0.06,0.03],[gk*0.27,0.84,0.09],[gk*0.23,0.6,0.12],0.035,0.5,8,0.006,[1,0,0]);
  }
}function oo(j,g2,g3){
  j.bone=1;
  let g4=g3.set,g5=g2.acc,g6=g2.acc2,g7=g2.set;
  if(g4==='tiara'){
    j.hex(15265014,30);
    for(let g8=0;
    g8<=12;
    g8++){
      let g9=Math.PI*(0.12+g8*0.0633),gg=Math.cos(g9)*0.235,gX=H+0.2+Math.sin(g9)*0.07-0.03,gL=0.06+Math.sin(g9)*0.12;
      j.push().tr(gg,gX,gL).rotZ(g9-Math.PI/2),j.cbox(0,0,0,0.04,0.016,0.016,0.006),j.pop();
    }for(let gB=0;
    gB<5;
    gB++){
      let gy=Math.PI*(0.25+gB*0.125),gO=Math.cos(gy)*0.235,gn=H+0.2+Math.sin(gy)*0.07-0.02,gV=0.06+Math.sin(gy)*0.12,gM=gB===2?0.09:0.055;
      j.hex(15265014,30),X(j,[[gO,gn,gV],[gO,gn+gM,gV]],[0.008,0.006],5),j.hex(g6,160),c0(j,gO,gn+gM+0.008,gV,0.012,0.012,0.012,6,4,false);
    }j.hex(g6,160),Tt(j,0,H+0.33,0.06+0.12,0.05,0.016),j.hex(g5,200),c0(j,0,H+0.245,0.06+0.125,0.022,0.028,0.012,8,6,false),j.hex(g6,160),Tt(j,0.24,H+0.08,0.12,0.035);
    for(let gm of[-1,1])j.hex(g6,160),c0(j,gm*0.25,H-0.07,0.02,0.012,0.012,0.012,6,4,false),j.hex(g5,200),j.box(gm*0.25,H-0.1,0.02,0.016,0.016,0.008);
    return;
  }j.hex(g7);
  for(let gP=0;
  gP<=14;
  gP++){
    let gp=Math.PI*(gP/14),gF=Math.cos(gp)*0.285,gi=H+0.02+Math.sin(gp)*0.285;
    j.push().tr(gF,gi,-0.02).rotZ(gp-Math.PI/2),j.cbox(0,0,0,0.065,0.03,0.06,0.012),j.pop();
  }for(let gJ of[-1,1]){
    let gw=g4==='phones'?1.3:1;
    j.push().tr(gJ*0.272,H,-0.01).rotZ(Math.PI/2),j.hex(g7),j.cyl(0,-0.03*gw,0,0.075*gw,0.075*gw,0.06*gw,16,3),he(j,()=>j.cyl(0,-0.03*gw-O0,0,-(0.075*gw+O0),-(0.075*gw+O0),0.06*gw+O0*2,16,3)),j.hex(g5,230),j.cyl(0,-0.034*gw,0,0.058*gw,0.058*gw,0.004,16,3),j.hex(g7),j.cyl(0,-0.038*gw,0,0.042*gw,0.042*gw,0.006,16,3),j.pop(),j.push().tr(gJ*(0.272+0.036*gw),H,-0.01),j.hex(g6,255),j.box(0,0,0,0.004,0.05*gw,0.012),j.pop();
  }if(g4==='cat')for(let gr of[-1,1]){
    let gC=gr*0.17,gY=H+0.215,gW=-0.03,gD=[gC+gr*0.06,gY+0.17,gW-0.02];
    j.hex(g7),qe(j,[[gC-0.07,gY,gW+0.05],[gC+0.07,gY,gW+0.05],[gC+0.07,gY,gW-0.06],[gC-0.07,gY,gW-0.06]],gD),j.hex(g5,220),j.tri([gC-0.045,gY+0.02,gW+0.052],[gC+0.045,gY+0.02,gW+0.052],[gD[0]-gr*0.01,gD[1]-0.04,gD[2]+0.035]);
  }if(g4==='phones'&&(j.hex(g6,220),j.push().tr(-0.3,H-0.05,0.06).rotY(-0.5),X(j,g0([0,0,0],[0.02,-0.08,0.06],[0.08,-0.1,0.12],6),tt(6,0.008,0.008),5),c0(j,0.08,-0.1,0.12,0.014,0.014,0.014,6,4),j.pop()),g3.hair!=='bob'){
    j.hex(g2.set),j.push().tr(-0.15,H+0.13,j0(-0.15,H+0.13)+0.05).rotY(-0.5);
    for(let gs of[0.78,-0.78])j.push().rotZ(gs),j.cbox(0,0,0,0.075,0.016,0.012,0.005),j.pop();
    j.pop();
  }
}function fo(j,g2,g3){
  for(let [g4,g5]of[[4,1],[5,-1]]){
    let g6=g5*0.088,g7=g3.legs==='thigh'||g3.legs==='asym'&&g5<0,g8=g3.legs==='socks';
    j.bone=g4,j.hex(g2.skin),X(j,[[g6,0.52,0],[g6,0.4,0.004],[g6,0.26,0.006]],[0.068,0.064,0.053],12),g7?(j.hex(g2.legs),X(j,[[g6,0.38,0.004],[g6,0.26,0.006]],[0.066,0.055],12,1,1,[0,0,1],false),j.hex(g2.acc,160),X(j,[[g6,0.387,0.004],[g6,0.372,0.004]],[0.068,0.067],12,1,1,[0,0,1],false),g3.wear==='dress'&&(j.hex(g2.acc),Je(j,g6+g5*0.02,0.4,0.068,0.04,g2.acc,g2.acc2))):g3.legs==='asym'&&(j.hex(g2.set),X(j,[[g6,0.425,0.004],[g6,0.405,0.004]],[0.069,0.069],12,1,1,[0,0,1],false),j.hex(g2.trim),j.box(g6+g5*0.02,0.415,0.068,0.02,0.026,0.006),j.hex(g2.set),j.box(g6+g5*0.025,0.47,0.06,0.012,0.09,0.006)),j.bone=g4+6,j.hex(g7?g2.legs:g2.skin),X(j,[[g6,0.29,0.006],[g6,0.2,0.008],[g6,0.1,0]],[0.054,0.05,0.04],12),c0(j,g6,0.262,0.008,0.053,0.042,0.053,10,6,false),g8&&(j.hex(g2.legs),X(j,[[g6,0.21,0.008],[g6,0.09,0]],[0.052,0.044],12),j.hex(g2.acc,200),X(j,[[g6,0.21,0.008],[g6,0.195,0.008]],[0.053,0.053],12,1,1,[0,0,1],false)),j.hex(g2.sole),j.cbox(g6,0.026,0.028,0.13,0.052,0.255,0.022),j.hex(r0(g2.sole,0.75)),j.box(g6,0.006,0.028,0.132,0.012,0.256),j.hex(g2.shoes),j.cbox(g6,0.08,0.018,0.118,0.07,0.215,0.03),c0(j,g6,0.075,0.105,0.058,0.045,0.05,10,6),j.hex(g2.shoes2),X(j,[[g6,0.06,-0.012],[g6,0.17,-0.008]],[0.062,0.058],12),j.hex(g2.shoes),X(j,[[g6,0.16,-0.008],[g6,0.185,-0.008]],[0.06,0.06],12,1,1,[0,0,1],false),j.hex(g2.trim);
    for(let g9=0;
    g9<3;
    g9++)j.box(g6,0.105+g9*0.022,0.06-g9*0.012,0.07,0.008,0.012);
    j.hex(g2.acc2,220),j.box(g6+g5*0.06,0.08,0.02,0.004,0.022,0.1),j.hex(g2.trim),j.box(g6,0.135,0.058,0.05,0.04,0.006),j.hex(g2.acc,220),j.tri([g6-0.014,0.125,0.062],[g6+0.014,0.125,0.062],[g6,0.148,0.062],[0,0,1]);
  }
}function Et(j,g2,g3,g4,g5,g6,g7,g8=0.86,g9=0,gg=null){
  for(let gX=0;
  gX<g7;
  gX++){
    let gL=gX/g7*Math.PI*2,gB=(gX+1)/g7*Math.PI*2;
    if(g9&&(Math.abs(Math.atan2(Math.sin(gL+0.001),Math.cos(gL+0.001)))<g9||Math.abs(Math.atan2(Math.sin(gB-0.001),Math.cos(gB-0.001)))<g9))continue;
    let gy=gX%2?1:0.93,gO=(gV,gM,gm)=>[Math.sin(gV)*gM,gm,Math.cos(gV)*gM*g8];
    j.hex(r0(g6,0.5)),j.quad(gO(gL,g4,g2),gO(gB,g4,g2),gO(gB,g5*(gX%2?1:0.93),g3),gO(gL,g5*gy,g3)),j.hex(gX%2?g6:r0(g6,0.86)),j.quad(gO(gL,g5*gy,g3),gO(gB,g5*(gX%2?1:0.93),g3),gO(gB,g4,g2),gO(gL,g4,g2)),j.hex(Qe(g6),235);
    let gn=0.008;
    if(j.quad(gO(gL,g5*gy+gn,g3-gn),gO(gB,g5*(gX%2?1:0.93)+gn,g3-gn),gO(gB,g5*(gX%2?1:0.93)+gn,g3+0.006),gO(gL,g5*gy+gn,g3+0.006)),gg){
      j.hex(gg[0],gg[1]);
      let gV=g3+0.026,gM=gm=>(g4+(g5-g4)*0.86)*gm+0.003;
      j.quad(gO(gL,g5*gy+0.003,g3+0.006),gO(gB,g5*(gX%2?1:0.93)+0.003,g3+0.006),gO(gB,gM(gX%2?1:0.93),gV),gO(gL,gM(gy),gV));
    }
  }
}function so(j,g2,g3){
  if(j.bone=0,j.hex(g2.skin),X(j,[[0,0.52,0],[0,0.6,0],[0,0.68,0]],[0.112,0.108,0.115],14,1,1,[0,0,1],false),j.hex(r0(g2.skin,0.8)),j.box(0,0.6,0.108,0.008,0.014,0.004),g3.bottom==='shorts'){
    j.hex(g2.skirt),j.cbox(0,0.48,0,0.3,0.12,0.2,0.05);
    for(let g4 of[-1,1])j.bone=g4>0?4:5,j.hex(g2.skirt),X(j,[[g4*0.088,0.5,0],[g4*0.09,0.39,0.004]],[0.074,0.078],12),j.hex(g2.skirt2),X(j,[[g4*0.09,0.402,0.004],[g4*0.09,0.385,0.004]],[0.08,0.08],12,1,1,[0,0,1],false),j.hex(g2.acc,200),j.box(g4*0.155,0.44,0.02,0.006,0.05,0.03);
    j.bone=0,j.hex(g2.set),X(j,[[-0.088,0.36,0.004],[-0.088,0.345,0.004]],[0.06,0.06],12);
  }else{
    if(g3.wear==='dress'){
      j.hex(g2.skirt2),Et(j,0.6,0.35,0.15,0.28,g2.skirt2,28,0.88,0,[h0(g2.skirt2,g2.acc,0.35),40]),Et(j,0.6,0.33,0.16,0.315,g2.skirt,22,0.92,0.42,[g2.acc2,140]);
      for(let g5 of[-1,1]){
        let g6=g5*0.44,g7=Math.sin(g6)*0.3,g8=Math.cos(g6)*0.3*0.92;
        j.hex(g2.acc2,160),Tt(j,g7,0.36,g8+0.012,0.03,0.01),j.hex(g2.acc,200),c0(j,g7,0.36,g8+0.016,0.012,0.012,0.008,6,4,false);
      }j.hex(h0(g2.skirt,16777215,0.5),60);
      for(let g9=0;
      g9<6;
      g9++){
        let gg=Math.PI*(0.55+g9*0.18),gX=0.4+g9%2*0.05;
        j.push().tr(Math.sin(gg)*0.29,gX,Math.cos(gg)*0.268).rotY(gg),S0(j,0,0,0.03,0.02,0,Math.PI*1.5,0.004,0.003,8),j.pop();
      }
    }else Et(j,0.56,0.355,0.14,0.235,g2.acc,20,0.86,0,[h0(g2.acc,16777215,0.5),60]),Et(j,0.56,0.37,0.15,0.25,g2.skirt,24,0.86,0,[g2.skirt2,30]);
  }j.hex(g2.trim),X(j,[[0,0.535,0],[0,0.57,0]],[0.158,0.155],20),j.hex(g2.set);
  for(let gL=0;
  gL<10;
  gL++){
    let gB=gL/10*Math.PI*2;
    j.box(Math.sin(gB)*0.159,0.552,Math.cos(gB)*0.158,0.012,0.012,0.012);
  }if(j.hex(g2.set),j.cbox(0,0.552,0.157,0.05,0.04,0.012,0.006),j.hex(g2.acc,200),j.box(0,0.552,0.164,0.024,0.014,0.004),g3.wear==='jacket'){
    for(let [gy,gO,gn]of[[0.13,1,0.24],[-0.11,-1,0.2],[0.07,1,0.16]])j.hex(g2.acc,90),j.push().tr(gy,0.54,0.12).rotY(gO*0.4),j.box(0,-gn/2,0,0.032,gn,0.006),j.hex(g2.acc2,255),j.box(0,-gn+0.02,0.004,0.012,0.012,0.004),j.hex(g2.trim),j.box(0,-0.02,0.004,0.036,0.012,0.006),j.pop();
  }
}var ta=[0.72,0.775,0.808,0.834,0.852],ea=[[0.138,0.108],[0.16,0.106],[0.17,0.094],[0.142,0.077],[0.07,0.05]];
function ae(j,g2,g3,g4=0,g5=true){
  X(j,[[0,g2,0],...ta.map(g6=>[0,g6,-0.004])],[g3,...ea]['map'](([g6,g7])=>[g6+g4,g7+g4]),20,1,1,[0,0,1],g5);
}function no(j,g2,g3){
  j.bone=0;
  let g4=g2.jacket,g5=g2.jacket2;
  if(j.hex(g2.set),X(j,[[0,0.83,-0.005],[0,0.86,-0.005]],[0.048,0.048],12),j.hex(g2.acc,220),j.box(0,0.845,0.048,0.014,0.014,0.004),g3.wear==='hoodie'){
    if(j.hex(g4),X(j,[[0,0.5,0],[0,0.6,0],...ta.map(g7=>[0,g7,-0.004])],[[0.17,0.13],[0.175,0.14],...ea.map(([g7,g8],g9)=>[g7+(g9<3?0.02:0.014),g8+0.028])],20),j.hex(r0(g4,0.85)),j.cbox(0,0.58,0.135,0.19,0.08,0.03,0.014),j.hex(g5,200),j.box(0,0.62,0.152,0.17,0.006,0.004),j.box(0,0.7,0.142,0.006,0.14,0.004),j.hex(g4),c0(j,0,0.86,-0.13,0.17,0.09,0.09,14,8),g3.hoodEars){
      for(let g7 of[-1,1])j.hex(g4),qe(j,[[g7*0.06,0.92,-0.17],[g7*0.15,0.9,-0.17],[g7*0.15,0.9,-0.1],[g7*0.06,0.92,-0.1]],[g7*0.13,0.99,-0.15]);
    }j.hex(g2.trim);
    for(let g8 of[-1,1])X(j,g0([g8*0.045,0.82,0.11],[g8*0.05,0.75,0.15],[g8*0.048,0.69,0.145],5),tt(5,0.006,0.006),5),j.hex(g5,160),j.cyl(g8*0.048,0.665,0.145,0.009,0.009,0.025,6,3),j.hex(g2.trim);
    j.hex(g5,220),j.push().tr(0.085,0.72,0.14),j.box(0,0,0,0.045,0.045,0.004),j.pop();
    return;
  }if(g3.wear==='dress'){
    j.hex(g4),ae(j,0.62,[0.125,0.1]),j.hex(g5),X(j,[[0,0.825,-0.004],[0,0.842,-0.004]],[[0.16,0.082],[0.12,0.068]],20,1,1,[0,0,1],false),j.hex(g2.skirt);
    for(let g9 of[-1,1])j.push().tr(g9*0.06,0.7,0.112).rotZ(g9*0.25),j.box(0,0,0,0.018,0.16,0.006),j.pop();
    Je(j,0,0.775,0.112,0.065,g2.acc,g2.acc2),j.hex(g2.acc2,160),Tt(j,0,0.83,0.06,0.02,0.006);
    return;
  }j.hex(g2.top),ae(j,0.655,[0.118,0.095],0,false),j.hex(g2.acc,180),X(j,[[0,0.655,0],[0,0.668,0]],[[0.12,0.097],[0.124,0.1]],16,1,1,[0,0,1],false);
  let g6=0.69;
  j.hex(g4),ae(j,g6,[0.15,0.115],0.01),j.hex(r0(g4,0.55)),X(j,[[0,g6-0.004,0],[0,g6+0.004,0]],[[0.15,0.115],[0.155,0.12]],20,1,1,[0,0,1],false),j.hex(g2.top),j.push().tr(0,0,0.122),j.quad([-0.05,g6,0],[0.05,g6,0],[0.03,0.8,0],[-0.03,0.8,0],[0,0,1]),j.pop(),j.hex(g2.acc2,230),j.push().tr(0,0.725,0.124),j.tri([-0.022,0.018,0],[0.022,0.018,0],[0,-0.02,0],[0,0,1]),j.hex(g2.top),j.tri([-0.011,0.011,0.001],[0.011,0.011,0.001],[0,-0.007,0.001],[0,0,1]),j.pop();
  for(let gg of[-1,1]){
    j.hex(g5),j.push().tr(gg*0.045,0.75,0.124).rotZ(gg*0.2),j.cbox(0,0,0,0.022,0.13,0.01,0.004),j.pop(),j.hex(g2.acc,200),j.push().tr(gg*0.15,0.73,0.075).rotY(gg*0.75);
    for(let [gX,gL]of[[0.02,0.05],[-0.02,0.035]])j.box(0,gX,0,gL,0.005,0.004);
    j.pop();
  }j.hex(g5),c0(j,0,0.865,-0.1,0.16,0.06,0.09,14,8),j.hex(g4),c0(j,0,0.878,-0.115,0.14,0.055,0.075,14,8,false),j.hex(g2.acc2,230),j.push().tr(0,0.77,-0.113),j.tri([-0.05,0.035,0],[0.05,0.035,0],[0,-0.04,0],[0,0,-1]),j.pop(),j.hex(g2.trim);
  for(let gB of[-1,1])j.box(gB*0.1,g6+0.016,0.116,0.045,0.016,0.01),j.hex(g2.set),j.box(gB*0.118,g6+0.016,0.122,0.01,0.01,0.004),j.hex(g2.trim);
}function ro(j,g2,g3){
  let g4=g3.wear==='hoodie',g5=g3.wear==='dress',g6=g4?1.06:1,g7=g5?g2.skin:g2.jacket;
  for(let [g8,g9]of[[2,1],[3,-1]]){
    let gg=g9*oe,gX=g9*fe,gL=gg+g9*0.008;
    j.bone=g8,j.hex(g5?g2.jacket2:g7),c0(j,gX,q0-0.004,0,0.048*g6,0.046*g6,0.048*g6,14,10,false),g5?(j.hex(g2.skin),X(j,[[gX,q0-0.01,0],[gg-g9*0.004,0.76,0],[gg+g9*0.006,0.71,0],[gL,0.66,0]],[0.038,0.042,0.044,0.042],12,1,1,[0,0,1],1),j.hex(g2.jacket2),X(j,[[gX,q0-0.002,0],[gg-g9*0.01,0.788,0],[gg+g9*0.004,0.764,0],[gg+g9*0.006,0.742,0]],[0.048,0.062,0.064,0.052],14,1,1,[0,0,1],1),j.hex(g2.acc,160),X(j,[[gg+g9*0.006,0.752,0],[gg+g9*0.006,0.738,0]],[0.055,0.052],14,1,1,[0,0,1],false)):(j.hex(g7),X(j,[[gX,q0-0.005,0],[gg-g9*0.004,0.765,0],[gg+g9*0.005,0.72,0],[gL,0.66,0]],[0.046*g6,0.056*g6,0.064*g6,0.07*g6],14,1,1,[0,0,1],1),g4||(j.hex(g2.trim),X(j,[[gg+g9*0.006,0.735,0],[gg+g9*0.006,0.712,0]],[0.067,0.069],14,1,1,[0,0,1],false),j.hex(g2.set),j.box(gg+g9*0.066,0.723,0.024,0.012,0.018,0.018))),j.hex(g7),c0(j,gL,0.67,0,g5?0.042:0.07*g6,g5?0.042:0.07*g6,g5?0.042:0.07*g6,12,8,false),j.bone=g8+6,g5?(j.hex(g2.skin),X(j,[[gL,0.68,0],[gL,0.55,0]],[0.042,0.038],10),j.hex(g2.jacket2),X(j,[[gL,0.6,0],[gL,0.55,0]],[0.044,0.041],10),j.hex(g2.acc,160),X(j,[[gL,0.6,0],[gL,0.588,0]],[0.046,0.046],10,1,1,[0,0,1],false)):(j.hex(g7),X(j,[[gL,0.68,0],[gg+g9*0.01,0.6,0],[gL,0.545,0]],[0.071*g6,0.082*g6,0.086*g6],12,1,1,[0,0,1],1),j.hex(g4?g2.jacket2:g2.trim),X(j,[[gL,0.575,0],[gL,0.55,0]],[0.088*g6,0.088*g6],12,1,1,[0,0,1],false),j.hex(g2.acc,200),j.push().tr(gg+g9*0.075*g6,0.62,0.02).rotZ(g9*0.05),j.box(0,0,0,0.004,0.06,0.03),j.pop(),j.hex(r0(g7,0.5)),j.cyl(gL,0.535,0,0.066*g6,0.066*g6,0.012,12,1));
    let gB=gg+g9*0.006,gy=g5?g2.jacket2:g2.skin;
    j.hex(gy),X(j,[[gB,0.56,0.003],[gB,0.525,0.004]],[0.032,0.034],10,1,1,[0,0,1],false),c0(j,gB,0.497,0.006,0.037,0.047,0.033,12,8),c0(j,gB-g9*0.026,0.512,0.026,0.014,0.022,0.014,8,6);
  }
}function aa(j,g2,g3=''){
  let g4=D0[j],g5=g2||g4.p,g6=g4.look,g7=new k(65536);
  return fo(g7,g5,g6),so(g7,g5,g6),no(g7,g5,g6),ro(g7,g5,g6),eo(g7,g5,g6,g3),ao(g7,g5,g6),oo(g7,g5,g6),g7.bone=0,g7;
}var co=j=>parseInt(String(j).slice(1),16),ho=[['neo','ネオ','サイバー捜査官',4,'最初から',{
  'hairStyle':'spiky','hair':'#2b3170','eye':'#3fd6ff','top':'#262a40','collar':'#36f2ff','sleeve':'#262a40','belt':'#3a3f5c','bottom':'#2d3150','legs':'#2d3150','shoes':'#15161f','pants':true,'acc':['visor'],'acc1':'#36f2ff'
}],['lulu','ルル','バーチャルアイドル',4,'最初から',{
  'hairStyle':'twin','hair':'#ff8acb','eye':'#4a9dff','top':'#ffffff','collar':'#ff5fa8','sleeve':'#ffd1ea','belt':'#ff5fa8','bottom':'#ff9ccf','legs':'#ffffff','shoes':'#ff5fa8','acc':['starClip'],'acc1':'#ffe14d'
}],['garud','ガルド','見習い騎士',3,'最初から',{
  'hairStyle':'short','hair':'#8a5a34','eye':'#3a6acc','top':'#b9c3d6','collar':'#e0b84a','sleeve':'#8e98b0','belt':'#6a4a2a','bottom':'#4a5a8a','legs':'#8e98b0','shoes':'#5a3a24','pants':true,'acc':['headband'],'acc1':'#c4303a','armor':true
}],['zero','ゼロ','戦闘用アンドロイド',5,'ステージ2',{
  'hairStyle':'bob','hair':'#e6ebf5','eye':'#ff3b5c','top':'#eef1f8','collar':'#ff3b5c','sleeve':'#9aa3bd','belt':'#3a3f5c','bottom':'#c9cfe0','legs':'#6b7390','shoes':'#ff3b5c','acc':['antenna'],'acc1':'#ff3b5c','android':true
}],['kon','コン','きつね配信者',4,'ステージ3',{
  'hairStyle':'long','hair':'#ff9a3c','eye':'#3be38a','top':'#ffffff','collar':'#8a4dff','sleeve':'#ffffff','belt':'#ff4f6d','bottom':'#8a4dff','legs':'#ffffff','shoes':'#5a2bc0','acc':['foxEars','foxTail'],'acc1':'#ffe8b0'
}],['mint','ミント','雪の魔女',4,'ステージ4',{
  'hairStyle':'long','hair':'#7fe0c8','eye':'#6a5cff','top':'#3a5fc8','collar':'#ffffff','sleeve':'#3a5fc8','belt':'#ffd23a','bottom':'#2d3f9a','legs':'#22264a','shoes':'#5a3a2a','acc':['witchHat'],'acc1':'#3a3fa8','acc2':'#ffd23a'
}],['noir','ノワ','吸血鬼のお嬢様',5,'ステージ6',{
  'hairStyle':'long','hair':'#2e2440','eye':'#ff3b5c','skin':'#f6e6ea','top':'#2a2238','collar':'#c4103c','sleeve':'#2a2238','belt':'#c4103c','bottom':'#3a1e52','legs':'#1a1424','shoes':'#c4103c','acc':['horns','batWings'],'acc1':'#7a1838','acc2':'#3a1e52','fang':true
}],['sora','ソラ','森の狩人',3,'ステージ5',{
  'hairStyle':'pony','hair':'#4ab84a','eye':'#c88a3a','top':'#3f8a3a','collar':'#e8d8a0','sleeve':'#3f8a3a','belt':'#8a5a34','bottom':'#6a4a2a','legs':'#e8d8a0','shoes':'#6a4a2a','pants':true,'acc':['cap','quiver'],'acc1':'#2f6a2a','acc2':'#ffd23a'
}],['sera','セラ','光の天使',5,'ガチャ',{
  'hairStyle':'long','hair':'#ffe39a','eye':'#4ac8ff','top':'#ffffff','collar':'#ffd23a','sleeve':'#ffffff','belt':'#ffd23a','bottom':'#e8f0ff','legs':'#ffffff','shoes':'#e0b030','acc':['halo','angelWingsS'],'acc1':'#ffe14d','acc2':'#ffffff'
}],['kagura','カグラ','神楽の巫女',5,'ガチャ',{
  'hairStyle':'hime','hair':'#22202e','eye':'#c4103c','top':'#ffffff','collar':'#e03040','sleeve':'#ffffff','belt':'#e03040','bottom':'#d8203a','legs':'#ffffff','shoes':'#5a3a24','acc':['bigRibbon'],'acc1':'#e03040','miko':true
}],['volt','ヴォルト','雷の騎士',5,'ガチャ',{
  'hairStyle':'spiky','hair':'#ffd23a','eye':'#3a6acc','top':'#3a4a8a','collar':'#ffd23a','sleeve':'#2a3060','belt':'#ffd23a','bottom':'#2a3060','legs':'#2a3060','shoes':'#ffd23a','pants':true,'acc':['headband','bolt'],'acc1':'#36f2ff','armor':true
}],['mimi','ミミ','ねこハッカー',4,'ガチャ',{
  'hairStyle':'bob','hair':'#b8a0ff','eye':'#ffd23a','top':'#2e2e40','collar':'#ff6ab8','sleeve':'#2e2e40','belt':'#ff6ab8','bottom':'#3a3a5a','legs':'#2e2e40','shoes':'#ff6ab8','pants':true,'acc':['catEars','headphones'],'acc1':'#ff9ad0','acc2':'#36f2ff'
}],['luna','ルナ','月の魔導士',5,'ガチャ',{
  'hairStyle':'long','hair':'#d0c8f8','eye':'#ffd23a','top':'#2a2a6a','collar':'#ffd23a','sleeve':'#2a2a6a','belt':'#ffd23a','bottom':'#3a3a8a','legs':'#1a1a40','shoes':'#ffd23a','acc':['crescent','cape'],'acc1':'#ffe14d','acc2':'#1a1a40','cape':'#1a1a40'
}],['blaze','ブレイズ','炎の剣士',5,'ガチャ',{
  'hairStyle':'spiky','hair':'#ff5a2a','eye':'#ffd23a','top':'#3a1a1a','collar':'#ff9a3c','sleeve':'#5a2020','belt':'#ffd23a','bottom':'#2a1a1a','legs':'#2a1a1a','shoes':'#ff5a2a','pants':true,'acc':['headband','scarf'],'acc1':'#ff9a3c'
}],['marin','マリン','海の歌姫',5,'ガチャ',{
  'hairStyle':'long','hair':'#4ac8e8','eye':'#ff7ac8','top':'#ffffff','collar':'#4a9dff','sleeve':'#bfe8ff','belt':'#4a9dff','bottom':'#6ab8ff','legs':'#ffffff','shoes':'#4a9dff','acc':['flower','shell'],'acc1':'#ff8ac8','sailor':true
}],['hayate','ハヤテ','影の忍者',5,'ガチャ',{
  'hairStyle':'short','hair':'#2a2a3a','eye':'#ff3b5c','top':'#22222e','collar':'#c4103c','sleeve':'#22222e','belt':'#c4103c','bottom':'#22222e','legs':'#22222e','shoes':'#3a3a4a','pants':true,'acc':['headband','ninjaMask','scarf'],'acc1':'#c4103c','acc2':'#3a3a4a'
}],['pico','ピコ','メカニック',5,'ガチャ',{
  'hairStyle':'twin','hair':'#ffb03a','eye':'#36f2ff','top':'#3a6a8a','collar':'#ffd23a','sleeve':'#2a4a6a','belt':'#5a3a2a','bottom':'#2a4a6a','legs':'#3a3a4a','shoes':'#5a3a2a','pants':true,'acc':['goggles','wrench'],'acc1':'#36f2ff','acc2':'#8a6a3a'
}],['lilith','リリス','夢魔の小悪魔',5,'ガチャ',{
  'hairStyle':'twin','hair':'#4a2a6a','eye':'#ff3bb0','skin':'#f8e4ee','top':'#1a1024','collar':'#ff3bb0','sleeve':'#2a1838','belt':'#ff3bb0','bottom':'#3a1a4a','legs':'#1a1024','shoes':'#ff3bb0','acc':['horns','batWings','devilTail'],'acc1':'#ff3bb0','acc2':'#5a2a7a','fang':true
}],['stella','ステラ','プリズムの魔法使い',5,'ガチャ',{
  'hairStyle':'pony','hair':'#fff0fa','eye':'#7ae8ff','top':'#ffffff','collar':'#ff7ac8','sleeve':'#e8f4ff','belt':'#ffd23a','bottom':'#b8a8ff','legs':'#ffffff','shoes':'#7ae8ff','acc':['starClip','hairShine','prism'],'acc1':'#ffe14d'
}],['gale','ゲイル','嵐の竜騎士',5,'ガチャ',{
  'hairStyle':'spiky','hair':'#2ac89a','eye':'#ffe14d','top':'#1a4a4a','collar':'#ffe14d','sleeve':'#2a6a6a','belt':'#c8a04a','bottom':'#1a3a3a','legs':'#1a3a3a','shoes':'#c8a04a','pants':true,'acc':['dragonHorns','headband','cape'],'acc1':'#e8f0e0','acc2':'#ffe14d','cape':'#2a6a6a','armor':true
}],['yuki','ユキ','雪うさぎの召喚士',5,'ガチャ',{
  'hairStyle':'twin','hair':'#f4f8ff','eye':'#ff7ab4','top':'#e8f4ff','collar':'#ff9ac8','sleeve':'#ffffff','belt':'#9ad8ff','bottom':'#bfe4ff','legs':'#ffffff','shoes':'#ff9ac8','acc':['bunnyEars','flower','fluff'],'acc1':'#ffffff','acc2':'#ffb8d8'
}],['arcelia','アルセリア','転生の女神',6,'ガチャ（★6）',{
  'hairStyle':'goddess','hair':'#d8def4','hair2':'#5a9cff','eye':'#3a7aff','eye2':'#ffb43a','faceStyle':'cute','top':'#ffffff','collar':'#ffd23a','sleeve':'#f6f2ff','belt':'#2a3a9a','bottom':'#ffffff','legs':'#f8f6ff','shoes':'#e8e0ff','acc':['angelWings','goddessCrown'],'acc1':'#ffd23a','acc2':'#5ab0ff','dress':true
}],['tia','ティア','宝石の姫',5,'ダイヤ交換',{
  'hairStyle':'long','hair':'#a8f0ff','eye':'#c45cff','top':'#ffffff','collar':'#c45cff','sleeve':'#e8d8ff','belt':'#ffd23a','bottom':'#c8a8ff','legs':'#ffffff','shoes':'#c45cff','acc':['tiara','gems'],'acc1':'#ffd23a','acc2':'#5ad8ff','dress':true
}],['crow','クロウ','鴉の銃士',4,'ランク報酬',{
  'hairStyle':'short','hair':'#4a4a62','eye':'#ffd23a','top':'#2a2a30','collar':'#8a1a2a','sleeve':'#3a3a44','belt':'#5a3a24','bottom':'#2a2a30','legs':'#2a2a30','shoes':'#3a2a1a','pants':true,'acc':['tricorn','coat'],'acc1':'#1a1a24','acc2':'#8a1a2a'
}],['haku','ハク','白虎の拳士',5,'ランク報酬',{
  'hairStyle':'spiky','hair':'#f4f4f8','eye':'#3ad8ff','top':'#ffffff','collar':'#1a1a24','sleeve':'#ffffff','belt':'#1a1a24','bottom':'#2a2a3a','legs':'#2a2a3a','shoes':'#1a1a24','pants':true,'acc':['tigerEars','tigerTail','wraps'],'acc1':'#1a1a24','gi':true
}],['eclipse','エクリプス','星詠みの賢者',5,'ランク報酬',{
  'hairStyle':'long','hair':'#2a2a6a','eye':'#ffe14d','top':'#1a1a4a','collar':'#ffe14d','sleeve':'#2a2a6a','belt':'#ffe14d','bottom':'#1a1a4a','legs':'#0e0e2a','shoes':'#ffe14d','acc':['halo','crescent','cape','stars'],'acc1':'#ffe14d','acc2':'#0e0e2a','cape':'#2a2a6a'
}],['toki','とき','ねこ耳の少年',5,'キャラボ・ハピスマ',{
  'hairStyle':'messyAhoge','hair':'#a8c4d6','faceStyle':'cat','eye':'#d4a020','eye2':'#30b8b0','mouth':'#9a2a3a','skin':'#ffe2d0','outfit':'shirtTie','top':'#eef6fa','collar':'#ffffff','sleeve':'#eef6fa','shortSleeve':true,'tie1':'#c03a3a','tie2':'#962a2a','belt':'#3a2a24','bottom':'#2a2e3a','legs':'#2a2e3a','shoes':'#9aa0aa','pants':true,'acc':['catEarsBig','tail'],'acc1':'#ffc8d8','acc2':'#8eaac0'
}],['kousha','コウシャ','スーツの青年',5,'キャラボ・ハピスマ',{
  'hairStyle':'messy','hair':'#6e4424','faceStyle':'round','eye':'#7a5420','mouth':'#d83a2a','skin':'#f6d0a8','outfit':'suit','top':'#8c5630','collar':'#ffffff','sleeve':'#8c5630','tie1':'#c8a040','tie2':'#5a3a18','belt':'#4e3020','bottom':'#4e3020','legs':'#4e3020','shoes':'#f0c020','pants':true,'acc':[]
}],['raato','ラート','未来から来た研究者',5,'キャラボ・ハピスマ',{
  'hairStyle':'raato','hair':'#dca774','faceStyle':'raato','eye':'#5aa8e8','mouth':'#c8404a','skin':'#ffe0d2','outfit':'hoodie','top':'#262833','collar':'#f4f6fa','sleeve':'#262833','tie1':'#4ac4f4','tie2':'#2a86e0','belt':'#262833','bottom':'#2c3650','legs':'#2c3650','shoes':'#3a7ae0','pants':true,'acc':['headsetBig'],'acc1':'#3f5ee0','acc2':'#eef4ff'
}],['ruki','るき','作曲家の少年',5,'キャラボ・ハピスマ',{
  'hairStyle':'rukiBob','hair':'#4aa8e8','faceStyle':'jito','eye':'#2a6ad8','mouth':'#c8404a','skin':'#ffe2d0','outfit':'hoodie','top':'#f4f8ff','collar':'#9cc0ec','sleeve':'#f4f8ff','tie1':'#c8dcf4','tie2':'#8ab0e0','belt':'#f4f8ff','bottom':'#34405e','legs':'#34405e','shoes':'#4aa8e8','pants':true,'acc':['hairShine','note'],'acc1':'#d8f2ff'
}],['hashatchi','ハシャッチ','クレーンゲーマー',5,'キャラボ・ハピスマ',{
  'hairStyle':'hashatchi','hair':'#1e1b26','hair2':'#c8283a','faceStyle':'open','eye':'#3a8cff','mouth':'#c8303a','skin':'#ffe2d0','top':'#2c2a34','collar':'#d8dce8','sleeve':'#2c2a34','shortSleeve':true,'belt':'#24222c','bottom':'#1c1a24','legs':'#1c1a24','shoes':'#121018','pants':true,'acc':['goldEarrings','pantsChain'],'acc1':'#e8c040','acc2':'#c8ccd8'
}],['kamoni','かもに','発狂動物',5,'キャラボ・ハピスマ',{
  'duck':true,'head':'#2e9a52','bill':'#ffc23a','ring':'#ffffff','chest':'#8a4a2a','body':'#e8e2d6','wing':'#9a8a78','feet':'#ff8a2a','eye':'#1e1226','hair':'#2e9a52','top':'#e8e2d6'
}],['roselia','ロゼリア','賭博の魔女',6,'ガチャ（★6）',{
  'hairStyle':'long','hair':'#dcd4f6','hair2':'#b6aae4','eye':'#d8204a','mouth':'#a01838','skin':'#ffe8dc','top':'#1e1828','collar':'#e0203a','sleeve':'#fffaf6','belt':'#ffd23a','bottom':'#e0203a','legs':'#1e1828','shoes':'#1e1828','gloves':'#1e1828','acc':['topHat'],'acc1':'#1e1828','acc2':'#e0203a','dress':true,'roselia':true
}],['suzu','すず','こうみえて大発狂ガール',5,'キャラボ・ハピスマ',{
  'hairStyle':'suzuShort','hair':'#ff7ab4','faceStyle':'cute','eye':'#e8306a','mouth':'#e0405a','skin':'#ffe4d6','top':'#ffffff','collar':'#ff3a6a','sleeve':'#fff0f6','belt':'#ff3a6a','bottom':'#ff9ac8','legs':'#ffffff','shoes':'#d8306a','acc':['heartClip'],'acc1':'#e8304a','acc2':'#ffd0e0'
}]],x0={
};
for(let [t,e,a,o,f,s]of ho){
  let r={
  };
  for(let c in s)typeof s[c]=='string'&&s[c][0]==='#'&&(r[c]=co(s[c]));
  r.skin=r.skin||16769744,!s.face&&U[t]&&(s.face=U[t]),x0['d_'+t]={
    'id':t,'n':e,'role':a,'stars':o,'how':f,'look':s,'p':r
  };
}var xe=Object.keys(x0),jt=j=>!!x0[j],H0={
},Z0=[],Dt=j=>!!H0[j];
function na(j,g2){
  g2.look&&!g2.look['face']&&U[g2.id]&&(g2.look['face']=U[g2.id]),H0[j]=g2,Z0.push(j);
}var et=j=>x0[j]||H0[j],Mt=j=>!!et(j);
function ra(j){
  let g2=et(j),g3=g2&&g2.look&&g2.look['hairStyle'];
  return g3==='long'||g3==='hime'||g3==='goddess'?[[0.1,0.84,-0.27],[-0.1,0.84,-0.27]]:g3==='pony'?[[0,1.22,-0.33],[0,1.22,-0.33]]:g3==='suzuShort'?[[0.28,1.15,-0.06],[-0.28,1.15,-0.06]]:null;
}var Y0=j=>D0[j]?Ke.on||(w.owned||[]).includes('chr:'+j):_0()||(H0[j]?(w.owned||[]).includes('chr:'+j):!x0[j]||(w.drChars||[]).includes(x0[j]['id'])),io=()=>['miko','ren',...Z0.filter(Y0),...xe.filter(Y0),...mt.filter(Y0)],Ct=2760005;
function oa(j,g2,g3,g4,g5,g6,g7){
  let g8=g6==='cute'?0.15:g6==='jito'?0.09:0.13;
  if(g6==='round'){
    let g9=g2+g7*0.008,gg=g3-0.005,gX=(gL,gB)=>{
      j.push().tr(g9,gg,gB).rotX(Math.PI/2),j.cyl(0,0,0,gL,gL,0.012,20,2),j.pop();
    };
    j.hex(2759978),gX(0.088,g4-0.004),j.hex(16777215),gX(0.08,g4+0),j.hex(E(g5,0.7)),j.sph(g9,gg-0.004,g4+0.014,0.034,0.064,0.008,12,8),j.hex(g5,30),j.sph(g9,gg-0.014,g4+0.018,0.022,0.036,0.006,10,6),j.hex(16777215,120),j.sph(g9-0.012,gg+0.03,g4+0.022,0.011,0.014,0.004,8,4);
    return;
  }j.hex(Ct),j.box(g2,g3,g4,0.1,g8,0.02,'bk'),j.hex(E(g5,0.75),30),j.box(g2,g3-g8*0.08,g4+0.005,0.1*0.8,g8*0.7,0.02,'bk'),j.hex(g5,60),j.box(g2,g3-g8*0.25,g4+0.008,0.1*0.8,g8*0.36,0.02,'bk'),g6==='cat'?(j.hex(1314848),j.box(g2,g3-g8*0.05,g4+0.011,0.1*0.16,g8*0.62,0.02,'bk')):(j.hex(E(g5,0.4)),j.box(g2,g3-g8*0.08,g4+0.011,0.1*0.36,g8*0.3,0.02,'bk')),j.hex(16777215,140),j.box(g2+g7*0.1*0.2,g3+g8*0.18,g4+0.014,0.1*0.34,g8*0.26,0.02,'bk'),j.box(g2-g7*0.1*0.24,g3-g8*0.32,g4+0.014,0.1*0.16,g8*0.12,0.02,'bk'),j.hex(Ct),j.box(g2+g7*0.012,g3+g8/2+0.006,g4+0.002,0.1*1.24,0.024,0.024,'bk'),j.box(g2+g7*0.064,g3+g8/2-0.004,g4+0.002,0.02,0.03,0.024,'bk'),g6==='cute'&&(j.hex(Ct),j.box(g2+g7*0.062,g3+g8/2+0.02,g4+0.002,0.016,0.03,0.02,'bk'));
}function lo(j,g2,g3){
  let g4=g3-0.035;
  for(let g5 of[-1,1]){
    let g6=g5*0.105;
    j.hex(16777215),j.box(g6,g4,0.222,0.105,0.115,0.02,'bk'),j.hex(E(g2.eye,0.55),20),j.box(g6-g5*0.005,g4-0.005,0.222+0.004,0.075,0.105,0.02,'bk'),j.hex(g2.eye,50),j.box(g6-g5*0.005,g4-0.025,0.222+0.007,0.07,0.06,0.02,'bk'),j.hex(E(g2.eye,1.35),90),j.box(g6-g5*0.005,g4-0.045,0.222+0.009,0.06,0.022,0.02,'bk'),j.hex(1714760),j.box(g6-g5*0.005,g4-0.005,0.222+0.011,0.034,0.045,0.02,'bk'),j.hex(16777215,150),j.box(g6-g5*0.02,g4+0.022,0.222+0.014,0.026,0.026,0.02,'bk'),j.box(g6+g5*0.016,g4-0.03,0.222+0.014,0.012,0.012,0.02,'bk'),j.hex(2759978),j.box(g6,g4+0.06,0.222+0.003,0.12,0.022,0.024,'bk'),j.push().tr(g6+g5*0.065,g4+0.045,0.222+0.003).rotZ(-g5*0.6),j.box(0,0,0,0.04,0.018,0.024,'bk'),j.pop(),j.box(g6-g5*0.055,g4+0.02,0.222+0.002,0.012,0.07,0.022,'bk'),j.hex(9067082),j.box(g6,g4+0.085,0.222+0.002,0.1,0.008,0.02,'bk'),j.hex(2759978),j.box(g6+g5*0.01,g4-0.06,0.222+0.002,0.08,0.008,0.022,'bk'),j.hex(E(g2.hair,0.62)),j.push().tr(g5*0.105,g3+0.105,0.222).rotZ(g5*0.12),j.box(0,0,0,0.09,0.014,0.012,'bk'),j.pop();
  }j.hex(16751541,25),j.box(-0.165,g3-0.115,0.222,0.06,0.025,0.01),j.box(0.165,g3-0.115,0.222,0.06,0.025,0.01),j.hex(6953514),j.box(0,g3-0.135,0.222,0.1,0.022,0.01),j.box(0,g3-0.155,0.222,0.08,0.02,0.01),j.box(0,g3-0.17,0.222,0.05,0.012,0.01),j.hex(15233150),j.box(0,g3-0.162,0.222+0.004,0.06,0.02,0.01),j.hex(16777215),j.box(0,g3-0.128,0.222+0.004,0.08,0.008,0.01);
}function xo(j,g2,g3,g4,g5){
  if(g5){
    z(j,g2,S(A(g3),g5),g4),g3.fang&&g5==='smug'&&(j.hex(16777215),j.box(0.018,g4-0.158,0.226,0.014,0.02,0.01));
    return;
  }if(g3.faceStyle==='raato')return lo(j,g2,g4);
  if(g3.face){
    z(j,g2,g3.face,g4),g3.fang&&(j.hex(16777215),j.box(0.018,g4-0.158,0.226,0.014,0.02,0.01));
    return;
  }let g6=g3.faceStyle||'',g7=0.222;
  if(oa(j,-0.11,g4-0.03,g7,g2.eye,g6,-1),oa(j,0.11,g4-0.03,g7,g2.eye2||g2.eye,g6,1),g6==='jito'){
    j.hex(E(g2.skin,0.92));
    for(let g9 of[-0.11,0.11])j.box(g9,g4+0.012,g7+0.016,0.11,0.035,0.012,'bk');
    j.hex(Ct);
    for(let gg of[-0.11,0.11])j.box(gg,g4-0.006,g7+0.022,0.12,0.016,0.012,'bk');
  }j.hex(E(g2.hair,0.6));
  for(let gX of[-1,1])j.box(gX*0.11,g4+0.09+(g6==='jito'?-0.01:0),g7,0.08,0.018,0.012,'bk');
  j.hex(16751541,30),j.box(-0.17,g4-0.12,g7,0.07,0.03,0.01),j.box(0.17,g4-0.12,g7,0.07,0.03,0.01);
  let g8=g2.mouth||10238805;
  if(g6==='open'||g6==='cute')j.hex(E(g8,0.8)),j.box(0,g4-0.145,g7,0.07,0.035,0.01),j.hex(16747162),j.box(0,g4-0.155,g7+0.004,0.045,0.014,0.01);
  else{
    if(g6==='cat')j.hex(g8),j.box(-0.02,g4-0.14,g7,0.035,0.014,0.01),j.box(0.02,g4-0.14,g7,0.035,0.014,0.01),j.box(0,g4-0.13,g7,0.012,0.014,0.01);
    else{
      if(g6==='round'){
        j.hex(g8,20);
        let gL=g4-0.085,gB=0.085;
        for(let gy=0;
        gy<=16;
        gy++){
          let gO=Math.PI*(1.08+gy/16*0.84);
          j.push().tr(Math.cos(gO)*gB*1.15,gL+Math.sin(gO)*gB,g7+0.002).rotZ(gO+Math.PI/2),j.box(0,0,0,0.024,0.022,0.012,'bk'),j.pop();
        }
      }else j.hex(g8),j.box(0,g4-0.14,g7,0.05,0.02,0.01);
    }
  }g3.fang&&(j.hex(16777215),j.box(0.018,g4-0.158,g7+0.004,0.014,0.02,0.01));
}function M0(j,g2,g3,g4={
}){
  let g5=E(g2,1.18),g6=E(g2,0.78);
  j.hex(g2),j.cbox(0,g3+0.21,-0.02,0.56,0.13,0.5,0.05),j.box(0,g3+0.02,-0.225,0.56,g4.backH||0.42,0.1),j.box(0.265,g3+0.04-(g4.sideDrop||0)/2,-0.02,0.06,0.38+(g4.sideDrop||0),0.44),j.box(-0.265,g3+0.04-(g4.sideDrop||0)/2,-0.02,0.06,0.38+(g4.sideDrop||0),0.44),j.hex(g5),j.box(0,g3+0.285,-0.02,0.4,0.012,0.36,'bk');
  let g7=g4.backH||0.42,g8=g3+0.02-g7/2;
  for(let g9=0;
  g9<6;
  g9++){
    let gg=-0.23+g9*0.092,gX=g7*(0.82+g9*37%5*0.045),gL=-0.282-g9%2*0.012;
    j.hex(g9%2?g2:E(g2,0.94)),j.cbox(gg,g8+0.02+gX/2,gL,0.1,gX,0.04,0.015),j.hex(g6),j.box(gg,g8+0.04,gL-0.004,0.07,0.03,0.04,'bk');
  }j.hex(g5),j.box(0,g3+0.15,-0.31,0.44,0.025,0.02,'bk');
  for(let gB of[-1,1])j.hex(E(g2,0.9)),j.cbox(gB*0.2,g3+0.21,-0.2,0.16,0.1,0.12,0.03);
}function k0(j,g2,g3,g4,g5=0.215){
  for(let [g6,g7,g8,g9,gg=0.15]of g4)j.push().tr(g6,g3+g7,g5).rotZ(g9),j.hex(g2),j.box(0,gg/2,0,g8,gg,0.05),j.hex(E(g2,0.8)),j.box(0,0.01,0.012,g8*0.8,0.02,0.04,'bk'),j.pop();
}function Ot(j,g2,g3,g4){
  for(let [g5,g6,g7,g8,g9=1]of g4)j.push().tr(g5,g3+0.27,g6).rotZ(g7).rotX(g8),j.hex(g2),j.cyl(0,0,0,0.09*g9,0.01,0.2*g9,4,1),j.pop();
}function fa(j,g2,g3,g4,g5,g6=1){
  let g7=E(g2,0.86),g8=E(g2,1.12);
  j.bone=1,j.hex(g2),j.cbox(0,0.92,-0.275,0.56*g6,0.42,0.14,0.06),j.sph(0,1.07,-0.25,0.28*g6,0.14,0.09,12,6),j.hex(g8);
  for(let gX of[-0.16,0,0.16])j.box(gX*g6,0.98,-0.345,0.03,0.24,0.01,'bk');
  let g9=6,gg=0.8;
  for(let gL=0;
  gL<g9;
  gL++){
    let gB=(-0.22+gL*0.088)*g6,gy=gB>0?1:-1,gO=Math.abs(gB)>0.15,gn=(gg-g4)*(g5?1:[0.86,0.95,1,0.97,0.9,0.82][gL]),gV=gO?-0.24:-0.285-gL%2*0.01;
    j.bone=gy>0?6:7,j.push().tr(gB,gg+0.04,gV).rotZ(gy*(gO?0.07:0.03)).rotX(gO?0:0.04);
    let gM=gn*0.55,gm=gn*0.3,gP=gn*0.2;
    j.hex(gL%2?g2:g7),j.cbox(0,-gM/2,0,0.12,gM,0.12,0.035),j.cbox(0,-gM-gm/2+0.01,-0.003,0.1,gm+0.02,0.105,0.03),j.hex(g3||(gL%2?g2:g7),g3?50:0),j.cbox(0,-gM-gm-gP/2+0.02,-0.006,g5?0.08:0.055,gP+0.02,g5?0.085:0.07,0.02),g3&&j.cbox(0,-gM-gm/2+0.01,-0.004,0.087,gm*0.5,0.097,0.03),j.pop();
  }j.bone=1;
}function ie(j,g2,g3,g4,g5,g6,g7,g8,g9=0.07){
  j.push().tr(g3,g4,g5).rotZ(g6).rotX(g7).rotZ(Math.PI),j.hex(g2),j.cyl(0,0,0,g9,0.008,g8,4,1),j.pop();
}function bo(j,g2,g3){
  let g4=E(g2,0.82),g5=E(g2,1.15);
  M0(j,g2,g3,{
    'backH':0.38,'sideDrop':0.06
  }),j.hex(g2),j.cbox(0,g3+0.24,-0.03,0.62,0.16,0.56,0.07),j.sph(0,g3+0.27,-0.05,0.3,0.1,0.28,12,6),j.hex(g5),j.box(0.05,g3+0.325,0.02,0.3,0.012,0.3,'bk'),j.hex(g2),j.sph(0,g3+0.06,-0.21,0.31,0.26,0.13,12,8),j.hex(g4),j.sph(0,g3-0.08,-0.22,0.25,0.1,0.1,10,6);
  for(let g7 of[-1,1])j.hex(g2),j.sph(g7*0.26,g3+0.02,-0.04,0.07,0.2,0.2,8,6);
  let g6=(g8,g9,gg,gX,gL,gB=0)=>{
    j.push().tr(g8,g3+0.21,0.222+gB).rotZ(gX),j.hex(gL),j.cbox(0,-g9/2,0,gg,g9,0.05,0.022),j.hex(E(gL,0.82)),j.box(0,-g9+0.012,0.014,gg*0.7,0.016,0.03,'bk'),j.pop();
  };
  for(let [g8,g9,gg,gX]of[[-0.215,0.24,0.085,0.16],[-0.14,0.25,0.095,0.2],[-0.06,0.23,0.09,0.24],[0.035,0.19,0.085,0.3],[0.12,0.17,0.09,0.22],[0.2,0.19,0.08,0.12]])g6(g8,g9,gg,gX,g2);
  g6(-0.1,0.19,0.06,0.18,g4,0.012),g6(0.15,0.13,0.06,0.28,g5,0.012);
  for(let gL of[-1,1])ie(j,g2,gL*0.27,g3+0.12,0.12,gL*0.05,0.05,0.3,0.07),ie(j,g4,gL*0.27,g3+0.08,0.04,gL*0.15,0,0.26,0.065);
  for(let [gB,gy,gO,gn,gV,gM]of[[-0.3,0.1,-0.08,-2.2,0,0.16],[0.3,0.12,-0.1,2.3,0,0.17],[-0.27,-0.05,-0.15,-2,-0.3,0.13],[0.28,-0.04,-0.16,2,-0.3,0.13],[-0.12,0.3,-0.25,-2.6,-0.7,0.14],[0.14,0.31,-0.24,2.6,-0.7,0.15],[0,-0.12,-0.3,0,-0.5,0.16],[-0.15,-0.12,-0.28,0.25,-0.4,0.15],[0.15,-0.12,-0.28,-0.25,-0.4,0.15],[0.22,0.3,0.05,2.4,0.3,0.12]])ie(j,g2,gB,g3+gy,gO,gn,gV,gM,0.06);
  j.hex(g2),j.push().tr(0.03,g3+0.32,0.02).rotZ(-0.25).rotX(-0.2),j.cbox(0,0.06,0,0.035,0.13,0.03,0.01),j.tr(0,0.12,0).rotX(-1.1).rotZ(0.4),j.cbox(0,0.05,0,0.03,0.11,0.028,0.01),j.tr(0,0.1,0).rotX(-0.9),j.cyl(0,0,0,0.014,0.004,0.07,4,1),j.pop();
}function po(j,g2,g3,g4){
  if(g3.hairStyle==='raato')return bo(j,g2.hair,g4);
  let g5=g2.hair,g6=g3.hairStyle;
  switch(g6){
    case'spiky':M0(j,g5,g4,{
      'backH':0.36
    }),k0(j,g5,g4,[[-0.17,0.08,0.13,0.35],[-0.05,0.06,0.12,0.1],[0.07,0.07,0.12,-0.15],[0.18,0.08,0.12,-0.4]]),Ot(j,g5,g4,[[-0.17,0.05,0.6,0.1],[0,0.08,0,0.35,1.1],[0.17,0.05,-0.6,0.1],[-0.12,-0.15,0.45,-0.55],[0.12,-0.15,-0.45,-0.55],[0,-0.2,0,-0.85,1.1],[-0.24,-0.05,1.1,-0.1,0.8],[0.24,-0.05,-1.1,-0.1,0.8]]);
    break;
    case'short':M0(j,g5,g4,{
      'backH':0.34
    }),k0(j,g5,g4,[[-0.16,0.08,0.15,0.12],[0,0.07,0.17,0],[0.16,0.08,0.15,-0.12]]);
    break;
    case'bob':M0(j,g5,g4,{
      'backH':0.5,'sideDrop':0.16
    }),j.hex(g5);
    for(let g7 of[-1,1])j.cbox(g7*0.25,g4-0.16,0.1,0.08,0.16,0.16,0.03);
    k0(j,g5,g4,[[-0.17,0.05,0.15,0],[-0.03,0.06,0.15,0],[0.12,0.05,0.15,0],[0.22,0.04,0.08,0]],0.218);
    break;
    case'twin':M0(j,g5,g4),k0(j,g5,g4,[[-0.17,0.06,0.15,0.15],[-0.02,0.08,0.15,0],[0.13,0.06,0.15,-0.15],[0.23,0,0.07,-0.05,0.2],[-0.23,0,0.07,0.05,0.2]]);
    for(let [g8,g9]of[[6,1],[7,-1]])j.bone=g8,j.hex(g2.acc1&&g3.acc['includes']('starClip')?g2.collar:g2.belt||g2.collar,120),j.box(g9*0.3,1.2,-0.06,0.09,0.08,0.09),j.hex(g5),j.cbox(g9*0.34,1.02,-0.08,0.15,0.32,0.15,0.05),j.cbox(g9*0.37,0.8,-0.1,0.12,0.2,0.12,0.04),j.cbox(g9*0.38,0.66,-0.11,0.08,0.1,0.08,0.03),j.hex(E(g5,1.2)),j.box(g9*0.34,1.08,-0.005,0.06,0.16,0.01,'bk'),j.bone=1;
    break;
    case'long':case'hime':if(M0(j,g5,g4,{
      'backH':0.46,'sideDrop':g6==='hime'?0.2:0.1
    }),g6==='hime'){
      j.hex(g5);
      for(let gg of[-1,1])j.box(gg*0.25,g4-0.2,0.12,0.07,0.24,0.1);
      k0(j,g5,g4,[[-0.17,0.08,0.17,0,0.12],[0,0.08,0.17,0,0.12],[0.17,0.08,0.17,0,0.12]]);
    }else k0(j,g5,g4,[[-0.18,0.04,0.13,0.2],[-0.06,0.07,0.14,0.08],[0.07,0.06,0.14,-0.12],[0.19,0.03,0.12,-0.25]]);
    fa(j,g5,null,g6==='hime'?0.5:0.54,g6==='hime');
    break;
    case'pony':M0(j,g5,g4,{
      'backH':0.36
    }),k0(j,g5,g4,[[-0.17,0.05,0.14,0.25],[-0.04,0.07,0.15,0.05],[0.1,0.07,0.14,-0.1],[0.21,0.02,0.09,-0.15,0.2]]),j.hex(g2.belt||g2.collar,80),j.cbox(0,g4+0.16,-0.29,0.1,0.1,0.08,0.02),j.bone=6,j.hex(g5),j.push().tr(0,g4+0.12,-0.33).rotX(0.35),j.cbox(0,-0.16,0,0.16,0.34,0.14,0.05),j.cbox(0,-0.38,-0.02,0.11,0.16,0.1,0.04),j.pop(),j.bone=1;
    break;
    case'goddess':{
      let gX=g2.hair2;
      M0(j,g5,g4,{
        'backH':0.46,'sideDrop':0.3
      }),k0(j,g5,g4,[[-0.17,0.03,0.14,0.2],[-0.05,0.06,0.13,0.05],[0.07,0.05,0.13,-0.08],[0.18,0.02,0.12,-0.25]]),j.hex(g5);
      for(let gL of[-1,1])j.cbox(gL*0.26,g4-0.3,0.1,0.08,0.3,0.12,0.03),j.hex(gX,50),j.cbox(gL*0.265,g4-0.5,0.1,0.07,0.12,0.1,0.03),j.hex(g5);
      fa(j,g5,gX,0.34,false,1.1);
      break;
    }case'messyAhoge':case'messy':case'fluffy':{
      let gB=g6==='fluffy'?1.12:1;
      if(M0(j,g5,g4,{
        'backH':0.38,'sideDrop':g6==='messy'?0.06:0.02
      }),j.hex(g5),j.cbox(0,g4+0.24,-0.02,0.6*gB,0.14*gB,0.54*gB,0.06),k0(j,g5,g4,[[-0.19,0.05,0.12,0.35],[-0.08,0.04,0.12,0.15],[0.03,0.05,0.12,-0.15],[0.13,0.04,0.12,0.2],[0.21,0.03,0.1,-0.35]]),Ot(j,g5,g4,[[-0.2,-0.05,0.9,-0.3,0.75],[0.2,-0.05,-0.9,-0.3,0.75],[-0.1,-0.2,0.4,-0.9,0.8],[0.1,-0.2,-0.4,-0.9,0.8]]),g6!=='messy'&&(j.push().tr(0.04,g4+0.33,0.04).rotZ(-0.4),j.hex(g5),j.box(0,0.06,0,0.03,0.14,0.03),j.push().tr(0,0.13,0).rotZ(-1.2),j.box(0,0.04,0,0.03,0.09,0.03),j.pop(),j.pop()),g6==='fluffy'){
        j.hex(g5);
        for(let gy of[-1,1])j.sph(gy*0.27,g4-0.04,0.02,0.07,0.15,0.17,8,6);
      }break;
    }case'rukiBob':M0(j,g5,g4,{
      'backH':0.48,'sideDrop':0.12
    }),j.hex(g5),j.cbox(0,g4+0.23,-0.02,0.6,0.14,0.54,0.06),k0(j,g5,g4,[[-0.17,0.02,0.15,0.05,0.18],[-0.03,0.03,0.15,0,0.17],[0.11,0,0.15,-0.05,0.2],[0.22,-0.04,0.08,0,0.24]],0.22),j.hex(g5);
    for(let gO of[-1,1])j.cbox(gO*0.27,g4-0.13,0.08,0.07,0.14,0.18,0.03);
    break;
    case'hashatchi':{
      M0(j,g5,g4,{
        'backH':0.38
      }),k0(j,g5,g4,[[-0.18,0.04,0.12,0.3],[-0.06,0.03,0.13,0.1],[0.07,0.03,0.13,-0.1],[0.19,0.04,0.12,-0.3]]),Ot(j,g5,g4,[[-0.15,0.02,0.5,0.15,0.9],[0.05,0.05,-0.1,0.25,0.95],[0.18,0,-0.6,0.1,0.85],[0,-0.18,0,-0.75,1]]),j.hex(g2.hair2,40),j.push().tr(0.1,g4+0.12,0.226).rotZ(-0.5),j.box(0,0,0,0.04,0.22,0.04),j.pop(),j.box(0.14,g4+0.24,0.1,0.05,0.05,0.2);
      break;
    }case'suzuShort':M0(j,g5,g4,{
      'backH':0.4,'sideDrop':0.06
    }),k0(j,g5,g4,[[-0.18,0.05,0.13,0.25],[-0.05,0.06,0.14,0.05],[0.08,0.05,0.14,-0.1],[0.2,0.02,0.1,-0.2,0.2]]),j.bone=6,j.hex(g5),j.push().tr(0.28,g4+0.05,-0.06).rotZ(-0.5),j.cbox(0.06,0,0,0.16,0.12,0.12,0.04),j.cbox(0.16,-0.03,0,0.1,0.08,0.09,0.03),j.pop(),j.bone=1,Ot(j,g5,g4,[[0,0,-0.2,0.2,0.7]]);
    break;
    default:M0(j,g5,g4);
  }
}function uo(j,g2,g3,g4,g5){
  let g6=g2.acc1??g2.collar,g7=g2.acc2??g2.belt,g8=g4+0.28;
  switch(j.bone=1,g5){
    case'visor':{
      let g9=g4-0.03;
      j.hex(1053471),j.cbox(0,g9,0.215,0.6,0.23,0.12,0.04),j.hex(2764096),j.cbox(0,g9+0.1,0.24,0.56,0.035,0.08,0.012),j.hex(g6,230),j.cbox(0,g9,0.275,0.53,0.165,0.02,0.012),j.hex(E(g6,0.7),200);
      for(let gg=0;
      gg<4;
      gg++)j.box(0,g9-0.06+gg*0.04,0.287,0.5,0.008,0.006);
      for(let gX of[-1,1])j.hex(2764096),j.cbox(gX*0.3,g9,0.08,0.06,0.17,0.3,0.02),j.hex(g6,255),j.box(gX*0.335,g9,0.12,0.01,0.05,0.1);
      j.hex(1711144),j.box(0,g9+0.01,-0.03,0.62,0.07,0.64,'tb');
      break;
    }case'starClip':j.hex(g6,120),j.push().tr(0.2,g4+0.2,0.2).rotZ(0.3),le(j,0.07),j.pop();
    break;
    case'headband':j.hex(g6),j.box(0,g4+0.13,-0.0365,0.615,0.065,0.597,'tb'),j.push().tr(0,g4+0.12,-0.345).rotX(0.5),j.box(0.05,-0.08,0,0.05,0.16,0.02),j.rotZ(0.4),j.box(-0.06,-0.07,0,0.05,0.15,0.02),j.pop(),j.hex(E(g6,1.3),80),j.box(0,g4+0.13,0.267,0.14,0.03,0.01);
    break;
    case'antenna':for(let gL of[-1,1])j.hex(10134461),j.cbox(gL*0.3,g4+0.05,0,0.07,0.16,0.16,0.02),j.hex(g6,255),j.box(gL*0.338,g4+0.05,0,0.01,0.08,0.08),j.hex(g6,150),j.push().tr(gL*0.2,g8+0.02,0).rotZ(-gL*0.4),j.cyl(0,0,0,0.045,0.012,0.18,6,1),j.pop();
    break;
    case'foxEars':for(let gB of[-1,1])j.push().tr(gB*0.18,g8,-0.02).rotZ(-gB*0.3),j.hex(g2.hair),j.cyl(0,0,0,0.1,0.01,0.24,4,1),j.hex(g6),j.cyl(0,0.01,0.035,0.055,0.006,0.16,4,1),j.hex(16777215),j.cyl(0,0.17,0,0.03,0.005,0.07,4,1),j.pop();
    break;
    case'catEars':case'catEarsBig':{
      let gy=g5==='catEarsBig'?1.25:1;
      for(let gO of[-1,1])j.push().tr(gO*0.18,g8-0.02,0).rotZ(-gO*0.3).rotY(Math.PI/4),j.hex(g2.hair),j.cyl(0,0,0,0.12*gy,0.012,0.2*gy,4,1),j.pop(),j.push().tr(gO*0.18,g8-0.02,0.03).rotZ(-gO*0.3).rotY(Math.PI/4),j.hex(g6),j.cyl(0,0.01,0,0.065*gy,0.008,0.14*gy,4,1),j.pop();
      break;
    }case'tigerEars':for(let gn of[-1,1])j.hex(g2.hair),j.sph(gn*0.2,g8+0.02,0,0.08,0.08,0.05,8,6),j.hex(g6),j.sph(gn*0.2,g8+0.01,0.03,0.045,0.045,0.03,6,4);
    j.hex(g6);
    for(let gV of[-0.08,0.08])j.box(gV,g4+0.25,0.2,0.025,0.07,0.02,'bk');
    break;
    case'bunnyEars':for(let gM of[-1,1])j.push().tr(gM*0.12,g8-0.02,-0.04).rotZ(-gM*0.18).rotX(-0.15),j.hex(g6),j.cbox(0,0.2,0,0.09,0.4,0.06,0.03),j.hex(g7),j.box(0,0.2,0.031,0.045,0.3,0.01),j.push().tr(0,0.38,0).rotX(0.6),j.hex(g6),j.cbox(0,0.06,0,0.085,0.12,0.055,0.025),j.pop(),j.pop();
    break;
    case'topHat':{
      j.push().tr(0.05,g8-0.02,-0.02).rotZ(-0.16).rotX(-0.08),j.hex(g6),j.cyl(0,0,0,0.4,0.4,0.035,20,3),j.cyl(0,0.03,0,0.215,0.235,0.34,18,3),j.hex(E(g6,1.6)),j.cyl(0,0.37,0,0.235,0.235,0.012,18,0),j.hex(g7),j.cyl(0,0.04,0,0.24,0.24,0.07,18,0),j.hex(16775926);
      for(let gm=0;
      gm<6;
      gm++){
        let gP=-0.9+gm*0.3;
        j.box(Math.sin(gP)*0.243,0.14,Math.cos(gP)*0.243,0.04,0.04,0.005);
      }j.hex(g7,30);
      for(let [gp,gF,gi,gJ]of[[-0.12,0.08,0.2,0.06],[-0.2,0.1,0.1,0.055],[-0.04,0.07,0.235,0.05]])j.sph(gp,gF,gi,gJ,gJ,gJ,8,5);
      j.hex(3840586),j.box(-0.16,0.06,0.2,0.06,0.015,0.03),j.hex(g7);
      for(let gw of[-1,1])j.push().tr(0.1+gw*0.06,0.08,0.2).rotZ(gw*0.4),j.cbox(0,0,0,0.1,0.06,0.03,0.01),j.pop();
      j.hex(16765498,80),j.cbox(0.17,0.13,0.13,0.08,0.03,0.06,0.01);
      for(let gr of[-0.03,0,0.03])j.box(0.17+gr,0.16,0.13,0.015,0.035,0.015);
      j.push().tr(0.12,0.25,0.2).rotZ(0.3).rotX(-0.2),j.hex(16775926),j.box(0,0,0,0.09,0.13,0.008),j.hex(14688314,30),j.box(0,0,0.006,0.03,0.03,0.006),j.box(-0.028,0.045,0.006,0.012,0.016,0.006),j.pop(),j.pop();
      break;
    }case'witchHat':j.hex(g6),j.cyl(0,g8-0.02,-0.02,0.42,0.42,0.04,18,3),j.push().tr(0,g8,-0.04).rotX(-0.2),j.cyl(0,-0.012,0,0.252,0.152,0.292,14,3),j.push().tr(0,0.27,0).rotX(-0.35).rotZ(0.25),j.sph(0,0.005,0,0.156,0.035,0.156,14,4),j.cyl(0,-0.012,0,0.157,0.064,0.192,12,3),j.push().tr(0,0.17,0).rotZ(0.5),j.sph(0,0.003,0,0.066,0.02,0.066,10,4),j.cyl(0,-0.012,0,0.067,0.005,0.175,10,3),j.pop(),j.pop(),j.hex(g7,60),j.cyl(0,0.03,0,0.258,0.25,0.05,14,0),j.pop(),j.hex(g7,160),j.push().tr(0.12,g8+0.06,0.18),le(j,0.05),j.pop();
    break;
    case'horns':case'dragonHorns':for(let gC of[-1,1]){
      j.hex(g6);
      let gY=g5==='dragonHorns'?1.3:1;
      j.push().tr(gC*0.17,g8-0.02,0).rotZ(-gC*0.45),j.cyl(0,0,0,0.05*gY,0.03*gY,0.12*gY,6,1),j.tr(0,0.12*gY,0).rotZ(gC*0.8).rotX(-0.3),j.cyl(0,0,0,0.03*gY,0.006,0.12*gY,6,1),j.pop();
    }break;
    case'cap':j.hex(g6),j.cbox(0,g8+0.02,-0.01,0.6,0.12,0.56,0.05),j.sph(0,g8+0.06,-0.02,0.27,0.08,0.26,10,5),j.hex(E(g6,0.8)),j.box(0,g8-0.03,0.3,0.48,0.03,0.2),g3.acc['includes']('quiver')?(j.hex(g7,60),j.push().tr(-0.26,g8+0.04,-0.04).rotZ(0.6).rotX(-0.3),j.box(0,0.12,0,0.03,0.24,0.02),j.pop()):(j.hex(g7,80),j.box(0,g8+0.05,0.283,0.12,0.05,0.01));
    break;
    case'tricorn':j.hex(g6);
    for(let gW=0;
    gW<3;
    gW++)j.push().tr(0,g8+0.02,-0.02).rotY(gW*2.094),j.cbox(0,0.03,0.2,0.42,0.12,0.1,0.03),j.pop();
    j.cyl(0,g8+0.02,-0.02,0.27,0.24,0.14,10,2),j.hex(g7),j.cyl(0,g8+0.04,-0.02,0.272,0.27,0.03,10,0),j.hex(1118488),j.push().tr(0.2,g8+0.1,-0.12).rotZ(-1).rotX(-0.5),j.cbox(0,0.1,0,0.07,0.22,0.015,0.01),j.pop();
    break;
    case'halo':j.hex(g6,255),j.push().tr(0,g8+0.17,-0.04).rotX(0.25);
    for(let gD=0;
    gD<16;
    gD++){
      let gs=gD/16*Math.PI*2;
      j.box(Math.cos(gs)*0.17,0,Math.sin(gs)*0.17,0.07,0.025,0.07);
    }j.pop();
    break;
    case'bigRibbon':j.hex(g6);
    for(let gH of[-1,1])j.push().tr(gH*0.12,g4+0.2,-0.28).rotZ(gH*0.3),j.cbox(0,0,0,0.2,0.15,0.06,0.04),j.pop(),j.push().tr(gH*0.07,g4+0.02,-0.29).rotZ(gH*0.25),j.cbox(0,-0.1,0,0.07,0.24,0.03,0.02),j.pop();
    j.hex(E(g6,0.8)),j.cbox(0,g4+0.2,-0.3,0.07,0.08,0.07,0.02),j.hex(16777215);
    for(let gd of[-1,1])j.box(gd*0.27,g4+0,0.1,0.03,0.06,0.06);
    break;
    case'headphones':j.hex(2764090),j.box(0,g8+0.02,-0.02,0.5,0.05,0.1);
    for(let gv of[-1,1])j.hex(2764090),j.cbox(gv*0.3,g4,0,0.08,0.2,0.2,0.03),j.hex(g7,255),j.box(gv*0.345,g4,0,0.01,0.12,0.12);
    break;
    case'headsetBig':{
      let gh=g4+0.02,gk=0.37;
      for(let gc=0;
      gc<=10;
      gc++){
        let gb=(18+gc*14.4)*Math.PI/180,gG=Math.cos(gb)*gk,gx=gh+Math.sin(gb)*gk;
        j.push().tr(gG,gx,-0.03).rotZ(gb-Math.PI/2),j.hex(g6),j.cbox(0,0,0,0.075,0.055,0.13,0.018),j.hex(g7,60),j.box(0,0.029,0,0.078,0.008,0.04),j.hex(E(g6,0.75)),j.box(0,-0.029,0,0.07,0.006,0.1),j.pop();
      }for(let gK of[-1,1]){
        j.hex(g7),j.cbox(gK*0.34,gh+0.13,-0.03,0.05,0.08,0.1,0.015),j.push().tr(gK*0.31,g4-0.02,0).rotZ(-gK*Math.PI/2),j.hex(g7),j.cyl(0,-0.055,0,0.165,0.165,0.1,18,3),j.hex(g6),j.cyl(0,-0.06,0,0.17,0.17,0.03,18,0),j.hex(g6,40),j.cyl(0,0.045,0,0.125,0.125,0.014,18,3),j.hex(g7,90),j.box(0,0.055,0,0.022,0.01,0.24),j.box(0,0.055,0,0.24,0.01,0.022),j.hex(g6,120),j.cyl(0,0.055,0,0.04,0.04,0.016,12,3),j.hex(g7,160),j.cyl(0,0.064,0,0.022,0.022,0.01,10,3),j.hex(g6,120);
        for(let gN=0;
        gN<4;
        gN++){
          let gQ=gN*Math.PI/2+Math.PI/4;
          j.box(Math.cos(gQ)*0.145,0.05,Math.sin(gQ)*0.145,0.018,0.012,0.018);
        }j.pop();
      }break;
    }case'crescent':j.hex(g6,200),j.push().tr(-0.25,g4+0.2,0.15).rotY(-0.5).rotZ(0.5);
    for(let gI=0;
    gI<9;
    gI++){
      let gl=-1.5+gI*0.375,gq=0.06*(1-Math.abs(gl)/2.2);
      j.push().tr(Math.cos(gl)*0.14,Math.sin(gl)*0.14,0).rotZ(gl),j.box(0,0,0,gq+0.012,0.045,0.03),j.pop();
    }j.pop();
    break;
    case'flower':j.push().tr(0.22,g4+0.17,0.17);
    for(let gz=0;
    gz<5;
    gz++){
      let gU=gz/5*Math.PI*2;
      j.hex(g6),j.sph(Math.cos(gU)*0.045,Math.sin(gU)*0.045,0,0.035,0.035,0.02,6,4);
    }j.hex(16769357,80),j.sph(0,0,0.01,0.025,0.025,0.02,6,4),j.pop();
    break;
    case'ninjaMask':j.hex(g7),j.cbox(0,g4-0.14,0.04,0.53,0.18,0.4,0.03),j.hex(E(g7,0.8)),j.box(0,g4-0.06,0.236,0.5,0.015,0.01);
    break;
    case'goggles':j.hex(g7),j.box(0,g4+0.17,-0.0365,0.615,0.05,0.597,'tb');
    for(let gu of[-1,1])j.hex(3816010),j.cyl(gu*0.1,g4+0.17,0.22,0.075,0.075,0.06,10,3),j.push().tr(gu*0.1,g4+0.17,0.25).rotX(Math.PI/2),j.hex(g6,220),j.cyl(0,0,0,0.055,0.055,0.01,10,3),j.pop();
    break;
    case'hairShine':j.hex(16777215,170),j.push().tr(-0.12,g4+0.24,0.17).rotZ(0.5),j.box(0,0,0,0.1,0.025,0.02),j.pop(),j.push().tr(-0.08,g4+0.2,0.2).rotZ(0.5),j.box(0,0,0,0.05,0.02,0.02),j.pop();
    break;
    case'goddessCrown':j.hex(g6,120),j.cyl(0,g8+0,0,0.2,0.2,0.05,12,0);
    for(let gZ=0;
    gZ<5;
    gZ++){
      let gT=-0.9+gZ*0.45;
      j.push().tr(Math.sin(gT)*0.2,g8+0.06,Math.cos(gT)*0.2).rotY(gT),j.cyl(0,0,0,0.035,0.005,gZ===2?0.14:0.09,4,1),j.pop();
    }j.hex(g7,220),j.sph(0,g8+0.03,0.205,0.03,0.03,0.02,6,4);
    break;
    case'tiara':j.hex(g6,120),j.push().tr(0,g4+0.27,0.1).rotX(-0.3),j.box(0,0,0.1,0.32,0.03,0.03),j.cyl(0,0.03,0.1,0.04,0.005,0.1,4,1);
    for(let gA of[-1,1])j.cyl(gA*0.09,0.02,0.1,0.028,0.004,0.06,4,1);
    j.hex(g7,230),j.sph(0,0.035,0.12,0.025,0.03,0.015,6,4),j.pop();
    break;
    case'goldEarrings':j.hex(g6,120);
    for(let gS of[-1,1])j.sph(gS*0.3,g4-0.08,0.04,0.025,0.025,0.025,6,4),j.box(gS*0.3,g4-0.04,0.04,0.012,0.04,0.012);
    break;
    case'heartClip':j.hex(g6,60),j.push().tr(0.25,g4+0.25,0.16).rotZ(-0.3),mo(j,0.1),j.pop(),j.hex(g7),j.box(0.13,g4+0.21,0.2,0.05,0.02,0.02);
    break;
    case'batWings':j.bone=0;
    for(let gE of[-1,1]){
      j.push().tr(gE*0.1,0.8,-0.3).rotY(-gE*0.35).rotZ(gE*0.22),j.hex(g6),j.cbox(gE*0.17,0.06,0,0.34,0.035,0.035,0.012),j.cbox(gE*0.34,0.1,0,0.04,0.1,0.03,0.01);
      for(let gR=0;
      gR<3;
      gR++){
        let gj=gE*(0.12+gR*0.1),X1=0.2-gR*0.03;
        j.hex(E(g7,1.3),40),j.box(gj-gE*0.045,0.06-X1/2,-0.004,0.1,X1,0.016),j.hex(g6),j.push().tr(gj,0.06,0).rotZ(-gE*0.15),j.box(0,-X1/2,0,0.022,X1,0.022),j.pop();
      }j.hex(g6),j.cyl(gE*0.36,0.16,0,0.02,0.003,0.06,4,1),j.pop();
    }break;
    case'angelWingsS':case'angelWings':{
      j.bone=0;
      let X2=g5==='angelWings'?1.55:1.25,X3=16777215,X4=g5==='angelWings'?15133951:15922426;
      for(let X5 of[-1,1]){
        j.push().tr(X5*0.1,0.8,-0.31).rotY(-X5*0.35).rotZ(X5*0.3),j.hex(X3,25),j.cbox(X5*0.16*X2,0.05,0,0.34*X2,0.1,0.06,0.03),j.sph(X5*0.32*X2,0.06,0,0.06,0.06,0.035,8,6);
        for(let X6=0;
        X6<5;
        X6++){
          let X7=X5*(0.05+X6*0.075)*X2,X8=(0.14+X6*0.045)*X2;
          j.hex(X6%2?X3:X4,20),j.push().tr(X7,0.02,-0.008-X6*0.004).rotZ(-X5*(0.12+X6*0.05)),j.cbox(0,-X8/2,0,0.075*X2,X8,0.035,0.015),j.pop();
        }g5==='angelWings'&&(j.hex(g2.acc2,180),j.box(X5*0.17*X2,0.1,0.03,0.3*X2,0.018,0.012),j.hex(g2.acc1,150),j.sph(X5*0.02,0.05,0.03,0.03,0.03,0.02,6,4)),j.pop();
      }break;
    }case'tail':case'foxTail':case'tigerTail':case'devilTail':{
      j.bone=0;
      let X9=g5==='foxTail'||g5==='tigerTail'?g2.hair:g5==='devilTail'?g7:g2.acc2??g2.hair;
      if(j.push().tr(0,0.48,-0.15).rotX(-0.9),g5==='foxTail')j.hex(X9),j.sph(0,0.18,0,0.1,0.2,0.1,8,6),j.hex(16777215),j.sph(0,0.36,0,0.065,0.08,0.065,8,6);
      else{
        if(g5==='devilTail')j.hex(X9),j.box(0,0.12,0,0.03,0.24,0.03),j.tr(0,0.24,0).rotX(0.9),j.box(0,0.08,0,0.03,0.16,0.03),j.hex(g2.acc1),j.tr(0,0.17,0),j.cyl(0,0,0,0.06,0.005,0.09,3,1);
        else{
          if(j.hex(X9),j.box(0,0.1,0,0.05,0.22,0.05),j.tr(0,0.2,0).rotX(0.9),j.box(0,0.08,0,0.05,0.18,0.05),g5==='tigerTail'){
            j.hex(g2.acc1);
            for(let Xg=0;
            Xg<3;
            Xg++)j.box(0,-0.06+Xg*0.07,0,0.055,0.02,0.055);
          }
        }
      }j.pop();
      break;
    }case'cape':j.bone=0,j.hex(g2.cape??g7),j.push().tr(0,0.84,-0.14).rotX(0.12),j.cbox(0,-0.2,0,0.42,0.42,0.03,0.01),j.cbox(0,-0.43,-0.02,0.48,0.08,0.03,0.01),j.pop(),j.hex(g6,60);
    for(let XX of[-1,1])j.box(XX*0.13,0.82,0.122,0.04,0.04,0.01);
    break;
    case'scarf':j.bone=0,j.hex(g6),j.cbox(0,0.85,0,0.32,0.07,0.27,0.03),j.push().tr(-0.1,0.83,-0.14).rotX(0.5).rotZ(0.2),j.box(0,-0.1,0,0.07,0.22,0.02),j.pop();
    break;
    case'quiver':j.bone=0,j.hex(9067060),j.push().tr(0.06,0.74,-0.15).rotZ(-0.5),j.cyl(0,-0.15,0,0.05,0.05,0.3,8,3),j.hex(g7);
    for(let XL of[-0.02,0.02])j.box(XL,0.06,0,0.012,0.14,0.012);
    j.hex(16777215);
    for(let XB of[-0.02,0.02])j.box(XB,0.14,0,0.03,0.04,0.008);
    j.pop();
    break;
    case'coat':j.bone=0,j.hex(g6),j.cbox(0,0.5,-0.03,0.4,0.2,0.22,0.03),j.box(0,0.4,-0.08,0.36,0.06,0.12),j.hex(g7);
    for(let Xy of[-1,1])j.box(Xy*0.08,0.78,0.124,0.04,0.2,0.01);
    break;
    case'bolt':j.bone=0,j.hex(g6,255),j.push().tr(0,0.7,0.125),j.box(0.01,0.03,0,0.03,0.07,0.01),j.box(-0.01,-0.02,0,0.03,0.07,0.01),j.pop();
    break;
    case'shell':j.bone=0,j.hex(16766696,60),j.sph(0,0.79,0.125,0.05,0.04,0.015,8,4);
    break;
    case'wrench':j.bone=0,j.hex(12107980),j.push().tr(0.12,0.47,0.15).rotZ(0.5),j.box(0,0,0,0.03,0.18,0.02),j.box(0,0.1,0,0.07,0.04,0.02),j.pop();
    break;
    case'prism':j.bone=0,j.hex(12580095,200),j.push().tr(0,0.73,0.13).rotZ(Math.PI/4),j.box(0,0,0,0.05,0.05,0.015),j.pop();
    break;
    case'gems':j.bone=0,j.hex(g7,220),j.push().tr(0,0.76,0.13).rotZ(Math.PI/4),j.box(0,0,0,0.06,0.06,0.02),j.pop(),j.hex(g2.acc1,150),j.box(0,0.825,0.125,0.18,0.02,0.01);
    break;
    case'fluff':j.bone=0,j.hex(16777215),j.cbox(0,0.85,0,0.34,0.06,0.27,0.03);
    for(let XO of[8,9]){
      j.bone=XO;
      let Xn=(XO===8?1:-1)*0.235;
      j.cbox(Xn,0.56,0,0.13,0.04,0.15,0.02);
    }break;
    case'wraps':for(let XV of[8,9]){
      j.bone=XV;
      let XM=(XV===8?1:-1)*0.235;
      j.hex(16052456),j.box(XM,0.53,0,0.1,0.06,0.11),j.hex(g2.acc1),j.box(XM,0.56,0,0.105,0.012,0.115);
    }break;
    case'pantsChain':j.bone=0,j.hex(g7,60);
    for(let Xm=0;
    Xm<6;
    Xm++){
      let Xf=Xm/5;
      j.box(0.12+Xf*0.06,0.52-Math.sin(Xf*Math.PI)*0.07,0.13,0.025,0.012,0.012);
    }break;
    case'stars':j.bone=0,j.hex(g2.acc1,200);
    for(let [XP,Xp]of[[-0.1,0.74],[0.08,0.62],[0.12,0.8]])j.push().tr(XP,Xp,0.126),le(j,0.025),j.pop();
    break;
    case'note':j.bone=0,j.hex(2779864),j.push().tr(-0.1,0.72,0.13),j.box(0,0,0,0.035,0.03,0.01),j.box(0.016,0.05,0,0.008,0.1,0.01),j.box(0.03,0.09,0,0.03,0.015,0.01),j.pop();
    break;
  }j.bone=1;
}function le(j,g2){
  for(let g3=0;
  g3<5;
  g3++)j.push().rotZ(g3/5*Math.PI*2),j.cyl(0,g2*0.3,0,g2*0.35,0.002,g2*0.7,3,1),j.pop();
  j.sph(0,0,0,g2*0.4,g2*0.4,g2*0.2,6,4);
}function mo(j,g2){
  j.sph(-g2*0.3,g2*0.15,0,g2*0.42,g2*0.42,g2*0.25,8,6),j.sph(g2*0.3,g2*0.15,0,g2*0.42,g2*0.42,g2*0.25,8,6),j.push().rotZ(Math.PI/4),j.box(0,-g2*0.2,0,g2*0.6,g2*0.6,g2*0.45),j.pop();
}function Mo(j,g2,g3){
  let g4=!!g3.pants,g5=g2.top,g6=g2.sleeve??g5,g7=g3.outfit;
  for(let [g8,g9]of[[4,1],[5,-1]]){
    j.bone=g8;
    let gg=g9*0.09,gX=g4?g2.bottom??g2.legs:g2.legs;
    g4?(j.hex(g2.bottom),j.cbox(gg,0.42,0,0.14,0.22,0.15,0.03)):(j.hex(gX),j.box(gg,0.355,0,0.13,0.19,0.14),j.hex(g2.skin),j.box(gg,0.465,0,0.12,0.11,0.13)),j.bone=g8+6,j.hex(g4?g2.legs:gX),j.cbox(gg,0.2,0,0.13,0.2,0.14,0.03),j.box(gg,0.28,0.004,0.124,0.05,0.135),g4&&g2.legs!==g2.bottom&&(j.hex(g2.bottom),j.box(gg,0.3,0,0.135,0.06,0.145)),j.hex(g2.shoes),j.cbox(gg,0.065,0.025,0.16,0.13,0.25,0.03),j.hex(E(g2.shoes,0.7)),j.box(gg,0.012,0.025,0.165,0.025,0.255),j.hex(E(g2.shoes,1.3)),j.box(gg,0.1,0.152,0.08,0.03,0.01,'bk'),g3.armor&&(j.hex(13160672,20),j.cbox(gg,0.2,0.06,0.12,0.14,0.04,0.015));
  }if(j.bone=0,!g3.duck){
    if(g4)j.hex(g2.bottom),j.cbox(0,0.52,0,0.36,0.14,0.24,0.03);
    else{
      if(g3.dress)j.hex(g2.bottom),j.cbox(0,0.48,0,0.38,0.14,0.27,0.03),j.cbox(0,0.4,0,0.48,0.12,0.34,0.03),j.cbox(0,0.33,0,0.52,0.06,0.37,0.02),j.hex(g2.collar,40),j.box(0,0.302,0,0.525,0.02,0.375,'tb');
      else{
        j.hex(g2.bottom),j.cbox(0,0.48,0,0.36,0.14,0.26,0.03),j.cbox(0,0.4,0,0.44,0.1,0.32,0.03),j.hex(E(g2.bottom,1.25)),j.box(0,0.36,0,0.445,0.025,0.325,'tb');
        for(let gL of[-0.14,-0.05,0.05,0.14])j.hex(E(g2.bottom,0.85)),j.box(gL,0.4,0.162,0.015,0.09,0.01,'bk');
      }
    }if(j.hex(g5),j.cbox(0,0.68,0,0.36,0.32,0.24,0.04),j.hex(g2.belt),j.cbox(0,0.54,0,0.37,0.05,0.25,0.015),j.hex(E(g2.belt,1.4),60),j.box(0,0.54,0.128,0.06,0.04,0.01),g7==='suit'){
      j.hex(g2.collar),j.box(0,0.76,0.121,0.12,0.16,0.01),j.hex(g2.tie1),j.box(0,0.74,0.128,0.04,0.16,0.01),j.hex(g2.tie2),j.box(0,0.81,0.13,0.05,0.03,0.01);
      for(let gB=0;
      gB<3;
      gB++)j.box(0,0.7+gB*0.04,0.133,0.04,0.01,0.01);
      j.hex(E(g5,0.8));
      for(let gy of[-1,1])j.push().tr(gy*0.07,0.76,0.124).rotZ(gy*0.35),j.box(0,0,0,0.04,0.17,0.01),j.pop();
      j.hex(15777824,80),j.box(-0.06,0.62,0.124,0.02,0.02,0.01);
    }else{
      if(g7==='shirtTie'){
        j.hex(g2.collar);
        for(let gO of[-1,1])j.push().tr(gO*0.05,0.81,0.122).rotZ(gO*0.6),j.box(0,0,0,0.07,0.05,0.012),j.pop();
        j.hex(g2.tie1),j.box(0,0.73,0.128,0.045,0.14,0.01),j.hex(g2.tie2),j.box(0,0.8,0.13,0.05,0.03,0.01),j.box(0,0.66,0.13,0.03,0.03,0.01),j.hex(E(g5,0.85));
        for(let gn=0;
        gn<3;
        gn++)j.box(0.06,0.62+gn*0.05,0.123,0.012,0.012,0.01);
      }else{
        if(g7==='hoodie'){
          j.hex(g5),j.cbox(0,0.86,-0.1,0.34,0.12,0.12,0.04),j.hex(E(g5,0.8)),j.box(0,0.6,0.123,0.24,0.08,0.01),j.hex(g2.collar),j.box(0,0.82,0.122,0.14,0.04,0.01),j.hex(g2.tie1,60);
          for(let gV of[-1,1])j.box(gV*0.04,0.75,0.128,0.015,0.11,0.01),j.hex(g2.tie2,60),j.box(gV*0.04,0.69,0.13,0.025,0.025,0.012),j.hex(g2.tie1,60);
          j.hex(g2.tie1,120),j.box(0.1,0.73,0.124,0.05,0.05,0.01);
        }else{
          if(g3.miko)j.hex(g2.collar),j.push().tr(-0.04,0.74,0.122).rotZ(0.45),j.box(0,0,0,0.03,0.22,0.01),j.pop(),j.push().tr(0.04,0.74,0.122).rotZ(-0.45),j.box(0,0,0,0.03,0.22,0.01),j.pop(),j.box(0,0.555,0.13,0.12,0.05,0.012);
          else{
            if(g3.gi)j.hex(g2.collar),j.push().tr(-0.03,0.74,0.122).rotZ(0.5),j.box(0,0,0,0.04,0.25,0.01),j.pop(),j.hex(E(g5,0.9)),j.push().tr(0.04,0.74,0.121).rotZ(-0.5),j.box(0,0,0,0.04,0.2,0.01),j.pop();
            else{
              if(g3.sailor)j.hex(g2.collar),j.box(0,0.82,-0.08,0.38,0.06,0.16),j.box(0,0.78,0.121,0.2,0.08,0.01),j.hex(16743112,60),j.box(0,0.75,0.128,0.08,0.05,0.012);
              else{
                if(j.hex(g2.collar),j.box(0,0.8,0.121,0.16,0.06,0.01),j.box(0,0.83,0,0.3,0.04,0.25,'tb'),j.hex(g2.collar,90),j.push().tr(0,0.71,0.125).rotZ(Math.PI/4),j.box(0,0,0,0.045,0.045,0.012),j.pop(),g3.armor&&(j.hex(13160672,25),j.cbox(0,0.7,0.07,0.3,0.2,0.12,0.03),j.hex(g2.collar,80),j.push().tr(0,0.72,0.132).rotZ(Math.PI/4),j.box(0,0,0,0.05,0.05,0.01),j.pop()),g3.android){
                  j.hex(10134461);
                  for(let gM of[0.62,0.66])j.box(0,gM,0.122,0.2,0.012,0.01);
                  j.hex(g2.collar,200),j.box(0.1,0.76,0.124,0.03,0.03,0.01);
                }
              }
            }
          }
        }
      }
    }j.hex(g2.skin),j.box(0,0.86,0,0.1,0.05,0.1);
    for(let [gm,gP]of[[2,1],[3,-1]]){
      j.bone=gm;
      let gp=gP*0.235;
      j.hex(g6),j.cbox(gp,0.75,0,0.11,0.16,0.13,0.03),g3.armor&&(j.hex(13160672,25),j.cbox(gp+gP*0.01,0.8,0,0.13,0.08,0.15,0.03)),j.bone=gm+6,g3.shortSleeve?(j.hex(g6),j.box(gp,0.672,0,0.11,0.04,0.13),j.hex(g2.skin),j.cbox(gp,0.6,0,0.09,0.14,0.1,0.02)):(j.hex(g6),j.cbox(gp,0.615,0,0.105,0.14,0.125,0.03),j.box(gp,0.672,0,0.1,0.04,0.12),j.hex(g3.miko?g6:g2.collar,g3.miko?0:40),j.cbox(gp,0.55,0,g3.miko?0.15:0.115,0.045,g3.miko?0.17:0.135,0.015)),j.hex(g2.gloves??g2.skin),j.box(gp,0.5,0,0.09,0.08,0.1),g3.roselia&&(j.hex(16775926),j.cbox(gp,0.57,0,0.13,0.05,0.15,0.02),j.hex(16765498,60),j.box(gp+gP*0.06,0.6,0.02,0.012,0.012,0.08));
    }g3.roselia&&yo(j,g2);
  }
}function yo(j,g2){
  let g3=(g4,g5,g6,g7,g8,g9=0)=>{
    j.hex(g8,g9),j.push().tr(g4,g5,g6).rotZ(Math.PI/4),j.box(0,0,0,g7,g7,0.01,'bk'),j.pop();
  };
  j.bone=0;
  for(let [g4,g5,g6,g7]of[[0.48,0.19,0.136,3],[0.4,0.24,0.171,4],[0.33,0.26,0.186,5]])for(let g8 of[1,-1])for(let g9=0;
  g9<g7;
  g9++){
    let gg=-g5+(g9+0.5)*(2*g5/g7);
    j.push().tr(0,0,0).rotY(g8<0?Math.PI:0),g3(gg,g4,g6+0.002,2*g5/g7*0.62,(g9+(g4>0.45?1:0))%2?1972264:14688314),j.pop();
  }g3(0,0.71,0.124,0.11,16765498,40),g3(0,0.71,0.127,0.09,14688314,20),j.hex(16777215,80),j.box(-0.015,0.735,0.133,0.012,0.012,0.005),j.hex(14688314);
  for(let gX of[-1,1])j.push().tr(gX*0.04,0.83,0.125).rotZ(gX*0.35),j.box(0,0,0,0.07,0.05,0.012),j.pop(),j.push().tr(gX*0.02,0.79,0.126).rotZ(gX*0.2),j.box(0,0,0,0.025,0.06,0.01),j.pop();
  j.hex(16765498,80),j.box(0,0.83,0.132,0.025,0.025,0.01);
  {
    j.hex(16730778,120);
    for(let gL of[-1,1])j.push().tr(gL*0.012,0.548,0.132).rotZ(Math.PI/4),j.box(0,0,0,0.022,0.022,0.01),j.pop();
    j.push().tr(0,0.535,0.133).rotZ(Math.PI/4),j.box(0,0,0,0.026,0.026,0.01),j.pop();
  }for(let [gB,gy]of[[4,1],[5,-1]]){
    let gO=gy*0.09;
    j.bone=gB,j.hex(14688314),j.box(gO,0.43,0,0.135,0.022,0.145),j.bone=gB+6,g3(gO,0.2,0.073,0.05,16775926),j.hex(14688314);
    for(let gn of[-1,1])j.push().tr(gO+gn*0.03,0.1,0.16).rotZ(gn*0.4),j.box(0,0,0,0.05,0.035,0.012),j.pop();
    j.hex(16730778,90),j.box(gO,0.1,0.168,0.02,0.02,0.01);
  }j.bone=0;
}function ko(j,g2){
  for(let [g4,g5]of[[4,1],[5,-1]]){
    j.bone=g4;
    let g6=g5*0.1;
    j.hex(g2.feet),j.box(g6,0.36,0,0.05,0.16,0.05),j.bone=g4+6,j.box(g6,0.2,0,0.05,0.18,0.05),j.cbox(g6,0.05,0.06,0.18,0.06,0.22,0.02);
    for(let g7 of[-0.05,0.05])j.box(g6+g7,0.05,0.17,0.04,0.05,0.06);
  }j.bone=0,j.hex(g2.body),j.sph(0,0.66,-0.02,0.32,0.3,0.3,14,10),j.hex(E(g2.body,0.85)),j.sph(0,0.5,-0.03,0.27,0.12,0.26,12,6,true),j.hex(g2.chest),j.sph(0,0.74,0.1,0.26,0.17,0.22,12,8),j.hex(2763306),j.push().tr(0,0.62,-0.3).rotX(0.6),j.cbox(0,0,0,0.16,0.1,0.1,0.03),j.pop(),j.hex(g2.ring),j.cyl(0,0.86,0,0.17,0.17,0.05,14,0);
  for(let [g8,g9]of[[2,1],[3,-1]])j.bone=g8,j.hex(g2.wing),j.push().tr(g9*0.29,0.72,-0.02).rotZ(g9*0.15),j.sph(0,0,0,0.07,0.17,0.16,8,6),j.pop(),j.bone=g8+6,j.hex(E(g2.wing,0.8)),j.push().tr(g9*0.3,0.56,0).rotZ(g9*0.1),j.sph(0,0,0,0.06,0.1,0.12,8,6),j.pop(),j.hex(2775720,40),j.box(g9*0.33,0.68,-0.08,0.02,0.08,0.12);
  j.bone=9,j.push().tr(-0.36,0.56,0.16).rotZ(0.12).rotX(0.3),j.hex(15260864);
  for(let gg=0;
  gg<7;
  gg++){
    let gX=gg/7*Math.PI*2;
    j.push().tr(Math.cos(gX)*0.02,-0.16,Math.sin(gX)*0.02).rotZ(Math.cos(gX)*0.5).rotX(Math.sin(gX)*0.5),j.box(0,-0.025,0,0.006,0.05,0.006),j.pop();
  }j.hex(15919836),j.cyl(0,-0.165,0,0.04,0.045,0.02,12,3),j.hex(16514036),j.cyl(0,-0.15,0,0.045,0.043,0.3,12,0),j.hex(16777215,40),j.box(0.022,0,0.022,0.006,0.26,0.006),j.hex(14216368),j.cyl(0,0.15,0,0.043,0.041,0.08,12,0),j.hex(10409562),j.cyl(0,0.23,0,0.041,0.038,0.06,12,0);
  for(let [gL,gB,gy]of[[0.2,0.1,0.34],[-0.24,-0.08,0.3],[0.02,-0.22,0.24]])j.push().tr(0,0.28,0).rotZ(gL).rotX(gB),j.hex(4102710),j.cyl(0,0,0,0.03,0.01,gy,8,1),j.hex(6077512),j.box(0.012,gy*0.4,0.012,0.006,gy*0.6,0.006),j.pop();
  j.pop(),j.bone=1;
  let g3=1.12;
  j.hex(g2.head),j.sph(0,g3,0,0.26,0.25,0.24,14,10),j.hex(E(g2.head,1.25),20),j.sph(-0.06,g3+0.14,0.06,0.1,0.06,0.1,8,5),j.hex(g2.bill),j.cbox(0,g3-0.08,0.24,0.24,0.07,0.16,0.03),j.cbox(0,g3-0.12,0.22,0.2,0.04,0.12,0.02),j.hex(E(g2.bill,0.75)),j.box(-0.05,g3-0.06,0.32,0.03,0.015,0.01),j.box(0.05,g3-0.06,0.32,0.03,0.015,0.01);
  for(let gO of[-1,1])j.hex(16777215),j.sph(gO*0.1,g3+0.04,0.2,0.075,0.08,0.04,10,6),j.hex(g2.eye),j.sph(gO*0.1,g3+0.035,0.235,0.04,0.045,0.02,8,6),j.hex(16777215,150),j.box(gO*0.1+0.015,g3+0.06,0.252,0.015,0.015,0.01);
  j.hex(g2.head),j.push().tr(0,g3+0.24,0).rotZ(0.3),j.box(0,0.04,0,0.03,0.09,0.03),j.pop();
}function be(j,g2,g3=''){
  let g4=et(j),g5=g2||g4.p,g6=g4.look,g7=new k(8192);
  if(g6.duck)return ko(g7,g5),g7.bone=0,sa(g4,g7),g7;
  Mo(g7,g5,g6),g7.bone=1;
  let g8=1.1;
  g7.hex(g5.skin),g7.cbox(0,g8,0,0.5,0.46,0.44,0.04),g7.hex(E(g5.skin,0.93));
  for(let g9 of[-1,1])g7.box(g9*0.25,g8-0.06,0.02,0.02,0.1,0.08);
  xo(g7,g5,g6,g8,g3),po(g7,g5,g6,g8);
  for(let gg of g6.acc||[])uo(g7,g5,g6,g8,gg);
  return g7.bone=0,sa(g4,g7),g7;
}function sa(j,g2){
  let g3=0;
  for(let g4=0;
  g4<g2.n;
  g4++){
    let g5=g2.f[g4*6+1];
    g5>g3&&(g3=g5);
  }j.top=g3;
}function ca(j){
  let g2=et(j);
  if(!g2)return null;
  let g3=g2.look;
  if(g3.duck)return{
    'top':1.35,'hy':1.12,'by':0.7,'bz':-0.31,'fy':0.05,'fz':0.07
  };
  let g4=['long','hime','goddess']['includes'](g3.hairStyle);
  return{
    'top':['fluffy','raato','messy','messyAhoge','rukiBob','spiky','hashatchi']['includes'](g3.hairStyle)?1.41:1.39,'bz':g4?-0.24:-0.135,'fz':0.02
  };
}var pe=j=>et(j)&&et(j).top||1.42,de=Math.round(innerWidth),ue=Math.round(innerHeight),ha=false,ia=()=>de,la=()=>ue,wo=/iPhone|iPad|iPod/['test'](navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,So=()=>!!navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
function yt(){
  let j=document.documentElement,g2=window.visualViewport,g3=Math.round(Math.max(innerWidth,j.clientWidth||0)),g4=Math.round(Math.max(innerHeight,j.clientHeight||0));
  if(g2&&!(document.activeElement&&/^(INPUT|TEXTAREA)$/['test'](document.activeElement['tagName']))&&(g3=Math.max(g3,Math.round(g2.width)),g4=Math.max(g4,Math.round(g2.height))),wo&&So()&&screen.width>0){
    let g6=Math.max(screen.width,screen.height),g7=Math.min(screen.width,screen.height),g8=screen.orientation&&screen.orientation['type']||'';
    (g3>g4||g8.startsWith('landscape')||Math.abs(window.orientation||0)===90)&&Math.abs(g3-g6)<=2&&g4<g7-1&&(g4=g7);
  }if(window.__vpForce&&(g3=window.__vpForce[0],g4=window.__vpForce[1]),j.classList['toggle']('vpfix',g4>Math.round(innerHeight)+1||g3>Math.round(innerWidth)+1),ha&&g3===de&&g4===ue)return false;
  ha=true,de=g3,ue=g4;
  let g5=j.style;
  return g5.setProperty('--vw1',g3/100+'px'),g5.setProperty('--vh1',g4/100+'px'),g5.setProperty('--appw',g3+'px'),g5.setProperty('--apph',g4+'px'),window.dispatchEvent(new Event('vpchange')),true;
}function F1(){
  yt();
  let j=g2=>g2.forEach(g3=>setTimeout(yt,g3));
  addEventListener('resize',()=>yt()),addEventListener('orientationchange',()=>j([60,300,800,1500])),addEventListener('pageshow',()=>j([50,400,1200])),screen.orientation&&screen.orientation['addEventListener']&&screen.orientation['addEventListener']('change',()=>j([50,300,900])),window.visualViewport&&visualViewport.addEventListener('resize',()=>yt()),document.addEventListener('visibilitychange',()=>{
    document.hidden||j([50,500]);
  }),j([100,500,1500,3000]),setInterval(yt,800);
}var at=[{
  'id':'hello','n':'よろしく','a':'wave','x':'よろしく！','ic':'hand','c':'#2fe0ff','r':'N'
},{
  'id':'gg','n':'GG','a':'clap','x':'GG!','ic':'spark','c':'#ffd23f','r':'N'
},{
  'id':'nice','n':'ナイス','a':'thumb','x':'ナイス！','ic':'thumb','c':'#6fe36b','r':'N'
},{
  'id':'thanks','n':'ありがとう','a':'bow','x':'ありがとう','ic':'heart','c':'#ff7ab4','r':'N'
},{
  'id':'sorry','n':'ごめん','a':'sorry','x':'ごめん！','ic':'sweat','c':'#7fb6ff','r':'N'
},{
  'id':'here','n':'こっち','a':'point','x':'こっち！','ic':'arrow','c':'#ff9a3c','r':'N'
},{
  'id':'help','n':'助けて','a':'panic','x':'助けて！','ic':'ex','c':'#ff4f5e','r':'N'
},{
  'id':'dance','n':'ダンス','a':'dance','x':'♪','ic':'note','c':'#c084fc','r':'N'
},{
  'id':'heart','n':'ハート','a':'heart','x':'','ic':'heart','c':'#ff5fa8','r':'R','bp':['f',3]
},{
  'id':'laugh','n':'わらう','a':'laugh','x':'www','ic':'laugh','c':'#ffd23f','r':'R','bp':['p',2]
},{
  'id':'think','n':'かんがえる','a':'think','x':'うーん…','ic':'q','c':'#9fb6ff','r':'R','bp':['f',7]
},{
  'id':'surprise','n':'びっくり','a':'surprise','x':'!?','ic':'ex','c':'#ffb02e','r':'R','bp':['p',4]
},{
  'id':'cry','n':'なく','a':'cry','x':'えーん','ic':'tear','c':'#5ab8ff','r':'R','bp':['f',12]
},{
  'id':'angry','n':'おこる','a':'angry','x':'ムカッ','ic':'anger','c':'#ff3b4e','r':'R','bp':['p',7]
},{
  'id':'cheer','n':'がんばろう','a':'cheer','x':'がんばろう！','ic':'fire','c':'#ff7a2a','r':'R','bp':['f',17]
},{
  'id':'sleep','n':'おやすみ','a':'sleep','x':'Zzz','ic':'zz','c':'#8a9cff','r':'R','bp':['p',9]
},{
  'id':'salute','n':'りょうかい','a':'salute','x':'了解！','ic':'check','c':'#2fe0ff','r':'R','bp':['f',22]
},{
  'id':'shrug','n':'やれやれ','a':'shrug','x':'やれやれ','ic':'sweat','c':'#b8c0d8','r':'R','bp':['p',12]
},{
  'id':'facepalm','n':'あちゃー','a':'facepalm','x':'あちゃー','ic':'sweat','c':'#9fb6ff','r':'SR','bp':['f',27]
},{
  'id':'guts','n':'ガッツ','a':'guts','x':'よっしゃ！','ic':'fire','c':'#ff9a3c','r':'SR','bp':['p',14]
},{
  'id':'shy','n':'てれる','a':'shy','x':'てれっ','ic':'blush','c':'#ff9ac8','r':'SR','bp':['f',33]
},{
  'id':'bye','n':'またね','a':'bye','x':'またね！','ic':'hand','c':'#7ff0d8','r':'SR','bp':['p',17]
},{
  'id':'star','n':'キメポーズ','a':'pose','x':'キラッ☆','ic':'star','c':'#ffe14d','r':'SR','bp':['f',38]
},{
  'id':'ninja','n':'ニンニン','a':'ninja','x':'ニンニン','ic':'shuriken','c':'#b8c0d8','r':'SR','bp':['p',19]
},{
  'id':'rest','n':'ひとやすみ','a':'sit','x':'ふぅ…','ic':'cup','c':'#c8a07a','r':'SR','bp':['f',43]
},{
  'id':'lol','n':'草','a':'rofl','x':'草','ic':'leaf','c':'#6fe36b','r':'SR','bp':['p',22]
},{
  'id':'gogo','n':'いくよ','a':'gogo','x':'いくよ！','ic':'bolt','c':'#ffd23f','r':'SR','bp':['p',24]
},{
  'id':'wow','n':'すごい','a':'wow','x':'すごい！','ic':'spark','c':'#7fe9ff','r':'SR','bp':['f',48]
},{
  'id':'win','n':'やったー','a':'win','x':'やったー！','ic':'crown','c':'#ffd23f','r':'SSR','bp':['p',27]
},{
  'id':'love','n':'だいすき','a':'love','x':'だいすき！','ic':'heart','c':'#ff4fb0','r':'SSR','bp':['p',33]
},{
  'id':'fire','n':'燃えてきた','a':'fired','x':'燃えてきた！','ic':'fire','c':'#ff5a2a','r':'SSR','bp':['p',38]
},{
  'id':'ok','n':'OK','a':'okmaru','x':'OK!','ic':'check','c':'#2fe0ff','r':'SSR','bp':['p',44]
},{
  'id':'groove','n':'ノリノリ','a':'groove','x':'ノリノリ♪','ic':'spark','c':'#ff7ad8','r':'SR','bp':['p',120]
},{
  'id':'hop','n':'ぴょんぴょん','a':'hop','x':'わーい！','ic':'star','c':'#ffe14d','r':'R','bp':['f',140]
},{
  'id':'champ','n':'チャンピオン','a':'champ','x':'いちばん！','ic':'crown','c':'#ffc21a','r':'SSR','bp':['p',160]
},{
  'id':'spin','n':'くるりん','a':'spin','x':'くるっ','ic':'spark','c':'#7fe9ff','r':'SR','bp':['p',190]
},{
  'id':'peace','n':'ピース','a':'peace','x':'ピース！','ic':'hand','c':'#7fffb0','r':'R','bp':['f',210]
},{
  'id':'flex','n':'ムキムキ','a':'flex','x':'ムキッ','ic':'fire','c':'#ff8a3d','r':'SR','bp':['p',230]
},{
  'id':'oi','n':'おーい','a':'oi','x':'おーい！','ic':'hand','c':'#9fd0ff','r':'SR','bp':['f',260]
},{
  'id':'curtsy','n':'ごきげんよう','a':'curtsy','x':'ごきげんよう','ic':'crown','c':'#e8b0ff','r':'SSR','bp':['p',270]
},{
  'id':'hover','n':'ホバーボード','a':'hover','x':'','ic':'bolt','c':'#36f2ff','r':'SSR','sp':1,'ride':1,'dur':12
},{
  'id':'dragon','n':'ミニドラゴン','a':'dragon','x':'','ic':'dragon','c':'#b07aff','r':'SSR','sp':1,'ride':1,'dur':12
}],y0=Object.fromEntries(at.map(j=>[j.id,j])),vo=at.filter(j=>!j.bp&&!j.sp).map(j=>j.id),B1=j=>y0[j]&&y0[j]['dur']||ua,Ht=8,U1=(j,g2)=>at.find(g3=>g3.bp&&g3.bp[0]===j&&g3.bp[1]===g2)||null,pa=false,Q1=j=>{
  pa=!!j;
},Zt=j=>!!y0[j]&&(_0()||!y0[j]['bp']&&!y0[j]['sp']||(w.emotes||[]).includes(j)||!!y0[j]['sp']&&pa),Ro=()=>at.filter(j=>Zt(j.id));
function da(){
  let j=(Array.isArray(w.emoteSet)?w.emoteSet:[]).filter((g2,g3,g4)=>Zt(g2)&&g4.indexOf(g2)===g3).slice(0,Ht);
  for(let g2 of vo){
    if(j.length>=Ht)break;
    j.includes(g2)||j.push(g2);
  }return j;
}var J1=j=>typeof j=='string'&&!!y0[j],ua=3,zo=j=>Math.max(0,Math.min(1,j)),K=(j,g2,g3)=>{
  let g4=zo((j-g2)/(g3-g2));
  return g4*g4*(3-2*g4);
},me={
  'clap':(j,g2)=>{
    let g3=Math.abs(Math.sin(j*11))*0.32;
    return{
      'al':[-1.15,0,-0.1+g3],'ar':[-1.15,0,0.1-g3],'el':1,'er':1,'bob':Math.abs(Math.sin(j*11))*0.012,'hx':-0.08
    };
  },'thumb':(j,g2)=>{
    let g3=K(j,0,0.25),g4=j>0.3?Math.sin((j-0.3)*5)*0.08:0;
    return{
      'ar':[-1.35*g3+g4,0,-0.18*g3],'er':0.25+0.6*g3,'al':[0.35*g3,0,0.55*g3],'el':1.45*g3+0.16,'hz':0.12*g3,'lean':-0.04*g3,'tw':0.12*g3,'bob':Math.abs(Math.sin(j*5))*0.01
    };
  },'bow':j=>{
    let g2=K(j,0.1,0.5)*(1-K(j,1.7,2.2));
    return{
      'lean':0.6*g2,'hx':0.3*g2,'al':[0.12*g2,0,0.04],'ar':[0.12*g2,0,-0.04],'el':0.1,'er':0.1,'kl':0.08,'kr':0.08
    };
  },'sorry':(j,g2)=>{
    let g3=K(j,0,0.25),g4=Math.abs(Math.sin(j*5))*g3;
    return{
      'al':[-1.25*g3,0,-0.42*g3],'ar':[-1.25*g3,0,0.42*g3],'el':1.75*g3+0.16,'er':1.75*g3+0.16,'lean':0.1*g3+g4*0.14,'hx':0.12*g3+g4*0.1,'hz':0.1*g3,'kl':0.1,'kr':0.1
    };
  },'point':j=>{
    let g2=K(j,0,0.2),g3=j>0.3?Math.sin((j-0.3)*7)*0.06:0;
    return{
      'ar':[-1.6*g2+g3,0,-0.12],'er':0.06,'al':[0.35*g2,0,0.55*g2],'el':1.45*g2+0.16,'tw':-0.3*g2,'hy':-0.2*g2,'lean':0.06*g2,'ll':-0.25*g2,'kl':0.15
    };
  },'panic':(j,g2)=>{
    let g3=Math.sin(j*13),g4=Math.cos(j*13);
    return{
      'al':[-1.3+g3*0.75,0,0.55+g4*0.2],'ar':[-1.3-g3*0.75,0,-0.55+g4*0.2],'el':0.5,'er':0.5,'yo':Math.abs(g3)*0.05,'hy':Math.sin(j*3.5)*0.55,'hx':-0.1,'lean':0.08,'ll':Math.max(0,g3)*-0.55,'lr':Math.max(0,-g3)*-0.55,'kl':Math.max(0,g3)*0.9,'kr':Math.max(0,-g3)*0.9
    };
  },'heart':(j,g2)=>{
    let g3=K(j,0,0.3),g4=Math.sin(j*3.2);
    return{
      'al':[-1.05*g3,0,-0.38*g3],'ar':[-1.05*g3,0,0.38*g3],'el':1.15*g3+0.16,'er':1.15*g3+0.16,'hz':g4*0.16*g3,'roll':g4*0.06*g3,'tw':g4*0.06*g3,'bob':Math.abs(g4)*0.015,'kl':0.1,'kr':0.1
    };
  },'love':(j,g2)=>{
    let g3=K(j,0,0.35),g4=Math.sin(j*3.6);
    return{
      'al':[-1.25*g3,0,-0.72*g3],'ar':[-1.25*g3,0,0.72*g3],'el':1.95*g3+0.16,'er':1.95*g3+0.16,'hz':(0.18+g4*0.12)*g3,'hx':0.06*g3,'tw':g4*0.16*g3,'roll':g4*0.07*g3,'bob':Math.abs(g4)*0.02,'kl':0.15+Math.max(0,g4)*0.2,'kr':0.15+Math.max(0,-g4)*0.2
    };
  },'laugh':(j,g2)=>{
    let g3=Math.sin(j*16);
    return{
      'al':[-0.55,0,-0.1],'ar':[-0.55,0,0.1],'el':1.55,'er':1.55,'lean':-0.18+g3*0.04,'hx':-0.28+g3*0.05,'bob':Math.abs(g3)*0.02,'kl':0.1,'kr':0.1
    };
  },'rofl':(j,g2)=>{
    let g3=Math.abs(Math.sin(j*9)),g4=Math.sin(j*18);
    return{
      'lean':0.42+g4*0.03,'hx':-0.45,'hz':Math.sin(j*4.5)*0.12,'ar':[-0.35-g3*0.45,0,-0.12],'er':0.25,'al':[-0.75,0,-0.2],'el':1.6,'kl':0.35,'kr':0.35+g3*0.15,'ll':-0.15,'lr':-0.15-g3*0.12,'yo':-0.03,'bob':g4*0.01
    };
  },'think':(j,g2)=>{
    let g3=K(j,0,0.3);
    return{
      'ar':[-1.45*g3,0,0.2*g3],'er':2.05*g3+0.15,'al':[-0.6*g3,0,-0.35*g3],'el':1.4*g3+0.15,'hz':0.2*g3,'hy':-0.15*g3+Math.sin(j*2)*0.05,'hx':-0.06*g3
    };
  },'surprise':j=>{
    let g2=j<0.4?Math.sin(j/0.4*Math.PI):0,g3=K(j,0,0.12),g4=j>0.5?Math.sin(j*30)*0.015:0;
    return{
      'yo':g2*0.16,'al':[-0.85*g3,0,0.35*g3],'ar':[-0.85*g3,0,-0.35*g3],'el':1.75*g3+0.16,'er':1.75*g3+0.16,'lean':-0.22*g3+g4,'hx':-0.2*g3,'kl':g2*0.55,'kr':g2*0.55,'ll':-g2*0.3,'lr':-g2*0.3
    };
  },'cry':(j,g2)=>{
    let g3=Math.sin(j*9);
    return{
      'al':[-1.55,0,-0.18+g3*0.06],'ar':[-1.55,0,0.18+g3*0.06],'el':2.2,'er':2.2,'hx':0.2,'hy':g3*0.12,'bob':Math.abs(Math.sin(j*4.5))*0.015,'lean':0.08
    };
  },'angry':(j,g2)=>{
    let g3=Math.sin(j*9);
    return{
      'al':[0.15,0,0.5],'ar':[0.15,0,-0.5],'el':1.1,'er':1.1,'lean':0.12,'hx':0.1,'hz':g3*0.05,'ll':-0.35*Math.max(0,g3),'lr':-0.35*Math.max(0,-g3),'kl':0.5*Math.max(0,g3),'kr':0.5*Math.max(0,-g3),'yo':-0.02
    };
  },'cheer':(j,g2)=>{
    let g3=Math.abs(Math.sin(j*6.5)),g4=K(j,0,0.2);
    return{
      'al':[-0.95*g4,0,0.12],'ar':[-0.95*g4,0,-0.12],'el':(2-g3*0.35)*g4+0.16,'er':(2-g3*0.35)*g4+0.16,'yo':-g3*0.025,'kl':0.18+g3*0.15,'kr':0.18+g3*0.15,'ll':-0.08-g3*0.06,'lr':-0.08-g3*0.06,'hx':0.06-g3*0.08,'lean':0.06
    };
  },'fired':(j,g2)=>{
    let g3=K(j,0,0.25);
    return{
      'ar':[-Math.max(0,j-0.2)*11,0,-0.2*g3],'er':0.1,'al':[0.35*g3,0,0.55*g3],'el':1.45*g3+0.16,'lean':0.1*g3,'hz':Math.sin(j*11)*0.05,'hx':0.08,'kl':0.3*g3,'kr':0.3*g3,'ll':-0.12*g3,'lr':-0.12*g3,'yo':-0.03*g3,'tw':Math.sin(j*11)*0.06*g3
    };
  },'sleep':(j,g2)=>{
    let g3=K(j,0,0.4),g4=Math.sin(j*1.6);
    return{
      'al':[-1.15*g3,0,-0.62*g3],'ar':[-1*g3,0,0.15*g3],'el':2.25*g3+0.16,'er':2.35*g3+0.16,'hz':-0.4*g3+g4*0.04,'hx':0.12,'kl':0.15,'kr':0.15,'roll':-0.03+g4*0.03,'bob':g4*0.012,'tw':0.08*g3
    };
  },'salute':j=>{
    let g2=K(j,0,0.25);
    return{
      'ar':[-0.45*g2,0,-1.25*g2],'er':2.15*g2+0.1,'al':[0.04,0,0.05],'hx':-0.06*g2,'lean':-0.04*g2,'kl':0,'kr':0
    };
  },'shrug':(j,g2)=>{
    let g3=K(j,0,0.25),g4=Math.abs(Math.sin(j*3.2));
    return{
      'al':[-0.45*g3,0,0.55*g3],'ar':[-0.45*g3,0,-0.55*g3],'el':1.25*g3,'er':1.25*g3,'hz':0.22*g3,'yo':g4*0.02,'hy':Math.sin(j*2)*0.08
    };
  },'pose':j=>{
    let g2=K(j,0.05,0.3),g3=j<0.3?Math.sin(j/0.3*Math.PI):0;
    return{
      'ar':[-1.2*g2,0,-0.62*g2],'er':2.2*g2+0.1,'al':[0.35*g2,0,0.6*g2],'el':1.5*g2+0.16,'hz':-0.2*g2,'hx':-0.04*g2,'tw':0.22*g2,'roll':-0.06*g2,'ll':0.12*g2,'lr':-0.2*g2,'kr':0.25*g2,'yo':g3*0.08
    };
  },'facepalm':(j,g2)=>{
    let g3=K(j,0,0.3);
    return{
      'ar':[-1.35*g3,0,0.45*g3],'er':2.25*g3+0.1,'hx':0.3*g3,'hy':Math.sin(j*2.4)*0.12*g3,'lean':0.1*g3,'al':[0.1,0,0.08]
    };
  },'guts':(j,g2)=>{
    let g3=j%1.1/1.1,g4=K(g3,0.35,0.55),g5=K(j,0,0.2);
    return{
      'ar':[-1.5*g5+g4*1.75,0,-0.25],'er':1.9*g5+0.16,'al':[0.35*g5,0,0.55*g5],'el':1.45*g5+0.16,'lean':0.06+g4*0.12,'hx':0.08*g4-0.1*(1-g4),'kl':0.15+g4*0.35,'kr':0.15+g4*0.35,'ll':-g4*0.18,'lr':-g4*0.18,'yo':-g4*0.05,'tw':-g4*0.12
    };
  },'shy':(j,g2)=>{
    let g3=K(j,0,0.3),g4=Math.sin(j*2.5);
    return{
      'al':[-1.3*g3,0,-0.2*g3],'ar':[-1.3*g3,0,0.2*g3],'el':2.15*g3+0.16,'er':2.15*g3+0.16,'hx':0.22,'hz':0.15+g4*0.08,'hy':g4*0.1,'kl':0.25,'kr':0.08,'ll':-0.05,'lr':0.05,'roll':g4*0.04,'tw':g4*0.1
    };
  },'ninja':(j,g2)=>{
    let g3=K(j,0,0.25),g4=Math.sin(j*3);
    return{
      'al':[-1.15*g3,0,-0.45*g3],'ar':[-1.15*g3,0,0.45*g3],'el':1.6*g3+0.1,'er':1.6*g3+0.1,'yo':-0.12*g3+Math.abs(Math.sin(j*6))*0.03,'kl':0.6*g3,'kr':0.6*g3,'ll':-0.35*g3,'lr':-0.35*g3,'lean':0.14*g3,'hx':0.05*g3,'hy':g4*0.4*g3,'tw':g4*0.12*g3
    };
  },'bye':(j,g2)=>{
    let g3=Math.sin(j*6),g4=K(j,0,0.2);
    return{
      'ar':[-0.35*g4,0,(-2+g3*0.55)*g4-0.1*(1-g4)],'er':0.15,'al':[0.04,0,0.12],'el':0.2,'hz':-g3*0.08,'tw':g3*0.06,'bob':Math.abs(g3)*0.012,'lean':-0.03
    };
  },'wow':(j,g2)=>{
    let g3=Math.abs(Math.sin(j*15))*0.28,g4=Math.abs(Math.sin(j*5));
    return{
      'al':[-1.45,0,-0.12+g3],'ar':[-1.45,0,0.12-g3],'el':0.85,'er':0.85,'yo':g4*0.09,'kl':(1-g4)*0.35,'kr':(1-g4)*0.35,'ll':-(1-g4)*0.15,'lr':-(1-g4)*0.15,'hx':-0.18
    };
  },'gogo':(j,g2)=>{
    let g3=K(j,0,0.2),g4=j>0.35?Math.abs(Math.sin((j-0.35)*6)):0;
    return{
      'ar':[-1.95*g3,0,-0.1],'er':0.05,'al':[0.55*g3,0,0.25],'el':1.5*g3+0.16,'ll':-0.55*g3,'lr':0.3*g3,'kl':0.35*g3,'kr':0.15*g3,'lean':0.16*g3,'hx':-0.12*g3,'tw':-0.1*g3,'yo':g4*0.05-0.03*g3
    };
  },'okmaru':(j,g2)=>{
    let g3=K(j,0,0.3),g4=Math.sin(j*3);
    return{
      'al':[-0.3*g3,0.5*g3,2.85*g3],'ar':[-0.3*g3,-0.5*g3,-2.85*g3],'el':1*g3+0.16,'er':1*g3+0.16,'hz':g4*0.1*g3,'roll':g4*0.04*g3,'bob':Math.abs(g4)*0.015
    };
  },'groove':(j,g2)=>{
    let g3=Math.sin(j*7),g4=Math.max(0,g3),g5=Math.max(0,-g3);
    return{
      'al':[-0.5,0,1+g4*1.3],'ar':[-0.5,0,-1-g5*1.3],'el':1.1-g4*0.8,'er':1.1-g5*0.8,'roll':g3*0.08,'tw':g3*0.18,'hz':g3*0.12,'bob':Math.abs(g3)*0.03,'kl':0.15+g4*0.3,'kr':0.15+g5*0.3
    };
  },'hop':(j,g2)=>{
    let g3=Math.abs(Math.sin(j*6)),g4=Math.sin(j*12);
    return{
      'al':[-0.2,0,2.5+g4*0.2],'ar':[-0.2,0,-2.5+g4*0.2],'el':0.3,'er':0.3,'yo':g3*0.14,'kl':(1-g3)*0.45,'kr':(1-g3)*0.45,'ll':-(1-g3)*0.2,'lr':-(1-g3)*0.2,'hx':-0.15
    };
  },'champ':(j,g2)=>{
    let g3=K(j,0,0.2),g4=j%0.7/0.7,g5=Math.sin(g4*Math.PI);
    return{
      'ar':[-0.3*g3,0,(-2.1-g5*0.6)*g3],'er':(0.9-g5*0.7)*g3+0.1,'al':[0.35*g3,0,0.55*g3],'el':1.45*g3+0.16,'yo':g5*0.04,'hx':-0.15*g3,'tw':-0.08*g5,'lean':-0.05*g3
    };
  },'spin':(j,g2)=>{
    let g3=K(j,0,0.25),g4=Math.sin(j*4.5);
    return{
      'al':[0,0,1.45*g3],'ar':[0,0,-1.45*g3],'el':0.1,'er':0.1,'tw':g4*0.75*g3,'hy':g4*0.35*g3,'roll':g4*0.06,'bob':Math.abs(g4)*0.02,'kl':0.1,'kr':0.1
    };
  },'peace':(j,g2)=>{
    let g3=K(j,0,0.25),g4=Math.sin(j*3);
    return{
      'ar':[-1.5*g3,0,-0.55*g3],'er':2*g3+0.1,'al':[0.35*g3,0,0.55*g3],'el':1.45*g3+0.16,'hz':(-0.2+g4*0.05)*g3,'tw':0.15*g3,'roll':-0.04*g3,'bob':Math.abs(g4)*0.012,'kl':0.15,'kr':0.05
    };
  },'flex':(j,g2)=>{
    let g3=K(j,0,0.3),g4=Math.abs(Math.sin(j*5))*g3;
    return{
      'al':[0,0,1.5*g3],'ar':[0,0,-1.5*g3],'el':(2.2+g4*0.25)*g3+0.1,'er':(2.2+g4*0.25)*g3+0.1,'hx':-0.12*g3,'lean':-0.05*g3,'yo':-g4*0.02,'kl':0.15,'kr':0.15,'tw':Math.sin(j*2.5)*0.12*g3
    };
  },'oi':(j,g2)=>{
    let g3=K(j,0,0.2),g4=Math.sin(j*7);
    return{
      'al':[-0.2*g3,0,(2.3+g4*0.45)*g3],'ar':[-0.2*g3,0,(-2.3+g4*0.45)*g3],'el':0.25,'er':0.25,'hx':-0.18*g3,'roll':g4*0.05,'bob':Math.abs(g4)*0.015
    };
  },'curtsy':j=>{
    let g2=K(j,0.1,0.55)*(1-K(j,2.1,2.6));
    return{
      'kl':0.55*g2,'kr':0.35*g2,'ll':-0.3*g2,'lr':0.15*g2,'yo':-0.08*g2,'lean':0.22*g2,'hx':0.25*g2,'al':[0.15*g2,0,0.45*g2],'ar':[0.15*g2,0,-0.45*g2],'el':0.2,'er':0.2
    };
  }
},q=(j,g2='currentColor')=>'<path d=\"'+j+'\" fill=\"'+g2+'\"/>',xa={
  'heart':q('M12 21s-7.5-4.6-9.6-9.2C.9 8.5 3 4.8 6.6 4.8c2.1 0 3.5 1.2 4.4 2.6.9-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.7 4.2 7C19.5 16.4 12 21 12 21z'),'star':q('M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z'),'note':q('M9 17.5a3 3 0 1 1-2-2.8V4l11-2v12.5a3 3 0 1 1-2-2.8V6.3l-7 1.3z'),'sweat':q('M14 3c2 3.2 4.5 6.3 4.5 9a4.5 4.5 0 0 1-9 0C9.5 9.3 12 6.2 14 3z')+q('M6 9c1 1.6 2.2 3 2.2 4.4a2.2 2.2 0 0 1-4.4 0C3.8 12 5 10.6 6 9z'),'tear':q('M7 6c1.4 2.3 3 4.4 3 6.2a3 3 0 0 1-6 0C4 10.4 5.6 8.3 7 6z')+q('M17 6c1.4 2.3 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1.6-3.9 3-6.2z'),'ex':q('M10 3h4l-.6 12h-2.8zM12 17.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'),'q':q('M12 2.5c3.6 0 6.2 2.2 6.2 5.4 0 3.8-4.6 4.2-4.6 7h-3.4c0-4.4 4.4-4.6 4.4-6.9 0-1.3-1-2.2-2.6-2.2s-2.6.9-2.8 2.4L5.8 7.6C6.2 4.5 8.6 2.5 12 2.5zM11.9 17.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'),'fire':q('M12 2c1 3.2 5.5 5.3 5.5 10.5A5.5 5.5 0 0 1 12 22a5.5 5.5 0 0 1-5.5-5.5c0-2.8 1.6-4.2 2.6-5.7.4 1.4 1 2.4 2 2.9C10.6 9.9 11.5 6 12 2z'),'thumb':q('M2 10h4v11H2zM8 21V10l4.8-7.6c1.3-.7 2.8.3 2.6 1.8L14.6 9H20a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z'),'spark':q('M12 1.5l2.2 7.3 7.3 2.2-7.3 2.2L12 20.5l-2.2-7.3-7.3-2.2 7.3-2.2z')+q('M19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z'),'anger':q('M9 3h2v4.5L7 9.5 5.5 8 9 6zM15 3h-2v4.5l4 2 1.5-1.5L15 6zM9 21h2v-4.5l-4-2L5.5 16 9 18zM15 21h-2v-4.5l4-2 1.5 1.5L15 18z'),'zz':q('M3 10h7v1.8l-4.3 5.2H10V19H3v-1.8L7.3 12H3zM13 3h8v2l-5 6h5v2h-8v-2l5-6h-5z'),'check':q('M9.5 17.8L3.6 12l2-2 3.9 3.9L18.4 5l2 2z'),'hand':q('M7 12V5.5a1.5 1.5 0 0 1 3 0V11h.5V3.5a1.5 1.5 0 0 1 3 0V11h.5V4.5a1.5 1.5 0 0 1 3 0V12h.5V7.5a1.5 1.5 0 0 1 3 0V15a7 7 0 0 1-13.4 2.8L4.2 13a1.5 1.5 0 0 1 2.6-1.4z'),'arrow':q('M3 10h11V5l7 7-7 7v-5H3z'),'laugh':q('M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z','#ffd23f')+q('M6.5 9.5l2.6-1.3M17.5 9.5l-2.6-1.3')+'<path d=\"M6.5 9.5l2.6-1.3M17.5 9.5l-2.6-1.3\" stroke=\"#3a2a10\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\"/>'+q('M6.5 13h11a5.5 5.5 0 0 1-11 0z','#3a2a10'),'blush':'<ellipse cx=\"6.5\" cy=\"13\" rx=\"3.5\" ry=\"2\" fill=\"currentColor\"/><ellipse cx=\"17.5\" cy=\"13\" rx=\"3.5\" ry=\"2\" fill=\"currentColor\"/><path d=\"M4 9l3-2M20 9l-3-2\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>','crown':q('M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z'),'shuriken':q('M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z')+'<circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#0b1030\"/>','cup':q('M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 9h2a2.5 2.5 0 0 1 0 5h-2v-2h2a.5.5 0 0 0 0-1h-2zM3 20h14v1.5H3z')+'<path d=\"M8 2.5c-1 1.2 1 1.8 0 3.2M11.5 2.5c-1 1.2 1 1.8 0 3.2\" stroke=\"currentColor\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/>','leaf':q('M20 3C9 3 4 8.5 4 15c0 2 .6 3.6 1.4 4.8L3.5 21.7l1.2 1.2 2-2c1.2.8 2.8 1.3 4.6 1.3C18 22.2 21 15 20 3zM8 17.5c2-4 5-7 9-9-3 2.6-5.6 5.6-7.6 9.6z'),'bolt':q('M13.5 2L4 13.5h6.5L9.5 22 20 9.5h-6.5z'),'dragon':q('M3 9l5 1.5L11 5l1.5 4.5L17 6l-1 4 4-1-2.5 4.5L22 15l-5 1-2 4-2-3-3 2v-3l-4-1 3-2.5z')
},Lt=(j,g2='')=>'<svg class=\"emic '+g2+'\" viewBox=\"0 0 24 24\">'+(xa[j]||xa.star)+'</svg>',Io=(j,g2)=>{
  let g3=y0[j];
  return g3?'<div class=\"emb\" style=\"--ec:'+g3.c+'\">'+(g2?'<small>'+wt(g2)+'</small>':'')+'<span class=\"embi\">'+Lt(g3.ic)+(g3.x?'<b>'+wt(g3.x)+'</b>':'')+'</span></div>':'';
},wt=j=>String(j??'').replace(/[&<>"']/g,g2=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;','\'':'&#39;'
}[g2])),Nt=new Map(),kt=null;
function Po(){
  return kt||(kt=document.createElement('div'),kt.id='emol',document.body['appendChild'](kt)),kt;
}function q1(j,g2,g3){
  if(!y0[g2])return;
  let g4=Nt.get(j);
  g4||(g4={
    'el':document.createElement('div')
  },g4.el['className']='embw',Po().appendChild(g4.el),Nt.set(j,g4)),g4.el['innerHTML']=Io(g2,g3),g4.until=performance.now()+ua*1000,g4.el['classList']['remove']('out'),g4.el['style']['display']='none',g4.seen=false,g4.el['firstChild']['classList']['remove']('pop'),g4.el['offsetWidth'],g4.el['firstChild']['classList']['add']('pop');
}function g1(j){
  let g2=performance.now();
  for(let [g3,g4]of Nt){
    if(g2>g4.until){
      g4.el['classList']['contains']('out')||(g4.el['classList']['add']('out'),setTimeout(()=>{
        performance.now()>g4.until&&(g4.el['remove'](),Nt.delete(g3));
      },250));
      continue;
    }let g5=j&&j.get?j.get(g3):null;
    if(!g5){
      g4.el['style']['display']='none';
      continue;
    }g4.el['style']['display']='',g4.el['style']['transform']='translate('+g5[0]['toFixed'](1)+'px,'+g5[1]['toFixed'](1)+'px)';
  }
}var ba=0;
function tf(){
  let j=performance.now();
  return j-ba<1200?false:(ba=j,true);
}function ef(j,g2,g3){
  let g4=document.getElementById('emw');
  if(g4){
    g4.remove();
    return;
  }let g5=da(),g6=document.createElement('div');
  g6.id='emw',g6.innerHTML='<div class=\"emwh\"><b>エモート</b><button class=\"emwe\" data-ed>編集</button></div><div class=\"emwg\">'+g5.map((gO,gn)=>{
    let gV=y0[gO];
    return'<button class=\"emwb\" data-e=\"'+gO+'\" style=\"--ec:'+gV.c+';--i:'+gn+'\">'+Lt(gV.ic)+'<small>'+wt(gV.n)+'</small></button>';
  }).join('')+'</div>',document.body['appendChild'](g6);
  let g7=g2.getBoundingClientRect(),g8=g6.offsetWidth,g9=g6.offsetHeight,gg=g7.left+g7.width/2-g8/2,gX=g7.top-g9-8;
  gX<6&&(gX=g7.bottom+8),gg=Math.max(6,Math.min(ia()-g8-6,gg)),g6.style['left']=gg+'px',g6.style['top']=Math.max(6,Math.min(la()-g9-6,gX))+'px';
  let gL=()=>{
    g6.classList['add']('out'),setTimeout(()=>g6.remove(),160),removeEventListener('pointerdown',gB,true);
  },gB=gO=>{
    !g6.contains(gO.target)&&!g2.contains(gO.target)&&gL();
  };
  setTimeout(()=>addEventListener('pointerdown',gB,true),0);
  let gy=null;
  g6.onpointerdown=gO=>{
    gy=gO.target['closest']('[data-e],[data-ed]'),gO.stopPropagation();
  },g6.onpointerup=gO=>{
    let gn=gO.target['closest']('[data-e],[data-ed]');
    if(!(!gn||gn!==gy)){
      if(gy=null,gO.preventDefault(),gn.dataset['e']){
        gL(),g3(gn.dataset['e']);
        return;
      }gL(),_o(j);
    }
  };
}function _o(j){
  let g2=da(),g3={
    'N':'#9fb2e0','R':'#6ab8ff','SR':'#c084fc','SSR':'#ffc21a'
  },g4=g5=>{
    g5.querySelector('#emset').innerHTML=Array.from({
      'length':Ht
    },(g6,g7)=>{
      let g8=g2[g7],g9=y0[g8];
      return g9?'<button class=\"emsl\" data-rm=\"'+g8+'\" style=\"--ec:'+g9.c+'\">'+Lt(g9.ic)+'<small>'+wt(g9.n)+'</small></button>':'<span class=\"emsl none\"></span>';
    }).join(''),g5.querySelector('#emall').innerHTML=at.map(g6=>{
      let g7=Zt(g6.id),g8=g2.includes(g6.id);
      return'<button class=\"emc '+(g7?'':'lock')+' '+(g8?'on':'')+'\" data-ad=\"'+g6.id+'\" style=\"--ec:'+g6.c+';--rc:'+g3[g6.r]+'\">'+Lt(g6.ic)+'<b>'+wt(g6.n)+'</b><small>'+(g7?g8?'セット中':g6.x||'　':g6.sp?'ショップ':'バトルパス'+(g6.bp[0]==='p'?'（パス）':'')+' Lv.'+g6.bp[1])+'</small><i class=\"emr\">'+g6.r+'</i></button>';
    }).join(''),g5.querySelector('#emcnt').textContent=Ro().length+'/'+at.length+' 所持';
  };
  j.modal('エモート','<p class=\"note\" style=\"margin:0 0 .4em\">ホーム（パーティ）・マッチング画面・試合中に使えます。下の一覧から押すとセット（8つ）に入り、セットの物を押すと外せます。</p>\n<div class=\"emset\" id=\"emset\"></div><div class=\"emhd\"><b>エモート一覧</b><small id=\"emcnt\"></small></div><div class=\"emall\" id=\"emall\"></div>',g5=>{
    g4(g5),g5.querySelector('.mc').addEventListener('click',g6=>{
      let g7=g6.target['closest']('[data-rm]'),g8=g6.target['closest']('[data-ad]');
      if(g7)g2=g2.filter(g9=>g9!==g7.dataset['rm']);
      else{
        if(g8){
          let g9=g8.dataset['ad'];
          if(!Zt(g9)){
            j.app['snd']['sfx']('ng'),j.toastHome&&j.toastHome('バトルパスのLv.'+y0[g9]['bp'][1]+(y0[g9]['bp'][0]==='p'?'（パス報酬）':'')+'で手に入ります');
            return;
          }if(g2.includes(g9))g2=g2.filter(gg=>gg!==g9);
          else{
            if(g2.length>=Ht){
              j.app['snd']['sfx']('ng'),j.toastHome&&j.toastHome('セットは8つまでです。セットの物を押して外してください');
              return;
            }else g2.push(g9);
          }
        }else return;
      }j.app['snd']['sfx']('tick'),w.emoteSet=g2.slice(),pt(),g4(g5);
    });
  },'emm wide');
}var ot={
  'acyan':{
    'n':'ネオンリング','r':'SR','d':'3本の光の輪がキャラのまわりを回る','c':[0.25,0.9,1],'aura':'ring'
  },'agold':{
    'n':'ゴールドジャイロ','r':'SSR','d':'金色の輪がジャイロのように回り、光のつぶが立ちのぼる','c':[1,0.78,0.25],'aura':'gyro','up':1
  },'aviolet':{
    'n':'バイオレットジャイロ','r':'SR','d':'紫の輪がななめに回る','c':[0.7,0.4,1],'aura':'gyro'
  },'aprism':{
    'n':'プリズムリング','r':'SSR','d':'虹色の輪と波動','c':'rb','aura':'ring','wave':1
  },'hcyan':{
    'n':'サイバーサークル','r':'SSR','d':'足元で何重ものサイバーな円が回りながら光る','c':[0.25,0.95,0.9],'hud':1
  },'hpink':{
    'n':'サイバーサークル・マゼンタ','r':'SR','d':'足元でマゼンタの円が回る','c':[1,0.3,0.75],'hud':1
  },'hgold':{
    'n':'サイバーサークル・ゴールド','r':'SR','d':'足元で金色の円が回る','c':[1,0.8,0.3],'hud':1
  },'scyan':{
    'n':'ホロスキャン','r':'SSR','d':'サイバーな円が体を上下にスキャンする','c':[0.3,0.95,1],'scan':1
  },'sred':{
    'n':'ホロスキャン・レッド','r':'SR','d':'赤い円が体を上下にスキャンする','c':[1,0.3,0.35],'scan':1
  },'ccyan':{
    'n':'キューブライズ・シアン','r':'SR','d':'足元からシアンのキューブが浮かび上がる','c':[0.3,0.9,1],'cube':1
  },'cpink':{
    'n':'キューブライズ・ピンク','r':'SR','d':'足元からピンクのキューブが浮かび上がる','c':[1,0.4,0.8],'cube':1
  },'clime':{
    'n':'キューブライズ・ライム','r':'SR','d':'足元から黄緑のキューブが浮かび上がる','c':[0.55,1,0.35],'cube':1
  },'cgold':{
    'n':'キューブライズ・ゴールド','r':'SSR','d':'足元から金色のキューブが浮かび上がる','c':[1,0.8,0.3],'cube':1
  },'cviolet':{
    'n':'キューブライズ・バイオレット','r':'SR','d':'足元から紫のキューブが浮かび上がる','c':[0.65,0.45,1],'cube':1
  },'cmix':{
    'n':'カラフルキューブ','r':'SSR','d':'いろんな色のキューブがにぎやかに浮かび上がる','c':'rb','cube':2
  },'tdata':{
    'n':'データストリーム','r':'SR','d':'走った跡にデータのブロックが散らばる','c':[0.3,1,0.6],'trail':'cube'
  },'tline':{
    'n':'ネオンライン','r':'SR','d':'腰の高さに光のラインを引いて走る','c':[0.25,0.7,1],'trail':'line'
  },'twing':{
    'n':'ツインリボン','r':'SR','d':'両わきから2本の光のリボンがのびる','c':[1,0.4,0.85],'trail':'twin'
  },'tbolt':{
    'n':'ライトニング','r':'SSR','d':'足あとにイナズマが走る','c':[0.55,0.85,1],'trail':'bolt'
  },'fspark':{
    'n':'スパークステップ','r':'R','d':'足元から火花が飛び散る','c':[1,0.7,0.25],'foot':'spark'
  },'fglitch':{
    'n':'グリッチステップ','r':'SR','d':'足元にノイズのタイルがちらつく','c':[1,0.3,0.6],'foot':'glitch'
  },'fcyber':{
    'n':'サイバーフルセット','r':'SSR','d':'足元のサイバーサークル・体をなぞるホロスキャン・浮かぶキューブ・光のラインが全部つく','c':[0.3,0.95,1],'hud':1,'scan':1,'cube':3,'trail':'line'
  }
},Ma=20,Xt=j=>_0()||dt((w.charXp||{
})[j]||0)>=Ma,ma=new WeakMap();
function Ao(j){
  let g2=ma.get(j);
  if(g2)return g2;
  g2={
  };
  let g3=16777215,g4=new k(400);
  g4.hex(g3,255),g4.box(0,0,0,1,1,1),g2.cube=j.upload(g4),g4=new k(400),g4.hex(g3,255),g4.box(0,0,0,0.05,0.12,1),g2.line=j.upload(g4),g4=new k(1600),g4.hex(g3,255);
  for(let g7=0;
  g7<6;
  g7++){
    let g8=g7/6*Math.PI*2+Math.PI/6;
    g4.push().tr(Math.sin(g8)*0.433,0,Math.cos(g8)*0.433).rotY(g8+Math.PI/2),g4.box(0,0,0,0.5,0.02,0.05),g4.pop();
  }g2.hex=j.upload(g4),g4=new k(2400),g4.hex(g3,255);
  for(let g9=0;
  g9<20;
  g9++){
    let gg=g9/20*Math.PI*2;
    g4.push().tr(Math.sin(gg)*0.5,0,Math.cos(gg)*0.5).rotY(gg+Math.PI/2),g4.box(0,0,0,0.17,0.015,0.04),g4.pop();
  }g2.ring=j.upload(g4),g4=new k(3000),g4.hex(g3,255);
  for(let gX=0;
  gX<24;
  gX++){
    if(gX%6===5)continue;
    let gL=(gX+0.5)/24*Math.PI*2,gB=gX%6===0?0.17:0.23;
    g4.push().tr(Math.sin(gL),0,Math.cos(gL)).rotY(gL+Math.PI/2),g4.box(0,0,0,gB,0.07,0.05),g4.pop();
  }for(let gy=0;
  gy<4;
  gy++){
    let gO=gy/4*Math.PI*2;
    g4.push().tr(Math.sin(gO)*1.04,0,Math.cos(gO)*1.04).rotY(gO),g4.box(0,0,0,0.05,0.12,0.05),g4.pop();
  }g2.dring=j.upload(g4);
  let g5=(gn,gV,gM,gm,gP,gp=0.02,gF=1)=>{
    let gi=Math.max(2,Math.ceil(Math.abs(gm-gM)*gV*10));
    for(let gJ=0;
    gJ<gi;
    gJ++){
      let gw=gM+(gm-gM)*(gJ+0.5)/gi,gr=Math.abs(gm-gM)*gV/gi*gF;
      gn.push().tr(Math.sin(gw)*gV,0,Math.cos(gw)*gV).rotY(gw+Math.PI/2),gn.box(0,0,0,gr,gp,gP),gn.pop();
    }
  },g6=Math.PI*2;
  g2.hud=[],g4=new k(6000),g4.hex(g3,255),g5(g4,1,0,g6,0.025,0.02,1.02);
  for(let gn=0;
  gn<8;
  gn++)g5(g4,1.07,gn/8*g6,gn/8*g6+0.35,0.05);
  g2.hud['push'](j.upload(g4)),g4=new k(6000),g4.hex(g3,255);
  for(let gV=0;
  gV<3;
  gV++)g5(g4,0.86,gV/3*g6,gV/3*g6+1.4,0.09);
  for(let gM=0;
  gM<3;
  gM++)g5(g4,0.86,gM/3*g6+1.6,gM/3*g6+1.85,0.05);
  g2.hud['push'](j.upload(g4)),g4=new k(6000),g4.hex(g3,255);
  for(let gm=0;
  gm<48;
  gm++){
    let gP=gm/48*g6,gp=gm%6?0.06:0.13;
    g4.push().tr(Math.sin(gP)*(0.73-gp/2),0,Math.cos(gP)*(0.73-gp/2)).rotY(gP),g4.box(0,0,0,0.018,0.02,gp),g4.pop();
  }g2.hud['push'](j.upload(g4)),g4=new k(6000),g4.hex(g3,255);
  for(let gF=0;
  gF<16;
  gF++)g5(g4,0.56,gF/16*g6,gF/16*g6+0.22,0.04);
  g5(g4,0.48,0,g6,0.015,0.02,1.02),g2.hud['push'](j.upload(g4)),g4=new k(6000),g4.hex(g3,255),g5(g4,0.36,0,2.2,0.06),g5(g4,0.36,3.14,5.3,0.06),g5(g4,0.2,0,g6,0.02,0.02,1.02);
  for(let gi=0;
  gi<4;
  gi++)g4.push().rotY(gi*Math.PI/2),g4.box(0,0,0.1,0.015,0.02,0.08),g4.pop();
  g2.hud['push'](j.upload(g4)),g2.bolt=[];
  for(let gJ=0;
  gJ<3;
  gJ++){
    let gw=new k(1200),gr=(gD=>()=>(gD=gD*16807%2147483647)/2147483647)(gJ*331+7),gC=0,gY=0,gW=-0.5;
    gw.hex(g3,255);
    for(let gD=1;
    gD<=5;
    gD++){
      let gs=-0.5+gD/5,gH=gD===5?0:(gr()-0.5)*0.3,gd=gD===5?0:gr()*0.12,gv=gH-gC,gh=gd-gY,gk=gs-gW,gc=Math.hypot(gv,gh,gk);
      gw.push().tr((gC+gH)/2,(gY+gd)/2,(gW+gs)/2).rotY(Math.atan2(gv,gk)).rotX(-Math.asin(gh/gc)),gw.box(0,0,0,0.03,0.03,gc+0.02),gw.pop(),gC=gH,gY=gd,gW=gs;
    }g2.bolt['push'](j.upload(gw));
  }return g2.B=new Float32Array(256),g2.B['set'](C(),0),g2.T=C(),ma.set(j,g2),g2;
}var ya=j=>{
  let g2=j%1*6,g3=g2-Math.floor(g2),g4=Math.floor(g2)%6;
  return[[1,g3,0],[1-g3,1,0],[0,1,g3],[0,1-g3,1],[g3,0,1],[1,0,1-g3]][g4]['map'](g5=>0.08+g5*0.95);
},E0=(j,g2,g3=0,g4=0.42)=>(j.c==='rb'?ya(g2*0.25+g3):j.c).map(g5=>g5*g4),Eo=(j,g2)=>{
  j[8]*=g2,j[9]*=g2,j[10]*=g2;
};
function To(j,g2,g3,g4){
  let g5=j.fxs||(j.fxs={
    'tr':[],'ft':[],'up':[],'px':j.x,'pz':j.z,'d':0,'dd':0,'ph':0,'side':1
  });
  for(let gy of[g5.tr,g5.ft,g5.up]){
    for(let gO of gy)gO.t-=g3;
    for(;
    gy.length&&gy[0]['t']<=0;
    )gy.shift();
  }let g6=j.x,g7=j.z,g8=j.yaw,g9=j.ground===false?j.gy??j.y:j.y;
  if(g4){
    g5.ph+=g3*2.4;
    let gn=0.85;
    g6=j.x+Math.cos(g5.ph)*gn,g7=j.z+Math.sin(g5.ph)*gn,g8=Math.atan2(-Math.sin(g5.ph),Math.cos(g5.ph));
  }let gg=g6-g5.px,gX=g7-g5.pz,gL=Math.hypot(gg,gX);
  g5.px=g6,g5.pz=g7;
  let gB=gL/Math.max(g3,0.001)>1.2&&gL<2;
  if(g2.up&&Math.random()<g3*9&&g5.up['push']({
    'x':j.x+(Math.random()-0.5)*0.7,'y':j.y+0.1+Math.random()*0.5,'z':j.z+(Math.random()-0.5)*0.7,'t':1.2,'t0':1.2,'s':0.035+Math.random()*0.03,'k':Math.random(),'rise':1.1
  }),g2.cube){
    let gV=j._fxGy??j.y,gM=g3*(g2.cube===2?16:g2.cube===3?6:12);
    for(;
    gM>0;
    ){
      if(Math.random()<gM){
        let gm=Math.random()*6.28,gP=0.15+Math.random()*0.45,gp=1.1+Math.random()*0.7;
        g5.up['push']({
          'x':j.x+Math.cos(gm)*gP,'y':gV+0.02,'z':j.z+Math.sin(gm)*gP,'t':gp,'t0':gp,'s':0.08+Math.random()*0.08,'k':Math.random(),'rise':1.3+Math.random()*0.7,'cb':1,'sp':(Math.random()-0.5)*4
        });
      }gM-=1;
    }
  }if(g5.up['length']>90&&g5.up['splice'](0,g5.up['length']-90),!gB)return g5.lt=null,g5;
  if(g5.d+=gL,g5.dd+=gL,g2.trail){
    let gF=Math.sin(g8),gi=Math.cos(g8);
    if(g2.trail==='cube'){
      if(g5.d>0.18){
        g5.d=0;
        for(let gJ=0;
        gJ<2;
        gJ++)g5.tr['push']({
          'x':g6-gF*0.3+(Math.random()-0.5)*0.5,'y':g9+0.15+Math.random()*0.9,'z':g7-gi*0.3+(Math.random()-0.5)*0.5,'t':0.9,'s':0.05+Math.random()*0.07,'r':Math.random()*6,'k':Math.random()
        });
      }
    }else{
      let gw=g2.trail==='twin'?[[0.32,0.75],[-0.32,0.75]]:g2.trail==='bolt'?[[0,0.06]]:[[0,0.85]],gr=g5.lt||(g5.lt=gw.map(()=>null));
      g5.d>(g2.trail==='bolt'?0.55:0.28)&&(g5.d=0,gw.forEach(([gC,gY],gW)=>{
        let gD=g6+gi*gC-gF*0.25,gs=g7-gF*gC-gi*0.25,gH=g9+gY,gd=gr[gW];
        if(gd){
          let gv=gD-gd[0],gh=gs-gd[2],gk=Math.hypot(gv,gh);
          if(gk>0.05&&gk<2){
            let gc=C();
            d(gc,(gD+gd[0])/2,(gH+gd[1])/2,(gs+gd[2])/2,Math.atan2(gv,gh),0,0,1),Eo(gc,gk+0.04),g5.tr['push']({
              'm':gc,'t':g2.trail==='bolt'?0.35:0.6,'v':Math.floor(Math.random()*3),'k':gW*0.15
            });
          }
        }gr[gW]=[gD,gH,gs];
      }));
    }g5.tr['length']>60&&g5.tr['splice'](0,g5.tr['length']-60);
  }if(g2.foot&&g5.dd>0.5){
    g5.dd=0,g5.side=-g5.side;
    let gC=Math.sin(g8),gY=Math.cos(g8),gW=g5.side*0.12,gD=g6+gY*gW,gs=g7-gC*gW;
    if(g2.foot==='spark')for(let gH=0;
    gH<6;
    gH++){
      let gd=Math.random()*6.28,gv=0.8+Math.random()*1.4;
      g5.ft['push']({
        'k':'sp','x':gD,'y':g9+0.04,'z':gs,'vx':Math.cos(gd)*gv,'vy':1+Math.random()*1.5,'vz':Math.sin(gd)*gv,'t':0.45,'t0':0.45
      });
    }else{
      if(g2.foot==='glitch'){
        for(let gh=0;
        gh<4;
        gh++)g5.ft['push']({
          'k':'gl','x':gD+(Math.random()-0.5)*0.5,'y':g9+0.02,'z':gs+(Math.random()-0.5)*0.5,'s':0.08+Math.random()*0.1,'t':0.5+Math.random()*0.3,'t0':0.8
        });
      }else g5.ft['push']({
        'k':'hx','x':gD,'y':g9+0.03,'z':gs,'r':Math.random()*1,'t':0.6,'t0':0.6
      });
    }g5.ft['length']>50&&g5.ft['splice'](0,g5.ft['length']-50);
  }return g5;
}function Oo(j,g2,g3={
}){
  let g4=g2&&g2.fx&&ot[g2.fx];
  if(!g4||!j.bonesId)return;
  let g5=performance.now()/1000,g6=Math.min(0.1,Math.max(0,g5-(g2._fxT??g5)));
  g2._fxT=g5;
  {
    let gB=g2.ground===false?g2.gy??g2.y:g2.y;
    Number.isFinite(gB)||(gB=Number.isFinite(g2.y)?g2.y:0),g2._fxGy==null||!Number.isFinite(g2._fxGy)||Math.abs(gB-g2._fxGy)>12?g2._fxGy=gB:g2._fxGy+=(gB-g2._fxGy)*Math.min(1,g6*5);
  }g2.fxs&&!(Number.isFinite(g2.fxs['px'])&&Number.isFinite(g2.fxs['pz']))&&(g2.fxs=null);
  let g7=To(g2,g4,g6,!!g3.demo),g8=Ao(j),g9=g3.alpha??1,gg=g5,gX=g8.T,gL=j.chr;
  if(j.chr=null,g9<=0.02){
    j.chr=gL;
    return;
  }if(j.useMain(),j.fxOn(),g4.aura&&g3.aura!==false){
    let gy=g2._fxGy,gO=g2.y+0.8,gn=g2.x,gV=g2.z;
    if(g4.aura==='ring')for(let gM=0;
    gM<3;
    gM++){
      let gm=[0.22,0.85,1.5][gM],gP=[0.62,0.5,0.42][gM],gp=E0(g4,gg,gM*0.2,0.36);
      d(gX,gn,g2.y+gm+Math.sin(gg*2+gM)*0.04,gV,gg*(gM%2?-1.6:1.2)+gM,0,0,gP),j.setObj(gX,g8.B,0,null,-(0.75+Math.sin(gg*4+gM*2)*0.2)*g9,gp,true),j.drawMesh(g8.dring);
    }if(g4.aura==='gyro')for(let gF=0;
    gF<3;
    gF++){
      let gi=E0(g4,gg,gF*0.25,0.36);
      d(gX,gn,gO,gV,gg*(0.9+gF*0.35)+gF*2.1,0.9+gF*0.35,gg*0.7+gF,0.6-gF*0.04),j.setObj(gX,g8.B,0,null,-0.7*g9,gi,true),j.drawMesh(g8.dring);
    }if(g4.aura==='wave'||g4.wave){
      let gJ=g4.aura==='wave'&&g4.c[0]>0.9?0.9:1.2;
      for(let gw=0;
      gw<3;
      gw++){
        let gr=(gg/gJ+gw/3)%1,gC=g4.aura==='wave'&&g4.c[0]>0.9?Math.pow(Math.max(0,Math.sin(gg*7)),4)*0.3:0,gY=E0(g4,gg,gw*0.3,0.5);
        d(gX,gn,gO-0.1,gV,gw*0.7,0,0,0.45+gr*1.2+gC),j.setObj(gX,g8.B,0,null,-(1-gr)*(1-gr)*0.9*g9,gY,true),j.drawMesh(g8.ring),d(gX,gn,gy+0.04,gV,-gw*0.7,0,0,0.5+gr*1.5),j.setObj(gX,g8.B,0,null,-(1-gr)*0.7*g9,gY,true),j.drawMesh(g8.ring);
      }
    }if(g4.aura!=='wave'){
      let gW=E0(g4,gg,0.3);
      d(gX,gn,gy+0.03,gV,gg*0.8,0,0,0.85+Math.sin(gg*3)*0.05),j.setObj(gX,g8.B,0,null,-0.35*g9,gW,true),j.drawMesh(g8.ring);
    }
  }if(g4.hud||g4.scan){
    let gD=g2._fxGy,gs=[0.35,-0.8,0.22,-1.3,1.8],gH=[0.55,0.85,0.5,0.7,0.9],gd=(gv,gh,gk)=>{
      for(let gc of[0,2,4]){
        let gb=E0(g4,gg,gc*0.1,0.4),gG=0.75+Math.sin(gg*(3+gc)+gc*1.7)*0.25;
        d(gX,g2.x,gv+gc*0.002,g2.z,gg*gs[gc]+gc,0,0,gh*(1+Math.sin(gg*2.2+gc)*0.015)),j.setObj(gX,g8.B,0,null,-gH[gc]*gG*gk*g9,gb,true),j.drawMesh(g8.hud[gc]);
      }
    };
    if(g4.hud&&gd(gD+0.03,0.62+Math.sin(gg*1.5)*0.02,1),g4.scan){
      let gv=Math.sin(gg*1.7)*0.5+0.5,gh=g2.y+0.08+gv*1.55;
      gd(gh,0.44,0.95);
      let gk=E0(g4,gg,0,0.4);
      for(let gc of[0])d(gX,g2.x,gh+gc,g2.z,-gg,0,0,0.46),j.setObj(gX,g8.B,0,null,-0.25*g9,gk,true),j.drawMesh(g8.ring);
    }
  }for(let gb of g7.up){
    let gG=gb.t/gb.t0,gx=1-gG,gK=gb.cb&&g4.cube===2?ya(gb.k).map(gN=>gN*0.34):E0(g4,gg,gb.k,gb.cb?0.34:0.42);
    gb.cb?(d(gX,gb.x+Math.sin(gx*6+gb.k*9)*0.05,gb.y+gx*gb.rise,gb.z,gb.k*6+gx*gb.sp,gb.k*3+gx*gb.sp*0.7,0,gb.s*(gG<0.25?gG*4:1)),j.setObj(gX,g8.B,0,null,-Math.min(1,gx*6)*0.75*g9,gK,true),j.drawMesh(g8.cube)):(d(gX,gb.x,gb.y+gx*gb.rise,gb.z,gg*2+gb.k*6,0.6,0.4,gb.s*(0.5+gG)),j.setObj(gX,g8.B,0,null,-Math.min(1,gG*2)*0.9*g9,gK,true),j.drawMesh(g8.cube));
  }for(let gN of g7.tr){
    let gQ=E0(g4,gg,gN.k||0);
    if(gN.m){
      let gI=gN.t/(g4.trail==='bolt'?0.35:0.6);
      j.setObj(gN.m,g8.B,0,null,-Math.min(1,gI*1.5)*(g4.trail==='bolt'?Math.random()<0.2?0.3:1:0.75)*g9,gQ,true),j.drawMesh(g4.trail==='bolt'?g8.bolt[gN.v]:g8.line);
    }else{
      let gl=gN.t/0.9;
      d(gX,gN.x,gN.y+(1-gl)*0.25,gN.z,gN.r+gg,gN.r,0,gN.s*(0.4+gl*0.6)),j.setObj(gX,g8.B,0,null,-Math.min(1,gl*1.8)*(Math.random()<0.08?0.2:0.85)*g9,gQ,true),j.drawMesh(g8.cube);
    }
  }for(let gq of g7.ft){
    let gz=gq.t/gq.t0,gU=E0(g4,gg,0.5);
    if(gq.k==='sp'){
      let gu=gq.t0-gq.t;
      d(gX,gq.x+gq.vx*gu,gq.y+gq.vy*gu-4*gu*gu,gq.z+gq.vz*gu,0,0,0,0.035*(0.5+gz)),j.setObj(gX,g8.B,0,null,-gz*g9,gU,true),j.drawMesh(g8.cube);
    }else gq.k==='gl'?(d(gX,gq.x,gq.y,gq.z,0,0,0,1),gX[0]=gq.s,gX[5]=0.01,gX[10]=gq.s,j.setObj(gX,g8.B,0,null,-(Math.random()<0.3?0.15:0.7)*Math.min(1,gz*2)*g9,gU,true),j.drawMesh(g8.cube)):(d(gX,gq.x,gq.y,gq.z,gq.r,0,0,0.35+(1-gz)*0.55),j.setObj(gX,g8.B,0,null,-gz*0.85*g9,gU,true),j.drawMesh(g8.hex));
  }if(g4.foot&&!g4.aura){
    let gZ=E0(g4,gg);
    d(gX,g2.x,g2._fxGy+0.025,g2.z,gg*0.6,0,0,g4.foot==='hex'?0.62:0.55),j.setObj(gX,g8.B,0,null,-(0.22+Math.sin(gg*4)*0.08)*g9,gZ,true),j.drawMesh(g4.foot==='hex'?g8.hex:g8.ring);
  }j.fxOff(),j.chr=gL;
}var Co=j=>{
  let g2=ot[j];
  if(!g2)return'';
  let g3=g2.c==='rb'?'conic-gradient(#ff5a8a,#ffd23f,#5aff9a,#3fd0ff,#a05aff,#ff5a8a)':'rgb('+g2.c['map'](g4=>Math.round(Math.min(1,g4)*255)).join(',')+')';
  return'<span class=\"fxth fx-'+(g2.hud?'h':g2.scan?'s':g2.cube?'c':g2.aura?'a':g2.trail?'t':'f')+'\" style=\"--fc:'+g3+'\"><i></i><i></i><i></i></span>';
},ka=j=>parseInt(String(j).slice(1),16),jo=[['kai','カイ','ネオンスケーター','SR',{
  'hairStyle':'spiky','hair':'#36d8ff','eye':'#ff4fb0','faceStyle':'open','mouth':'#c8404a','outfit':'hoodie','top':'#1e2233','collar':'#36f2ff','sleeve':'#1e2233','belt':'#ff4fb0','bottom':'#2a2f4a','legs':'#2a2f4a','shoes':'#f4f6fa','pants':true,'acc':['headphones'],'acc1':'#ff4fb0','acc2':'#36f2ff'
},{
  'flame':['フレイムライダー','R',{
    'hair':'#ff6a2a','collar':'#ffd23f','belt':'#ffd23f','top':'#2a1414','sleeve':'#2a1414','acc2':'#ff6a2a','eye':'#ffd23f'
  }],'ice':['アイスグライド','SR',{
    'hair':'#eaf8ff','top':'#e9f2ff','sleeve':'#e9f2ff','collar':'#5ab8ff','bottom':'#5a7ab8','legs':'#5a7ab8','acc2':'#5ab8ff','eye':'#3a8aff','shoes':'#5ab8ff'
  }],'toxic':['トキシック','SR',{
    'hair':'#b8ff3d','top':'#1a1a1a','sleeve':'#1a1a1a','collar':'#b8ff3d','belt':'#b8ff3d','acc2':'#b8ff3d','eye':'#b8ff3d','shoes':'#b8ff3d'
  }]
}],['hina','ヒナ','ストリートダンサー','SR',{
  'hairStyle':'pony','hair':'#ff8a3d','eye':'#2fc7a8','faceStyle':'cute','mouth':'#e0405a','top':'#ffffff','collar':'#ff4f5e','sleeve':'#ffd23f','belt':'#2a2f4a','bottom':'#2a2f4a','legs':'#ffffff','shoes':'#ff4f5e','acc':['cap','starClip'],'acc1':'#ff4f5e','acc2':'#ffd23f'
},{
  'pop':['ポップキャンディ','R',{
    'hair':'#ff8ac8','collar':'#7ae8ff','sleeve':'#7ae8ff','bottom':'#ff8ac8','acc1':'#7ae8ff','shoes':'#7ae8ff'
  }],'night':['ナイトクルー','SR',{
    'hair':'#3a2a5a','top':'#1a1a2a','collar':'#c084fc','sleeve':'#1a1a2a','bottom':'#3a2a5a','legs':'#1a1a2a','acc1':'#c084fc','shoes':'#c084fc','eye':'#c084fc'
  }],'sun':['サマービート','R',{
    'hair':'#ffe14d','collar':'#2fb6ff','sleeve':'#ffffff','bottom':'#2fb6ff','acc1':'#2fb6ff','shoes':'#2fb6ff'
  }]
}],['rio','リオ','天才ハッカー','SSR',{
  'hairStyle':'bob','hair':'#9a7cff','eye':'#3fff9a','faceStyle':'jito','mouth':'#c8404a','outfit':'hoodie','top':'#2a2a3a','collar':'#3fff9a','sleeve':'#2a2a3a','belt':'#3fff9a','bottom':'#3a3a52','legs':'#2a2a3a','shoes':'#3fff9a','pants':true,'acc':['goggles'],'acc1':'#3fff9a','acc2':'#9a7cff'
},{
  'glitch':['グリッチ','SR',{
    'hair':'#ff3bb0','collar':'#36f2ff','belt':'#36f2ff','acc1':'#36f2ff','acc2':'#ff3bb0','eye':'#36f2ff','shoes':'#36f2ff'
  }],'white':['ホワイトハット','SR',{
    'hair':'#f4f6fa','top':'#e9edf6','sleeve':'#e9edf6','bottom':'#b8c4dc','legs':'#e9edf6','collar':'#3a8aff','acc1':'#3a8aff','acc2':'#e9edf6','eye':'#3a8aff','shoes':'#3a8aff'
  }],'gold':['ゴールドコード','SSR',{
    'hair':'#ffd36b','top':'#161616','sleeve':'#161616','collar':'#ffc840','belt':'#ffc840','acc1':'#ffc840','acc2':'#ffd36b','eye':'#ffc840','shoes':'#ffc840'
  }]
}],['jin','ジン','夜の探偵','SSR',{
  'hairStyle':'messy','hair':'#3a2a24','eye':'#ffb03a','faceStyle':'jito','mouth':'#a8404a','outfit':'suit','top':'#2a2e3e','collar':'#ffffff','sleeve':'#2a2e3e','tie1':'#c4103c','tie2':'#8a0a28','belt':'#1a1a24','bottom':'#2a2e3e','legs':'#2a2e3e','shoes':'#5a3a24','pants':true,'acc':['scarf'],'acc1':'#c4103c','acc2':'#2a2e3e'
},{
  'tan':['トレンチ','R',{
    'top':'#b8946a','sleeve':'#b8946a','bottom':'#5a4a3a','legs':'#5a4a3a','acc1':'#5a3a24','tie1':'#2a2e3e','tie2':'#1a1a24'
  }],'neon':['ネオンノワール','SR',{
    'top':'#161624','sleeve':'#161624','bottom':'#161624','legs':'#161624','tie1':'#36f2ff','tie2':'#1a8aa8','acc1':'#ff4fb0','eye':'#36f2ff','hair':'#e9edf6'
  }],'royal':['ロイヤルブルー','SSR',{
    'top':'#1e3a8a','sleeve':'#1e3a8a','bottom':'#14285a','legs':'#14285a','tie1':'#ffd23f','tie2':'#c8a02a','acc1':'#ffd23f','hair':'#ffd36b','eye':'#3ad8ff'
  }]
}],['nova','ノヴァ','ネオンアイドル','SSR',{
  'hairStyle':'twin','hair':'#ff6fd8','eye':'#36f2ff','faceStyle':'cute','mouth':'#e0405a','top':'#ffffff','collar':'#36f2ff','sleeve':'#ffd1f2','belt':'#ff6fd8','bottom':'#7a5cff','legs':'#ffffff','shoes':'#ff6fd8','sailor':true,'acc':['heartClip','note'],'acc1':'#ff6fd8','acc2':'#36f2ff'
},{
  'star':['スターライト','SR',{
    'hair':'#fff0a0','collar':'#ffb02e','sleeve':'#fff6d8','belt':'#ffb02e','bottom':'#ffb02e','shoes':'#ffb02e','acc1':'#ffb02e','eye':'#ff6fd8'
  }],'dark':['ダークアイドル','SR',{
    'hair':'#2a1a3a','top':'#1a1024','sleeve':'#2a1838','collar':'#ff3b5c','belt':'#ff3b5c','bottom':'#2a1838','legs':'#1a1024','shoes':'#ff3b5c','acc1':'#ff3b5c','eye':'#ff3b5c'
  }],'mint':['ミントキャンディ','R',{
    'hair':'#7ff0d8','collar':'#ff8ac8','sleeve':'#e8fff8','belt':'#ff8ac8','bottom':'#2fc7a8','shoes':'#2fc7a8','acc1':'#ff8ac8'
  }]
}],['zeta','ゼタ','警備アンドロイド','SR',{
  'hairStyle':'short','hair':'#c8d4e8','eye':'#ff3b5c','top':'#e9edf6','collar':'#ff3b5c','sleeve':'#9aa3bd','belt':'#3a3f5c','bottom':'#c9cfe0','legs':'#6b7390','shoes':'#3a3f5c','pants':true,'android':true,'acc':['antenna'],'acc1':'#ff3b5c','acc2':'#3a3f5c'
},{
  'black':['ステルス','SR',{
    'hair':'#3a3f5c','top':'#22242e','sleeve':'#3a3f5c','bottom':'#2a2d3a','legs':'#1a1c24','collar':'#36f2ff','acc1':'#36f2ff','eye':'#36f2ff'
  }],'police':['ポリスユニット','R',{
    'top':'#2a4ab8','sleeve':'#1e3a8a','bottom':'#1e3a8a','legs':'#14285a','collar':'#ffd23f','acc1':'#ff3b5c','shoes':'#14285a'
  }],'gold':['ゴールドフレーム','SSR',{
    'hair':'#ffd36b','top':'#fff2c4','sleeve':'#ffc840','bottom':'#ffc840','legs':'#8a6a2a','collar':'#ff3b5c','acc1':'#ff3b5c','shoes':'#8a6a2a'
  }]
}],['shiki','シキ','ネオンの剣士','SSR',{
  'hairStyle':'hime','hair':'#1a1a2a','eye':'#36f2ff','faceStyle':'jito','mouth':'#a8404a','top':'#ffffff','collar':'#36f2ff','sleeve':'#ffffff','belt':'#36f2ff','bottom':'#2a2e4a','legs':'#ffffff','shoes':'#2a2e4a','gi':true,'acc':['headband'],'acc1':'#36f2ff','acc2':'#2a2e4a'
},{
  'red':['紅蓮','SR',{
    'collar':'#ff3b4e','belt':'#ff3b4e','acc1':'#ff3b4e','eye':'#ff3b4e','bottom':'#3a1418'
  }],'snow':['雪月','SR',{
    'hair':'#eef4ff','collar':'#8ab4ff','belt':'#8ab4ff','acc1':'#8ab4ff','eye':'#8ab4ff','bottom':'#c8d4f0','shoes':'#8ab4ff'
  }],'black':['夜叉','SSR',{
    'top':'#1a1a24','sleeve':'#1a1a24','bottom':'#0e0e16','legs':'#1a1a24','collar':'#c084fc','belt':'#c084fc','acc1':'#c084fc','eye':'#c084fc','hair':'#e9e4ff'
  }]
}],['momo','モモ','ネオンパティシエ','SR',{
  'hairStyle':'fluffy','hair':'#ffb3c8','eye':'#c8402a','faceStyle':'cute','mouth':'#e0405a','top':'#ffffff','collar':'#ff8ab4','sleeve':'#fff0f5','belt':'#ff8ab4','bottom':'#ffd6e4','legs':'#ffffff','shoes':'#c87a4a','dress':true,'acc':['bigRibbon'],'acc1':'#ff8ab4','acc2':'#ffffff'
},{
  'choco':['ショコラ','R',{
    'hair':'#6a3a24','collar':'#c87a4a','belt':'#c87a4a','bottom':'#8a5a3a','acc1':'#6a3a24','sleeve':'#f6e6d8'
  }],'melon':['メロンソーダ','SR',{
    'hair':'#9af06a','collar':'#ff6a8a','belt':'#ff6a8a','bottom':'#c8f8a8','acc1':'#ff6a8a','eye':'#2a8a4a'
  }],'berry':['ベリータルト','SR',{
    'hair':'#c8406a','collar':'#7a2a8a','belt':'#7a2a8a','bottom':'#e8a0c8','acc1':'#7a2a8a','eye':'#7a2a8a','shoes':'#7a2a8a'
  }]
}],['astra','アストラ','星詠みの魔導士','SSR',{
  'hairStyle':'long','hair':'#2a2a6a','eye':'#ffd23f','faceStyle':'cute','mouth':'#e0405a','top':'#1e2258','collar':'#ffd23f','sleeve':'#2e3478','belt':'#ffd23f','bottom':'#3a2a8a','legs':'#1e2258','shoes':'#ffd23f','dress':true,'cape':'#5a3ab8','acc':['witchHat','crescent','stars','cape','hairShine'],'acc1':'#ffd23f','acc2':'#7ae8ff'
},{
},{
  'gem':1500
}],['raiga','ライガ','雷鳴の拳士','SSR',{
  'hairStyle':'spiky','hair':'#ffe14d','eye':'#36f2ff','faceStyle':'open','mouth':'#c8404a','top':'#1a1a24','collar':'#36f2ff','sleeve':'#ffe14d','belt':'#36f2ff','bottom':'#2a2a3a','legs':'#1a1a24','shoes':'#36f2ff','gi':true,'acc':['tigerEars','tigerTail','wraps','bolt','headband'],'acc1':'#36f2ff','acc2':'#ffe14d'
},{
},{
  'gem':1200
}],['seraph','セラフ','光翼の守護天使','SSR',{
  'hairStyle':'goddess','hair':'#fff4d8','hair2':'#ff9ad8','eye':'#ff6fb0','eye2':'#ffd23f','faceStyle':'cute','mouth':'#e0405a','top':'#ffffff','collar':'#ffd23f','sleeve':'#fff0fa','belt':'#ff9ad8','bottom':'#ffffff','legs':'#fff6fc','shoes':'#ffd23f','dress':true,'acc':['angelWings','halo','tiara','gems'],'acc1':'#ffd23f','acc2':'#ff9ad8'
},{
},{
  'gem':1500
}]],Me={
};
for(let [t,e,a,o,f,s,r]of jo){
  let c={
  };
  for(let x in f)typeof f[x]=='string'&&f[x][0]==='#'&&(c[x]=ka(f[x]));
  c.skin=c.skin||16769744;
  let n='n_'+t;
  na(n,{
    'id':t,'n':e,'role':a,'r':o,'look':f,'p':c,...r&&r.gem?{
      'gem':r.gem
    }:{
    }
  });
  let h={
    'default':{
      'n':'スタンダード','r':'N','p':c
    }
  };
  for(let x in s){
    let [i,l,p]=s[x],b={
      ...c
    };
    for(let m in p)b[m]=ka(p[m]);
    h[x]={
      'n':i,'r':l,'p':b,'nw':1
    };
  }Me[n]=h;
}var f0=C(),Do=C(),G0=C(),Vt=C();
function g(j,g2,g3,g4,g5=0,g6=0,g7=0,g8=1,g9=1,gg=1,gX=0,gL=0,gB=0){
  let gy=Math.cos(g6),gO=Math.sin(g6),gn=Math.cos(g5),gV=Math.sin(g5),gM=Math.cos(g7),gm=Math.sin(g7),gP=gy,gp=0,gF=-gO,gi=gO*gV,gJ=gn,gw=gy*gV,gr=gO*gn,gC=-gV,gY=gy*gn;
  return j[0]=(gM*gP+gm*gi)*g8,j[1]=(gM*gp+gm*gJ)*g8,j[2]=(gM*gF+gm*gw)*g8,j[3]=0,j[4]=(-gm*gP+gM*gi)*g9,j[5]=(-gm*gp+gM*gJ)*g9,j[6]=(-gm*gF+gM*gw)*g9,j[7]=0,j[8]=gr*gg,j[9]=gC*gg,j[10]=gY*gg,j[11]=0,j[12]=g2+gX-(j[0]*g2+j[4]*g3+j[8]*g4),j[13]=g3+gL-(j[1]*g2+j[5]*g3+j[9]*g4),j[14]=g4+gB-(j[2]*g2+j[6]*g3+j[10]*g4),j[15]=1,j;
}function o0(j,g2,g3){
  W(Vt,G0,g3),j.set(Vt,g2*16);
}var W0=C();
function Sa(j,g2,g3,g4){
  g3=Math.max(0,Math.min(1,g3||0));
  for(let g5=0;
  g5<12;
  g5++)g4.set(W0,g5*16);
  if(j==='jelly'){
    let g6=g2*2.6,g7=Math.sin(g6),g8=Math.max(0,-Math.sin(g6-0.6));
    g(G0,0,0,0,0,0,0,1,1,1,0,g7*0.012,0),o0(g4,0,W0),o0(g4,1,g(f0,0,-0.02,0,0,0,0,1-g7*0.06,1+g7*0.09,1-g7*0.06));
    for(let g9=0;
    g9<8;
    g9++){
      let gg=g9/8*Math.PI*2+0.4,gX=Math.cos(gg)*0.15,gL=Math.sin(gg)*0.15,gB=Math.sin(g2*2.2+g9*0.9)*0.22,gy=g8*0.35;
      o0(g4,2+g9,g(f0,gX,-0.02,gL,Math.sin(gg)*gy+Math.cos(g2*1.7+g9)*0.16,0,-Math.cos(gg)*gy+gB));
    }return o0(g4,10,g(f0,0,-0.02,0,Math.sin(g2*1.9)*0.15,g2*0.6,Math.cos(g2*2.3)*0.15,1-g7*0.05,1+g7*0.1,1-g7*0.05)),g4;
  }if(j==='bird'){
    let gO=g2*0.45%1,gn=gO<0.7,gV=gn?0.75:0.12,gM=Math.sin(gn?g2*20:g2*3);
    g(G0,0,0,0,gn?-0.05:0.04,0,0,1,1,1,0,gn?Math.sin(g2*20-0.8)*0.012:0,0),o0(g4,0,W0);
    for(let gm of[1,-1])o0(g4,gm>0?1:2,g(f0,gm*0.14,0.04,-0.01,0,0,gm*(0.45+gM*gV)-gm*0.2,1,1,1));
    for(let gP of[1,-1])o0(g4,gP>0?3:4,g(f0,gP*0.05,-0.15,0.03,Math.sin(g2*5+(gP>0?0:1.6))*0.45+0.25,0,0));
    return o0(g4,5,g(f0,0,0,-0.14,Math.sin(g2*4)*0.18,Math.sin(g2*2.7)*0.2,0)),o0(g4,6,g(f0,0,0.17,0,Math.sin(g2*6)*0.12,0,Math.sin(g2*3.3)*0.1)),g4;
  }if(j==='slime'){
    let gp=g2*(3.2+g3*2),gF=Math.sin(gp),gi=Math.sin(g2*7.3)*0.25,gJ=1+(gF*0.075+gi*0.02)*(1+g3),gw=1/Math.sqrt(gJ);
    return g(G0,0,-0.19,0,Math.sin(g2*1.9)*0.05,0,Math.sin(g2*1.6)*0.07,gw,gJ,gw),o0(g4,0,W0),o0(g4,1,W0),o0(g4,2,g(f0,0,0.1,0,Math.cos(gp-1.3)*0.1,0,Math.sin(gp-1.1)*0.16,1,1+Math.sin(gp-1.4)*0.07,1)),g4;
  }if(j==='shiba'){
    let gr=g2*Math.PI*2*3,gC=Math.sin(gr),gY=Math.cos(gr),gW=Math.max(0,gC)*0.075*g3,gD=1-g3,gs=Math.sin(g2*3.2)*0.012*gD;
    g(G0,0,0.03,0,gY*0.2*g3,0,0,1,1+gs,1,0,gW,0),o0(g4,0,W0),o0(g4,1,g(f0,0,0.32,0.13,-gY*0.16*g3+Math.sin(g2*0.9)*0.06*gD,Math.sin(g2*0.55)*0.25*gD,Math.sin(g2*0.7)*0.18*gD));
    for(let gd of[1,-1]){
      let gv=gd>0?2:3;
      o0(g4,gv,g(f0,gd*0.055,0.17,0.1,-gC*0.85*g3+(gd>0?0.08:-0.08)*g3,0,0));
    }for(let gh of[1,-1]){
      let gk=gh>0?4:5;
      o0(g4,gk,g(f0,gh*0.06,0.18,-0.11,gC*0.85*g3+(gh>0?0.08:-0.08)*g3,0,0));
    }o0(g4,6,g(f0,0,0.29,-0.16,0,Math.sin(g2*(g3>0.2?16:9))*(0.35+g3*0.15),0));
    let gH=Math.sin(g2*0.6)>0.93?Math.sin(g2*30)*0.25:0;
    for(let gc of[1,-1])g4.set(g(f0,gc*0.098,0.489,0.157,-g3*0.35*Math.max(0,gC),0,gc*gH),(gc>0?7:8)*16);
    return g4.set(g(f0,0,0.312,0.303,0,0,0,1,1,0.3+g3*1.4,0,-g3*0.01,g3*0.012),144),wa(g4,0.32,0.13,-gY*0.16*g3+Math.sin(g2*0.9)*0.06*gD,Math.sin(g2*0.55)*0.25*gD,Math.sin(g2*0.7)*0.18*gD,[7,8,9]),g4;
  }if(j==='rabbit'){
    let gb=g2*Math.PI*2*2.4,gG=Math.sin(gb),gx=Math.cos(gb),gK=Math.max(0,gG),gN=gK*0.13*g3,gQ=1-g3;
    g(G0,0,0,0,-gx*0.28*g3,0,0,1,1+Math.sin(g2*2.6)*0.015*gQ,1,0,gN,0),o0(g4,0,W0);
    let gI=-gx*0.12*g3+Math.sin(g2*0.7)*0.05*gQ,gl=Math.sin(g2*0.45)*0.3*gQ,gq=Math.sin(g2*0.8)*0.12*gQ;
    o0(g4,1,g(f0,0,0.21,0.09,gI,gl,gq));
    for(let gU of[1,-1])o0(g4,gU>0?2:3,g(f0,gU*0.04,0.1,0.09,-gK*0.9*g3,0,0));
    for(let gu of[1,-1])o0(g4,gu>0?4:5,g(f0,gu*0.075,0.12,-0.06,Math.max(0,gx)*1.1*g3+gK*0.3*g3,0,0));
    o0(g4,6,g(f0,0,0.17,-0.14,Math.sin(g2*5)*0.12,0,Math.sin(g2*3.1)*0.15));
    let gz=gZ=>Math.sin(g2*0.5+gZ*2.1)>0.9?Math.sin(g2*25)*0.3:0;
    for(let gZ of[1,-1]){
      let gT=gZ>0?7:8;
      g4.set(g(f0,gZ*0.035,0.335,0.11,-gK*0.9*g3-0.1*g3+gz(gZ)*gQ,0,-gZ*(0.08*g3)+Math.sin(g2*1.3+gZ)*0.04),gT*16);
    }return g4.set(g(f0,0,0.247,0.214,0,0,0,1+Math.abs(Math.sin(g2*14))*0.25,1+Math.sin(g2*14)*0.2,1,0,Math.sin(g2*14)*0.003,0),144),wa(g4,0.21,0.09,gI,gl,gq,[7,8,9]),g4;
  }return null;
}function wa(j,g2,g3,g4,g5,g6,g7){
  let g8=g(Do,0,g2,g3,g4,g5,g6);
  for(let g9 of g7){
    let gg=j.slice(g9*16,g9*16+16);
    W(Vt,g8,gg),W(f0,G0,Vt),j.set(f0,g9*16);
  }
}var B={
  'miko':{
    'default':{
      'n':'スタンダード','r':'N','p':{
        'skin':16769231,'hair':16747718,'accent':3137791,'top':16054011,'top2':14672878,'skirt':2764634,'sock':2303034,'shoe':16777215,'eye':16732080,'phone':2829884
      }
    },'mint':{
      'n':'ネオンミント','r':'R','p':{
        'skin':16769231,'hair':8384728,'accent':16732058,'top':2764090,'top2':3817038,'skirt':8384728,'sock':16054011,'shoe':2764090,'eye':3131304,'phone':16054011
      }
    },'sakura':{
      'n':'サクラ','r':'R','p':{
        'skin':16770006,'hair':16762072,'accent':16765503,'top':16773365,'top2':16766692,'skirt':16748465,'sock':16777215,'shoe':16748465,'eye':14240394,'phone':16777215
      }
    },'midnight':{
      'n':'ミッドナイト','r':'SR','p':{
        'skin':16177352,'hair':5987286,'accent':12123965,'top':1711144,'top2':2764096,'skirt':1711144,'sock':5987286,'shoe':1711144,'eye':12123965,'phone':5987286
      }
    },'lemon':{
      'n':'レモンソーダ','r':'R','p':{
        'skin':16769231,'hair':16773242,'accent':3137791,'top':16777215,'top2':15333119,'skirt':3127039,'sock':16777215,'shoe':3127039,'eye':3117016,'phone':16773242
      }
    },'crimson':{
      'n':'クリムゾン','r':'SR','p':{
        'skin':16309451,'hair':2757656,'accent':16723791,'top':11538988,'top2':8129567,'skirt':1708054,'sock':1708054,'shoe':16723791,'eye':16723791,'phone':1708054
      }
    },'proto':{
      'n':'プロトタイプ・ホロ','r':'SSR','dev':true,'p':{
        'skin':14677759,'hair':3137791,'accent':16732080,'top':1053471,'top2':1843766,'skirt':3137791,'sock':1053471,'shoe':3137791,'eye':16732080,'phone':3137791
      }
    },'gold':{
      'n':'ゴールドスター','r':'SSR','p':{
        'skin':16769231,'hair':16765803,'accent':16756736,'top':16777215,'top2':16773828,'skirt':2760506,'sock':16777215,'shoe':16765803,'eye':16747069,'phone':16765803
      }
    },'ocean':{
      'n':'オーシャンブルー','r':'R','nw':1,'p':{
        'skin':16769231,'hair':4901096,'accent':16777215,'top':1989336,'top2':1591472,'skirt':16777215,'sock':1989336,'shoe':16777215,'eye':1989336,'phone':16777215
      }
    },'latte':{
      'n':'カフェラテ','r':'R','nw':1,'p':{
        'skin':16769231,'hair':9067066,'accent':16777215,'top':15918808,'top2':14732468,'skirt':6965812,'sock':16777215,'shoe':6965812,'eye':6965812,'phone':15918808
      }
    },'peach':{
      'n':'ピーチ','r':'R','nw':1,'p':{
        'skin':16770006,'hair':16754826,'accent':16738890,'top':16773352,'top2':16767176,'skirt':16747114,'sock':16777215,'shoe':16747114,'eye':16738890,'phone':16773352
      }
    },'matcha':{
      'n':'抹茶ラテ','r':'R','nw':1,'p':{
        'skin':16769231,'hair':6986314,'accent':16777215,'top':16054504,'top2':14477512,'skirt':4876852,'sock':16777215,'shoe':4876852,'eye':4885050,'phone':16054504
      }
    },'witch':{
      'n':'ネオンウィッチ','r':'SR','nw':1,'p':{
        'skin':16178383,'hair':2759226,'accent':12123965,'top':3807834,'top2':2756676,'skirt':1706538,'sock':12123965,'shoe':1706538,'eye':12123965,'phone':3807834
      }
    },'cyber':{
      'n':'サイバーパンク','r':'SR','nw':1,'p':{
        'skin':16769231,'hair':3601151,'accent':16726960,'top':1447460,'top2':2236986,'skirt':16726960,'sock':1447460,'shoe':3601151,'eye':16726960,'phone':3601151
      }
    },'rose':{
      'n':'ローズクォーツ','r':'SR','nw':1,'p':{
        'skin':16769231,'hair':16304344,'accent':13123690,'top':2759204,'top2':3810356,'skirt':13123690,'sock':2759204,'shoe':13123690,'eye':13123690,'phone':16304344
      }
    },'galaxy':{
      'n':'ギャラクシー','r':'SSR','nw':1,'p':{
        'skin':16769231,'hair':9067775,'accent':16769357,'top':1709128,'top2':2760808,'skirt':3811978,'sock':1709128,'shoe':16769357,'eye':16769357,'phone':16769357
      }
    },'bpsport':{
      'n':'パス・スポーティ','r':'R','bp':1,'p':{
        'skin':16769231,'hair':16752451,'accent':16777215,'top':3107839,'top2':2183896,'skirt':16777215,'sock':3107839,'shoe':16752451,'eye':3107839,'phone':16752451
      }
    },'bpstar':{
      'n':'スターパス','r':'SSR','bp':1,'p':{
        'skin':16773350,'hair':16774856,'accent':16732120,'top':5906392,'top2':4068520,'skirt':16765503,'sock':5906392,'shoe':16765503,'eye':16732120,'phone':16765503
      }
    },'bplime':{
      'n':'ライムスプラッシュ','r':'R','bp':1,'p':{
        'skin':16769231,'hair':13172554,'accent':2764090,'top':16777215,'top2':15661272,'skirt':9099306,'sock':16777215,'shoe':9099306,'eye':5941274,'phone':13172554
      }
    },'bpidol':{
      'n':'パス・アイドル','r':'SR','bp':1,'p':{
        'skin':16773350,'hair':16747224,'accent':8382975,'top':16777215,'top2':16769268,'skirt':16734920,'sock':16777215,'shoe':16734920,'eye':16734920,'phone':8382975
      }
    },'bpqueen':{
      'n':'クイーンパス','r':'SSR','bp':1,'p':{
        'skin':16773350,'hair':16053503,'accent':16765503,'top':7997994,'top2':5899806,'skirt':1706516,'sock':7997994,'shoe':16765503,'eye':16765503,'phone':16765503
      }
    },'bpsnow':{
      'n':'スノーパス','r':'SR','bp':1,'p':{
        'skin':16774382,'hair':15267583,'accent':5949695,'top':10148095,'top2':8044784,'skirt':16777215,'sock':10148095,'shoe':16777215,'eye':3840728,'phone':16777215
      }
    }
  },'ren':{
    'default':{
      'n':'スタンダード','r':'N','p':{
        'skin':16111296,'hair':14673650,'band':1711140,'accent':12123965,'top':1909296,'top2':2765122,'inner':15790320,'pants':2830138,'pants2':2040361,'shoe':15922424,'eye':3131304
      }
    },'red':{
      'n':'サイバーレッド','r':'R','p':{
        'skin':16111296,'hair':2236972,'band':15922424,'accent':3137791,'top':14164026,'top2':11016236,'inner':1118481,'pants':2236972,'pants2':1118486,'shoe':2236972,'eye':16732010
      }
    },'snow':{
      'n':'スノーライン','r':'R','p':{
        'skin':16309451,'hair':9090303,'band':3900150,'accent':3900150,'top':15922424,'top2':14672874,'inner':3900150,'pants':14672874,'pants2':13159896,'shoe':3900150,'eye':3900150
      }
    },'night':{
      'n':'ナイトパープル','r':'SR','p':{
        'skin':16111296,'hair':11832575,'band':1118481,'accent':16732058,'top':3811174,'top2':2759754,'inner':16732058,'pants':1840176,'pants2':1182752,'shoe':16732058,'eye':11832575
      }
    },'forest':{
      'n':'フォレスト','r':'R','p':{
        'skin':16111296,'hair':3811868,'band':7328619,'accent':7328619,'top':3103290,'top2':2311472,'inner':15266008,'pants':4865836,'pants2':3484960,'shoe':7328619,'eye':5221978
      }
    },'sunset':{
      'n':'サンセット','r':'R','p':{
        'skin':16111296,'hair':16747069,'band':2760506,'accent':16765503,'top':16739146,'top2':14176314,'inner':16765503,'pants':2760506,'pants2':1840168,'shoe':16765503,'eye':16747069
      }
    },'ice':{
      'n':'アイスブレード','r':'SR','p':{
        'skin':16310998,'hair':15268863,'band':3137791,'accent':3137791,'top':1323082,'top2':926262,'inner':12580095,'pants':926262,'pants2':530474,'shoe':12580095,'eye':3137791
      }
    },'proto':{
      'n':'プロトタイプ・ホロ','r':'SSR','dev':true,'p':{
        'skin':15135999,'hair':1053471,'band':3137791,'accent':16732080,'top':1053471,'top2':1843766,'inner':3137791,'pants':1053471,'pants2':658452,'shoe':3137791,'eye':16732080
      }
    },'gold':{
      'n':'ゴールドスター','r':'SSR','p':{
        'skin':16111296,'hair':16765803,'band':1447446,'accent':16762944,'top':1447446,'top2':2500134,'inner':16762944,'pants':1447446,'pants2':723723,'shoe':16762944,'eye':16762944
      }
    },'marine':{
      'n':'マリン','r':'R','nw':1,'p':{
        'skin':16111296,'hair':2771594,'band':16777215,'accent':4901096,'top':16777215,'top2':14739700,'inner':1989336,'pants':1981034,'pants2':1321546,'shoe':16777215,'eye':4901096
      }
    },'desert':{
      'n':'デザート','r':'R','nw':1,'p':{
        'skin':15254692,'hair':9067060,'band':15258792,'accent':16747069,'top':13150328,'top2':11045466,'inner':16050904,'pants':6969924,'pants2':4865840,'shoe':9067060,'eye':13136938
      }
    },'mono':{
      'n':'モノクローム','r':'R','nw':1,'p':{
        'skin':16111296,'hair':1710618,'band':16777215,'accent':16777215,'top':16053492,'top2':14342874,'inner':1710618,'pants':2763306,'pants2':1710618,'shoe':1710618,'eye':6974058
      }
    },'autumn':{
      'n':'オータム','r':'R','nw':1,'p':{
        'skin':16111296,'hair':13136938,'band':4860442,'accent':16765503,'top':9058846,'top2':6957588,'inner':16049352,'pants':4864554,'pants2':3811870,'shoe':4860442,'eye':13136938
      }
    },'neonpk':{
      'n':'ネオンピンク','r':'SR','nw':1,'p':{
        'skin':16111296,'hair':16732080,'band':1447460,'accent':3601151,'top':1447460,'top2':2236986,'inner':16732080,'pants':1447460,'pants2':921110,'shoe':3601151,'eye':3601151
      }
    },'toxic':{
      'n':'トキシック','r':'SR','nw':1,'p':{
        'skin':16111296,'hair':12123965,'band':1710618,'accent':12123965,'top':2763306,'top2':1710618,'inner':12123965,'pants':2763306,'pants2':1710618,'shoe':12123965,'eye':12123965
      }
    },'royal':{
      'n':'ロイヤル','r':'SSR','nw':1,'p':{
        'skin':16111296,'hair':16053496,'band':16765503,'accent':16765503,'top':1976938,'top2':1319002,'inner':16765503,'pants':16053496,'pants2':14344170,'shoe':1976938,'eye':3828479
      }
    },'aurora':{
      'n':'オーロラ','r':'SSR','nw':1,'p':{
        'skin':16111296,'hair':8384728,'band':12616956,'accent':12616956,'top':1323082,'top2':926262,'inner':8384728,'pants':1709128,'pants2':1183280,'shoe':8384728,'eye':12616956
      }
    },'bpcamo':{
      'n':'パス・カモ','r':'R','bp':1,'p':{
        'skin':16111296,'hair':4872746,'band':16765503,'accent':16765503,'top':5925434,'top2':4082216,'inner':2763294,'pants':4082216,'pants2':2765344,'shoe':2763294,'eye':16765503
      }
    },'bpblaze':{
      'n':'ブレイズ','r':'SR','bp':1,'p':{
        'skin':16111296,'hair':16734762,'band':1708054,'accent':16761402,'top':1708054,'top2':2758688,'inner':16734762,'pants':1708054,'pants2':919564,'shoe':16734762,'eye':16761402
      }
    },'bpnavy':{
      'n':'ネイビーパス','r':'R','bp':1,'p':{
        'skin':16111296,'hair':1714762,'band':16777215,'accent':16730714,'top':1977946,'top2':1318986,'inner':16777215,'pants':15264496,'pants2':13159640,'shoe':1977946,'eye':16730714
      }
    },'bpsamu':{
      'n':'サムライパス','r':'SR','bp':1,'p':{
        'skin':16111296,'hair':1315866,'band':14164010,'accent':14164010,'top':2763322,'top2':1710632,'inner':16050904,'pants':4860506,'pants2':3415618,'shoe':1315866,'eye':14164010
      }
    },'bplegend':{
      'n':'レジェンドパス','r':'SR','bp':1,'p':{
        'skin':16111296,'hair':16769162,'band':9063679,'accent':9063679,'top':16052479,'top2':14472436,'inner':9063679,'pants':2759258,'pants2':1970750,'shoe':16765503,'eye':9063679
      }
    },'bpking':{
      'n':'キングパス','r':'SSR','bp':1,'p':{
        'skin':16111296,'hair':16773832,'band':16765503,'accent':16765503,'top':1314906,'top2':920128,'inner':16765503,'pants':16052479,'pants2':14472436,'shoe':16765503,'eye':16730714
      }
    }
  }
},$t={
  'none':{
    'n':'なし','r':'N'
  },'cat':{
    'n':'ネコドローン','r':'R','p':{
      'body':16777215,'eye':16732058
    }
  },'sky':{
    'n':'スカイドローン','r':'R','p':{
      'body':9090303,'eye':16777215
    }
  },'mint':{
    'n':'ミントボット','r':'SR','p':{
      'body':8384728,'eye':1909296
    }
  },'berry':{
    'n':'ベリーボット','r':'SR','p':{
      'body':16740272,'eye':2760506
    }
  },'gold':{
    'n':'ゴールドボット','r':'SSR','p':{
      'body':16765803,'eye':16726862
    }
  },'jelly':{
    'n':'クラゲドローン','r':'SR','shape':'jelly','p':{
      'body':8382975,'eye':16739029
    }
  },'ufo':{
    'n':'ミニUFO','r':'SR','shape':'ufo','p':{
      'body':14240348,'eye':16769162
    }
  },'bird':{
    'n':'ネオンバード','r':'R','shape':'bird','p':{
      'body':4897023,'eye':1909296
    }
  },'slime':{
    'n':'ネオンスライム','r':'R','shape':'slime','p':{
      'body':8060810,'eye':1909296
    }
  },'ghost':{
    'n':'ゴースト','r':'R','shape':'ghost','p':{
      'body':16054015,'eye':8382975
    }
  },'fish':{
    'n':'ネオンフィッシュ','r':'SR','shape':'fish','p':{
      'body':16747069,'eye':16769357
    }
  },'star':{
    'n':'スタークリスタル','r':'SSR','shape':'star','p':{
      'body':16769357,'eye':9071359
    }
  },'puppy':{
    'n':'ドッグボット','r':'SR','shape':'puppy','p':{
      'body':14201994,'eye':1909296
    }
  },'bunny':{
    'n':'バニーボット','r':'R','shape':'bunny','p':{
      'body':16777215,'eye':16732080
    }
  },'dragon':{
    'n':'ミニドラゴン','r':'SSR','shape':'dragon','p':{
      'body':3856522,'eye':16765503
    }
  },'shiba':{
    'n':'しばいぬ','r':'SSR','shape':'shiba','gem':700,'shop':1,'p':{
      'body':15497762,'eye':1314834
    }
  },'rabbit':{
    'n':'ラビット','r':'SSR','shape':'rabbit','gem':700,'shop':1,'p':{
      'body':12117754,'eye':1714778
    }
  },'bpchick':{
    'n':'パスチック','r':'R','bp':1,'p':{
      'body':16773242,'eye':16747069
    }
  },'bpbot':{
    'n':'パスボット','r':'SR','bp':1,'p':{
      'body':9063679,'eye':16765503
    }
  },'bpfox':{
    'n':'パスフォックス','r':'R','bp':1,'shape':'puppy','p':{
      'body':16751162,'eye':16777215
    }
  },'bpdrago':{
    'n':'パスドラゴ','r':'SSR','bp':1,'shape':'dragon','p':{
      'body':14164010,'eye':16765503
    }
  },'bpcomet':{
    'n':'コメットボット','r':'SR','bp':1,'p':{
      'body':2767498,'eye':8382975
    }
  },'bpangel':{
    'n':'エンジェルボット','r':'SR','bp':1,'p':{
      'body':16775392,'eye':16761370
    }
  }
},Se={
  'miko':'ミコ','ren':'レン'
};
for(let t of xe)B[t]={
  'default':{
    'n':x0[t]['n'],'r':'SSR','dr':true,'p':x0[t]['p']
  }
},Se[t]=x0[t]['n'],R[t]=R.miko;
for(let t of Z0)B[t]=Me[t],Se[t]=H0[t]['n'],R[t]=R.miko;
for(let t of mt)B[t]=ce[t],Se[t]=D0[t]['n'],R[t]=Ue;
var va=[3,6,10],Ea=j=>{
  let g2=(j>>16&255)/255,g3=(j>>8&255)/255,g4=(j&255)/255,g5=Math.max(g2,g3,g4),g6=Math.min(g2,g3,g4),g7=(g5+g6)/2,g8=0,g9=0;
  if(g5!==g6){
    let gg=g5-g6;
    g9=g7>0.5?gg/(2-g5-g6):gg/(g5+g6),g8=g5===g2?(g3-g4)/gg+(g3<g4?6:0):g5===g3?(g4-g2)/gg+2:(g2-g3)/gg+4,g8/=6;
  }return[g8,g9,g7];
},Ho=(j,g2,g3)=>{
  let g4=g5=>{
    let g6=(g5+j*12)%12,g7=g2*Math.min(g3,1-g3);
    return Math.round(255*(g3-g7*Math.max(-1,Math.min(g6-3,9-g6,1))));
  };
  return g4(0)<<16|g4(8)<<8|g4(4);
},Zo=['accent','collar','acc1','eye','eye2','belt','tie1','inner','band'];
function Lo(j,g2){
  let g3={
  };
  for(let g4 in j){
    let g5=j[g4];
    if(g4==='skin'||typeof g5!='number'){
      g3[g4]=g5;
      continue;
    }let [g6,g7,g8]=Ea(g5);
    g2<2?g7>0.08&&(g6=(g6+(g2?2/3:1/3))%1):Zo.includes(g4)&&g7>0.15?(g7=1,g8=Math.max(0.55,Math.min(0.65,g8))):(g8=Math.min(g8,0.1+g8*0.22),g7*=0.55),g3[g4]=Ho(g6,g7,g8);
  }return g3;
}var No=[[0.04,'レッド'],[0.11,'オレンジ'],[0.18,'イエロー'],[0.45,'グリーン'],[0.53,'シアン'],[0.7,'ブルー'],[0.8,'パープル'],[0.95,'ピンク'],[1.01,'レッド']],Xo=j=>{
  let g2=null,g3=-1;
  for(let g4 of['hair','top','accent','collar']){
    if(j[g4]==null)continue;
    let [g5,g6,g7]=Ea(j[g4]),g8=g6*(1-Math.abs(g7-0.5));
    g8>g3&&(g3=g8,g2=g5);
  }return g2==null?'カラー':No.find(([g9])=>g2<g9)[1];
};
for(let t of['miko','ren',...Z0])for(let e of Object.keys(B[t])){
  let a=B[t][e];
  if(a.dev)continue;
  let o=new Set();
  for(let f=0;
  f<3;
  f++){
    let s=Lo(a.p,f),r=f===2?'ノワール':Xo(s);
    o.has(r)&&(r+='Ⅱ'),o.add(r),B[t][e+'_c'+(f+1)]={
      'n':a.n+'・'+r,'r':a.r,'p':s,'base':e,'vl':va[f],'vl0':va[f],'vm':f,'vn':r
    };
  }
}var Vo=100;
for(let t of['miko','ren',...Z0]){
  let e=Object.keys(B[t]).filter(j=>B[t][j]['base']),a=Object.keys(B[t]).filter(j=>!B[t][j]['base']);
  e.sort((j,g2)=>B[t][j]['vm']-B[t][g2]['vm']||a.indexOf(B[t][j]['base'])-a.indexOf(B[t][g2]['base'])),e.forEach((j,g2)=>{
    B[t][j]['vl']=Math.max(2,Math.ceil(Vo*(g2+1)/e.length));
  });
}function Fo(){
  if(w.varMig)return;
  let j=w.varOk||(w.varOk=[]);
  for(let g2 of['miko','ren',...Z0]){
    let g3=dt((w.charXp||{
    })[g2]||0);
    for(let g4 in B[g2]){
      let g5=B[g2][g4];
      g5.base&&g3>=g5.vl0&&(g5.base==='default'||(w.owned||[]).includes(g2+':'+g5.base))&&!j.includes(g2+':'+g4)&&j.push(g2+':'+g4);
    }
  }w.varMig=1;
}function Ra(j,g2,g3=false){
  let g4=B[j]&&B[j][g2];
  if(!g4||!Y0(j))return false;
  if(g4.dev)return g3;
  if(_0())return true;
  let g5=g4.base||g2;
  return g5!=='default'&&!(w.owned||[]).includes(j+':'+g5)?false:g4.vl?(Fo(),dt((w.charXp||{
  })[j]||0)>=g4.vl||(w.varOk||[]).includes(j+':'+g2)):true;
}function Of(){
  if(!_0())return false;
  let j=new Set(w.owned||[]),g2=j.size;
  for(let g3 in B)if(!(g3==='hunter'||D0[g3])){
    for(let g4 in B[g3])B[g3][g4]['dev']||j.add(g3+':'+g4);
  }for(let g5 of Z0)j.add('chr:'+g5);
  for(let g6 in b0)b0[g6]['ev']||j.add('acc:'+g6);
  for(let g7 in $t)j.add('pet:'+g7);
  for(let g8 of Ne)j.add('bgm:'+g8);
  return w.owned=[...j],j.size>g2;
}function Cf(){
  if(_0())return false;
  let j=false,g2=new Set(w.owned||[]),g3=g4=>{
    if(g4){
      if((!g4.char||!Y0(g4.char)||!B[g4.char])&&(g4.char='miko',j=true),g4.skin){
        for(let g5 in g4.skin)B[g5]&&g4.skin[g5]!=='default'&&!Ra(g5,g4.skin[g5])&&(g4.skin[g5]='default',j=true);
      }if(g4.acc){
        for(let g6 of['head','back']){
          let g7=g4.acc[g6];
          g7&&g7!=='none'&&!(b0[g7]&&g2.has('acc:'+g7))&&(g4.acc[g6]='none',j=true);
        }g4.acc['fx']&&!Xt(g4.char)&&(g4.acc['fx']='',j=true);
      }g4.pet&&g4.pet!=='none'&&!($t[g4.pet]&&g2.has('pet:'+g4.pet))&&(g4.pet='none',j=true);
    }
  };
  g3(w);
  for(let g4 of Array.isArray(w.sets)?w.sets:[])g3(g4);
  w.bgmSet&&!g2.has('bgm:'+w.bgmSet)&&(w.bgmSet='',j=true);
  for(let g5 of Array.isArray(w.sets)?w.sets:[])g5&&g5.bgm&&!g2.has('bgm:'+g5.bgm)&&(g5.bgm='',j=true);
  if(w.icon){
    let [g6,g7]=String(w.icon).split(':');
    B[g6]&&B[g6][g7]&&Ra(g6,g7)||(w.icon='',j=true);
  }return j;
}var ke=j=>j==='ren'||j==='hunter'?j:'miko',b0={
  'cap':{
    'n':'ストリートキャップ','r':'R','slot':'head'
  },'cat':{
    'n':'ネコミミ','r':'R','slot':'head'
  },'visor':{
    'n':'サイバーバイザー','r':'SR','slot':'head'
  },'halo':{
    'n':'ネオンハロー','r':'SR','slot':'head'
  },'crown':{
    'n':'ゴールドクラウン','r':'SSR','slot':'head'
  },'bag':{
    'n':'ミニリュック','r':'R','slot':'back'
  },'pack':{
    'n':'ジェットパック','r':'SR','slot':'back'
  },'wings':{
    'n':'ネオンウイング','r':'SSR','slot':'back'
  },'bunny':{
    'n':'うさみみ','r':'R','slot':'head','nw':1
  },'beret':{
    'n':'ベレー帽','r':'R','slot':'head','nw':1
  },'ribbon':{
    'n':'ビッグリボン','r':'R','slot':'head','nw':1
  },'shades':{
    'n':'ネオングラス','r':'R','slot':'head','nw':1
  },'fox':{
    'n':'キツネミミ','r':'SR','slot':'head','nw':1
  },'horns':{
    'n':'デビルホーン','r':'SR','slot':'head','nw':1
  },'phones':{
    'n':'ネオンヘッドホン','r':'SR','slot':'head','nw':1
  },'witch':{
    'n':'ウィッチハット','r':'SR','slot':'head','nw':1
  },'tiara':{
    'n':'クリスタルティアラ','r':'SSR','slot':'head','nw':1
  },'board':{
    'n':'スケボー','r':'R','slot':'back','nw':1
  },'tail':{
    'n':'キツネしっぽ','r':'R','slot':'back','nw':1
  },'balloon':{
    'n':'ハートバルーン','r':'R','slot':'back','nw':1
  },'cape':{
    'n':'ヒーローマント','r':'SR','slot':'back','nw':1
  },'guitar':{
    'n':'ネオンギター','r':'SR','slot':'back','nw':1
  },'katana':{
    'n':'ネオン刀','r':'SR','slot':'back','nw':1
  },'angel':{
    'n':'エンジェルウイング','r':'SSR','slot':'back','nw':1
  },'devil':{
    'n':'デビルウイング','r':'SSR','slot':'back','nw':1
  },'antenna':{
    'n':'ネオンアンテナ','r':'SR','slot':'head','bp':1
  },'bpears':{
    'n':'メカミミ','r':'SR','slot':'head','bp':1
  },'bpflag':{
    'n':'パスフラッグ','r':'SR','slot':'back','ty':-Math.PI/2+0.35,'bp':1
  },'bpwing':{
    'n':'パスウイング','r':'SSR','slot':'back','bp':1
  },'starclip':{
    'n':'スターヘアピン','r':'SR','slot':'head','bp':1
  },'laurel':{
    'n':'ゴールドローレル','r':'SR','slot':'head','bp':1
  },'orbit':{
    'n':'オービットリング','r':'SSR','slot':'head','bp':1
  },'betaflag':{
    'n':'βテスターフラッグ','r':'SSR','slot':'back','ty':-Math.PI/2+0.35,'ev':1,'how':'シーズンβに参加した人に配布（リボン「シーズンβテスター」といっしょにプレゼントボックスへ）'
  },'jetwing':{
    'n':'ジェットウイング','r':'SR','slot':'back','bp':1
  },'dragon':{
    'n':'ドラゴンウイング','r':'SSR','slot':'back','bp':1
  },'crest':{
    'n':'グランドクレスト','r':'SSR','slot':'back','bp':1
  }
},$o=j=>{
  if(!j)return'';
  let g2=b0[j.head]&&b0[j.head]['slot']==='head'?j.head:'none',g3=b0[j.back]&&b0[j.back]['slot']==='back'?j.back:'none',g4=j.fx&&ot[j.fx]&&(j!==w.acc||Xt(w.char))?j.fx:'';
  return g4?g2+'|'+g3+'|'+g4:g2==='none'&&g3==='none'?'':g2+'|'+g3;
},jf=j=>{
  if(typeof j!='string'||!/^[a-z]{1,8}\|[a-z]{1,8}(\|[a-z0-9]{1,10})?$/['test'](j))return'';
  let [g2,g3,g4]=j.split('|');
  return $o({
    'head':g2,'back':g3,'fx':g4
  });
},za=new WeakMap(),Ta=j=>{
  let g2=za.get(j);
  return g2||za.set(j,g2=new Map()),g2;
},Ia=(j,g2=0.55,g3=4872768)=>{
  let g4=[j>>16&255,j>>8&255,j&255],g5=[g3>>16&255,g3>>8&255,g3&255],g6=g4.map((g7,g8)=>Math.round((g7*0.55+g5[g8]*0.45)*g2));
  return g6[0]<<16|g6[1]<<8|g6[2];
};
function Yo(j){
  let g2={
  };
  for(let g3 in j)g2[g3]=g3==='skin'?9414792:g3==='eye'?16719904:g3==='hair'?Ia(j[g3],0.7,3815984):Ia(j[g3],0.75);
  return g2;
}var Ft=new Map();
function Wo(j,g2,g3){
  if(Ft.has(g3))return Ft.get(g3);
  let g4=g2||(jt(g3)||Dt(g3)?(x0[g3]||H0[g3]).look||(x0[g3]||H0[g3]).p:null),g5=g4&&g4.eye;
  if(typeof g5=='string'&&(g5=parseInt(g5.replace('#',''),16)),g5==null)return Ft.set(g3,null),null;
  let g6=g4.eye2;
  typeof g6=='string'&&(g6=parseInt(g6.replace('#',''),16));
  let g7=[g5,g6??g5]['map'](gM=>[gM>>16&255,gM>>8&255,gM&255]),g8=ke(g3)==='ren'?1.22:1.1,g9=j.f,gg=j.u8,gX=0,gL=9,gB=-9,gy=-9,gO=[9,-9],gn=[9,-9];
  for(let gM=0;
  gM<j.n;
  gM++){
    let gm=gM*24;
    if(gg[gm+15]!==1||!g7.some(gJ=>gg[gm+16]===gJ[0]&&gg[gm+17]===gJ[1]&&gg[gm+18]===gJ[2]))continue;
    let gP=g9[gM*6],gp=g9[gM*6+1],gF=g9[gM*6+2];
    if(gF<0.12||Math.abs(gP)>0.24||gp<g8-0.2||gp>g8+0.08)continue;
    gX++,gL=Math.min(gL,gp),gB=Math.max(gB,gp),gy=Math.max(gy,gF);
    let gi=gP>=0?gO:gn;
    gi[0]=Math.min(gi[0],gP),gi[1]=Math.max(gi[1],gP);
  }let gV=gX>=4&&gO[1]>0&&gn[0]<0&&gB-gL<0.25?{
    'y':(gL+gB)/2,'h':gB-gL,'z':gy,'cx':((gO[0]+gO[1])/2-(gn[0]+gn[1])/2)/2,'w':Math.max(gO[1]-gO[0],gn[1]-gn[0]),'xo':Math.max(gO[1],-gn[0])
  }:null;
  return Ft.set(g3,gV),gV;
}function ye(j,g2,g3,g4='',g5=''){
  let g6=typeof g3=='string'&&g3.startsWith('z:');
  g6&&(g3=g3.slice(2)),g2!=='hunter'&&!(B[g2]&&B[g2][g3])&&(g3='default');
  let g7=Ta(j),g8=g6?g2+':zombie':g2+':'+g3+':'+g4+(g5?':'+g5:'');
  if(g7.has(g8))return g7.get(g8);
  let g9=g2!=='hunter'?g6?F[g2]||Yo(B[g2][g3]['p']):B[g2][g3]['p']:null;
  {
    let gL=!g6&&u[g2]&&u[g2][g3];
    gL&&(g9={
      ...g9,'face':gL
    }),g5&&!g6&&g9&&(g9={
      ...g9,'ex':g5
    });
  }let gg;
  if(g2==='hunter'?gg=V():jt(g2)?gg=be(g2,g6?g9:null,g6?'':g5):Dt(g2)?gg=be(g2,g9,g6?'':g5):Be(g2)?gg=aa(g2,g9&&g9.ex?(({
    ex:gB,...gy
  })=>gy)(g9):g9,g6?'':g5):g2==='miko'?gg=y(g9):gg=O(g9),g6&&g2!=='hunter'&&(J(gg,ke(g2)),g4=''),g4&&g2!=='hunter'){
    let [gB,gy]=g4.split('|'),gO=ca(g2);
    if(gB==='visor'||gB==='shades'){
      let gn=Wo(gg,jt(g2)||Dt(g2)?null:g9,g2);
      gn&&(gO={
        ...gO||{
        },'eye':gn
      });
    }P(gg,ke(g2),gB,gy,gO);
  }let gX=j.upload(gg);
  return gg.accP&&(gX.accP=gg.accP),g7.set(g8,gX),gX;
}function Yt(j,g2){
  let g3=Ta(j),g4='pet:'+g2;
  if(!g3.has(g4)){
    let g5=M($t[g2]['p'],$t[g2]['shape']),g6=j.upload(g5);
    g5.anim&&(g6.anim=g5.anim,g6.B=new Float32Array(256)),g5.shell&&(g6.shell=j.upload(g5.shell)),g5.top&&(g6.top=j.upload(g5.top)),g6.ground=!!g5.ground,g3.set(g4,g6);
  }return g3.get(g4);
}function Wt(j,g2,g3,g4,g5,g6=1,g7=0,g8=performance.now()/1000){
  let g9=g3.anim&&Sa(g3.anim,g8,g7,g3.B)||j.bonesId;
  if(j.setObj(g2,g9,g4,g5,g6),j.drawMesh(g3),g3.shell&&g6>0){
    let gg=j.gl;
    gg.enable(gg.BLEND),gg.blendFuncSeparate(gg.SRC_ALPHA,gg.ONE_MINUS_SRC_ALPHA,gg.ONE,gg.ONE_MINUS_SRC_ALPHA),gg.depthMask(false),j.setObj(g2,g9,g4,g5,-0.45*g6),j.drawMesh(g3.shell),gg.depthMask(true),gg.disable(gg.BLEND);
  }g3.top&&(j.setObj(g2,g9,g4,g5,g6),j.drawMesh(g3.top));
}var K0=C(),ft=C(),B0=class{
  constructor(j,g2,g3='default',g4=''){
    {
      let g5=String(g4||'').split('|');
      this.fx=g5[2]&&ot[g5[2]]?g5[2]:null,g4=g5.length>2?g5[0]==='none'&&g5[1]==='none'?'':g5[0]+'|'+g5[1]:g4||'';
    }if(this.kind=g2,this.acc=g4,this.skin=g3,this.gfx=j,this.mesh=ye(j,g2,g3,g4),this.piv=R[g2],this.hairZ=Mt(g2),this.hairZ){
      let g6=ra(g2);
      g6&&(this.piv={
        ...this.piv,'tailL':g6[0],'tailR':g6[1]
      });
    }this.bones=new Float32Array(256),this.M=C(),this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vy=0,this.vz=0,this.r=g2==='hunter'?0.36:0.32,this.h=g2==='hunter'?1.9:1.5,this.step=0.45,this.ground=true,this.gy=0,this.phase=0,this.t=Math.random()*10,this.anim='idle',this.speed=0,this.alpha=1,this.probe=[0,0,0],this.tail=0;
    for(let g7=0;
    g7<16;
    g7++)this.bones['set'](C(),g7*16);
  }['setSkin'](j,g2){
    this.skin=g2,this.ex='',this.exT=0,this.mesh=ye(j,this.kind,g2);
  }['setExpr'](j,g2=2){
    if(!(this.kind==='hunter'||this.zombie||this.kind&&this.kind['startsWith']&&x0[this.kind]&&x0[this.kind]['look']['duck'])){
      if(this.ex===j){
        this.exT=Math.max(this.exT,g2);
        return;
      }if(!this.ex)this._exBase=this.mesh;
      else{
        if(this.mesh!==this._exMesh)return;
      }try{
        this._exMesh=this.mesh=ye(this.gfx,this.kind,this.skin,this.acc,j),this.ex=j,this.exT=g2;
      }catch(g3){
        console.warn('expr',g3);
      }
    }
  }['exprTick'](j){
    !this.ex||(this.exT-=j)>0||(this.mesh===this._exMesh&&this._exBase&&(this.mesh=this._exBase),this.ex='',this._exMesh=this._exBase=null);
  }['pose'](g2){
    this.ex&&this.exprTick(g2),this.t+=g2;
    let g3=this.t,g4=this.piv,g5=this.anim,g6=this.speed,g7=this.kind==='hunter',g8=0,g9=0,gg=0,gX=0,gL=0,gB=[0,0,0.08],gy=[0,0,-0.08],gO=0,gn=0,gV=0,gM=0,gm=0,gP=0.15,gp=0.15,gF=0.04,gi=0.04,gJ=0,gw=0,gr=0,gC=Math.atan2(Math.sin(this.yaw-(this.pyaw??this.yaw)),Math.cos(this.yaw-(this.pyaw??this.yaw)));
    this.pyaw=this.yaw,this.yr=(this.yr||0)+((g2>0?gC/g2:0)-(this.yr||0))*Math.min(1,g2*8);
    let gY=g5==='run'||g5==='walk'?Math.max(-0.2,Math.min(0.2,-this.yr*Math.min(g6,8)*0.018)):0;
    if(this.bank=(this.bank||0)+(gY-(this.bank||0))*Math.min(1,g2*10),g5==='run'||g5==='walk'){
      let gU=g7?7.5:7,gu=Math.min(1.15,g6/gU),gZ=Math.max(0,Math.min(1,(g6-2.2)/3.4)),gT=gZ*gZ*(3-2*gZ),gA=Math.min(1,gu*1.4);
      this.phase+=g2*(g7?3.6+g6*1.45:4.4+g6*2.05);
      let gS=this.phase,gE=Math.sin(gS),gR=(X6,X7)=>X6+(X7-X6)*gT,gj=gR(0.42,g7?0.78:0.88)*gA;
      gO=-gj*gE-gT*0.12,gn=gj*gE-gT*0.12;
      let X1=Math.max(0,Math.cos(gS+0.35)),X2=Math.max(0,Math.cos(gS+0.35+Math.PI)),X3=gR(0.5,g7?1.45:1.75)*gA,X4=gR(0.08,0.3)*gA;
      gF=gR(0.06,0.18)+X3*Math.pow(X1,1.3)+X4*Math.max(0,-Math.cos(gS+0.35))*0.6,gi=gR(0.06,0.18)+X3*Math.pow(X2,1.3)+X4*Math.max(0,Math.cos(gS+0.35))*0.6;
      let X5=gR(0.32,g7?0.75:0.85)*gA;
      gB=[X5*gE-gT*0.12,0,gR(0.1,0.18)],gy=[-X5*gE-gT*0.12,0,-gR(0.1,0.18)],gP=gR(0.28,1.35)+gT*0.3*Math.max(0,-gE),gp=gR(0.28,1.35)+gT*0.3*Math.max(0,gE),g8=gR(0.012,0.055)*gA*Math.abs(Math.sin(gS+0.4)),g9=gR(0.04,g7?0.2:0.26)*Math.min(1,gu*1.2),gJ=gE*gR(0.07,0.15)*gA,gw=-gJ*0.55,gX=-gJ*0.8,gg=gT*0.12,gr=Math.sin(gS)*0.025*(1-gT)*gA,gV=0.3*gu+gT*0.4+Math.sin(gS*2)*0.12,gM=gV;
    }else{
      if(g5==='slide')gm=0.15-g4.legL[1],g9=-0.62,gg=0.42,gO=-1.45,gn=-1.15,gF=0.04,gi=2.55,gB=[0.7,0,0.95],gy=[-0.8,0,-0.55],gP=0.3,gp=0.7,gV=gM=-0.7;
      else{
        if(g5==='flip')gO=-1.3,gn=-1.3,gF=gi=1.9,gB=[-1.1,0,0.35],gy=[-1.1,0,-0.35],gP=gp=1.3,gg=0.35,g9=0.25,gV=gM=0.6;
        else{
          if(g5==='jump'){
            let X6=Math.max(-1,Math.min(1,this.vy/8));
            gO=-0.75,gn=0.3,gF=0.95-X6*0.2,gi=0.55,gB=[-0.5,0,0.9+X6*0.2],gy=[0.35,0,-0.9-X6*0.2],gP=0.7,gp=0.45,gV=gM=-0.4*X6,g9=0.08;
          }else{
            if(g5==='dive'){
              let X7=Math.sin(g3*9)*0.12;
              gB=[-0.2,0,2.85],gy=[-0.2,0,-2.85],gP=gp=0.08,gO=0.12+X7,gn=0.12-X7,gF=0.18+Math.max(0,X7),gi=0.18+Math.max(0,-X7),gV=0.55+Math.sin(g3*11)*0.12,gM=0.55+Math.sin(g3*11+1.3)*0.12,g9=0,gg=-0.15;
            }else{
              if(g5==='fall'){
                let X8=Math.sin(g3*7)*0.08,X9=Math.sin(g3*5.3+1)*0.06;
                gB=[0.15+X9,0,0.62+X8],gy=[0.15-X9,0,-0.62-X8],gP=gp=0.25,gO=0.06+X8,gn=0.06-X8,gF=0.12+Math.max(0,X8),gi=0.12+Math.max(0,-X8),gV=2.3+Math.sin(g3*10)*0.15,gM=2.3+Math.sin(g3*10+1.1)*0.15,g9=0,gg=0.5;
              }else{
                if(g5==='crouch'){
                  let Xg=g4.legL[1],XX=g4.kneeL[1],XL=Xg-XX,XB=Math.sin(g3*1.1)*0.5;
                  gm=XX+0.03-Xg,gO=-1.45,gF=1.45,gn=0.06;
                  let Xy=XX+0.03-XL*Math.cos(gn);
                  if(gi=Math.max(0.6,Math.acos(Math.max(0,Math.min(1,Xy/XX)))-gn),g9=0.62,gg=-0.42,gX=XB,gJ=XB*0.18,gB=[-0.95,0,0.12],gP=0.95,gy=[-0.55,0,-0.28],gp=0.35,gV=gM=0.25,g8=Math.sin(g3*2.2)*0.006,g6>0.35){
                    this.phase+=g2*(3.2+g6*2.2);
                    let XO=this.phase,Xn=Math.sin(XO),XV=Math.cos(XO),XM=XX;
                    gO=-1.2+0.3*Xn,gn=-1.2-0.3*Xn,gF=-gO+0.08+0.45*Math.max(0,XV),gi=-gn+0.08+0.45*Math.max(0,-XV);
                    let Xm=(Xf,XP)=>XL*Math.cos(Xf)+XM*Math.cos(Xf+XP);
                    gm=Math.max(Xm(gO,gF),Xm(gn,gi))-Xg+0.02,g9=0.5,gg=-0.3,gX=0,gJ=Xn*0.08,gB=[-0.55-0.3*Xn,0,0.18],gy=[-0.55+0.3*Xn,0,-0.18],gP=gp=0.9,g8=Math.abs(Xn)*0.015;
                  }
                }else{
                  if(g5==='task'){
                    let Xf=Math.sin(g3*14)*0.1;
                    gB=[-0.85+Xf,0,0.2],gy=[-0.85-Xf,0,-0.2],gP=0.85-Xf,gp=0.85+Xf,gg=0.25,g9=0.1,gF=gi=0.12;
                  }else{
                    if(g5==='caught'){
                      let XP=Math.sin(g3*8)*0.1;
                      gB=[0,0,2.7+XP],gy=[0,0,-2.7-XP],gP=gp=0.25+Math.abs(XP),g8=Math.abs(Math.sin(g3*6))*0.03,gV=gM=0.3,gF=gi=0.1;
                    }else{
                      if(g5==='sit')gO=-1.25,gn=-1.25,gF=gi=1.05,gm=-0.33,gB=[-0.95,0,0.18],gy=[-0.95,0,-0.18],gP=gp=0.75,gL=Math.sin(g3*0.8)*0.08,gg=0.15,g9=0.12;
                      else{
                        if(g5==='dance'){
                          let Xp=Math.sin(g3*6.3);
                          g8=Math.abs(Xp)*0.08,gB=[0,0,1.2+Math.sin(g3*6.3)*0.9],gy=[0,0,-1.2+Math.sin(g3*6.3+1)*0.9],gP=0.6+Xp*0.4,gp=0.6-Xp*0.4,gL=Math.sin(g3*3.15)*0.18,gO=Math.max(0,Xp)*-0.5,gn=Math.max(0,-Xp)*-0.5,gF=Math.max(0,Xp)*0.8,gi=Math.max(0,-Xp)*0.8,gV=Math.sin(g3*6.3)*0.5,gM=-gV,g9=0;
                        }else{
                          if(g5==='wave')gB=[-0.2,0,2.3],gP=0.5+Math.sin(g3*9)*0.35,gy=[0,0,-0.1],gL=0.12,g8=Math.sin(g3*2)*0.01;
                          else{
                            if(g5==='win'){
                              let XF=Math.abs(Math.sin(g3*5));
                              gm=XF*0.25,gB=[0,0,2.6],gy=[0,0,-2.6],gP=gp=0.2,gF=gi=(1-XF)*0.6,gO=gn=-(1-XF)*0.3,gV=gM=XF*0.6;
                            }else{
                              if(g5==='punch'){
                                let Xi=this.act||0,XJ=this.onGround===false,Xw=XH=>Math.max(0,Math.min(1,XH)),Xr=XH=>1-Math.pow(1-Xw(XH),3),XC=XH=>Xw(XH)*Xw(XH),XY=Xi<0.12?Xr(Xi/0.12):Xi<0.78?1:1-XC((Xi-0.78)/0.22),XW=Xi<0.3?Xr(Xi/0.3):Math.max(0,1-Xr((Xi-0.3)/0.06)),XD=Xi<0.3?0:Xi<0.4?Xr((Xi-0.3)/0.1):Xi<0.56?1:Math.max(0,1-Xr((Xi-0.56)/0.3)),Xs=Xi>0.36&&Xi<0.56?Math.sin((Xi-0.36)*120)*(1-(Xi-0.36)/0.2):0;
                                gy=[-0.75*XY+XW*0.55-XD*1.2+Xs*0.05,0,-0.15-XW*0.4+XD*0.1],gp=Math.max(0.03,1.9*XY+XW*0.35-XD*2.2),gB=[-0.95*XY-XD*0.15,0,0.3+XD*0.2],gP=2*XY+XD*0.25+0.15*(1-XY),gJ=-0.55*XW+0.5*XD,gw=gJ*0.6,g9=0.06*XY-0.1*XW+0.3*XD+Xs*0.03,gX=0.4*XW-0.4*XD,gg=0.12*XY+0.08*XD,gL=Xs*0.04,gr=-0.06*XW+0.05*XD,this.lunge=XJ?0:0.34*XD*(Xi<0.56?1:1-Xr((Xi-0.56)/0.3)),XJ?(gO=-1.1+XD*0.3,gn=0.5,gF=1.4-XD*0.6,gi=0.8,gm=0):(gO=-0.2-0.15*XW-XD*0.55,gn=0.15+0.1*XW+XD*0.55,gF=0.3+XW*0.35+XD*0.25,gi=0.25+XW*0.3-XD*0.15,gm=-0.04*XY-0.08*XW-0.06*XD),gV=gM=-0.3-XD*0.5,this.pside&&([gB,gy]=[[gy[0],-gy[1],-gy[2]],[gB[0],-gB[1],-gB[2]]],[gP,gp]=[gp,gP],[gO,gn]=[gn,gO],[gF,gi]=[gi,gF],gJ=-gJ,gw=-gw,gX=-gX,gr=-gr);
                              }else{
                                if(g5==='kick'){
                                  let XH=this.act||0,Xd=Xk=>1-Math.pow(1-Math.max(0,Math.min(1,Xk)),3),Xv=XH<0.3?Xd(XH/0.3):Math.max(0,1-Xd((XH-0.3)/0.1)),Xh=XH<0.3?0:XH<0.75?Xd((XH-0.3)/0.12):Math.max(0,1-(XH-0.75)/0.25);
                                  gn=-0.5-Xv*0.9-Xh*1.05,gi=0.4+Xv*1.6-Xh*1.95,gO=0.35+Xh*0.25,gF=1.2+Xv*0.3,gB=[-0.4+Xh*0.6,0,1+Xh*0.5],gy=[0.5+Xh*0.5,0,-0.9-Xh*0.5],gP=0.6,gp=0.5,g9=0.15*Xv-0.42*Xh,gJ=0.4*Xv-0.5*Xh,gw=0.3*Xh,gX=-0.2*Xv+0.25*Xh,gg=-0.15*Xh,gV=gM=-0.6;
                                }else{
                                  if(g5==='shoot'){
                                    let Xk=this.recoil||0,Xc=this.shAir??this.onGround===false,Xb=this.aim??1,XG=1-Xb;
                                    if(this.recoil=Math.max(0,Xk-g2*7),gy=[(-1.52+Xk*0.55)*Xb-0.35*XG,0.05,-0.05-0.25*XG],gp=0.05+Xk*0.5+1.2*XG,gB=[(-1.3+Xk*0.45)*Xb+0.1*XG,-0.38*Xb,0.45*Xb+0.15*XG],gP=0.7+Xk*0.2+0.4*XG,gJ=-0.28*Xb+Xk*0.1+0.2*XG,g9=-0.05-Xk*0.22+0.08*XG,gX=-0.15*Xb,gg=0.05-Xk*0.25,gr=Xk*0.04,gO=Xc?-0.7:-0.3,gn=Xc?0.3:0.35,gF=Xc?1.2:0.3,gi=Xc?0.5:0.25,gm=Xc?0:-0.07,gV=gM=-0.2-Xk*0.3,!Xc&&g6>0.6){
                                      let Xx=Math.min(1.15,g6/7),XK=Math.max(0,Math.min(1,(g6-2.2)/3.4)),XN=XK*XK*(3-2*XK),XQ=Math.min(1,Xx*1.4),XI=(XA,XS)=>XA+(XS-XA)*XN;
                                      this.phase+=g2*(4.4+g6*2.05);
                                      let Xl=this.phase,Xq=Math.sin(Xl),Xz=XI(0.42,0.88)*XQ,XU=Math.max(0,Math.cos(Xl+0.35)),Xu=Math.max(0,Math.cos(Xl+0.35+Math.PI)),XZ=XI(0.5,1.75)*XQ,XT=XI(0.08,0.3)*XQ;
                                      gO=-Xz*Xq-XN*0.12,gn=Xz*Xq-XN*0.12,gF=XI(0.06,0.18)+XZ*Math.pow(XU,1.3)+XT*Math.max(0,-Math.cos(Xl+0.35))*0.6,gi=XI(0.06,0.18)+XZ*Math.pow(Xu,1.3)+XT*Math.max(0,Math.cos(Xl+0.35))*0.6,gm=-0.03,g8=XI(0.012,0.05)*XQ*Math.abs(Math.sin(Xl+0.4)),gw=Xq*0.08*XQ,gV=gM=0.2*Xx+Math.sin(Xl*2)*0.1;
                                    }
                                  }else{
                                    if(g5==='gunpose'){
                                      let XA=Math.min(1,(this.act||0)*2.2),XS=XA*XA*(3-2*XA);
                                      gy=[-1.4+XS*0.7,0,-0.2-XS*0.2],gp=0.1+XS*2.1,gB=[0.1,0,0.25+XS*0.1],gP=0.3+XS*0.4,gJ=-0.2+XS*0.35,gX=0.25*XS,gg=-0.05*XS,g9=-0.04,gO=-0.12,gn=0.18,gF=gi=0.12,gV=gM=-0.2+XS*0.3;
                                    }else{
                                      if(g5==='stun'){
                                        let XE=Math.sin(g3*5),XR=Math.sin(g3*37)*0.06;
                                        gg=0.25+Math.cos(g3*4)*0.15,gL=Math.sin(g3*4)*0.3,g9=0.2+XE*0.06,gr=XE*0.12,gB=[-0.3+XR,0,0.25+XR],gy=[-0.25-XR,0,-0.25-XR],gP=gp=0.35+XR,gF=0.45+XE*0.15,gi=0.45-XE*0.15,gO=-0.2-XE*0.08,gn=-0.2+XE*0.08,gm=-0.06-Math.abs(XE)*0.04,gV=gM=0.2;
                                      }else{
                                        if(g5==='zip'){
                                          let Xj=Math.sin(g3*6);
                                          gB=[-0.2,0,2.75],gy=[-0.2,0,-2.75],gP=gp=0.45,gO=-0.45+Xj*0.22,gn=-0.3-Xj*0.22,gF=0.7+Xj*0.2,gi=0.6-Xj*0.2,gV=gM=-0.8,g9=-0.1,gg=-0.15;
                                        }else{
                                          if(g5==='hover'){
                                            this.hvKind='board',this.hv&&(this.hv['kind']='board'),this.emA!==g5&&(this.emA=g5,this.emQ=this.hvMounted?0.86:0,this.hvPop=this.hvMounted?0:1),this.emQ+=g2;
                                            let L1=this.emQ;
                                            this.hvPop=Math.min(1,(this.hvPop??1)+g2/0.2),L1>0.95&&(this.hvMounted=true);
                                            let L2=Ly=>(Ly=Math.max(0,Math.min(1,Ly)),Ly*Ly*(3-2*Ly)),L3=L2((L1-0.62)/0.3),L4=L1>0.5&&L1<0.95?Math.sin((L1-0.5)/0.45*Math.PI):0,L5=Math.sin(g3*2.4),L6=Math.sin(g3*1.7),L7=Math.sin(g3*2.6)*0.035;
                                            gB=[0.1+L6*0.06,0,0.35+0.75*L3+L5*0.06],gy=[-0.1-L6*0.06,0,-0.35-0.75*L3+L5*0.06],gP=gp=0.35,gF=gi=0.08+0.75*L3+L4*0.4+L7*2,gO=gn=-(0.38*L3)-L4*0.25-L7,this.legSp=0.38*L3,gm=we*L3+L4*0.32-0.05*L3+L7*0.5,gX=1.25*L3,gL=0.06*L3*L5,g9=0.04*L3,gr=0.05*L3*L6,gJ=-0.15*L3,gV=gM=-0.25*L3+Math.sin(g3*1.5)*0.05,this.hvRot=-Math.PI/2*L3,this.hvLift=gm;
                                            let L8=L2(L1/0.72),L9=Math.sin(this.yaw),Lg=Math.cos(this.yaw),LX=this.hv||(this.hv={
                                              'm':C()
                                            }),LL=this.y+(L3>0?gm+0.05*L3-L4*0.32*(1-L3):we)-0.05+(1-L8)*6.5,LB=(1-L8)*3;
                                            LX.sc=L2(this.hvPop),LX.x=this.x,LX.y=LL,LX.z=this.z,LX.yaw=this.yaw,d(LX.m,this.x+L9*LB,LL,this.z+Lg*LB,this.yaw+(1-L8)*7,-(1-L8)*0.6,(this.bank||0)*0.8+0.04*L3*L6,LX.sc),LX.on=L1>0.55;
                                          }else{
                                            if(g5==='dragon'){
                                              this.emA!==g5&&(this.emA=g5,this.emQ=this.hvMounted?0.86:0,this.hvPop=this.hvMounted?0:1),this.emQ+=g2;
                                              let Ly=this.emQ;
                                              this.hvPop=Math.min(1,(this.hvPop??1)+g2/0.2),Ly>0.95&&(this.hvMounted=true);
                                              let LO=Lw=>(Lw=Math.max(0,Math.min(1,Lw)),Lw*Lw*(3-2*Lw)),Ln=LO((Ly-0.62)/0.3),LV=Ly>0.5&&Ly<0.95?Math.sin((Ly-0.5)/0.45*Math.PI):0,LM=Math.sin(g3*7),Lm=Math.sin(g3*7-0.6)*0.06;
                                              gO=gn=-1.25*Ln-LV*0.2,gF=gi=0.15+1.05*Ln+LV*0.3,this.legSp=0.42*Ln,gB=[-0.85*Ln+0.1,0,0.3+0.05*LM],gy=[-0.85*Ln+0.1,0,-0.3-0.05*LM],gP=gp=0.2+0.55*Ln,gm=(Go-0.33)*Ln+LV*0.35+Lm*Ln,g9=0.18*Ln,gg=-0.08*Ln,gr=(this.bank||0)*0.3*Ln,gV=gM=-0.35*Ln+LM*0.08,this.hvRot=0,this.hvLift=gm,this.hvKind='dragon';
                                              let Lf=LO(Ly/0.72),LP=Math.sin(this.yaw),Lp=Math.cos(this.yaw),LF=this.hv||(this.hv={
                                                'm':C()
                                              }),Li=(1-Lf)*3.5,LJ=this.y+(Ln>0?Lm*Ln+0.12*Ln:0.12)+(1-Lf)*6;
                                              LF.kind='dragon',LF.sc=LO(this.hvPop),LF.x=this.x,LF.y=LJ,LF.z=this.z,LF.yaw=this.yaw,LF.flap=g3*7+(1-Lf)*4,LF.fly=1-Lf,d(LF.m,this.x+LP*Li,LJ,this.z+Lp*Li,this.yaw+(1-Lf)*1.2,-0.25*(1-Lf)+0.05*Ln*LM,(this.bank||0)*0.9,LF.sc),LF.on=Ly>0.55;
                                            }else{
                                              if(me[g5]){
                                                this.emA!==g5&&(this.emA=g5,this.emQ=0),this.emQ+=g2;
                                                let Lw=me[g5](this.emQ,g3);
                                                gB=[0.04,0,0.1],gy=[0.04,0,-0.1],gP=gp=0.16,gF=gi=0.05,Lw.al&&(gB=Lw.al),Lw.ar&&(gy=Lw.ar),Lw.el!=null&&(gP=Lw.el),Lw.er!=null&&(gp=Lw.er),Lw.kl!=null&&(gF=Lw.kl),Lw.kr!=null&&(gi=Lw.kr),Lw.ll!=null&&(gO=Lw.ll),Lw.lr!=null&&(gn=Lw.lr),g8=Lw.bob||0,g9=Lw.lean||0,gg=Lw.hx||0,gX=Lw.hy||0,gL=Lw.hz||0,gm=Lw.yo||0,gJ=Lw.tw||0,gw=Lw.hip||0,gr=Lw.roll||0,gV=gM=Lw.tl||Math.sin(g3*1.5)*0.05;
                                              }else{
                                                let Lr=Math.sin(g3*2);
                                                g8=Lr*0.012,gB=[0.04,0,0.1+Lr*0.03],gy=[0.04,0,-0.1-Lr*0.03],gP=gp=0.16+Lr*0.03,gF=gi=0.05,g7?(gX=Math.sin(g3*0.9)*0.6,gP=gp=0.1):gL=Math.sin(g3*0.7)*0.05,gV=gM=Math.sin(g3*1.5)*0.05;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }if(this.zombie&&(g5==='run'||g5==='idle')){
      let LC=Math.sin(g3*3.1),LY=g5==='run';
      gB=[-1.45+LC*0.12,0,0.18],gy=[-1.4-LC*0.12,0,-0.18],gP=0.15+Math.max(0,LC)*0.2,gp=0.15+Math.max(0,-LC)*0.2,gL=Math.sin(g3*1.3)*0.28+0.15,gg=0.2+Math.sin(g3*2.3)*0.06,g9+=LY?0.12:0.18,gr+=Math.sin(g3*(LY?5:1.6))*0.06;
    }this.flashHold&&!['task','slide','flip','zip','caught','climb']['includes'](g5)&&(gy=[-1.5-(this.flashP||0),Math.max(-1.1,Math.min(1.1,this.flashY||0)),-0.05],gp=0.06);
    {
      let LW=[g8,g9,gg,gX,gL,gB[0],gB[1],gB[2],gy[0],gy[1],gy[2],gO,gn,gm,gP,gp,gF,gi,gJ,gw,gr];
      if(g5!==this.blA){
        if(this.blA!==void 0&&this._pv){
          let LD=g5==='slide'||this.blA==='slide',Ls=g5==='punch'||this.blA==='punch';
          this.blS=this._pv['slice'](),this.blT=0,this.blD=LD?g5==='slide'?0.14:0.22:Ls?g5==='punch'?0.07:0.16:g5==='flip'||this.blA==='flip'?0:0.1;
        }this.blA=g5;
      }if(this.blS&&this.blT<this.blD){
        this.blT+=g2;
        let LH=Math.min(1,this.blT/this.blD),Ld=LH*LH*(3-2*LH),Lv=this.blS;
        for(let Lh=0;
        Lh<LW.length;
        Lh++)LW[Lh]=Lv[Lh]+(LW[Lh]-Lv[Lh])*Ld;
      }this._pv=LW,[g8,g9,gg,gX,gL]=LW,gB=[LW[5],LW[6],LW[7]],gy=[LW[8],LW[9],LW[10]],[gO,gn,gm,gP,gp,gF,gi,gJ,gw,gr]=LW.slice(11);
    }this.tail+=(gV-this.tail)*Math.min(1,g2*8),g5!=='punch'&&(this.lunge=0);
    let gW=this.lunge||0;
    if(g5!=='hover'&&g5!=='dragon'){
      this.hvRot=0,this.hvLift=0,this.legSp=0;
      let Lk=this.hv;
      (this.emA==='hover'||this.emA==='dragon')&&(this.emA=null),Lk&&this.hvRide&&Lk.sc>0?(Lk.sc=Math.max(0,Lk.sc-g2/0.15),Lk.on=false,d(Lk.m,this.x,this.y+0.05,this.z,this.yaw,0,0,Lk.sc),Lk.sc<=0&&(this.hv=null)):this.hv=null,this.hvRide||(this.hvMounted=false);
    }let gD=(g5==='hover'||g5==='dragon')&&this.rideSpin>0?this.rideSpin:0,gs=gD?-0.55*Math.sin(Math.min(1,gD*3)*Math.PI/2)*(1-Math.max(0,gD-0.35)/0.65)**1.5:0,gH=this.x+Math.sin(this.yaw)*gW,gd=this.y+gm,gv=this.z+Math.cos(this.yaw)*gW;
    if(gs&&this.hv&&this.hv['m']){
      let Lc=this.hv,Lb=gd-Lc.y,LG=-gs,Lx=Math.sin(this.yaw),LK=Math.cos(this.yaw);
      d(Lc.m,this.x,Lc.y,this.z,this.yaw,gs,(this.bank||0)*0.8,Lc.sc),gH-=Lx*Lb*Math.sin(LG),gv-=LK*Lb*Math.sin(LG),gd=Lc.y+Lb*Math.cos(LG);
    }let gh=this.hvRot||0;
    if(d(K0,gH,gd,gv,this.yaw+gh,gs*Math.cos(gh)+(this.ridePitch||0),this.bank+gr+gs*Math.sin(gh)),g5==='flip'){
      this.prevA!=='flip'&&(this.flipS=g3);
      let LN=Math.min(1,(g3-this.flipS)/0.55),LQ=(1-(1-LN)*(1-LN))*Math.PI*2,LI=this.kind==='hunter'?0.95:0.75,Ll=this._fl||(this._fl=C()),Lq=this._fl2||(this._fl2=C());
      d(Ll,0,LI,0,0,LQ,0),d(Lq,0,-LI,0,0,0,0),W(Ll,Ll,Lq),W(K0,K0,Ll);
    }if(this.dvP){
      let Lz=this.kind==='hunter'?0.95:0.75,LU=this._fl||(this._fl=C()),Lu=this._fl2||(this._fl2=C());
      d(LU,0,Lz,0,0,this.dvP,this.dvR||0),d(Lu,0,-Lz,0,0,0,0),W(LU,LU,Lu),W(K0,K0,LU);
    }this.prevA=g5;
    let gk=this.bones,gc=this._tmp||(this._tmp=C()),gb=g4.legL[1],gG=this._tb||(this._tb=C()),gx=this._id||(this._id=C());
    v(gG,gx,0,gb,0,g9,gJ,0),gG[13]+=g8,W(ft,K0,gG),gk.set(ft,0);
    let gK=(LZ,LT,LA,LS,LE,LR)=>{
      v(gc,LT,LA[0],LA[1],LA[2],LS,LE,LR),gk.set(gc,LZ*16);
    };
    gK(1,ft,g4.head,gg-g9*0.6,gX,gL),gK(2,ft,g4.armL,gB[0],gB[1],gB[2]),gK(3,ft,g4.armR,gy[0],gy[1],gy[2]);
    let gN=this._al||(this._al=C()),gQ=this._ar||(this._ar=C());
    gN.set(gk.subarray(32,48)),gQ.set(gk.subarray(48,64)),gK(8,gN,g4.elbL,-gP,0,0),gK(9,gQ,g4.elbR,-gp,0,0),d(this._lr||(this._lr=C()),0,g8,0,gw,0,0),W(this._lr,K0,this._lr);
    {
      let LZ=this.legSp||0;
      gK(4,this._lr,g4.legL,gO,0,LZ),gK(5,this._lr,g4.legR,gn,0,-LZ);
    }let gI=this._ll||(this._ll=C()),gl=this._lr2||(this._lr2=C());
    gI.set(gk.subarray(64,80)),gl.set(gk.subarray(80,96)),gK(10,gI,g4.kneeL,gF,0,0),gK(11,gl,g4.kneeR,gi,0,0);
    let gq=this.bones['subarray'](16,32),gz=this._hm||(this._hm=C());
    gz.set(gq);
    {
      let LT=this.hairZ;
      gK(6,gz,g4.tailL,this.tail*(LT?0.7:1),0,(0.12+Math.sin(g3*3)*0.04)*(LT?0.15:1)),gK(7,gz,g4.tailR,this.tail*(LT?0.7:1),0,(-0.12-Math.sin(g3*3)*0.04)*(LT?0.15:1));
    }this.accAnim(g2,ft);
  }['accAnim'](j,g2){
    let g3=this.bones;
    for(let gn=12;
    gn<16;
    gn++)g3.set(g2,gn*16);
    let g4=this.mesh&&this.mesh['accP'];
    if(!g4)return;
    let g5=this.t,g6=Math.min(1,(this.speed||0)/7),g7=this.anim==='jump'||this.ground===false?1:0,g8=this.vy||0,g9=this._at||(this._at=C()),gg=this._at2||(this._at2=C()),gX=this._at3||(this._at3=C()),gL=Math.min(1,j*6);
    this._aRun=(this._aRun||0)+(g6-(this._aRun||0))*gL,this._aAir=(this._aAir||0)+((g7?g8<0?1:-0.4:0)-(this._aAir||0))*gL;
    let gB=this._aRun,gy=this._aAir,gO=this.phase||0;
    if(g4.k==='wing'||g4.k==='jet'){
      let gV=g4.k==='jet',gM=Math.min(1,Math.abs(gy)),gm=1.7+gB*1.3+gM*1.1;
      this._wph=((this._wph||0)+j*gm)%(Math.PI*200);
      let gP=this._wph,gp=(gV?0.25:1)*(0.05+gB*0.06+gM*0.07),gF=Math.sin(gP)*gp+Math.sin(gP*0.47+1.1)*gp*0.35,gi=Math.sin(gP+0.7)*gp*0.4,gJ=0.08*(1-gM*0.5);
      if(v(g9,g2,g4.x,g4.y,g4.z,0,gJ+gF,gi),g3.set(g9,192),v(g9,g2,-g4.x,g4.y,g4.z,0,-(gJ+gF),-gi),g3.set(g9,208),gV){
        let gw=0.75+0.3*Math.abs(Math.sin(g5*23))+0.15*Math.sin(g5*37)+gB*0.35+gM*0.5;
        Y(gg),gg[5]=gw,gg[13]=g4.fy-g4.fy*gw,W(g9,g2,gg),g3.set(g9,224);
        let gr=g5*1.4%0.28;
        Y(gg),gg[13]=-gr,gg[5]=1+gB*0.6,W(g9,g2,gg),g3.set(g9,240);
      }
    }else{
      if(g4.k==='tail'){
        let [gC,gY,gW]=g4.p,gD=gB*0.85+gy*0.7+Math.sin(g5*1.6)*0.04,gs=Math.sin(g5*2.3)*0.22*(1-gB*0.4)+Math.sin(gO)*0.18*gB;
        v(g9,g2,gC[0],gC[1],gC[2],gD,gs,0),g3.set(g9,192),v(gg,g9,gY[0],gY[1],gY[2],gD*0.35+Math.sin(g5*2.3-0.9)*0.12,Math.sin(g5*2.3-0.8)*0.3+Math.sin(gO-0.8)*0.2*gB,0),g3.set(gg,208),v(gX,gg,gW[0],gW[1],gW[2],gD*0.25+Math.sin(g5*2.3-1.8)*0.15,Math.sin(g5*2.3-1.6)*0.35+Math.sin(gO-1.6)*0.25*gB,0),g3.set(gX,224);
      }else{
        if(g4.k==='cape'){
          let [gH,gd,gv]=g4.p,gh=Math.sin(g5*11)*0.09*gB,gk=gB*0.62+gy*0.55+Math.sin(g5*1.7)*0.04;
          v(g9,g2,0,gH[1],gH[2],gk+gh*0.4,0,Math.sin(g5*1.3)*0.03),g3.set(g9,192),v(gg,g9,0,gd[1],gd[2],gk*0.3+Math.sin(g5*11-1.1)*0.16*gB+Math.sin(g5*1.9-0.6)*0.05,0,0),g3.set(gg,208),v(gX,gg,0,gv[1],gv[2],gk*0.25+Math.sin(g5*11-2.2)*0.22*gB+Math.sin(g5*1.9-1.2)*0.07,0,0),g3.set(gX,224);
        }else{
          if(g4.k==='flag'){
            let gc=0.1+gB*0.25+Math.abs(gy)*0.15,gb=g2,gG=[g9,gg,gX];
            for(let gx=0;
            gx<3;
            gx++){
              let gK=g4.p[gx];
              v(gG[gx],gb,gK[0],gK[1],gK[2],0,Math.sin(g5*(4+gB*4)-gx*1.1)*gc,0),g3.set(gG[gx],(12+gx)*16),gb=gG[gx];
            }
          }else g4.k==='crest'&&(v(g9,g2,g4.x,g4.y,g4.z,0,0,g5*0.8),g3.set(g9,192));
        }
      }
    }
  }
},we=0.36,Go=0.98,Pa=new WeakMap(),C0=C(),L0=C();
function Ko(j){
  let g2=Pa.get(j);
  if(g2)return g2;
  let g3=new k(16000),g4=2304058,g5=3818072,g6=5923712;
  g3.hex(g4,25),g3.cbox(0,0,0,0.44,0.06,1,0.025),g3.hex(g5,30),g3.box(0,0.033,0,0.36,0.012,0.86),g3.hex(1448486);
  for(let gL=-0.38;
  gL<=0.38;
  gL+=0.055)Math.abs(gL)>0.11&&g3.box(0,0.04,gL,0.3,0.004,0.012);
  g3.hex(9082032,60),g3.box(0,0.042,0,0.16,0.012,0.22),g3.hex(3601151,255),g3.box(0,0.05,0,0.11,0.008,0.16),g3.hex(16777215,255),g3.box(0,0.055,0,0.04,0.004,0.1);
  for(let gB of[0.27,-0.27])g3.hex(g6,50),g3.cbox(0,0.05,gB,0.3,0.025,0.14,0.01),g3.hex(1448486),g3.box(0.155,0.065,gB,0.02,0.04,0.1),g3.box(-0.155,0.065,gB,0.02,0.04,0.1),g3.hex(3601151,230),g3.box(0.168,0.07,gB,0.006,0.02,0.07),g3.box(-0.168,0.07,gB,0.006,0.02,0.07);
  for(let gy of[1,-1]){
    g3.hex(g6,45),g3.cbox(gy*0.235,-0.005,0,0.05,0.075,0.92,0.015);
    for(let gO=0;
    gO<9;
    gO++)g3.hex(gO%3===1?16732080:3601151,255),g3.box(gy*0.262,0.005,-0.36+gO*0.09,0.006,0.02,0.055);
    g3.hex(15265012,120);
    for(let gn of[0.42,-0.42])g3.box(gy*0.236,0.034,gn,0.02,0.006,0.02);
  }g3.push().tr(0,0.01,0.52).rotX(-0.42),g3.hex(g4,25),g3.cbox(0,0,0.07,0.4,0.055,0.18,0.02),g3.hex(g6,50),g3.box(0,0.03,0.08,0.3,0.01,0.12);
  for(let gV of[1,-1])g3.push().tr(gV*0.07,0.034,0.14).rotY(gV*0.5),g3.hex(16777215,255),g3.box(0,0,0,0.12,0.012,0.018),g3.pop();
  g3.hex(16722506,255),g3.box(0.15,0.03,0.13,0.025,0.012,0.025),g3.box(-0.15,0.03,0.13,0.025,0.012,0.025),g3.pop(),g3.push().tr(0,0.02,-0.52).rotX(0.32),g3.hex(g4,25),g3.cbox(0,0,-0.06,0.4,0.05,0.14,0.02),g3.pop();
  for(let gM of[1,-1])g3.push().tr(gM*0.17,0.07,-0.47).rotZ(gM*-0.35),g3.hex(g6,45),g3.box(0,0.05,0,0.012,0.11,0.14),g3.hex(3601151,255),g3.box(0,0.08,-0.03,0.014,0.05,0.05),g3.pop();
  for(let gm of[0.12,-0.12])g3.push().tr(gm,0,-0.6).rotX(-Math.PI/2),g3.hex(9082032,60),g3.cyl(0,-0.02,0,0.065,0.075,0.1,14,3),g3.hex(1448486),g3.cyl(0,0.07,0,0.055,0.055,0.012,14,3),g3.hex(16747050,255),g3.cyl(0,0.075,0,0.04,0.04,0.01,14,3),g3.pop();
  for(let gP of[0.34,-0.34]){
    g3.hex(g6,40),g3.box(0,-0.055,gP,0.06,0.05,0.08),g3.hex(g4,25),g3.cyl(0,-0.14,gP,0.125,0.135,0.075,18,2),g3.hex(9082032,70),g3.cyl(0,-0.145,gP,0.137,0.137,0.018,18,0),g3.hex(1448486);
    for(let gp=0;
    gp<6;
    gp++)g3.push().tr(0,-0.15,gP).rotY(gp/6*Math.PI*2+0.3),g3.box(0.055,0,0,0.1,0.008,0.025),g3.pop();
    g3.hex(10483455,255),g3.cyl(0,-0.152,gP,0.035,0.035,0.012,12,3);
  }for(let gF of[1,-1])g3.push().tr(gF*0.2,-0.06,0).rotZ(gF*0.5),g3.hex(g6,45),g3.box(0,-0.04,0,0.012,0.09,0.3),g3.hex(3601151,230),g3.box(0,-0.08,0,0.014,0.012,0.24),g3.pop();
  let g7=new k(1200);
  g7.hex(10479871,150),g7.cyl(0,-0.36,0,0.02,0.09,0.36,14,0),g7.hex(14678783,200),g7.cyl(0,-0.16,0,0.012,0.045,0.16,10,0);
  let g8=new k(1600);
  g8.hex(11462911,170),g8.cyl(0,0,0,1,0.82,0.05,32,0),g8.hex(16777215,255),g8.cyl(0,0.02,0,0.9,0.86,0.02,32,0);
  let g9=new k(1400);
  g9.push().rotX(-Math.PI/2),g9.hex(16726544,255),g9.cyl(0,0,0,0.07,0.02,0.1,14,0),g9.cyl(0,0.1,0,0.02,0.002,0.3,14,0),g9.pop();
  let gg=new k(1400);
  gg.push().rotX(-Math.PI/2),gg.hex(16751130,255),gg.cyl(0,0,0,0.05,0.014,0.08,12,0),gg.cyl(0,0.08,0,0.014,0.002,0.2,12,0),gg.pop();
  let gX=new k(1000);
  return gX.push().rotX(-Math.PI/2),gX.hex(16774848,255),gX.cyl(0,0,0,0.03,0.006,0.12,10,0),gX.pop(),g2={
    'b':j.upload(g3),'j':j.upload(g7),'rg':j.upload(g8),'fo':j.upload(g9),'fm':j.upload(gg),'fc':j.upload(gX)
  },Pa.set(j,g2),g2;
}var _a=new WeakMap();
function Bo(j){
  let g2=_a.get(j);
  if(g2)return g2;
  let g3=I();
  return g2={
    'b':j.upload(g3.b),'wr':j.upload(g3.wr),'wl':j.upload(g3.wl)
  },_a.set(j,g2),g2;
}function Uo(j,g2,g3,g4){
  let g5=Bo(j);
  j.setObj(g2.m,j.bonesId,0.35,g3,g4,null,true),j.drawMesh(g5.b);
  let g6=Math.sin(g2.flap||0)*(0.75+(g2.fly||0)*0.3)+0.15;
  for(let [g7,g8]of[[1,g5.wr],[-1,g5.wl]])d(C0,g7*0.24,0.88,0.14,0,0,g7*g6*0.85,1),W(L0,g2.m,C0),j.setObj(L0,j.bonesId,0.35,g3,g4,null,true),j.drawMesh(g8);
}var Oa=(j,g2)=>(j[8]*=g2,j[9]*=g2,j[10]*=g2,j);
function ve(j,g2,g3=null,g4=1){
  let g5=g2&&g2.hv;
  if(!g5||!j.bonesId)return;
  if(g5.kind==='dragon'){
    let g9=j.chr;
    j.chr=null,Uo(j,g5,g3,g4),j.chr=g9;
    return;
  }let g6=Ko(j),g7=performance.now()/1000,g8=j.chr;
  if(j.chr=null,j.setObj(g5.m,j.bonesId,0.35,g3,g4,null,true),j.drawMesh(g6.b),g5.on){
    for(let gg of[0.34,-0.34])d(C0,0,-0.17,gg,g7*9,0,0,0.6+Math.sin(g7*41+gg*9)*0.1),W(L0,g5.m,C0),j.setObj(L0,j.bonesId,0,null,0.32*g4,null,true),j.drawMesh(g6.j);
    for(let gX=0;
    gX<3;
    gX++){
      let gL=(g7*1.8+gX/3)%1,gB=0.2+gL*0.5;
      d(C0,0,-we+0.04+gL*0.03,0,gX,0,0,gB),W(L0,g5.m,C0),j.setObj(L0,j.bonesId,0,null,(1-gL)*(1-gL)*0.28*g4,null,true),j.drawMesh(g6.rg);
    }for(let gy of[0.12,-0.12]){
      let gO=Math.sin(g7*37+gy*31)*0.5+Math.sin(g7*59+gy*13)*0.5,gn=Math.sin(g7*47+gy*7);
      for(let [gV,gM,gm,gP]of[[g6.fo,1+gO*0.35+Math.random()*0.15,1.05+gn*0.08,0.72],[g6.fm,0.95+gn*0.3,1,0.88],[g6.fc,0.9+gO*0.2,1,1]])d(C0,gy+Math.sin(g7*70+gM)*0.006,Math.cos(g7*63)*0.006,-0.64,0,0,g7*6+gy*10,gm),Oa(C0,gM/gm),W(L0,g5.m,C0),j.setObj(L0,j.bonesId,0,null,gP*g4,null,true),j.drawMesh(gV);
    }
  }j.chr=g8;
}var Aa=new WeakMap();
function Qo(j){
  let g2=Aa.get(j);
  if(g2)return g2;
  g2=[];
  for(let g3=0;
  g3<6;
  g3++){
    let g4=new k(1200),g5=g3%2?2784255:6288639,g6=(gg=>()=>(gg=gg*16807%2147483647)/2147483647)(g3*977+13),g7=0,g8=0,g9=-0.5;
    for(let gg=1;
    gg<=6;
    gg++){
      let gX=-0.5+gg/6,gL=gg===6?0:(g6()-0.5)*0.36,gB=gg===6?0:(g6()-0.5)*0.12,gy=gL-g7,gO=gB-g8,gn=gX-g9,gV=Math.hypot(gy,gO,gn);
      g4.push().tr((g7+gL)/2,(g8+gB)/2,(g9+gX)/2).rotY(Math.atan2(gy,gn)).rotX(-Math.asin(gO/gV)),g4.hex(g5,255),g4.box(0,0,0,0.035,0.035,gV+0.02),g4.hex(16777215,255),g4.box(0,0.012,0,0.012,0.012,gV),g4.pop(),g7=gL,g8=gB,g9=gX;
    }g2.push(j.upload(g4));
  }return Aa.set(j,g2),g2;
}function Df(j,g2,g3){
  for(let gB of j)gB.t-=g3;
  for(;
  j.length&&j[0]['t']<=0;
  )j.shift();
  if(g2.hv&&g2.hv['kind']==='dragon'){
    g2.hvLast=null;
    return;
  }let g4=g2.hv;
  if(!g4||!g4.on||(g2.speed||0)<1.5){
    g2.hvLast=null;
    return;
  }let g5=g2.x-Math.sin(g2.yaw)*0.55,g6=g4.y-0.08,g7=g2.z-Math.cos(g2.yaw)*0.55,g8=g2.hvLast;
  if(!g8){
    g2.hvLast=[g5,g6,g7];
    return;
  }let g9=g5-g8[0],gg=g7-g8[2],gX=Math.hypot(g9,gg);
  if(gX<0.6)return;
  let gL=C();
  d(gL,(g5+g8[0])/2,(g6+g8[1])/2,(g7+g8[2])/2,Math.atan2(g9,gg),0,0,1),Oa(gL,gX),j.push({
    'm':gL,'t':0.32,'v':Math.floor(Math.random()*6)
  }),j.length>40&&j.shift(),g2.hvLast=[g5,g6,g7];
}function Hf(j,g2){
  if(!g2.length||!j.bonesId)return;
  let g3=Qo(j),g4=j.chr;
  j.chr=null;
  for(let g5 of g2){
    let g6=g5.t/0.32;
    j.setObj(g5.m,j.bonesId,0,null,Math.min(1,g6*1.6)*(Math.random()<0.15?0.4:1),null,true),j.drawMesh(g3[g5.v]);
  }j.chr=g4;
}var T=null,w0=null,Re=new Map(),ze=new Map(),Jo=C(),N0=C(),vt=new Float32Array(256);
for(let t=0;
t<16;
t++)vt.set(Jo,t*16);
var qo=j=>{
  let g2=Math.hypot(...j);
  return j.map(g3=>g3/g2);
},v0={
  'sun':qo([-0.45,0.75,0.6]),'sunC':[1.3,1.24,1.16],'skyC':[0.62,0.66,0.9],'gndC':[0.42,0.36,0.5],'em':1.1,'fogC':[0,0,0],'fogD':0,'spec':0.35
};
function Bf(j){
  T=j;
}var Uf=()=>!!T;
function X0(j,g2){
  T.cam[0]=j[0],T.cam[1]=j[1],T.cam[2]=j[2];
  let g3=[g2[0]-j[0],g2[1]-j[1],g2[2]-j[2]],g4=Math.hypot(...g3);
  T.camF[0]=g3[0]/g4,T.camF[1]=g3[1]/g4,T.camF[2]=g3[2]/g4;
}function Ca(j){
  let g2=[1000000000,1000000000,1000000000,-1000000000,-1000000000,-1000000000];
  for(let g3=0;
  g3<j.n;
  g3++)for(let g4=0;
  g4<3;
  g4++){
    let g5=j.f[g3*6+g4];
    g5<g2[g4]&&(g2[g4]=g5),g5>g2[g4+3]&&(g2[g4+3]=g5);
  }return g2;
}function ja(j){
  if(!T)return null;
  if(ze.has(j))return ze.get(j);
  let g2=b0[j];
  if(!g2)return null;
  let g3=new k(4096);
  P(g3,'miko',g2.slot==='head'?j:'none',g2.slot==='back'?j:'none');
  let g4={
    'm':T.upload(g3),'b':Ca(g3)
  };
  return ze.set(j,g4),g4;
}var Ie=new Map();
function Qf(j,g2,g3=''){
  let g4=j+':'+g2+(g3?':'+g3:'');
  if(Ie.has(g4))return Ie.get(g4);
  if(!T)return null;
  let g5=null;
  try{
    w0||(w0=T.bakeShadow([],v0.sun,[0,0,0],4,16));
    let g6=384,g7=j==='ren'?1.24:1.13,g8=T.offscreen(g6,g6,()=>{
      T.fov=0.5,T.chr=[1,0.62];
      let gB=new B0(T,j,g2,'');
      g3&&gB.setExpr(g3,9),gB.anim='idle',gB.yaw=0.18,gB.t=0,gB.pose(0.016),X0([0.22,g7+0.08,1.85],[0,g7-0.06,0]),T.begin(v0,g6,g6,w0),T.setObj(T.I,gB.bones,0.55,[0.22,0.22,0.28],1,null),T.drawMesh(gB.mesh);
    }),g9=document.createElement('canvas');
    g9.width=g9.height=g6;
    let gg=g9.getContext('2d'),gX=gg.createImageData(g6,g6);
    for(let gB=0;
    gB<g6;
    gB++)gX.data['set'](g8.subarray((g6-1-gB)*g6*4,(g6-gB)*g6*4),gB*g6*4);
    gg.putImageData(gX,0,0),g5=document.createElement('canvas'),g5.width=g5.height=192;
    let gL=g5.getContext('2d');
    gL.imageSmoothingQuality='high',gL.drawImage(g9,0,0,192,192);
  }catch(gy){
    console.warn('face3d',gy),g5=null;
  }return g5&&Ie.set(g4,g5),g5;
}function Jf(j,g2,g3){
  let g4=g3&&g3.hi,g5=(g4?'hi2:':'')+j+':'+g2;
  if((!g3||g4)&&Re.has(g5))return Re.get(g5);
  if(!T)return null;
  let g6=g3?g4?1024:640:256,g7=g3?g4?512:420:160;
  g4&&(g3={
    'yaw':0.42,...g3
  });
  let g8=null;
  try{
    w0||(w0=T.bakeShadow([],v0.sun,[0,0,0],4,16));
    let g9=T.offscreen(g6,g6,()=>{
      if(T.fov=0.5,T.chr=[1,0.62],j==='pet'){
        X0([0.9,1.45,2.7],[0,0.1,0]),T.begin(v0,g6,g6,w0);
        {
          let gw=Yt(T,g2);
          d(N0,0,gw.ground?-0.27:0,0,0.35,0,0,1.25),Wt(T,N0,gw,0.5,[0.25,0.25,0.3],1,0,0);
        }
      }else{
        if(j==='acc'){
          let gr=ja(g2);
          if(!gr)return;
          let gC=gr.b,gY=(gC[0]+gC[3])/2,gW=(gC[1]+gC[4])/2,gD=(gC[2]+gC[5])/2,gs=Math.max(gC[3]-gC[0],gC[4]-gC[1],gC[5]-gC[2])||0.5,gH=gs*2.6+0.4;
          X0([Math.sin(0.6)*gH,gH*0.35,Math.cos(0.6)*gH],[0,0,0]),T.begin(v0,g6,g6,w0),d(N0,0,0,0,b0[g2]['slot']==='back'?b0[g2]['ty']??Math.PI+0.5:0,0,0,1);
          let gd=C();
          d(gd,-gY,-gW,-gD,0,0,0,1);
          let gv=C();
          W(gv,N0,gd),T.setObj(gv,vt,0.5,[0.25,0.25,0.3],1,null),T.drawMesh(gr.m);
        }else{
          if(j==='mount'){
            let gh=g2==='dragon';
            gh?X0([4.2,2.6,5.2],[0,0.8,0]):X0([1.9,1.3,2.1],[0,0,0]),T.begin(v0,g6,g6,w0),d(N0,0,0,0,gh?0.15:0.55,0,0,1),ve(T,{
              'hv':{
                'kind':gh?'dragon':'board','m':N0,'on':false,'flap':1.25,'fly':0.4
              }
            },[0.22,0.22,0.28],1);
          }else{
            let gk=new B0(T,j,g2,g3&&g3.acc||'');
            if(g3&&g3.ex&&gk.setExpr(g3.ex,9),gk.anim=g3&&g3.anim||'idle',gk.yaw=g3?g3.yaw:0.42,g3&&g3.t&&(gk.t=g3.t),g3&&g3.sp){
              gk.speed=g3.sp,gk.ground=!g3.air,gk.vy=g3.vy||0;
              for(let gx=0;
              gx<40;
              gx++)gk.pose(0.016);
            }gk.pose(g3&&g3.q||0.016);
            let gc=g3&&g3.top?g3.top:j==='hunter'?1.95:j==='ren'?1.55:Mt(j)?Math.min(2.1,Math.max(1.42,pe(j)+0.02)):1.42,gb=j==='hunter'?1.95:j==='ren'?1.55:1.42,gG=gc/gb;
            g4?X0([0.5*gc,gc*0.78,2.45*gc],[0,gc*0.47,0]):X0([0.55*gG,gb-0.15+(gc-gb)*0.55,2.35*gG],[0,gb-0.5+(gc-gb)*0.5,0]),T.begin(v0,g6,g6,w0),T.setObj(T.I,gk.bones,0.55,[0.22,0.22,0.28],1,null),T.drawMesh(gk.mesh);
          }
        }
      }
    }),gg=document.createElement('canvas');
    gg.width=gg.height=g6;
    let gX=gg.getContext('2d'),gL=gX.createImageData(g6,g6);
    for(let gw=0;
    gw<g6;
    gw++)gL.data['set'](g9.subarray((g6-1-gw)*g6*4,(g6-gw)*g6*4),gw*g6*4);
    let gB=false;
    for(let gr=3;
    gr<gL.data['length'];
    gr+=388)if(gL.data[gr]){
      gB=true;
      break;
    }if(!gB)return null;
    gX.putImageData(gL,0,0);
    let gy=g6,gO=g6,gn=0,gV=0;
    for(let gC=0;
    gC<g6;
    gC++)for(let gY=0;
    gY<g6;
    gY++)gL.data[(gC*g6+gY)*4+3]>10&&(gY<gy&&(gy=gY),gY>gn&&(gn=gY),gC<gO&&(gO=gC),gC>gV&&(gV=gC));
    let gM=gn-gy+1,gm=gV-gO+1,gP=g7*0.88/Math.max(gM,gm),gp=gM*gP,gF=gm*gP,gi=document.createElement('canvas');
    gi.width=gi.height=g7;
    let gJ=gi.getContext('2d');
    gJ.imageSmoothingQuality='high',gJ.shadowColor='rgba(0,0,0,.5)',gJ.shadowBlur=10,gJ.shadowOffsetY=4,gJ.drawImage(gg,gy,gO,gM,gm,(g7-gp)/2,j==='pet'||j==='acc'?(g7-gF)/2:g7-gF-g7*0.02,gp,gF),g8=gi.toDataURL();
  }catch(gW){
    console.warn('thumb3d',gW),g8=null;
  }return g8&&(!g3||g4)&&Re.set(g5,g8),g8;
}var Gt=null,U0=0.29;
function go(){
  if(Gt)return Gt;
  let j=new k(4096);
  j.hex(16777215),j.cyl(0,0,0,1.45,1.4,0.18,40,2),j.hex(14164026),j.cyl(0,0.18,0,1.32,1.3,0.08,40,2),j.hex(1989336),j.cyl(0,0.26,0,1.05,1.05,0.03,40,2),j.hex(1710628);
  for(let g2=0;
  g2<12;
  g2++){
    let g3=g2/12*Math.PI*2;
    j.box(Math.cos(g3)*1.18,0.265,Math.sin(g3)*1.18,0.07,0.02,0.07);
  }return N(j,[[0,3,2,0.6,0.7,0.9,8]],null),Gt=T.upload(j),Gt;
}var Da=j=>j==='hunter'?1.95:j==='ren'?1.55:Mt(j)?Math.min(2.1,Math.max(1.42,pe(j)+0.02)):1.42;
function qf(j,g2){
  if(!T)return()=>{
  };
  let g3=g2.w||600,g4=g2.h||470,g5=g2.fps||30;
  j.width=g3,j.height=g4;
  let g6=j.getContext('2d'),g7=g6.createImageData(g3,g4),g8=g2.type==='emote'||g2.type==='char',g9=null,gg=g8?0.3:0.5,gX=null,gL=0,gB=0,gy=0,gO=0,gn=0,gV=performance.now(),gM=false,gm=0,gP=0;
  g2.yaw!==void 0&&(gg=g2.yaw),g8&&(g9=new B0(T,g2.kind,g2.skin||'default',g2.acc||''),g9.anim=g2.anim||'idle',g9.y=U0);
  let gp=(g8?Da(g2.kind):1.42)+(g2.anim==='hover'||g2.anim==='dragon'?0.6:0);
  j.style['touchAction']='none';
  let gF=new Map(),gi=1,gJ=0,gw=false,gr=gW=>Math.max(0.6,Math.min(2.4,gW)),gC=()=>{
    let [gW,gD]=[...gF.values()];
    return Math.hypot(gW.x-gD.x,gW.y-gD.y)||1;
  };
  j.onpointerdown=gW=>{
    gF.set(gW.pointerId,{
      'x':gW.clientX,'y':gW.clientY
    });
    try{
      j.setPointerCapture(gW.pointerId);
    }catch{
    }if(g2.zoom&&gF.size===2){
      gX=null,gw=true,gJ=gC(),j.dataset['moved']='1',gy=0,gO=0;
      return;
    }gF.size>1||(gw=false,gX=gW.clientX,gL=0,j.dataset['moved']='',gB=performance.now(),gy=0,gO=0);
  },j.onpointermove=gW=>{
    if(gF.has(gW.pointerId)&&gF.set(gW.pointerId,{
      'x':gW.clientX,'y':gW.clientY
    }),g2.zoom&&gF.size===2){
      let gs=gC();
      gi=gr(gi*gs/gJ),gJ=gs;
      return;
    }if(gX===null)return;
    let gD=(gW.clientX-gX)*0.015;
    gg+=gD,gL+=Math.abs(gW.clientX-gX),gL>=6&&(j.dataset['moved']='1'),gy=gD*30,gX=gW.clientX;
  },j.onpointerup=j.onpointercancel=gW=>{
    if(gF.delete(gW.pointerId),gw){
      gX=null,gF.size||(gw=false);
      return;
    }gX!==null&&(gX=null,gW.type==='pointerup'&&gL<6&&performance.now()-gB<400&&(gy=0,gO=Math.PI*2));
  },g2.zoom&&(j.onwheel=gW=>{
    gW.preventDefault(),gi=gr(gi*Math.exp(-gW.deltaY*0.0015));
  },j.ondblclick=()=>{
    gi=1;
  }),g2.ctl&&(g2.ctl['zoom']=gW=>{
    gi=gW?gr(gi*gW):1;
  });
  let gY=gW=>{
    if(gM||!j.isConnected)return;
    requestAnimationFrame(gY);
    let gD=Math.min(0.05,(gW-gV)/1000);
    if(gV=gW,gP+=gD,gP<1/g5-0.004)return;
    let gs=gP;
    if(gP=0,gn+=gs,gX===null){
      if(gO>0){
        let gH=Math.min(gO,Math.max(0.6,gO*7)*gs);
        gg+=gH,gO-=gH;
      }else Math.abs(gy)>0.05?(gg+=gy*gs,gy*=Math.pow(0.04,gs)):!g8&&!g2.still&&(gg+=gs*0.6);
    }try{
      w0||(w0=T.bakeShadow([],v0.sun,[0,0,0],4,16));
      let gd=T.offscreen(g3,g4,()=>{
        T.fov=0.5,T.chr=[1,0.62];
        let gv=Math.max(1,(gp+0.3)/1.72);
        {
          let gh=g2.noPod?0.8:1,gk=g2.noPod?0.42*gv:0,gc=0.66+(gp-1.42)*0.45+gk,gb=(1.55*gh+(1-gh)*0.9)*gv+gk;
          X0([0,gc+(gb-gc)/gi,4.75*gv*gh/gi],[0,gc,0]);
        }if(T.begin(v0,g3,g4,w0),g2.noPod||(T.setObj(T.I,vt,0.2,[0.22,0.22,0.28],1,null),T.drawMesh(go())),g9)g2.type==='emote'&&(gm+=gs,gm>(g2.anim==='hover'||g2.anim==='dragon'?6.5:3.4)&&(gm=0,g9.emA=null,g9.hvMounted=false,g9.t=0),g9.anim=g2.anim),g9.yaw=gg,g9.pose(gs),T.setObj(T.I,g9.bones,0.55,[0.22,0.22,0.28],1,null),T.drawMesh(g9.mesh),T.chr=null,g9.hv&&ve(T,g9),g2.noPod||T.blobs([[0,U0+0.003,0,0.42,0.5]]);
        else{
          if(g2.type==='pet'){
            let gG=Yt(T,g2.id),gx=gG.ground?U0:U0+0.62+Math.sin(gn*1.6)*0.08;
            d(N0,0,gx,0,gg,0,0,2.4),Wt(T,N0,gG,0.5,[0.25,0.25,0.3],1,gG.ground?Math.max(0,Math.sin(gn*0.7)):0,gn),g2.noPod||T.blobs([[0,U0+0.003,0,0.5,0.35]]);
          }else{
            if(g2.type==='acc'){
              let gK=ja(g2.id);
              if(!gK)return;
              let gN=gK.b,gQ=(gN[0]+gN[3])/2,gI=(gN[1]+gN[4])/2,gl=(gN[2]+gN[5])/2,gq=Math.max(gN[3]-gN[0],gN[5]-gN[2])||0.5,gz=gN[4]-gN[1]||0.5,gU=Math.min(1.4/gq,0.95/gz),gu=C(),gZ=C(),gT=C(),gA=C();
              d(gu,0,U0+0.5+gz*gU/2+Math.sin(gn*1.6)*0.07,0,0,0.3,0,gU),d(gZ,0,0,0,gg,0,0,1),W(gu,gu,gZ),d(gT,-gQ,-gI,-gl,0,0,0,1),W(gA,gu,gT),T.setObj(gA,vt,0.5,[0.25,0.25,0.3],1,null),T.drawMesh(gK.m),g2.noPod||T.blobs([[0,U0+0.003,0,0.5,0.3]]);
            }
          }
        }
      });
      for(let gv=0;
      gv<g4;
      gv++)g7.data['set'](gd.subarray((g4-1-gv)*g3*4,(g4-gv)*g3*4),gv*g3*4);
      g6.putImageData(g7,0,0);
    }catch(gh){
      console.warn('live3d',gh),gM=true;
    }
  };
  return requestAnimationFrame(gY),()=>{
    gM=true;
  };
}var St=null;
function t1(){
  if(St)return St;
  let j=document.createElement('canvas'),g2=new G(j,{
    'aa':true,'alpha':true,'pcf':false,'spec':false
  });
  return St={
    'cv':j,'gfx':g2,'T':g2.bakeShadow([],v0.sun,[0,0,0],4,16),'acc':new Map()
  },St;
}function e1(j){
  let g2=St;
  if(g2.acc['has'](j))return g2.acc['get'](j);
  let g3=b0[j];
  if(!g3)return null;
  let g4=new k(4096);
  P(g4,'miko',g3.slot==='head'?j:'none',g3.slot==='back'?j:'none');
  let g5={
    'm':g2.gfx['upload'](g4),'b':Ca(g4)
  };
  return g2.acc['set'](j,g5),g5;
}function gf(j,g2){
  let g3;
  try{
    g3=t1();
  }catch(gm){
    return console.warn('live3dRing',gm),()=>{
    };
  }let g4=g3.cv,g5=g3.gfx,g6=g5.gl;
  g4.className=j.className,j.replaceWith(g4);
  let g7=g2.map(gP=>{
    if(gP.type==='char'){
      let gp=new B0(g5,gP.kind,gP.skin||'default','');
      return gp.anim='idle',gp.t=Math.random()*5,{
        ...gP,'a':gp,'top':Da(gP.kind)
      };
    }return gP;
  }),g8=performance.now(),g9=g3.run=(g3.run||0)+1,gg=g8,gX=0,gL=g7.length,gB=1.85,gy=C(),gO=C(),gn=C(),gV=C(),gM=gP=>{
    if(g3.run!==g9||!g4.isConnected)return;
    requestAnimationFrame(gM);
    let gp=Math.min(0.05,(gP-gg)/1000);
    gg=gP;
    let gF=(gP-g8)/1000;
    gX+=(0.3+12*Math.exp(-gF*1.6))*gp;
    let gi=g4.getBoundingClientRect(),gJ=Math.min(2,devicePixelRatio||1),gw=Math.min(1600,Math.round(gi.width*gJ)),gr=Math.round(gw*gi.height/Math.max(1,gi.width));
    if(!(gw<8||gr<8)){
      (g4.width!==gw||g4.height!==gr)&&(g4.width=gw,g4.height=gr);
      try{
        g6.bindFramebuffer(g6.FRAMEBUFFER,null),g6.viewport(0,0,gw,gr),g6.clearColor(0,0,0,0),g6.clear(g6.COLOR_BUFFER_BIT|g6.DEPTH_BUFFER_BIT),g5.fov=0.5,g5.cam[0]=0,g5.cam[1]=2.05,g5.cam[2]=6.6;
        {
          let gC=[0,-1.3299999999999998,-6.6],gY=Math.hypot(...gC);
          g5.camF[0]=0,g5.camF[1]=gC[1]/gY,g5.camF[2]=gC[2]/gY;
        }g5.begin(v0,gw,gr,g3.T);
        for(let gW=0;
        gW<gL;
        gW++){
          let gD=g7[gW],gs=gX+gW*Math.PI*2/gL,gH=Math.sin(gs)*gB,gd=Math.cos(gs)*gB,gv=Math.sin(gF*2+gW*2)*0.05;
          if(gD.a){
            let gh=Math.min(1,1.6/gD.top);
            gD.a['x']=0,gD.a['y']=0,gD.a['z']=0,gD.a['yaw']=gs,gD.a['pose'](gp),d(gO,gH,0,gd,0,0,0,gh);
            let gk=gD.bb||(gD.bb=new Float32Array(256));
            for(let gc=0;
            gc<16;
            gc++)W(gk.subarray(gc*16,gc*16+16),gO,gD.a['bones']['subarray'](gc*16,gc*16+16));
            g5.chr=[1,0.62],g5.setObj(g5.I,gk,0.55,[0.22,0.22,0.28],1,null),g5.drawMesh(gD.a['mesh']),g5.chr=null;
          }else{
            if(gD.type==='pet'){
              let gb=Yt(g5,gD.id);
              d(gV,gH,gb.ground?0.02:0.55+gv,gd,gs,0,0,2.1),Wt(g5,gV,gb,0.5,[0.25,0.25,0.3],1,0,gF);
            }else{
              let gG=e1(gD.id);
              if(!gG)continue;
              let gx=gG.b,gK=Math.max(gx[3]-gx[0],gx[5]-gx[2])||0.5,gN=gx[4]-gx[1]||0.5,gQ=Math.min(1.25/gK,0.8/gN);
              d(gO,gH,0.45+gN*gQ/2+gv,gd,gs+(b0[gD.id]&&b0[gD.id]['slot']==='back'?Math.PI:0),0.25,0,gQ),d(gn,-(gx[0]+gx[3])/2,-(gx[1]+gx[4])/2,-(gx[2]+gx[5])/2,0,0,0,1),W(gy,gO,gn),g5.setObj(gy,vt,0.5,[0.25,0.25,0.3],1,null),g5.drawMesh(gG.m);
            }
          }
        }
      }catch(gI){
        console.warn('live3dRing',gI),g3.run++;
      }
    }
  };
  return requestAnimationFrame(gM),()=>{
    g3.run===g9&&g3.run++;
  };
}export{
  Pt as a,a1 as b,o1 as c,Xa as d,qt as e,Va as f,P0 as g,c1 as h,h1 as i,$a as j,Ve as k,Fe as l,i1 as m,Ya as n,w as o,l1 as p,x1 as q,b1 as r,pt as s,p1 as t,d1 as u,u1 as v,Ga as w,Ka as x,m1 as y,J0 as z,M1 as A,y1 as B,k1 as C,w1 as D,Ye as E,S1 as F,v1 as G,R1 as H,dt as I,z1 as J,Ke as K,We as L,E1 as M,D0 as N,mt as O,x0 as P,xe as Q,jt as R,H0 as S,Z0 as T,Dt as U,Y0 as V,io as W,ia as X,la as Y,F1 as Z,at as _,y0 as $,B1 as aa,U1 as ba,Q1 as ca,Zt as da,Ro as ea,J1 as fa,Lt as ga,q1 as ha,g1 as ia,tf as ja,ef as ka,_o as la,ot as ma,Ma as na,Xt as oa,Oo as pa,Co as qa,B as ra,$t as sa,Se as ta,Ra as ua,Of as va,Cf as wa,ke as xa,b0 as ya,$o as za,jf as Aa,ye as Ba,Yt as Ca,Wt as Da,B0 as Ea,ve as Fa,Df as Ga,Hf as Ha,Bf as Ia,Uf as Ja,ja as Ka,Qf as La,Jf as Ma,qf as Na,gf as Oa
};
