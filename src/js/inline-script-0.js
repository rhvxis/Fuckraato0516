import{
  $ as g,A as B,B as y,C as O,D as n,E as V,F as M,G as m,H as a,I as f,J as P,K as p,L as e,M as i,N as w,O as r,P as C,Q as W,R as s,S as d,U as v,W as h,X as k,Y as c,Z as N,_ as I,a as l,aa as u,b as T,ba as A,c as o,d as S,f as E,g as R,h as t,i as g0,k as g1,l as g2,m as g3,n as g4,v as g5,x as g6,z as g7
}from'./js/chunk-MHM54P6O.js';
import{
  $ as g8,C as g9,Ca as gg,D as gX,Da as gL,Ea as gB,F as gy,Fa as gO,G as gn,H as gV,Ia as gM,K as gm,X as ga,Y as gf,Z as gP,a as gp,aa as gF,c as gi,ea as gJ,f as gw,fa as gr,g as gC,ha as gY,ia as gW,o as gD,p as gH,pa as gd,s as gv,va as gh,w as gk,wa as gc,za as gb
}from'./js/chunk-TNPEA43H.js';
import{
  Ja as gG,Oa as gx,Pa as gK,Qa as gN,Ra as gQ,Sa as gI,Ta as gl,U as gq,Va as gz,X as gU,Xa as gu,a as gZ,aa as gT,b as gA,ba as go,c as gS,ca as gE,da as gR,ga as gj,ha as X0,ia as X1,j as X2,k as X3,o as X4,sa as X5
}from'./js/chunk-AMMPKXSL.js';
import{
  a as X6,b as X7
}from'./js/chunk-BWWREZFF.js';
var ls=12*0.36,gt=-1.4,Dt=ls+1.4,us=0.1,ts=2.62,es=[16747069,3594495,16765503,16736168,8191850];
function ss(X8,X9=[],Xg=999){
  let XX=X8.roofQ;
  if(!XX||!XX.length)return 0;
  X8.roofQ=null;
  let XL=X8.solids,XB=X8.fe||(X8.fe=[]),Xy=0,XO=(Xm,Xa)=>Xm[0]<Xa[2]&&Xm[2]>Xa[0]&&Xm[1]<Xa[3]&&Xm[3]>Xa[1],Xn=X8.roofDbg,XV=(X8.colRec||[]).map(([,Xm,Xa])=>[Xm[0]*Xa[0]+Xm[3]*Xa[1]+Xm[6]*Xa[2]+Xm[9],Xm[1]*Xa[0]+Xm[4]*Xa[1]+Xm[7]*Xa[2]+Xm[10],Xm[2]*Xa[0]+Xm[5]*Xa[1]+Xm[8]*Xa[2]+Xm[11]]),XM=(Xm,Xa)=>{
    if(Xm[0]<-Xg+1||Xm[2]>Xg-1||Xm[1]<-Xg+1||Xm[3]>Xg-1)return Xn&&Xn.push('edge'),false;
    for(let Xf of XL)if(Xf[4]>0.25&&Xf[1]<Xa&&Xf[3]>Xm[0]&&Xf[0]<Xm[2]&&Xf[5]>Xm[1]&&Xf[2]<Xm[3])return Xn&&Xn.push('solid '+Xf.map(XP=>XP.toFixed(1)).join(',')),false;
    for(let XP of XB)if(XO(Xm,XP))return Xn&&Xn.push('fe'),false;
    for(let [Xp,XF,,Xi]of X9)if(Xp+Xi>Xm[0]&&Xp-Xi<Xm[2]&&XF+Xi>Xm[1]&&XF-Xi<Xm[3])return Xn&&Xn.push('keep'),false;
    return true;
  };
  for(let Xm of XX){
    let {
      x0:Xa,z0:Xf,x1:XP,z1:Xp,top:XF,side:Xi
    }=Xm;
    if(XF>46)continue;
    if(Xn&&Xn.push('B '+Xa+','+Xf+','+XP+','+Xp),XB.some(XY=>XO(XY,[Xa-0.6,Xf-0.6,XP+0.6,Xp+0.6]))){
      Xn&&Xn.push('has');
      continue;
    }let XJ={
      'n':{
        'n':[0,-1],'d':[1,0],'w':Xf,'lo':Xa,'hi':XP
      },'s':{
        'n':[0,1],'d':[1,0],'w':Xp,'lo':Xa,'hi':XP
      },'w':{
        'n':[-1,0],'d':[0,1],'w':Xa,'lo':Xf,'hi':Xp
      },'e':{
        'n':[1,0],'d':[0,1],'w':XP,'lo':Xf,'hi':Xp
      }
    },Xw={
      'n':'s','s':'n','e':'w','w':'e'
    }[Xi]||'n',Xr=[Xw,...['n','s','e','w']['filter'](XY=>XY!==Xw&&XY!==Xi)],XC=false;
    for(let XY of Xr){
      let XW=XJ[XY];
      if(!(XW.hi-XW.lo<Dt-gt+0.6)){
        for(let XD of[1,-1]){
          let Xs=XD>0?XW.lo-gt+0.3:XW.hi+gt-0.3,XH=[XW.d[0]*XD,XW.d[1]*XD],Xd=XW.d[0]?Xs:XW.w,Xv=XW.d[0]?XW.w:Xs,Xh=(XG,Xx)=>[Xd+XH[0]*XG+XW.n[0]*Xx,Xv+XH[1]*XG+XW.n[1]*Xx],Xk=Xh(gt,us+0.02),Xc=Xh(Dt,ts),Xb=[Math.min(Xk[0],Xc[0]),Math.min(Xk[1],Xc[1]),Math.max(Xk[0],Xc[0]),Math.max(Xk[1],Xc[1])];
          if(Xn&&Xn.push('try '+XY+XD),!!XM(Xb,XF)){
            {
              let XG=Xh(gt,0.75),Xx=Xh(Dt,ts),XK=[Math.min(XG[0],Xx[0]),Math.min(XG[1],Xx[1]),Math.max(XG[0],Xx[0]),Math.max(XG[1],Xx[1])];
              if(XV.some(XN=>XN[1]<XF&&XN[1]>0.05&&XN[0]>XK[0]&&XN[0]<XK[2]&&XN[2]>XK[1]&&XN[2]<XK[3])){
                Xn&&Xn.push('prop');
                continue;
              }
            }if(X8.colRec){
              let XN=[Xb[0]-0.1,Xb[1]-0.1,Xb[2]+0.1,Xb[3]+0.1];
              X8.colRec=X8.colRec['filter'](([,XQ,XI])=>{
                let Xl=XQ[0]*XI[0]+XQ[3]*XI[1]+XQ[6]*XI[2]+XQ[9],Xq=XQ[2]*XI[0]+XQ[5]*XI[1]+XQ[8]*XI[2]+XQ[11];
                return!(Xl>XN[0]&&Xl<XN[2]&&Xq>XN[1]&&Xq<XN[3]);
              });
            }gj(X8,{
              'x':Xd,'z':Xv,'n':XW.n,'d':XH,'top':XF,'col':es[Xy%es.length]
            }),Xy++,XC=true,Xn&&Xn.push('OK');
            break;
          }
        }if(XC)break;
      }
    }
  }return X8.roofN=Xy,Xy;
}var At=class{
  constructor(X8,X9,Xg,XX){
    let XL=performance.now(),XB=gQ(X9,XX)||gx[X9],Xy=this.vr=gN(X9,XX),XO=Xy==='infect'?Object.assign(Object.create(XB),{
      'env':X0,'dark':true
    }):XB;
    this.map=XO,this.id=X9,globalThis.MAP_RULE=Xy;
    let Xn;
    try{
      Xn=XB.build();
    }finally{
      globalThis.MAP_RULE='';
    }try{
      ss(Xn,gS(XO,Xn),(XO.half||62)+2);
    }catch(Xw){
      console.warn('roofStairs',Xw);
    }globalThis.NOAUTO||gA(Xn,gS(XO,Xn));
    let XV=this.E=Math.max(66,Math.ceil((XO.half||62)+4)),XM=new gE(-XV,-XV,2*XV,2*XV);
    XM.rooms=Xn.rooms||[];
    for(let Xr of Xn.occ)Xr[4]-Xr[1]>0.6&&(Xr[3]-Xr[0])*(Xr[5]-Xr[2])>0.25&&XM.addBox(Xr);
    XM.blur(),go(Xn.g,Xn.lights,XM),go(Xn.far['g'],[],null),Xn.gd['n']&&go(Xn.gd,Xn.lights,XM),Xn.far['gd']&&Xn.far['gd']['n']&&go(Xn.far['gd'],[],null),this.tris=Xn.g['idx']['length']/3+Xn.far['g']['idx']['length']/3+Xn.gd['idx']['length']/3;
    let Xm=X8.splitChunks(Xn.g,32),Xa=X8.splitChunks(Xn.far['g'],70).concat(Xn.far['gd']&&Xn.far['gd']['n']?X8.splitChunks(Xn.far['gd'],70):[]);
    Xa.forEach(XC=>XC.far=true);
    let Xf=Xn.gd['n']?X8.splitChunks(Xn.gd,32):[];
    Xf.forEach(XC=>XC.lod=true),this.chunks=Xm.concat(Xf,Xa),this.glowMesh=X8.makeGlow(Xn.glows),this.solids=Xn.solids,this.fe=Xn.fe||[],this.lights=Xn.lights,this.env=XO.env,this.bldgs=Xn.bldgs||[],this.nav3=Xn.nav3||null,this.climbs=Xn.climbs||[],this.rides=Xn.rides||[],this.convs=Xn.convs||[],this.lifts=Xn.lifts||[],this.cranes=Xn.cranes||[],this.shadowMeshes=XO.dark?[]:Xm,this.shR=Math.max(90,XV*1.4),this.shadow=X8.bakeShadow(XO.dark?[]:Xm,XO.env['sun'],[0,0,0],this.shR,Xg);
    let XP=new Map(),Xp=XC=>(XP.has(XC)||(go(XC,[],null),XP.set(XC,X8.upload(XC))),XP.get(XC));
    this.movers=Xn.movers['map'](XC=>XC.kind==='fan'?X1(XC.x,XC.y,XC.z,XC.s):XC).map(XC=>({
      ...XC,'mesh':Xp(XC.geo)
    })),this.ownMeshes=[...XP.values()],this.lineMesh=Xn.lines&&Xn.lines['length']?X8.makeLines(Xn.lines):null,this.lineMesh&&this.ownMeshes['push'](this.lineMesh);
    for(let XC of this.movers)XC.lines&&(XC.lmesh=X8.makeLines(XC.lines),this.ownMeshes['push'](XC.lmesh));
    if(this.glass=(Xn.glass||[]).map((XY,XW)=>{
      go(XY.geo,Xn.lights,XM);
      let XD=X8.upload(XY.geo);
      this.ownMeshes['push'](XD);
      let Xs=XY.box['slice']();
      return Xs.glass=XW+1,{
        'box':Xs,'mesh':XD,'x':XY.x,'y':XY.y,'z':XY.z,'w':XY.w,'o':XY.o,'sill':XY.sill
      };
    }),this.panes=(Xn.panes||[]).map(XY=>{
      let XW=X8.upload(XY.geo);
      return this.ownMeshes['push'](XW),{
        'mesh':XW,'a':XY.a,'add':!!XY.add,'rim':XY.rim||0
      };
    }),this.cages=(Xn.cages||[]).map(XY=>{
      go(XY.geo,Xn.lights['concat'](XY.lights||[]),XM);
      let XW=X8.upload(XY.geo);
      this.ownMeshes['push'](XW);
      let XD=XY.glows&&XY.glows['length']?X8.makeGlow(XY.glows):null;
      return XD&&this.ownMeshes['push'](XD),{
        'mesh':XW,'glowM':XD,'solids':XY.solids,'x':XY.x,'y':XY.y,'z':XY.z,'r':XY.r
      };
    }),this.cones=Xn.cones||[],this.cones['length']){
      let XY=X4();
      go(XY,[],null),this.coneMesh=X8.upload(XY),this.ownMeshes['push'](this.coneMesh);
    }let XF=new Map();
    this.doors=Xn.doors['map'](XW=>{
      let XD=XW.kind+XW.w+':'+XW.h+':'+XW.col;
      return XF.has(XD)||XF.set(XD,X8.upload(fs(XW))),{
        ...XW,'mesh':XF.get(XD),'open':(XW.trig,0),'t':0
      };
    }),this.ownMeshes['push'](...XF.values());
    let Xi=XV,XJ=new Float32Array(Xi*Xi*3);
    for(let XW of Xn.lights){
      let XD=XW[6];
      for(let Xs=Math.max(0,Math.floor((XW[2]-XD+XV)/2));
      Xs<=Math.min(Xi-1,Math.floor((XW[2]+XD+XV)/2));
      Xs++)for(let XH=Math.max(0,Math.floor((XW[0]-XD+XV)/2));
      XH<=Math.min(Xi-1,Math.floor((XW[0]+XD+XV)/2));
      XH++){
        let Xd=XH*2-XV+1,Xv=Xs*2-XV+1,Xh=Math.hypot(XW[0]-Xd,XW[1]-1,XW[2]-Xv);
        if(Xh>=XD)continue;
        let Xk=(1-Xh/XD)**2*0.55,Xc=(Xs*Xi+XH)*3;
        XJ[Xc]+=XW[3]*Xk,XJ[Xc+1]+=XW[4]*Xk,XJ[Xc+2]+=XW[5]*Xk;
      }
    }this.probe=XJ,this.hf=XM,this.buildMs=performance.now()-XL,this.autoN=Xn.autoN||0;
  }['probeAt'](X8,X9,Xg){
    let XX=this.E,XL=Math.max(0,Math.min(XX-1,Math.floor((X8+XX)/2))),XB=Math.max(0,Math.min(XX-1,Math.floor((X9+XX)/2))),Xy=(XB*XX+XL)*3;
    return Xg[0]=Math.min(1.5,this.probe[Xy]),Xg[1]=Math.min(1.5,this.probe[Xy+1]),Xg[2]=Math.min(1.5,this.probe[Xy+2]),Xg;
  }['rebakeShadow'](X8,X9){
    this.shadow=X8.bakeShadow(this.shadowMeshes,this.env['sun'],[0,0,0],this.shR||90,X9,this.shadow);
  }['dispose'](X8){
    let X9=X8.gl,Xg=XX=>{
      X9.deleteBuffer(XX.vb),X9.deleteBuffer(XX.ib);
    };
    this.chunks['forEach'](Xg),this.ownMeshes['forEach'](Xg),Xg(this.glowMesh),X9.deleteTexture(this.shadow['tex']),X9.deleteFramebuffer(this.shadow['fb']),X9.deleteRenderbuffer(this.shadow['rb']);
  }
};
function fs(X8){
  let X9=new gZ(512),Xg=X8.col;
  if(X8.kind==='slide'){
    let XX=X8.w/2;
    X9.hex(1912912,70),X9.box(0,X8.h/2,0,XX-0.06,X8.h-0.1,0.05),X9.hex(14014947),X9.box(-XX/2+0.03,X8.h/2,0,0.06,X8.h,0.09),X9.box(XX/2-0.03,X8.h/2,0,0.06,X8.h,0.09),X9.box(0,X8.h-0.03,0,XX,0.06,0.09),X9.box(0,0.03,0,XX,0.06,0.09),X9.hex(Xg,255),X9.box(0,X8.h*0.5,0.05,0.04,X8.h*0.6,0.02),X9.box(0,X8.h*0.5,-0.05,0.04,X8.h*0.6,0.02);
  }else{
    X9.hex(6975616),X9.box(0,-X8.h/2,0,X8.w,X8.h,0.08),X9.hex(9080992);
    for(let XL=-0.2;
    XL>-X8.h;
    XL-=0.3)X9.box(0,XL,0,X8.w-0.02,0.05,0.1,'tb');
    X9.hex(Xg,200),X9.box(0,-X8.h+0.06,0,X8.w,0.12,0.12);
  }return X9;
}var q=(X8,X9=document)=>X9.querySelector(X8);
function Lt(X8,X9,Xg=22){
  clearInterval(X8._tw),X8.textContent='';
  let XX=0,XL=[...X9];
  X8._tw=setInterval(()=>{
    X8.textContent+=XL[XX++]||'',XX>=XL.length&&clearInterval(X8._tw);
  },Xg);
}var Nt=[{
  't':'ようこそ！','d':'ネオンエスケープ！へようこそ。ハンターから逃げ切って賞金を手に入れるゲームです。ホーム画面の見方を説明します。'
},{
  'sel':'.mode','t':'モードを選ぶ','d':'‹ › でモードを切り替え。ネオンエスケープ・感染鬼ごっこ・トレジャーハント・カスタムマッチ・ひとりで遊ぶ（マップ見学）があります。モード名の「？」でルールを確認できます。'
},{
  'sel':'.big','t':'ゲーム準備','d':'ここから試合へ。「クイックマッチ」ですぐに対戦、「部屋作成」「番号入室」で友達と遊べます。マッチング画面の「？」でもルールを見られます。'
},{
  'sel':'.tiles','t':'ガチャ・ショップ・ロッカー・ミッション','d':'スキンやペットを手に入れて、ロッカーで着せ替え。デイリーチャレンジでジェムがもらえます。'
},{
  'sel':'.icons','t':'ランキング・フレンド・おしらせ・ギフト','d':'フレンドではID申請や招待ができます。ギフトに初回ボーナスが届いています！'
},{
  'sel':'.season','t':'バトルパス','d':'試合でXPを集めてレベルアップ。レベルごとの報酬はタップして受け取ろう。バトルパスを買うと豪華な報酬も！'
},{
  'sel':'.gear','t':'設定','d':'音量・画質・操作ボタンの配置・アカウント引き継ぎはここから。チュートリアルもここからもう一度見られます。'
},{
  't':'実践チュートリアル','d':'最後に、実際に動かして操作とルールを練習しましょう！（あとで設定からいつでもできます）','end':true
}];
function at(X8,X9='逃げ切れ！'){
  let Xg=document.getElementById('tutcd');
  if(X8==null){
    Xg&&Xg.remove();
    return;
  }Xg||(Xg=document.createElement('div'),Xg.id='tutcd',Xg.innerHTML='<small>'+X9+'</small><b></b><em>秒</em><i><i></i></i>',document.body['appendChild'](Xg));
  let XX=Math.ceil(X8),XL=Xg.querySelector('b');
  XL.textContent!==String(XX)&&(XL.textContent=XX,Xg.classList['toggle']('hot',XX<=5),Xg.classList['remove']('tick'),Xg.offsetWidth,Xg.classList['add']('tick')),Xg.querySelector('i>i').style['width']=Math.max(0,X8/20*100)+'%';
}function ds(X8,X9,Xg=2.4){
  let XX=X8.app['gfx']['camF'],XL=Math.hypot(XX[0],XX[2])||1,XB=Math.atan2(XX[0]/XL,XX[2]/XL),Xy=X8.navl,XO=Xy?Xy.layer(X9.y):0,Xn=(XM,Xm)=>Xy?Xy.free(XM,Xm,XO):X8.nav['free'](XM,Xm),XV=(XM,Xm)=>Xy?Xy.los(X9.x,X9.z,XM,Xm,XO):X8.nav['los'](X9.x,X9.z,XM,Xm);
  for(let XM of[Xg,Xg-0.7,Xg+0.8,1.4])for(let Xm of[0,0.35,-0.35,0.7,-0.7,1.1,-1.1,1.6,-1.6]){
    let Xa=X9.x+Math.sin(XB+Xm)*XM,Xf=X9.z+Math.cos(XB+Xm)*XM;
    if(Xn(Xa,Xf)&&Xn((Xa+X9.x)/2,(Xf+X9.z)/2)&&XV(Xa,Xf))return[Xa,Xf];
  }return X8.nav['nearestFree'](X9.x+Math.sin(XB)*Xg,X9.z+Math.cos(XB)*Xg);
}var _t=class{
  constructor(X8){
    this.app=X8;
  }['keep'](){
    gv();
    let X8=this.app['net'];
    X8&&X8.online&&X8.push&&X8.push().catch(()=>{
    });
  }['home'](X8){
    let X9=document.createElement('div');
    X9.className='coach',X9.innerHTML='<div class=\"spot\"></div><div class=\"cbub\"><div class=\"cstep\"></div><b class=\"ct\"></b><p class=\"cd\"></p><div class=\"cbtn\"><button class=\"btn x cskip\">スキップ</button><button class=\"btn g cnext\">次へ</button></div></div>',document.body['appendChild'](X9);
    let Xg=0,XX=()=>{
      let XB=Nt[Xg],Xy=q('.spot',X9),XO=q('.cbub',X9);
      q('.cstep',X9).innerHTML=Nt.map((XV,XM)=>'<i class=\"'+(XM===Xg?'on':XM<Xg?'done':'')+'\"></i>').join(''),q('.ct',X9).textContent=XB.t,Lt(q('.cd',X9),XB.d),q('.cnext',X9).textContent=XB.end?'はじめる！':'次へ';
      let Xn=XB.sel&&q(XB.sel);
      if(Xn){
        let XV=Xn.getBoundingClientRect(),XM=8;
        Object.assign(Xy.style,{
          'left':XV.left-XM+'px','top':XV.top-XM+'px','width':XV.width+XM*2+'px','height':XV.height+XM*2+'px','opacity':1
        });
        let Xm=XV.top<gf()/2;
        XO.style['top']=Xm?Math.min(gf()-190,XV.bottom+18)+'px':'',XO.style['bottom']=Xm?'':Math.min(gf()-60,gf()-XV.top+18)+'px',XO.style['left']=Math.max(10,Math.min(ga()-380,XV.left+XV.width/2-180))+'px';
      }else Object.assign(Xy.style,{
        'left':'50%','top':'50%','width':'0px','height':'0px','opacity':0
      }),XO.style['top']='30%',XO.style['bottom']='',XO.style['left']='calc(50% - 180px)';
      XO.classList['remove']('pop'),XO.offsetWidth,XO.classList['add']('pop');
    },XL=XB=>{
      X9.classList['add']('out'),setTimeout(()=>X9.remove(),300),gD.tut['home']=true,XB||(gD.tut['game']=true),this.keep(),X8&&X8(XB);
    };
    q('.cnext',X9).onclick=()=>{
      if(this.app['snd']['init'](),this.app['snd']['sfx']('ui'),Nt[Xg]['end'])return XL(true);
      Xg++,XX();
    },q('.cskip',X9).onclick=()=>{
      this.app['snd']['sfx']('back'),XL(false);
    },XX(),addEventListener('resize',XX,{
      'once':true
    });
  }['game'](X8){
    let X9=this.app,Xg=q('#tutbox');
    Xg.classList['remove']('hide');
    let XX={
      'lock':false,'beacon':null,'used':false,'i':-1,'t':0
    },XL=X8.player,XB=XL.a,Xy=XB.x,XO=XB.z,Xn=X8.cy,XV=0,XM=0,Xm=XB.x,Xa=XB.z,Xf=null,XP=X9.input['touch'],Xp=[{
      't':'移動','d':XP?'画面の左側をドラッグしてスティック操作。キャラを動かしてみよう！':'W A S D キーで移動してみよう！','ok':()=>XM>6
    },{
      't':'視点','d':XP?'画面の右側をドラッグするとカメラが回ります。ぐるっと見回してみよう。':'マウスでドラッグするとカメラが回ります。見回してみよう。','ok':()=>Math.abs(X8.cy-Xn)>1.2
    },{
      't':'ジャンプ','d':XP?'「ジャンプ」ボタンで段差や木箱に飛び乗れます。':'Space キーでジャンプ！木箱からコンテナの上にも登れます。','ok':()=>X8.jumped>0
    },{
      't':'2段ジャンプ','d':XP?'空中でもう一度「ジャンプ」を押すと、前転しながら2段ジャンプ！':'空中でもう一度 Space で、前転しながら2段ジャンプ！','ok':()=>X8.flips>0
    },{
      't':'全力で走る','d':XP?'スティックを外側まで倒すと前かがみの全力走りに。少しだけ倒すと歩きます。':'W（移動キー）でいつでも全力走り。Shift を押している間はゆっくり歩きます。','ok':()=>XV>1.2
    },{
      't':'スライディング','d':XP?'走りながら「スライド」ボタンで勢いよくスライディング。低い障害物の下もくぐれます。':'走りながら C キー（または Ctrl）でスライディング。低い障害物の下もくぐれます。','ok':()=>X8.slides>0
    },{
      't':'しゃがんでサーチ','d':XP?'止まっている時は「スライド」ボタンが「しゃがむ」に変わります。押している間しゃがんで、光の球が広がり、中にいるハンターや残りのタスクが壁の向こうでも見えます。長押ししてみよう！':'止まっている時に C キーを押している間しゃがむ。光の球が広がって、中にいるハンターや残りのタスクが壁の向こうでも見えます。長押ししてみよう！','ok':()=>!!(X8.tut&&X8.tut['crouched'])
    },{
      't':'タスク','d':'黄色い光の場所にあるタスク端末へ行き「タスク」を押してミニゲームをクリア！タスクを進めると出口が開きます。','go':()=>{
        let Xw=X8.T['reduce']((Xr,XC)=>Math.hypot(XC.x-XB.x,XC.z-XB.z)<Math.hypot(Xr.x-XB.x,Xr.z-XB.z)?XC:Xr);
        XX.beacon=[Xw.x,Xw.z];
      },'ok':()=>X8.done['some'](Boolean)
    },{
      't':'アイテム','d':'近くにアイテムを出しました。触れて拾うと右下のスロットに入ります（最大3つ）。スロット'+(XP?'をタップ':'（1〜3キー / Q）')+'で使ってみよう。','go':()=>{
        let [Xw,Xr]=X8.nav['nearestFree'](XB.x+Math.sin(XB.yaw)*4,XB.z+Math.cos(XB.yaw)*4);
        X8.items['push']({
          'x':Xw,'z':Xr,'y':0.8,'type':'boost','on':true,'t':0
        }),XX.beacon=[Xw,Xr];
      },'ok':()=>XX.used
    },{
      't':'牢屋・救出','d':'ハンターのパンチが当たると牢屋へ（触れただけでは捕まらない）。仲間は緑の「救出パネル」を長押しすると1人ずつ助け出せます（何人かで一緒に押すと早く進む）。','go':()=>{
        XX.beacon=[X8.map['jail']['x'],X8.map['jail']['z']];
      },'next':true
    },{
      't':'ハンター出現！','d':'ハンターが1体放たれました。20秒間逃げ切ろう！ミニマップの赤い点に注意。全力走りとジャンプを使え！','go':()=>{
        XX.beacon=null,X8.addHunter(),Xf=X8.ents[X8.ents['length']-1];
        let Xw=X8.map['spawns']['reduce']((XY,XW)=>Math.hypot(XW[0]-XB.x,XW[1]-XB.z)>Math.hypot(XY[0]-XB.x,XY[1]-XB.z)?XW:XY),[Xr,XC]=X8.nav['nearestFree'](Xw[0],Xw[1]);
        Xf.a['x']=Xr,Xf.a['z']=XC,Xf.releaseAt=X8.t,Xf.st='free',XX.t=0;
      },'cd':20,'ok':()=>((XL.st==='jailed'||XL.st==='caught')&&(XL.st==='jailed'&&(X8.free([XL]),X9.hud['toast']('捕まっても救出や自力脱獄で復帰できます！')),XX.t=Math.max(0,XX.t-5)),XX.t>20)
    },{
      't':'脱出！','d':'出口ゲートを開けました。光っている EXIT へ向かって脱出しよう！','go':()=>{
        Xf&&(Xf.st='out'),X8.openExits();
        let Xw=X8.map['exits']['reduce']((Xr,XC)=>Math.hypot(XC.x-XB.x,XC.z-XB.z)<Math.hypot(Xr.x-XB.x,Xr.z-XB.z)?XC:Xr);
        XX.beacon=[Xw.x,Xw.z];
      },'ok':()=>XL.st==='escaped'
    }],XF=()=>{
      let Xw=Xp[XX.i];
      Xg.innerHTML='<div class=\"tstep\">'+Xp.map((XC,XY)=>'<i class=\"'+(XY===XX.i?'on':XY<XX.i?'done':'')+'\"></i>').join('')+'</div><b>STEP '+(XX.i+1)+'　'+Xw.t+'</b><p></p>'+(Xw.next?'<button class=\"btn g tnx\">OK！</button>':'')+'<button class=\"tsk\">スキップ</button>',Lt(q('p',Xg),Xw.d),Xg.classList['remove']('pop'),Xg.offsetWidth,Xg.classList['add']('pop');
      let Xr=q('.tnx',Xg);
      Xr&&(Xr.onclick=()=>{
        X9.snd['sfx']('ui'),XX.force=true;
      }),q('.tsk',Xg).onclick=()=>{
        X9.snd['sfx']('back'),XJ(false);
      };
    },Xi=()=>{
      if(XX.i++,XX.force=false,XX.i>=Xp.length)return XJ(true);
      let Xw=Xp[XX.i];
      Xw.go&&Xw.go(),XF(),XX.i>0&&X9.snd['sfx']('ok');
    },XJ=Xw=>{
      Xg.classList['add']('hide'),at(null),X8.tut=null,gD.tut['game']=true,gD.tut['home']=true,Xw&&(gX({
        'gems':50
      }),X9.hud['banner']('チュートリアル完了！ ジェム×50')),this.keep(),setTimeout(()=>{
        X8.over||X8.finish('tutorial');
      },Xw?1800:100);
    };
    return XX.update=Xw=>{
      if(XX.t+=Xw,XM+=Math.hypot(XB.x-Xm,XB.z-Xa),Xm=XB.x,Xa=XB.z,XL.sprint&&(XV+=Xw),XX.i<0){
        X8.intro<=0&&Xi();
        return;
      }let Xr=Xp[XX.i];
      at(Xr.cd&&!X8.over?Math.max(0,Xr.cd-XX.t):null),(XX.force||Xr.ok&&Xr.ok())&&Xi();
    },XX;
  }['treasure'](X8){
    let X9=this.app,Xg=q('#tutbox'),XX=X9.hud;
    Xg.classList['remove']('hide');
    let XL={
      'lock':false,'beacon':null,'i':-1,'t':0
    },XB=X8.player,Xy=XB.a,XO=X9.input['touch'],Xn=XO?'走りながら「スライド」ボタン':'走りながら C キー',XV=XO?'「ジャンプ」ボタン':'Space キー',XM=()=>X8.ents['filter'](XC=>!XC.pl&&XC.st==='free'),Xm=XC=>{
      for(let XY of XM())XY.fx['stun']=XC?1000000000:0,XC&&(XY.a['vx']=XY.a['vz']=0);
    };
    Xm(true);
    let Xa=XC=>XC.reduce((XY,XW)=>!XY||Math.hypot(XW.x-Xy.x,XW.z-Xy.z)+Math.abs((XW.y||0)-Xy.y)*4<Math.hypot(XY.x-Xy.x,XY.z-Xy.z)+Math.abs((XY.y||0)-Xy.y)*4?XW:XY,null),Xf=()=>{
      let XC=Xa((X8.tre||[]).filter(XY=>XY.on));
      XC&&(XL.beacon=[XC.x,XC.z]);
    },XP=()=>{
      let XC=Xa((X8.trucks||[]).map(XY=>({
        'x':XY.noz[0],'z':XY.noz[2],'y':XY.y||0
      })));
      XC&&(XL.beacon=[XC.x,XC.z]);
    },Xp=null,XF=0,Xi=[{
      't':'トレジャーハントへようこそ','d':'マップに散らばったお宝を集めて、回収車のホースに吸い込ませた金額で勝負するモードです。いちばん稼いだ人の勝ち！ ハンターはいません。ライバルどうしの奪い合いです。','next':true
    },{
      't':'お宝を拾う','d':'光っているお宝に触れると拾えます。拾ったお宝は頭の上に積み重なります。近くのお宝に印を付けました。','go':Xf,'ok':()=>XB.carry&&XB.carry['length']>0
    },{
      't':'重いほど遅くなる','d':'もう1つ拾ってみよう。お宝はたくさん持てますが、重いほど・数が多いほど足が遅くなります（金の像など高いお宝ほど重い）。欲張りすぎに注意！','go':Xf,'ok':()=>XB.carry&&XB.carry['length']>=2||XL.t>30
    },{
      't':'回収車に入れる','d':'回収車のホース（大きな吸い込み口）の近くへ行くと、持っているお宝が1つずつ吸い込まれて自分の金額になります。印の回収車まで運ぼう！','go':()=>{
        XF=XB.score||0,XP();
      },'ok':()=>(XB.score||0)>XF&&!(XB.carry&&XB.carry['length'])
    },{
      't':'金額とランキング','d':'入れたお宝の金額は画面の上に出ます。持っているだけではまだ自分の点数になりません。時間切れの時に、回収車に入れた合計がいちばん多い人の勝ちです。','go':()=>{
        XL.beacon=null;
      },'next':true
    },{
      't':'スライディングで奪う','d':'お宝を持っているライバルに、'+Xn+'で体当たりすると、相手のお宝を落とさせて横取りできます。目の前のライバルに体当たりしてみよう！','go':()=>{
        if(Xp=XM()[0],!Xp){
          XL.force=true;
          return;
        }let [XC,XY]=ds(X8,Xy,4.5);
        Xp.a['x']=XC,Xp.a['z']=XY,Xp.a['y']=Xy.y,Xp.fx['inv']=0,Xp.fx['shield']=0;
        let XW=Object.keys(X8.treK||{
        });
        Xp.carry=XW.slice(0,2),XL.beacon=[XC,XY],XL.t=0;
      },'ok':()=>(XB.tackles||0)>0||XL.t>40
    },{
      't':'落ちたお宝を拾う','d':'体当たりされた人は、持っていたお宝をまわりに落とします。落ちたお宝はだれでも拾えます。拾って回収車へ運べば自分の金額に！','go':()=>{
        Xf();
      },'next':true
    },{
      't':'守り方','d':'お宝を持っている時は狙われやすくなります。スライディングが来たら'+XV+'でジャンプしてかわそう。少しずつこまめに回収車へ運ぶのも作戦です。','go':()=>{
        XL.beacon=null;
      },'next':true
    },{
      't':'ライバルが動き出す！','d':'ライバル（CPU）が動き出しました。30秒間お宝を集めて、回収車に運んでみよう！','go':()=>{
        Xm(false),XL.t=0;
      },'cd':30,'ok':()=>XL.t>30
    }],XJ=()=>{
      let XC=Xi[XL.i];
      Xg.innerHTML='<div class=\"tstep\">'+Xi.map((XW,XD)=>'<i class=\"'+(XD===XL.i?'on':XD<XL.i?'done':'')+'\"></i>').join('')+'</div><b>STEP '+(XL.i+1)+'　'+XC.t+'</b><p></p>'+(XC.next?'<button class=\"btn g tnx\">OK！</button>':'')+'<button class=\"btn x tsk\">スキップ</button>',Lt(q('p',Xg),XC.d,16),Xg.classList['remove']('pop'),Xg.offsetWidth,Xg.classList['add']('pop');
      let XY=q('.tnx',Xg);
      XY&&(XY.onclick=()=>{
        X9.snd['sfx']('ui'),XL.force=true;
      }),q('.tsk',Xg).onclick=()=>{
        X9.snd['sfx']('back'),Xr(false);
      };
    },Xw=()=>{
      if(XL.i++,XL.force=false,XL.t=0,XL.i>=Xi.length)return Xr(true);
      let XC=Xi[XL.i];
      if(XC.go&&XC.go(),XL.force)return Xw();
      XJ(),XL.i>0&&X9.snd['sfx']('ok');
    },Xr=XC=>{
      if(Xg.classList['add']('hide'),at(null),Xm(false),X8.tut=null,gD.tut['tre']=true,XC){
        let XY=!gD.tut['treGem'];
        gD.tut['treGem']=true,XY&&gX({
          'gems':30
        }),XX.banner(XY?'トレジャーハントチュートリアル完了！ ジェム×30':'トレジャーハントチュートリアル完了！');
      }this.keep(),setTimeout(()=>{
        X8.over||X8.finish('tutorial');
      },XC?1800:100);
    };
    return XL.update=XC=>{
      if(XL.t+=XC,Xp&&XL.i===5&&Xp.carry&&!Xp.carry['length']&&!(XB.tackles>0)){
        let XW=Object.keys(X8.treK||{
        });
        Xp.carry=XW.slice(0,2);
      }if(XL.i<0){
        X8.intro<=0&&Xw();
        return;
      }let XY=Xi[XL.i];
      at(XY.cd&&!X8.over?Math.max(0,XY.cd-XL.t):null,'お宝を集めろ！'),(XL.force||XY.ok&&XY.ok())&&Xw();
    },XL;
  }['infect'](X8){
    let X9=this.app,Xg=q('#tutbox'),XX=X9.hud;
    Xg.classList['remove']('hide');
    let XL={
      'lock':false,'beacon':null,'i':-1,'t':0,'cap':75
    },XB=X8.player,Xy=XB.a,XO=()=>X8.ix,Xn=X9.input['touch'],XV=Xn?'「アクション」ボタン':'E キー',XM=()=>X8.ents['find'](XC=>XC.team==='hunter');
    for(let XC of X8.ents)XC.team==='hunter'&&(XC.releaseAt=1000000000);
    XB.job='';
    let Xm=null,Xa=null,Xf=(XY=2.4)=>{
      let XW=X8.app['gfx']['camF'],XD=Math.hypot(XW[0],XW[2])||1,Xs=Math.atan2(XW[0]/XD,XW[2]/XD),XH=X8.navl,Xd=XH?XH.layer(Xy.y):0,Xv=(Xk,Xc)=>XH?XH.free(Xk,Xc,Xd):X8.nav['free'](Xk,Xc),Xh=(Xk,Xc)=>XH?XH.los(Xy.x,Xy.z,Xk,Xc,Xd):X8.nav['los'](Xy.x,Xy.z,Xk,Xc);
      for(let Xk of[XY,XY-0.7,XY+0.8,1.4])for(let Xc of[0,0.35,-0.35,0.7,-0.7,1.1,-1.1]){
        let Xb=Xy.x+Math.sin(Xs+Xc)*Xk,XG=Xy.z+Math.cos(Xs+Xc)*Xk;
        if(Xv(Xb,XG)&&Xv((Xb+Xy.x)/2,(XG+Xy.z)/2)&&Xh(Xb,XG))return[Xb,XG];
      }return XP(3);
    },XP=(XY=3)=>{
      for(let XW of[0,1,-1,2,-2,3]){
        let XD=Xy.yaw+XW*0.9,[Xs,XH]=X8.nav['nearestFree'](Xy.x+Math.sin(XD)*XY,Xy.z+Math.cos(XD)*XY);
        if(Math.hypot(Xs-Xy.x,XH-Xy.z)>1.2)return[Xs,XH];
      }return X8.nav['nearestFree'](Xy.x+2,Xy.z);
    },Xp=XY=>XY.reduce((XW,XD)=>!XW||Math.hypot(XD.x-Xy.x,XD.z-Xy.z)+Math.abs((XD.y||0)-Xy.y)*4<Math.hypot(XW.x-Xy.x,XW.z-Xy.z)+Math.abs((XW.y||0)-Xy.y)*4?XD:XW,null),XF=XY=>{
      let XW=q('#ixp');
      XW&&XW.classList['toggle']('tglow',XY);
    },Xi=[{
      't':'感染鬼ごっこへようこそ','d':'真っ暗な建物から、人間どうしで協力して脱出するモードです。ゾンビに噛まれるとすぐにはゾンビにならず「感染」します。治療のしかたと役職を、実際に動かしながら覚えましょう。','next':true
    },{
      't':'配電盤を直す','d':'黄色く光る配電盤へ行って'+XV+'でミニゲームをクリア！ 配電盤を全部直すと門の再起動（45秒）が始まり、門が開いたら脱出できます。','go':()=>{
        let XY=Xp(X8.T['filter']((XW,XD)=>!X8.done[XD]));
        XY&&(XL.beacon=[XY.x,XY.z]);
      },'ok':()=>X8.done['some'](Boolean)
    },{
      't':'救急キットを拾う','d':'赤い十字の救急キットを近くに出しました。触れると拾えます（最大'+w.KIT_MAX+'個）。感染した仲間の治療に使います。','go':()=>{
        let [XY,XW]=Xf(2.4);
        XO().kp['push']({
          'x':XY,'z':XW,'y':Xy.y,'on':1,'t':0
        }),XL.beacon=[XY,XW];
      },'ok':()=>XB.kits>0
    },{
      't':'噛まれると「感染」','d':'ゾンビに噛まれた！（練習なので本物のゾンビはいません）左の感染ゲージを見てください。'+w.START+'%から約60秒で100%になるとゾンビになります。段階1（〜49%）→ 段階2（50%〜・警告）→ 段階3（80%〜・危険）と進みます。感染中も普段どおり動けます。','go':()=>{
        let XY=XM();
        XY?X8.ixBite(XY,XB):XB.inf=w.START,XL.beacon=null,XF(true);
      },'next':true
    },{
      't':'治療ステーション','d':'緑に光る培養槽が「治療ステーション」です。感染した本人が中に入って'+XV+'で治療（'+w.ST_T+'秒）。治療中は動けません。1台'+w.ST_USES+'回まで使えます。','go':()=>{
        XF(false);
        let XY=Xp(XO().st['filter'](XW=>XW.uses>0));
        XY&&(XL.beacon=[XY.x,XY.z]),XB.inf=Math.max(XB.inf,55),XB.ixw=1;
      },'ok':()=>!(XB.inf>0)
    },{
      't':'治った！ 免疫','d':'治療すると感染度は0%に戻り、'+w.IMMUNE+'秒間は噛まれても感染しません（左のパネルに「免疫」と出ます）。途中で動いたり噛まれたりして中断しても、使用回数やキットは減りません。','go':()=>{
        XL.beacon=null;
      },'next':true
    },{
      't':'仲間を応急手当','d':'仲間が感染しています！ 救急キットを持って仲間のそばへ行き、'+XV+'で「応急手当」（'+w.KIT_T+'秒）。手当て中は2人とも動かないように。感染していない人だけが手当てできます。','go':()=>{
        if(Xm=X8.ents['find'](XD=>XD.team==='runner'&&!XD.pl&&XD.st==='free'),!Xm){
          XL.force=true;
          return;
        }let [XY,XW]=XP(3.5);
        Xa=[XY,Xy.y,XW],Xm.a['x']=XY,Xm.a['z']=XW,Xm.a['y']=Xy.y,Xm.inf=45,Xm.immT=0,Xm.ixw=0,XB.kits>0||(XB.kits=1),XB.immT=0,XL.beacon=[XY,XW];
      },'ok':()=>Xm&&!(Xm.inf>0)
    },{
      't':'抗ウイルス薬','d':'紫に光る研究端末で'+XV+'を押すと「抗ウイルス薬」の研究が進みます（練習なので残りわずかにしてあります）。完成すると、チームで1回だけ感染した人を一瞬で治療できます。','go':()=>{
        Xm=null,Xa=null;
        let XY=XO().rs;
        XY?(XL.beacon=[XY.x,XY.z],XO().rp=Math.max(XO().rp,w.RS_T-6)):XL.force=true;
      },'ok':()=>XO().ad===1
    },{
      't':'役職','d':'人間の一部には役職がつきます。頭の上と左上のアイコンのマークで、だれがどの役職か分かります。マッチング画面の「役職を希望」で希望も出せます（かぶったら抽選）。','html':()=>'<div class=\"tjobs\">'+W.map(XY=>'<div>'+C(XY)+'<small>'+r[XY]['d']+'</small></div>').join('')+'</div>','go':()=>{
        XL.beacon=null;
      },'next':true
    },{
      't':'スキルを使う','d':'いまだけ「スカウト」になりました。'+(Xn?'右下のスキルボタン':'R キー')+'でスキルを使ってみよう！ 近くのゾンビのおおよその方向と距離が左のパネルに出ます。','go':()=>{
        XB.job='scout',XB.skCd=0;
      },'ok':()=>XB.skCd>0
    },{
      't':'ゾンビ出現！','d':'ゾンビが1体動き出しました。20秒間逃げ切ろう！ 噛まれたら治療ステーションへ。ゾンビは足音とミニマップの赤い点に注意。','go':()=>{
        let XY=XM();
        if(XY){
          let XW=X8.map['spawns']['reduce']((XD,Xs)=>Math.hypot(Xs[0]-Xy.x,Xs[1]-Xy.z)-Math.abs((Xs[2]||0)-Xy.y)*3>Math.hypot(XD[0]-Xy.x,XD[1]-Xy.z)-Math.abs((XD[2]||0)-Xy.y)*3?Xs:XD);
          XY.a['x']=XW[0],XY.a['z']=XW[1],XY.a['y']=XW[2]||0,XY.st='free',XY.releaseAt=X8.t;
        }XL.t=0,XL.cap=92;
      },'cd':20,'ok':()=>XL.t>20
    },{
      't':'脱出！','d':'門を開けました。光っている門へ向かって外へ出よう！（感染していても脱出できます）','go':()=>{
        let XY=XM();
        XY&&(XY.st='out'),X8.openExits();
        let XW=Xp((X8.map['exits']||[]).map(XD=>({
          'x':XD.x,'z':XD.z,'y':XD.y||0
        })));
        XW&&(XL.beacon=[XW.x,XW.z]);
      },'ok':()=>XB.st==='escaped'
    }],XJ=()=>{
      let XY=Xi[XL.i];
      Xg.innerHTML='<div class=\"tstep\">'+Xi.map((XD,Xs)=>'<i class=\"'+(Xs===XL.i?'on':Xs<XL.i?'done':'')+'\"></i>').join('')+'</div><b>STEP '+(XL.i+1)+'　'+XY.t+'</b>'+(XY.html?XY.html():'')+'<p></p>'+(XY.next?'<button class=\"btn g tnx\">OK！</button>':'')+'<button class=\"btn x tsk\">スキップ</button>',Lt(q('p',Xg),XY.d,16),Xg.classList['remove']('pop'),Xg.offsetWidth,Xg.classList['add']('pop');
      let XW=q('.tnx',Xg);
      XW&&(XW.onclick=()=>{
        X9.snd['sfx']('ui'),XL.force=true;
      }),q('.tsk',Xg).onclick=()=>{
        X9.snd['sfx']('back'),Xr(false);
      };
    },Xw=()=>{
      if(XL.i++,XL.force=false,XL.i>=Xi.length)return Xr(true);
      let XY=Xi[XL.i];
      if(XY.go&&XY.go(),XL.force)return Xw();
      XJ(),XL.i>0&&X9.snd['sfx']('ok');
    },Xr=XY=>{
      if(Xg.classList['add']('hide'),at(null),XF(false),X8.tut=null,gD.tut['inf']=true,XY){
        let XW=!gD.tut['infGem'];
        gD.tut['infGem']=true,XW&&gX({
          'gems':30
        }),XX.banner(XW?'感染鬼ごっこチュートリアル完了！ ジェム×30':'感染鬼ごっこチュートリアル完了！');
      }this.keep(),setTimeout(()=>{
        X8.over||X8.finish('tutorial');
      },XY?1800:100);
    };
    return XL.update=XY=>{
      if(XL.t+=XY,XB.inf>XL.cap&&(XB.inf=XL.cap),Xm&&Xa&&Xm.inf>0&&(Xm.a['x']=Xa[0],Xm.a['y']=Xa[1],Xm.a['z']=Xa[2],Xm.a['vx']=Xm.a['vz']=0,Xm.ai['ixGo']=null,Xm.inf>70&&(Xm.inf=70)),XL.i<0){
        X8.intro<=0&&Xw();
        return;
      }let XW=Xi[XL.i];
      at(XW.cd&&!X8.over?Math.max(0,XW.cd-XL.t):null),(XL.force||XW.ok&&XW.ok())&&Xw();
    },XL;
  }
},is={
  'slide':'dash','flip':'jump','door':'hiss','gate':'alarm','gateboot':'alarm','awaken':'alarm','tackle':'dash','tspawn':'rare','tpick_rare':'rare','zstep':'hstep','breaker':'task','cure':'mission'
},L=X8=>440*Math.pow(2,(X8-69)/12),ns=/^(amb_|steploop|zbreath)/,zt={
  'port':{
    'wind':0.9,'out':[['gull',8,20],['horn',40,80,{
      'r':22
    }],['clank',10,22]],'in':[['creakM',14,30],['drip',10,22]],'hum':true
  },'bay':{
    'wind':0.6,'out':[['gull',12,26],['horn',45,90,{
      'r':22
    }],['car',14,30]],'in':[['clank',18,36]],'hum':true
  },'town':{
    'wind':0.75,'out':[['bird',5,12],['cow',25,50],['leaf',7,15]],'in':[['creakW',16,32]]
  },'haikou':{
    'wind':0.95,'out':[['crow',12,28],['leaf',8,18]],'in':[['creakW',8,18],['drip',6,14],['clatter',30,60]]
  },'gakkou':{
    'wind':0.6,'out':[['bird',6,14],['leaf',9,18]],'in':[['school',70,130,{
      'v':0.8
    }],['steps',22,45]],'hum':true
  },'pyramid':{
    'wind':1.25,'out':[['sand',5,11]],'in':[['sand',14,26,{
      'v':0.6
    }],['rumble',22,45],['drip',9,18]]
  },'edo':{
    'wind':0.7,'out':[['bird',7,15],['tbell',55,110,{
      'r':24,'up':6
    }],['leaf',8,16]],'in':[['creakW',12,26]]
  },'haioffice':{
    'wind':0.9,'out':[['crow',14,30]],'in':[['creakM',9,20],['drip',7,15],['spark',18,36]]
  },'haibyoin':{
    'wind':0.9,'out':[['crow',14,30]],'in':[['creakM',9,20],['drip',7,15],['spark',24,44]]
  },'tokyo':{
    'wind':1,'out':[['car',4,10],['horn2',18,40],['siren',60,120,{
      'r':26
    }],['train',45,90,{
      'r':24
    }]],'in':[['steps',25,50]],'hum':true
  },'candy':{
    'wind':0.5,'out':[['twinkle',6,14],['bird',10,22]],'in':[['twinkle',9,18],['bubble',10,22]]
  },'park':{
    'wind':0.8,'out':[['bird',5,12],['leaf',7,14],['car',25,50,{
      'r':24
    }]],'in':[['bubble',18,36]],'hum':true
  },'mall':{
    'wind':0.5,'out':[['car',7,16,{
      'r':20
    }]],'in':[['chimeA',45,90,{
      'v':0.8
    }],['steps',14,28]],'hum':true
  },'cyber':{
    'wind':0.25,'out':[['digi',4,10]],'in':[['digi',4,10]],'hum':true
  },'_':{
    'wind':0.75,'out':[['bird',10,20]],'in':[['creakM',16,30]]
  }
},ms=new Set(['birds','crow','water','engine','drone']),ps=['title','home'],os=[/^(lobby|party)$/,/^(lb|bp)$/,/^(shop|locker|gacha|gacha_cine)$/,/^(game|game2|game3)$/,/^(last90|gate|infect_gate|infect_chase)$/,/^gate_/,/^map_(?!park)/,/^map_park/],Pt=class{
  constructor(){
    this.ctx=null,this.bgmVol=0.7,this.seVol=0.8,this.music=null,this.intensity=0,this.emit=[],this.voice=false,this.hq=true,this.voVol=0.9;
  }['init'](){
    if(this.ctx){
      this.ctx['state']==='suspended'&&this.ctx['resume']();
      return;
    }let X8=window.AudioContext||window.webkitAudioContext;
    if(!X8)return;
    try{
      navigator.audioSession&&(navigator.audioSession['type']='ambient');
    }catch{
    }let X9=this.ctx=new X8({
      'latencyHint':'interactive'
    });
    setTimeout(()=>this.preSe(),0),this.master=X9.createGain();
    let Xg=X9.createDynamicsCompressor();
    Xg.threshold['value']=-14,Xg.ratio['value']=4,this.master['connect'](Xg),Xg.connect(X9.destination),this.mus=X9.createGain(),this.sfxBus=X9.createGain(),this.amb=X9.createGain(),this.mufF=X9.createBiquadFilter(),this.mufF['type']='lowpass',this.mufF['frequency']['value']=20000,this.mufF['connect'](this.master),this.mus['connect'](this.master),this.sfxBus['connect'](this.mufF),this.amb['connect'](this.mufF),this.rev=X9.createConvolver(),this.rev['buffer']=this.ir(2.2,2.5),this.revOut=X9.createGain(),this.revOut['gain']['value']=0.5,this.rev['connect'](this.revOut),this.revOut['connect'](this.master),this.vb=X9.createGain(),this.vbOut=X9.createBiquadFilter(),this.vbOut['type']='lowpass',this.vbOut['frequency']['value']=6000,this.vbOut['connect'](this.mufF),this.irs={
    },this.vAB=[0,1]['map'](()=>{
      let Xa=X9.createConvolver(),Xf=X9.createGain();
      return Xf.gain['value']=0,this.vb['connect'](Xa),Xa.connect(Xf),Xf.connect(this.vbOut),{
        'cv':Xa,'g':Xf,'k':''
      };
    }),this.vCur=0,this.verbTo('out'),this.send=X9.createGain(),this.send['gain']['value']=0.05,this.send['connect'](this.vb),this.sfxBus['connect'](this.send),this.dly=X9.createDelay(1),this.dly['delayTime']['value']=0.36;
    let XX=X9.createGain();
    XX.gain['value']=0.32;
    let XL=X9.createBiquadFilter();
    XL.frequency['value']=2400,this.dly['connect'](XL),XL.connect(XX),XX.connect(this.dly),XL.connect(this.mus),this.vox=X9.createGain(),this.vox['gain']['value']=this.voVol,this.vox['connect'](this.master);
    let XB=X9.createDelay(1);
    XB.delayTime['value']=0.19;
    let Xy=X9.createGain();
    Xy.gain['value']=0.3;
    let XO=X9.createBiquadFilter();
    XO.frequency['value']=2600;
    let Xn=X9.createGain();
    Xn.gain['value']=0.32,this.vox['connect'](XB),XB.connect(XO),XO.connect(Xy),Xy.connect(XB),XO.connect(Xn),Xn.connect(this.master);
    let XV=X9.createGain();
    XV.gain['value']=0.22,this.vox['connect'](XV),XV.connect(this.rev);
    let XM=X9.createBuffer(1,X9.sampleRate,X9.sampleRate),Xm=XM.getChannelData(0);
    for(let Xa=0;
    Xa<Xm.length;
    Xa++)Xm[Xa]=Math.random()*2-1;
    this.noise=XM,this.setVol(this.bgmVol,this.seVol),this.timer=setInterval(()=>this.tick(),40),this.loadPack().then(()=>{
      let Xf=this.want;
      Xf&&!this.fileBgm&&(this.music=null,this.play(Xf));
    }),document.addEventListener('visibilitychange',()=>{
      this.ctx&&(document.hidden?this.ctx['suspend']():this.ctx['resume']());
    });
  }['ir'](X8,X9){
    let Xg=this.ctx,XX=Xg.sampleRate*X8,XL=Xg.createBuffer(2,XX,Xg.sampleRate);
    for(let XB=0;
    XB<2;
    XB++){
      let Xy=XL.getChannelData(XB);
      for(let XO=0;
      XO<XX;
      XO++)Xy[XO]=(Math.random()*2-1)*Math.pow(1-XO/XX,X9);
    }return XL;
  }['setVol'](X8,X9,Xg=this.voVol){
    this.bgmVol=X8,this.seVol=X9,this.voVol=Xg,this.ctx&&(this.vox['gain']['value']=Xg,this.mus['gain']['value']=X8*0.55,this.sfxBus['gain']['value']=X9,this.amb['gain']['value']=X9*0.8);
  }['setReverb'](X8){
    this.ctx&&this.send['gain']['setTargetAtTime'](0.05+X8*0.25,this.ctx['currentTime'],0.4);
  }['verbIr'](X8){
    let X9={
      'out':[0.45,5.5,0.11],'room':[0.75,3.4,0],'hall':[1.9,2.4,0],'tun':[2.7,1.7,0.07]
    }[X8]||[0.6,4,0];
    if(this.irs[X8])return this.irs[X8];
    let Xg=this.ctx,XX=Math.floor(Xg.sampleRate*X9[0]),XL=Xg.createBuffer(2,XX,Xg.sampleRate);
    for(let XB=0;
    XB<2;
    XB++){
      let Xy=XL.getChannelData(XB),XO=0;
      for(let Xn=0;
      Xn<XX;
      Xn++){
        let XV=Xn/XX;
        XO+=(Math.random()*2-1-XO)*(X8==='tun'?0.28:X8==='out'?0.6:0.45),Xy[Xn]=XO*Math.pow(1-XV,X9[1])*(Xn<Xg.sampleRate*0.008?Xn/(Xg.sampleRate*0.008):1);
      }if(X9[2]){
        let XM=Math.floor(Xg.sampleRate*(X9[2]+XB*0.013));
        for(let Xm=0;
        Xm<3;
        Xm++){
          let Xa=XM*(Xm+1);
          Xa<XX&&(Xy[Xa]+=(X8==='out'?0.55:0.4)/(Xm+1));
        }
      }
    }return this.irs[X8]=XL;
  }['verbTo'](X8){
    let X9=this.ctx;
    if(!X9||!this.vAB)return;
    let Xg=this.vAB[this.vCur];
    if(Xg.k===X8)return;
    let XX=X9.currentTime,XL=this.vAB[this.vCur^=1];
    XL.cv['buffer']=this.verbIr(X8),XL.k=X8,XL.g['gain']['cancelScheduledValues'](XX),XL.g['gain']['setTargetAtTime'](1,XX,0.35),Xg.g['gain']['cancelScheduledValues'](XX),Xg.g['gain']['setTargetAtTime'](0,XX,0.35);
  }['env'](X8,X9,Xg,XX,XL,XB=0,Xy=0.05){
    let XO=X8.gain;
    XO.cancelScheduledValues(X9),XO.setValueAtTime(0.0001,X9),XO.linearRampToValueAtTime(XX,X9+Xg),XO.exponentialRampToValueAtTime(Math.max(0.0001,XB||0.0001),X9+Xg+XL),Xy&&XO.linearRampToValueAtTime(0.0001,X9+Xg+XL+Xy);
  }['osc'](X8,X9,Xg,XX,XL,XB,Xy=0.005,XO=0,Xn=1){
    let XV=this.ctx,XM=XV.createOscillator(),Xm=XV.createGain();
    XM.type=X8,XM.frequency['value']=X9;
    let Xa=XM;
    if(XO){
      let Xf=XV.createBiquadFilter();
      Xf.frequency['value']=XO,Xf.Q['value']=Xn,XM.connect(Xf),Xa=Xf;
    }return Xa.connect(Xm),Xm.connect(XL),this.env(Xm,Xg,Xy,XB,XX),XM.start(Xg),XM.stop(Xg+Xy+XX+0.1),XM;
  }['nz'](X8,X9,Xg,XX,XL='highpass',XB=6000,Xy=1){
    let XO=this.ctx,Xn=XO.createBufferSource(),XV=XO.createBiquadFilter(),XM=XO.createGain();
    Xn.buffer=this.noise,XV.type=XL,XV.frequency['value']=XB,XV.Q['value']=Xy,Xn.connect(XV),XV.connect(XM),XM.connect(Xg),this.env(XM,X8,0.002,XX,X9),Xn.start(X8,Math.random()*0.5),Xn.stop(X8+X9+0.05);
  }['kick'](X8,X9=1,Xg=this.mus){
    let XX=this.ctx,XL=XX.createOscillator(),XB=XX.createGain();
    XL.frequency['setValueAtTime'](140,X8),XL.frequency['exponentialRampToValueAtTime'](42,X8+0.12),XL.connect(XB),XB.connect(Xg),this.env(XB,X8,0.002,0.9*X9,0.28),XL.start(X8),XL.stop(X8+0.35);
  }['hasBgm'](X8){
    return!!(this.pack&&this.pack['bgm']&&this.pack['bgm'][X8]);
  }['pickGame'](X8='escape',X9=''){
    if(X9&&this.hasBgm('map_'+X9))return'map_'+X9;
    if(X8!=='escape'){
      let XX=[X8,X8+'2']['filter'](XL=>this.hasBgm(XL));
      if(XX.length)return XX[Math.floor(Math.random()*XX.length)];
      if(as[X8])return X8;
    }let Xg=['game','game2','game3']['filter'](XL=>this.hasBgm(XL));
    return Xg.length?Xg[Math.floor(Math.random()*Xg.length)]:'game';
  }['files'](){
    return true;
  }['play'](X8){
    if(this.want=X8,this.music=null,!(!this.pack||!this.ctx)){
      if(!this.hasBgm(X8)){
        let X9={
          'title':'home','lobby':'home','party':'home','chase':'game','game2':'game','game3':'game','infect':'game','infect2':'game','treasure':'game','treasure2':'game','infect_chase':'game','treasure_rush':'game','gacha':'home','gacha_cine':'gacha','shop':'home','locker':'home','lb':'home','bp':'home'
        }[X8];
        if(X9&&this.hasBgm(X9))X8=X9,this.want=X9;
        else{
          /^(win|lose)$/['test'](X8)&&this.stopFile();
          return;
        }
      }if(this.fileBgm&&this.fileName&&this.pack['bgm'][this.fileName]===this.pack['bgm'][X8]){
        this.fileName=X8;
        return;
      }this.playFile(X8);
    }
  }['loadPack'](){
    return this.packP||(this.packP=this.loadPack0());
  }async['loadPack0'](){
    this.packLoading=true;
    try{
      typeof X7<'u'&&X7&&(this.pack=X7,this.buf={
      });
    }catch{
    }for(let X8=0;
    X8<5&&!this.pack;
    X8++){
      X8&&await new Promise(X9=>setTimeout(X9,1500*X8));
      try{
        let X9=await fetch('/audio/manifest.json?v=1.0.1+202612010409',{
          'cache':'no-cache'
        });
        X9.ok&&(this.pack=await X9.json(),this.buf={
        });
      }catch{
      }
    }if(this.packLoading=false,this.preSe(),this.pack&&this.pack['voice']){
      for(let Xg of Object.keys(this.pack['voice']))this.getVo(Xg);
    }if(this.pend){
      let XX=this.pend;
      this.pend=null,this.play(XX);
    }
  }async['getVo'](X8){
    let X9=this.pack&&this.pack['voice']&&this.pack['voice'][X8];
    if(!X9||!this.ctx)return null;
    if(this.vbuf=this.vbuf||{
    },this.vbuf[X8]!==void 0)return this.vbuf[X8];
    this.vbuf[X8]=null;
    try{
      this.vbuf[X8]=await this.dec(await this.fetchAB('/audio/'+X9));
    }catch{
      this.vbuf[X8]=false;
    }return this.vbuf[X8];
  }async['fetchAB'](X8,X9){
    let Xg=new URL(X8,location.href).href;
    try{
      let XX=await caches.open('ne-assets'),XL=await XX.match(Xg);
      if(XL)return await XL.arrayBuffer();
      let XB=this.inFl||(this.inFl=new Map()),Xy=XB.get(Xg);
      if(Xy){
        try{
          await Xy;
        }catch{
        }let Xn=await XX.match(Xg);
        if(Xn)return await Xn.arrayBuffer();
      }let XO=((async()=>{
        let XV=await fetch(Xg,X9?{
          'signal':X9
        }:void 0);
        if(!XV.ok)throw 0;
        let XM=await XV.arrayBuffer();
        try{
          await XX.put(Xg,new Response(XM.slice(0),{
            'headers':{
              'content-type':'audio/mpeg'
            }
          })),this.pruneOld(XX,Xg).catch(()=>{
          });
        }catch{
        }return XM;
      })());
      return XB.set(Xg,XO),XO.then(()=>XB.delete(Xg),()=>XB.delete(Xg)),await XO;
    }catch(XV){
      if(X9&&X9.aborted)throw XV;
      let XM=await fetch(Xg);
      if(!XM.ok)throw XV;
      return XM.arrayBuffer();
    }
  }async['pruneOld'](X8,X9){
    let Xg=XL=>XL.replace(/\.[0-9a-f]{8}(\.\w+)$/,'$1'),XX=new URL(X9);
    if(/\.[0-9a-f]{8}\.\w+$/['test'](XX.pathname))for(let XL of await X8.keys()){
      let XB=new URL(XL.url);
      XB.pathname!==XX.pathname&&XB.pathname['startsWith']('/audio/')&&Xg(XB.pathname)===Xg(XX.pathname)&&await X8.delete(XL);
    }
  }['dec'](X8){
    return new Promise((X9,Xg)=>{
      let XX=this.ctx['decodeAudioData'](X8,X9,Xg);
      XX&&XX.then&&XX.then(X9,Xg);
    });
  }async['preloadAll'](X8){
    this.ctx||this.init(),await this.loadPack();
    let X9=this.pack;
    if(!X9||!this.ctx)return;
    let Xg=[],XX=(Xn,XV)=>Promise.race([Xn,new Promise(XM=>setTimeout(XM,XV))]);
    for(let Xn of Object.keys(X9.se||{
    }))ns.test(Xn)||Xg.push(()=>this.getBuf(Xn));
    for(let XV of Object.keys(X9.voice||{
    }))Xg.push(()=>this.getVo(XV));
    for(let XM of ps)if(X9.bgm&&X9.bgm[XM]){
      for(let Xm of[]['concat'](X9.bgm[XM]))Xg.push(()=>this.fetchAB('/audio/'+Xm));
    }let XL=0,XB=0,Xy=Xg.length;
    X8&&X8(0,Xy);
    let XO=async()=>{
      for(;
      XB<Xg.length;
      ){
        let Xa=Xg[XB++];
        try{
          await XX(Xa(),45000);
        }catch{
        }XL++,X8&&X8(XL,Xy);
      }
    };
    await Promise.all(Array.from({
      'length':6
    },XO)),setTimeout(()=>this.bgLoad(),1200);
  }async['bgLoad'](){
    let X8=this.pack;
    if(!X8||this.bgOn)return;
    this.bgOn=true;
    let X9=[],Xg=Xy=>{
      Xy&&!X9.includes(Xy)&&X9.push(Xy);
    };
    for(let Xy of Object.keys(X8.se||{
    }))ns.test(Xy)&&Xg(X8.se[Xy]);
    let XX=XO=>{
      let Xn=os.findIndex(XV=>XV.test(XO));
      return Xn<0?os.length:Xn;
    };
    for(let XO of Object.keys(X8.bgm||{
    }).sort((Xn,XV)=>XX(Xn)-XX(XV)))for(let Xn of[]['concat'](X8.bgm[XO]))Xg(Xn);
    this.bgQ=X9.map(XV=>'/audio/'+XV),this.bgDone=0,this.bgN=X9.length;
    let XL=()=>{
      try{
        this.onBg&&this.onBg(this.bgDone,this.bgN);
      }catch{
      }
    };
    this.bgCur=new Map(),XL();
    let XB=async()=>{
      for(;
      this.bgQ['length'];
      ){
        for(;
        this.bgPause>0;
        )await new Promise(Xa=>setTimeout(Xa,200));
        let XV=this.bgQ['shift']();
        if(!XV)continue;
        let XM=new AbortController();
        this.bgCur['set'](XV,XM);
        let Xm=false;
        try{
          await Promise.race([this.fetchAB(XV,XM.signal),new Promise(Xa=>setTimeout(Xa,60000))]);
        }catch{
          Xm=XM.signal['aborted'];
        }if(this.bgCur['delete'](XV),Xm){
          this.bgQ['unshift'](XV);
          continue;
        }this.bgDone++,XL();
      }
    };
    await Promise.all([XB(),XB()]);
  }['bgmUrls'](X8){
    let X9=this.pack;
    return[]['concat'](X8).flatMap(Xg=>X9&&X9.bgm&&X9.bgm[Xg]?[]['concat'](X9.bgm[Xg]).map(XX=>new URL('/audio/'+XX,location.href).href):[]);
  }async['bgmReady'](X8){
    let X9=this.bgmUrls(X8);
    if(!X9.length)return true;
    try{
      let Xg=await caches.open('ne-assets');
      for(let XX of X9)if(!await Xg.match(XX))return false;
      return true;
    }catch{
      return true;
    }
  }async['bgmEnsure'](X8){
    if(!this.pack||!this.ctx)return;
    let X9=new Set(this.bgmUrls(X8));
    this.bgPause=(this.bgPause||0)+1;
    try{
      if(this.bgCur){
        for(let [Xg,XX]of this.bgCur)X9.has(new URL(Xg,location.href).href)||XX.abort();
      }await Promise.all([]['concat'](X8).filter(XL=>this.hasBgm(XL)).map(XL=>{
        let XB=this.pack['bgm'][XL];
        return Array.isArray(XB)?Promise.all(XB.map(Xy=>this.fetchAB('/audio/'+Xy))).then(()=>this.segBuf('/audio/'+XB[0])):this.bgmBuf(XL);
      }));
    }finally{
      this.bgPause--;
    }
  }['bgFirst'](X8){
    let X9=this.pack;
    if(!X9||!X9.bgm||!X9.bgm[X8]||!this.bgQ)return;
    let Xg=[]['concat'](X9.bgm[X8]).map(XX=>'/audio/'+XX);
    this.bgQ=[...Xg.filter(XX=>this.bgQ['includes'](XX)),...this.bgQ['filter'](XX=>!Xg.includes(XX))];
  }['preSe'](){
    if(this.ctx&&this.pack&&this.pack['se']){
      for(let X8 of Object.keys(this.pack['se']))/^(amb_|steploop|zbreath)/['test'](X8)||this.getBuf(X8);
    }
  }['hasSe'](X8){
    return!!(this.pack&&this.pack['se']&&this.pack['se'][X8]);
  }async['getBuf'](X8){
    let X9=this.pack&&this.pack['se']&&this.pack['se'][X8];
    return!X9||!this.ctx?null:(this.bufP=this.bufP||{
    },this.buf[X8]===null&&this.bufP[X8]?this.bufP[X8]:this.buf[X8]!==void 0?this.buf[X8]:(this.buf[X8]=null,this.bufP[X8]=((async()=>{
      try{
        this.buf[X8]=await this.dec(await this.fetchAB('/audio/'+X9));
      }catch{
        this.buf[X8]=false;
      }return this.buf[X8];
    })())));
  }['fileSe'](X8,X9,Xg){
    let XX=this.buf&&this.buf[X8];
    if(!XX)return this.pack&&this.pack['se']&&this.pack['se'][X8]&&this.buf[X8]===void 0&&this.getBuf(X8),false;
    let XL=this.ctx['createBufferSource'](),XB=this.ctx['createGain']();
    return XL.buffer=XX,XB.gain['value']=Xg*(this.pack['vol']&&this.pack['vol'][X8]||1)*(/step$|step_|stepg|stepm/['test'](X8)?0.5:0.7),XL.connect(XB),XB.connect(X9),XL.start(),XL._g=XB,XL;
  }['stopSe'](X8){
    if(!(!X8||!this.ctx))try{
      let X9=this.ctx['currentTime'];
      X8._g['gain']['setTargetAtTime'](0,X9,0.06),X8.stop(X9+0.4);
    }catch{
    }
  }['bgmBuf'](X8){
    let X9='/audio/'+this.pack['bgm'][X8];
    this.bgmCache=this.bgmCache||new Map();
    let Xg=this.bgmCache['get'](X9);
    if(Xg)this.bgmCache['delete'](X9),this.bgmCache['set'](X9,Xg);
    else{
      for(Xg=this.fetchAB(X9).then(XX=>this.dec(XX)).then(XX=>this.slim(XX)),Xg.catch(()=>this.bgmCache['delete'](X9)),this.bgmCache['set'](X9,Xg);
      this.bgmCache['size']>2;
      )this.bgmCache['delete'](this.bgmCache['keys']().next().value);
    }return Xg;
  }async['slim'](X8){
    try{
      if(!X8||X8.sampleRate<=32000||typeof OfflineAudioContext>'u')return X8;
      let X9=Math.ceil(X8.duration*32000),Xg=new OfflineAudioContext(X8.numberOfChannels,X9,32000),XX=Xg.createBufferSource();
      XX.buffer=X8,XX.connect(Xg.destination),XX.start();
      let XL=await Xg.startRendering();
      return XL&&XL.length?XL:X8;
    }catch{
      return X8;
    }
  }['preload'](X8){
    if(!this.ctx||!this.hasBgm(X8))return;
    let X9=this.pack['bgm'][X8];
    Array.isArray(X9)?this.segBuf('/audio/'+X9[0]).catch(()=>{
    }):this.bgmBuf(X8).catch(()=>{
    });
  }['segBuf'](X8){
    this.segCache=this.segCache||new Map();
    let X9=this.segCache['get'](X8);
    if(X9)this.segCache['delete'](X8),this.segCache['set'](X8,X9);
    else{
      for(X9=this.fetchAB(X8).then(Xg=>this.dec(Xg)).then(Xg=>this.slim(Xg)),X9.catch(()=>this.segCache['delete'](X8)),this.segCache['set'](X8,X9);
      this.segCache['size']>2;
      )this.segCache['delete'](this.segCache['keys']().next().value);
    }return X9;
  }['playSeq'](X8,X9,Xg){
    let XX=this.ctx,XL=0.3,XB=0,Xy=(Xn,XV,XM)=>{
      let Xm=XX.createBufferSource(),Xa=XX.createGain();
      return Xm.buffer=Xn,Xm.connect(Xa),Xa.connect(X9.g),Xa.gain['setValueAtTime'](XM?0:1,XV),XM&&Xa.gain['linearRampToValueAtTime'](1,XV+XL),Xm.start(XV),X9.src=Xm,{
        's':Xm,'g':Xa,'end':XV+Xn.duration
      };
    },XO=async Xn=>{
      if(this.fileBgm!==X9)return;
      let XV=XB+1<X8.length?XB+1:Xg?0:-1;
      if(XV<0)return;
      let XM=null;
      try{
        XM=await this.segBuf('/audio/'+X8[XV]);
      }catch{
      }if(this.fileBgm!==X9)return;
      if(!XM){
        X9.tm=setTimeout(()=>XO(Xn),3000);
        return;
      }let Xm=Math.max(XX.currentTime+0.05,Xn.end-XL);
      Xn.g['gain']['setValueAtTime'](1,Xm),Xn.g['gain']['linearRampToValueAtTime'](0,Xm+XL);
      let Xa=Xy(XM,Xm,true);
      XB=XV,setTimeout(()=>{
        try{
          Xn.s['stop'](),Xn.g['disconnect']();
        }catch{
        }
      },(Xm+XL+0.5-XX.currentTime)*1000),X9.tm=setTimeout(()=>XO(Xa),Math.max(0,Xa.end-XX.currentTime-25)*1000);
    };
    return this.segBuf('/audio/'+X8[0]).then(Xn=>{
      if(this.fileBgm!==X9)return;
      let XV=XX.currentTime,XM=Xy(Xn,XV,false);
      X9.g['gain']['setValueAtTime'](0,XV),X9.g['gain']['setTargetAtTime'](1,XV,0.25),X9.tm=setTimeout(()=>XO(XM),Math.max(0,XM.end-XX.currentTime-25)*1000);
    });
  }['playFile'](X8){
    this.stopFile(),this.fileName=X8;
    let X9=!/^(win|lose)$/['test'](X8),Xg=this.fileBgm={
      'g':this.ctx['createGain'](),'src':null
    };
    if(Xg.g['gain']['value']=0,this.spatial&&/^(infect|map_hai|last90)/['test'](X8)){
      let XL=this.ctx,XB=XL.createGain(),Xy=XL.createGain(),XO=XL.createPanner(),Xn=XL.createGain();
      XB.gain['value']=0.7,Xy.gain['value']=0.85,Xn.gain['value']=0.35,XO.panningModel=this.hq?'HRTF':'equalpower',XO.distanceModel='linear',XO.refDistance=1,XO.maxDistance=10000,XO.rolloffFactor=0,Xg.g['connect'](XB),XB.connect(this.mus),Xg.g['connect'](Xy),Xy.connect(XO),XO.connect(this.mus),Xg.g['connect'](Xn),Xn.connect(this.rev),this.sb={
        'p':XO
      },this.sbFocus===void 0&&(this.sbFocus=null);
    }else Xg.g['connect'](this.mus),this.sb=null;
    let XX=this.pack['bgm'][X8];
    if(Array.isArray(XX)){
      this.playSeq(XX,Xg,X9).catch(()=>{
        this.fileBgm===Xg&&(this.fileBgm=null,this.fileName=null,clearTimeout(this.bgmRetry),this.bgmRetry=setTimeout(()=>{
          !this.fileBgm&&this.want&&this.play(this.want);
        },4000));
      });
      return;
    }this.bgmBuf(X8).then(XV=>{
      if(this.fileBgm!==Xg)return;
      let XM=Xg.src=this.ctx['createBufferSource']();
      XM.buffer=XV,XM.loop=X9,XM.connect(Xg.g),XM.start();
      let Xm=this.ctx['currentTime'];
      Xg.g['gain']['setValueAtTime'](0,Xm),Xg.g['gain']['setTargetAtTime'](1,Xm,0.25);
    }).catch(()=>{
      this.fileBgm===Xg&&(this.fileBgm=null,this.fileName=null,clearTimeout(this.bgmRetry),this.bgmRetry=setTimeout(()=>{
        !this.fileBgm&&this.want&&this.play(this.want);
      },4000));
    });
  }['stopFile'](){
    let X8=this.fileBgm;
    if(X8){
      this.fileBgm=null,this.fileName=null,clearTimeout(X8.tm);
      try{
        let X9=this.ctx['currentTime'];
        X8.g['gain']['cancelScheduledValues'](X9),X8.g['gain']['setValueAtTime'](X8.g['gain']['value'],X9),X8.g['gain']['setTargetAtTime'](0,X9,0.3),setTimeout(()=>{
          try{
            X8.src&&X8.src['stop']();
          }catch{
          }X8.g['disconnect']();
        },1500);
      }catch{
      }
    }
  }['tick'](){
    let X8=this.ctx;
  }['jingle'](X8,X9=1){
    let Xg=this.ctx;
    if(!Xg)return;
    let XX=this._jg,XL=Xg.currentTime;
    if(XX&&XL<XX.end){
      let Xy=this.pack&&this.pack['se']||{
      },XO=Xn=>String(Xy[Xn]||'').split('.').slice(-2,-1)[0];
      if(XX.n===X8||XO(X8)&&XO(X8)===XO(XX.n))return XX.s;
      try{
        XX.s['stop']();
      }catch{
      }
    }this._jg=null;
    let XB=this.sfx(X8,X9);
    return XB&&XB.buffer&&(this._jg={
      's':XB,'n':X8,'end':XL+XB.buffer['duration']
    }),XB;
  }['sfx'](X8,X9=1){
    let Xg=this.ctx;
    if(!Xg)return;
    let XX=Xg.currentTime,XL=this.sfxBus;
    {
      let XB=this.fileSe(X8,XL,X9);
      if(XB)return XB;
    }if(this.pack&&this.pack['se']&&this.pack['se'][X8]&&this.buf[X8]!==false){
      this.getBuf(X8).then(Xy=>{
        Xy&&Xg.currentTime-XX<1.2&&this.fileSe(X8,XL,X9);
      });
      return;
    }if(!this.packLoading)switch(X8=is[X8]||X8,X8){
      case'ui':this.osc('square',1320,XX,0.05,XL,0.08*X9,0.002,3000),this.osc('sine',1980,XX+0.03,0.06,XL,0.06*X9);
      break;
      case'back':this.osc('square',660,XX,0.06,XL,0.07*X9,0.002,2000);
      break;
      case'ok':[72,76,79,84]['forEach']((Xy,XO)=>this.osc('square',L(Xy),XX+XO*0.06,0.12,XL,0.07*X9,0.003,3500));
      break;
      case'ng':this.osc('sawtooth',160,XX,0.2,XL,0.12*X9,0.003,900),this.osc('sawtooth',120,XX+0.1,0.25,XL,0.12*X9,0.003,700);
      break;
      case'jump':{
        let Xy=Xg.createOscillator(),XO=Xg.createGain();
        Xy.type='triangle',Xy.frequency['setValueAtTime'](300,XX),Xy.frequency['exponentialRampToValueAtTime'](700,XX+0.12),Xy.connect(XO),XO.connect(XL),this.env(XO,XX,0.005,0.12*X9,0.14),Xy.start(XX),Xy.stop(XX+0.2),this.nz(XX,0.08,XL,0.05*X9,'bandpass',1800);
        break;
      }case'land':this.nz(XX,0.08,XL,0.12*X9,'lowpass',500),this.osc('sine',80,XX,0.08,XL,0.2*X9);
      break;
      case'step':this.nz(XX,0.05,XL,0.06*X9,'bandpass',900+Math.random()*400,2);
      break;
      case'stepm':this.nz(XX,0.06,XL,0.07*X9,'bandpass',2400+Math.random()*600,4),this.osc('triangle',300+Math.random()*80,XX,0.05,XL,0.03*X9);
      break;
      case'dash':this.nz(XX,0.3,XL,0.1*X9,'bandpass',1200,0.7);
      break;
      case'zip':this.osc('square',1500,XX,0.05,XL,0.05*X9,0.001,4000),this.nz(XX+0.03,1.4,XL,0.09*X9,'bandpass',2600,1.5),this.osc('sawtooth',220,XX+0.05,1.3,XL,0.025*X9,0.2,900,2);
      break;
      case'item':[84,88,91,96]['forEach']((Xn,XV)=>this.osc('triangle',L(Xn),XX+XV*0.05,0.15,XL,0.1*X9));
      break;
      case'use':{
        let Xn=Xg.createOscillator(),XV=Xg.createGain();
        Xn.type='sawtooth',Xn.frequency['setValueAtTime'](200,XX),Xn.frequency['exponentialRampToValueAtTime'](1600,XX+0.3);
        let XM=Xg.createBiquadFilter();
        XM.frequency['value']=2500,Xn.connect(XM),XM.connect(XV),XV.connect(XL),this.env(XV,XX,0.01,0.1*X9,0.3),Xn.start(XX),Xn.stop(XX+0.4);
        break;
      }case'tick':this.osc('square',1760,XX,0.03,XL,0.05*X9,0.001,4000);
      break;
      case'task':[67,71,74,79,83]['forEach']((Xm,Xa)=>this.osc('square',L(Xm),XX+Xa*0.07,0.18,XL,0.06*X9,0.003,4000)),this.osc('sine',L(91),XX+0.35,0.5,XL,0.08*X9);
      break;
      case'catch':this.osc('sawtooth',880,XX,0.5,XL,0.15*X9,0.002,2000,4),this.osc('sawtooth',830,XX,0.5,XL,0.15*X9,0.002,2000,4),this.nz(XX,0.4,XL,0.15*X9,'bandpass',3000,1),this.kick(XX,1.2,XL);
      break;
      case'rescue':[60,64,67,72,76,79]['forEach']((Xm,Xa)=>this.osc('triangle',L(Xm),XX+Xa*0.05,0.25,XL,0.09*X9));
      break;
      case'alarm':for(let Xm=0;
      Xm<4;
      Xm++)this.osc('square',988,XX+Xm*0.3,0.13,XL,0.07*X9,0.003,2500),this.osc('square',740,XX+Xm*0.3+0.15,0.13,XL,0.07*X9,0.003,2500);
      break;
      case'mission':[76,79,83,88]['forEach']((Xa,Xf)=>this.osc('sawtooth',L(Xa),XX+Xf*0.09,0.3,XL,0.05*X9,0.003,3000)),this.osc('sine',L(64),XX,1,XL,0.1*X9,0.02);
      break;
      case'empcd':for(let Xa=0;
      Xa<3;
      Xa++)this.osc('square',1900+Xa*160,XX+Xa*0.15,0.055,XL,0.07*X9,0.002,5000);
      break;
      case'count':this.osc('square',880,XX,0.1,XL,0.08*X9,0.002,3000);
      break;
      case'go':this.osc('square',1760,XX,0.4,XL,0.08*X9,0.002,4000),this.osc('square',1320,XX,0.4,XL,0.06*X9,0.002,4000);
      break;
      case'escape':[60,64,67,72,67,72,76,79,84]['forEach']((Xf,XP)=>this.osc('square',L(Xf),XX+XP*0.08,0.2,XL,0.06*X9,0.003,3000));
      break;
      case'coin':this.osc('square',L(88),XX,0.07,XL,0.06*X9,0.002,4000),this.osc('square',L(95),XX+0.07,0.2,XL,0.06*X9,0.002,4000);
      break;
      case'gacha':for(let Xf=0;
      Xf<12;
      Xf++)this.osc('triangle',L(72+Xf*2),XX+Xf*0.06,0.1,XL,0.06*X9);
      break;
      case'rare':[72,76,79,84,88,91,96]['forEach']((XP,Xp)=>{
        this.osc('sawtooth',L(XP),XX+Xp*0.07,0.6,XL,0.04*X9,0.003,5000),this.osc('sine',L(XP+12),XX+Xp*0.07,0.6,XL,0.03*X9);
      });
      break;
      case'stun':this.nz(XX,0.5,XL,0.2*X9,'bandpass',4000,3),this.osc('sawtooth',60,XX,0.5,XL,0.15*X9,0.002,600);
      break;
      case'scan':{
        let XP=Xg.createOscillator(),Xp=Xg.createGain();
        XP.frequency['setValueAtTime'](400,XX),XP.frequency['exponentialRampToValueAtTime'](2400,XX+0.6),XP.connect(Xp),Xp.connect(XL),this.env(Xp,XX,0.02,0.08*X9,0.6),XP.start(XX),XP.stop(XX+0.7);
        break;
      }case'hb':this.osc('sine',52,XX,0.12,XL,0.35*X9,0.004),this.osc('sine',46,XX+0.18,0.14,XL,0.28*X9,0.004);
      break;
      case'bite':this.nz(XX,0.18,XL,0.35*X9,'bandpass',900,1.5),this.nz(XX+0.06,0.12,XL,0.25*X9,'lowpass',500),this.osc('sawtooth',90,XX,0.35,XL,0.2*X9,0.003,400),this.osc('square',1400,XX,0.05,XL,0.05*X9,0.001,3000);
      break;
      case'zombify':{
        this.osc('sawtooth',220,XX,1.1,XL,0.12*X9,0.05,900,3).frequency['exponentialRampToValueAtTime'](70,XX+1.1),this.nz(XX,0.9,XL,0.1*X9,'bandpass',600,2);
        break;
      }case'tpick':[84,88,91]['forEach']((XF,Xi)=>this.osc('sine',L(XF),XX+Xi*0.045,0.18,XL,0.11*X9,0.002)),this.osc('triangle',L(96),XX+0.12,0.25,XL,0.05*X9,0.002);
      break;
      case'suck':{
        this.osc('sawtooth',180,XX,0.32,XL,0.06*X9,0.01,1400,2).frequency['exponentialRampToValueAtTime'](1200,XX+0.3),this.nz(XX,0.3,XL,0.12*X9,'bandpass',1800,1.2),this.osc('sine',L(91),XX+0.28,0.12,XL,0.08*X9,0.002),this.osc('sine',L(96),XX+0.33,0.16,XL,0.07*X9,0.002);
        break;
      }case'tdrop':[79,74,70,67]['forEach']((XF,Xi)=>this.osc('triangle',L(XF),XX+Xi*0.06,0.12,XL,0.08*X9,0.002)),this.nz(XX,0.25,XL,0.12*X9,'highpass',5000);
      break;
    }
  }['listen'](X8,X9,Xg,XX,XL){
    let XB=this.ctx;
    if(!XB)return;
    let Xy=XB.listener,XO=XB.currentTime;
    Xy.positionX?(Xy.positionX['setTargetAtTime'](X8,XO,0.03),Xy.positionY['setTargetAtTime'](X9,XO,0.03),Xy.positionZ['setTargetAtTime'](Xg,XO,0.03),Xy.forwardX['setTargetAtTime'](XX,XO,0.03),Xy.forwardY['setTargetAtTime'](0,XO,0.03),Xy.forwardZ['setTargetAtTime'](XL,XO,0.03),Xy.upX['value']=0,Xy.upY['value']=1,Xy.upZ['value']=0):(Xy.setPosition(X8,X9,Xg),Xy.setOrientation(XX,0,XL,0,1,0)),this.lx=X8,this.lz=Xg,this.ly=X9,this.lfx=XX,this.lfz=XL;
    let Xn=(XV,XM)=>{
      let Xm=Math.hypot(XV.x-X8,(XV.y??X9)-X9,XV.z-Xg),Xa=(Math.abs((XM??X9)-X9)>2.6?0.25:1)*(XV.m??1);
      XV.lp['frequency']['setTargetAtTime'](Math.max(260,Math.max(380,16000*Math.exp(-Xm/11))*Xa),XO,0.1);
    };
    for(let XV of this.ambLp||[])Xn(XV,XV.y);
    for(let XM of this.zl||[])XM.on&&Xn(XM,XM.y);
    this.sb&&this.sbFocus!==void 0&&this.bgmSpace(XO);
  }['bgmSpace'](X8){
    let X9=this.sb,Xg=this.sbFocus;
    this.sbA=(this.sbA||0)+0.012;
    let XX,XL;
    Xg?(XX=Xg[0],XL=Xg[2]):(XX=this.lx+Math.cos(this.sbA)*4,XL=this.lz+Math.sin(this.sbA)*4);
    let XB=X9.p;
    XB.positionX?(XB.positionX['setTargetAtTime'](XX,X8,0.25),XB.positionY['setTargetAtTime'](this.ly+0.5,X8,0.25),XB.positionZ['setTargetAtTime'](XL,X8,0.25)):XB.setPosition(XX,this.ly+0.5,XL);
  }['focus'](X8){
    this.sbFocus=X8||null;
  }['zLoops'](X8){
    let X9=this.ctx;
    if(!X9||!this.hasSe('zbreath'))return;
    this.zl=this.zl||[];
    let Xg=this.buf['zbreath'];
    if(Xg===void 0){
      this.getBuf('zbreath');
      return;
    }if(!Xg)return;
    for(;
    this.zl['length']<2;
    ){
      let XL=X9.createBiquadFilter(),XB=this.panner(0,0,0,2,26),Xy=X9.createGain(),XO=X9.createBufferSource();
      XL.type='lowpass',XO.buffer=Xg,XO.loop=true,Xy.gain['value']=0,XO.connect(Xy),Xy.connect(XL),XL.connect(XB),XB.connect(this.sfxBus),XO.start(0,Math.random()*Xg.duration),this.zl['push']({
        'g':Xy,'lp':XL,'p':XB,'src':XO,'on':false,'x':0,'y':0,'z':0
      });
    }let XX=X9.currentTime;
    this.zl['forEach']((Xn,XV)=>{
      let XM=X8[XV];
      if(Xn.on=!!XM,Xn.g['gain']['setTargetAtTime'](XM?XM[3]:0,XX,0.3),!XM)return;
      Xn.x=XM[0],Xn.y=XM[1],Xn.z=XM[2];
      let Xm=Xn.p;
      Xm.positionX?(Xm.positionX['setTargetAtTime'](XM[0],XX,0.05),Xm.positionY['setTargetAtTime'](XM[1],XX,0.05),Xm.positionZ['setTargetAtTime'](XM[2],XX,0.05)):Xm.setPosition(XM[0],XM[1],XM[2]);
    });
  }['zRoar'](X8=4.2){
    let X9=this.ctx;
    if(!X9||!this.hasSe('zbreath'))return;
    let Xg=this.buf['zbreath'];
    if(!Xg){
      if(Xg!==false){
        let XO=X9.currentTime;
        this.getBuf('zbreath').then(Xn=>{
          Xn&&X9.currentTime-XO<1.5&&this.zRoar(X8);
        });
      }return;
    }let XX=X9.createBufferSource(),XL=X9.createGain(),XB=X9.currentTime,Xy=Math.random()*Math.max(0,Xg.duration-X8-0.5);
    XX.buffer=Xg,XL.gain['setValueAtTime'](0,XB),XL.gain['linearRampToValueAtTime'](1,XB+0.15),XL.gain['setValueAtTime'](1,XB+X8-1.2),XL.gain['linearRampToValueAtTime'](0,XB+X8),XX.connect(XL),XL.connect(this.sfxBus),XX.start(XB,Xy,X8+0.1);
  }['zStop'](){
    for(let X8 of this.zl||[]){
      try{
        X8.src['stop']();
      }catch{
      }X8.p['disconnect']();
    }this.zl=[];
  }['steps'](X8,X9=1,Xg=false){
    let XX=this.ctx,XL=Xg&&this.hasSe('steploop_grass')?'steploop_grass':'steploop';
    if(!XX||!this.hasSe(XL))return false;
    let XB=this.buf[XL];
    if(XB===void 0)return this.getBuf(XL),false;
    if(!XB)return false;
    if(!this.st||this.st['k']!==XL){
      if(this.st){
        let XV=this.st;
        XV.g['gain']['setTargetAtTime'](0,XX.currentTime,0.05),setTimeout(()=>{
          try{
            XV.src['stop']();
          }catch{
          }
        },300);
      }let XO=XX.createBufferSource(),Xn=XX.createGain();
      XO.buffer=XB,XO.loop=true,Xn.gain['value']=0,XO.connect(Xn),Xn.connect(this.sfxBus),XO.start(0,Math.random()*XB.duration),this.st={
        'k':XL,'src':XO,'g':Xn
      };
    }let Xy=XX.currentTime;
    return this.st['g']['gain']['setTargetAtTime'](X8?0.55:0,Xy,X8?0.04:0.06),this.st['src']['playbackRate']['setTargetAtTime'](Math.max(0.6,Math.min(1.5,X9)),Xy,0.1),true;
  }['panner'](X8,X9,Xg,XX=3,XL=40){
    let XB=this.ctx['createPanner']();
    return XB.panningModel=this.hq?'HRTF':'equalpower',XB.distanceModel='inverse',XB.refDistance=XX,XB.maxDistance=XL,XB.rolloffFactor=1.3,XB.positionX?(XB.positionX['value']=X8,XB.positionY['value']=X9,XB.positionZ['value']=Xg):XB.setPosition(X8,X9,Xg),XB;
  }['space'](X8){
    this.sp=X8||null;
  }['at'](X8,X9,Xg,XX,XL=1){
    let XB=this.ctx;
    if(!XB)return;
    let Xy=Math.hypot(X9-(this.lx??X9),(Xg-(this.ly??Xg))*0.6,XX-(this.lz??XX));
    if(Xy>=0||(Xy=0),Xy>34)return;
    let XO=this.panner(X9,Xg,XX,2.5,40);
    XO.panningModel='HRTF',XO.connect(this.sfxBus);
    let Xn=XB.currentTime,XV=XB.createBiquadFilter();
    XV.type='lowpass',XV.Q['value']=0.5;
    let XM=Math.max(900,18000*Math.exp(-Xy/16)),Xm=1,Xa=this.sp;
    Xa&&(Math.abs(Xg-(this.ly??Xg))>2.6?(XM=Math.min(XM,650),Xm*=0.45):Xa.occ&&Xy>1.5&&Xa.occ(X9,Xg,XX)&&(XM=Math.min(XM,1300),Xm*=0.6)),XV.frequency['value']=XM,XV.connect(XO);
    let Xf=null;
    if(this.vb){
      let Xp=this.envW??0.05;
      Xf=XB.createGain(),Xf.gain['value']=Math.min(0.9,Xp*(1.2+Xy/34*2.2)),XV.connect(Xf),Xf.connect(this.vb);
    }let XP=()=>{
      try{
        XV.disconnect(),XO.disconnect(),Xf&&Xf.disconnect();
      }catch{
      }
    };
    {
      let XF=this.fileSe(X8,XV,XL*Xm);
      if(XF)return setTimeout(XP,X8==='zip'?15000:3500),XF;
    }if(XV.disconnect(),XV.connect(XO),this.packLoading||this.pack&&this.pack['se']&&this.pack['se'][X8]){
      XO.disconnect();
      return;
    }if(X8=is[X8]||X8,X8==='hstep')this.nz(Xn,0.07,XO,0.22*XL,'bandpass',1500+Math.random()*300,3),this.osc('triangle',110+Math.random()*20,Xn,0.08,XO,0.25*XL,0.002),this.osc('square',2200,Xn,0.02,XO,0.04*XL,0.001,5000);
    else{
      if(X8==='rstep')this.nz(Xn,0.05,XO,0.08*XL,'bandpass',1000,2);
      else{
        if(X8==='blip'){
          let Xi=60+Math.floor(Math.random()*24);
          [0,4,7,12]['forEach']((XJ,Xw)=>this.osc('square',L(Xi+XJ),Xn+Xw*0.06,0.06,XO,0.05*XL,0.002,3000));
        }else X8==='catch'?(this.osc('sawtooth',880,Xn,0.4,XO,0.15*XL,0.002,2000,4),this.kick(Xn,1,XO)):X8==='task'?[67,71,74,79]['forEach']((XJ,Xw)=>this.osc('square',L(XJ),Xn+Xw*0.07,0.15,XO,0.07*XL,0.003,3000)):X8==='hiss'?this.nz(Xn,0.6,XO,0.12*XL,'highpass',3000):X8==='groan'?(this.osc('sawtooth',70+Math.random()*30,Xn,1,XO,0.12*XL,0.1,500,4).frequency['linearRampToValueAtTime'](55,Xn+1),this.nz(Xn,0.8,XO,0.05*XL,'bandpass',400,3)):X8==='bite'?(this.nz(Xn,0.18,XO,0.3*XL,'bandpass',900,1.5),this.osc('sawtooth',90,Xn,0.3,XO,0.18*XL,0.003,400)):X8==='tpick'?[84,88,91]['forEach']((XJ,Xw)=>this.osc('sine',L(XJ),Xn+Xw*0.045,0.15,XO,0.07*XL,0.002)):X8==='suck'?(this.osc('sawtooth',180,Xn,0.3,XO,0.05*XL,0.01,1400,2).frequency['exponentialRampToValueAtTime'](1100,Xn+0.28),this.nz(Xn,0.3,XO,0.1*XL,'bandpass',1800,1.2)):X8==='dash'&&this.nz(Xn,0.25,XO,0.15*XL,'bandpass',1200,1);
      }
    }setTimeout(()=>XO.disconnect(),1500);
  }['ambient'](X8,X9=''){
    let Xg=this.ctx;
    if(!Xg)return;
    this.bedInit();
    let XX=this.scape=zt[X9]||zt._;
    this.spotT={
    };
    for(let XL of[...XX.out,...XX.in])this.spotT[XL[0]]=XL[1]*(0.25+Math.random()*0.6);
    if(this.ambKey!==X8){
      this.ambKey=X8,this.ambLp=[];
      for(let XB of this.ambEm||[])try{
        XB.stop();
      }catch{
      }this.ambEm=[];
      for(let Xy of X8||[]){
        if(Xy[3]==='wind')continue;
        let XO='amb_'+Xy[3];
        if(this.pack&&this.pack['se']&&this.pack['se'][XO]){
          let Xf=this.panner(Xy[0],Xy[1],Xy[2],Xy[4]||2,30),XP=Xg.createBiquadFilter(),Xp=Xg.createGain();
          XP.type='lowpass',XP.frequency['value']=8000,XP.connect(Xp),Xp.connect(Xf),Xf.connect(this.amb),this.ambLp['push']({
            'x':Xy[0],'y':Xy[1],'z':Xy[2],'lp':XP,'gg':Xp,'out':ms.has(Xy[3]),'m':1,'list':X8
          });
          let XF=Xi=>{
            if(this.ambKey!==X8||!Xi)return;
            let XJ=Xg.createBufferSource(),Xw=Xg.createGain();
            XJ.buffer=Xi,XJ.loop=true,XJ.loopStart=Math.min(0.06,Xi.duration*0.1),XJ.loopEnd=Math.max(0.1,Xi.duration-0.06),Xw.gain['value']=this.pack['vol']&&this.pack['vol'][XO]||1,XJ.connect(Xw),Xw.connect(XP),XJ.start(Xg.currentTime+Math.random()*0.5),this.ambEm['push'](XJ);
          };
          this.buf&&this.buf[XO]?XF(this.buf[XO]):Promise.resolve(this.getBuf(XO)).then(()=>XF(this.buf&&this.buf[XO])).catch(()=>{
          });
          continue;
        }let Xn=['hum','server','fluo','vend']['includes'](Xy[3])?'hum':Xy[3]==='drone'?'drone':null;
        if(!Xn)continue;
        let XV=this.panner(Xy[0],Xy[1],Xy[2],Xy[4]||2,30);
        XV.connect(this.amb);
        let XM=Xg.createOscillator(),Xm=Xg.createGain();
        XM.type=Xn==='hum'?'sawtooth':'triangle',XM.frequency['value']=Xn==='hum'?60:48;
        let Xa=Xg.createBiquadFilter();
        Xa.frequency['value']=Xn==='hum'?300:200,Xm.gain['value']=Xn==='hum'?0.05:0.09,XM.connect(Xa),Xa.connect(Xm),Xm.connect(XV),XM.start(),this.ambEm['push'](XM);
      }
    }
  }['bedInit'](){
    let X8=this.ctx;
    if(!X8||this.bed)return;
    let X9=X8.sampleRate*4,Xg=X8.createBuffer(1,X9,X8.sampleRate),XX=Xg.getChannelData(0);
    for(let XV=0;
    XV<X9;
    XV++)XX[XV]=Math.random()*2-1;
    let XL=X8.createBufferSource();
    XL.buffer=Xg,XL.loop=true;
    let XB=(XM,Xm,Xa,Xf=this.amb)=>{
      let XP=X8.createBiquadFilter(),Xp=X8.createGain();
      return XP.type=XM,XP.frequency['value']=Xm,XP.Q['value']=Xa,Xp.gain['value']=0,XL.connect(XP),XP.connect(Xp),Xp.connect(Xf),{
        'fl':XP,'g':Xp
      };
    },Xy=XB('lowpass',150,0.7),XO=X8.createOscillator(),Xn=X8.createGain();
    XO.frequency['value']=100,Xn.gain['value']=0,XO.connect(Xn),Xn.connect(this.amb),XO.start(),this.bed={
      'wind':XB('bandpass',480,0.55),'hi':XB('bandpass',1800,7),'room':Xy,'tun':XB('lowpass',70,1),'hg':Xn,'gust':1,'gT':0
    },XL.start();
  }['envSet'](X8){
    let X9=this.ctx;
    if(!X9||!this.bed)return;
    this.envE=X8;
    let Xg=X9.currentTime,XX=this.bed,XL=this.scape||zt._,XB=XM=>Math.max(0,Math.min(1,XM)),Xy=X8.dive?'out':X8.under?'tun':X8.cov?X8.open<6.5||X8.ceil<3.4?'room':'hall':'out';
    this.verbTo(Xy);
    let XO=X8.dive?0.02:Xy==='tun'?0.5:Xy==='hall'?0.3+Math.min(0.16,X8.ceil*0.02):Xy==='room'?0.2:0.035+XB(X8.walls/8)*0.12;
    this.envW=XO,this.send['gain']['setTargetAtTime'](XO,Xg,0.5);
    let Xn=XB((X8.y-9)/16),XV=X8.dive?2.4:X8.cov?X8.open>9?0.16:0.06:(0.45+0.55*XB(X8.open/14))*(1+Xn*1.7);
    this.windV=Math.min(1.8,XV*XL.wind),XX.hi['g']['gain']['setTargetAtTime'](X8.dive?0.035:X8.cov?0:0.03*Xn*XL.wind,Xg,0.8),XX.room['g']['gain']['setTargetAtTime'](X8.cov&&!X8.dive?Xy==='room'?0.05:0.035:0,Xg,0.7),XX.hg['gain']['setTargetAtTime'](X8.cov&&XL.hum&&!X8.dive?0.006:0,Xg,0.7),XX.tun['g']['gain']['setTargetAtTime'](Xy==='tun'?0.1:Xy==='hall'?0.025:0,Xg,0.8),this.mufF['frequency']['setTargetAtTime'](20000*Math.pow(650/20000,XB(X8.muf||0)),Xg,0.25);
    for(let XM of this.ambLp||[]){
      let Xm=this.sp&&this.sp['occ']&&Math.hypot(XM.x-(this.lx||0),XM.z-(this.lz||0))>2&&this.sp['occ'](XM.x,XM.y,XM.z);
      XM.m=XM.out?X8.cov?0.16:Xm?0.5:1:!X8.cov&&Xm?0.2:Xm?0.4:1,XM.gg['gain']['setTargetAtTime'](0.3+0.7*XM.m,Xg,0.4);
    }
  }['scapeTick'](X8){
    let X9=this.ctx,Xg=this.bed,XX=this.envE;
    if(!X9||!Xg||!XX||this.seVol<=0)return;
    let XL=X9.currentTime,XB=this.scape||zt._;
    if((Xg.gT-=X8)<=0&&(Xg.gT=1.2+Math.random()*3,Xg.gust=0.55+Math.random()*(Math.random()<0.2?1.1:0.6),Xg.wind['fl']['frequency']['setTargetAtTime'](320+Xg.gust*330,XL,1),Xg.hi['fl']['frequency']['setTargetAtTime'](1400+Xg.gust*600,XL,1)),Xg.wind['g']['gain']['setTargetAtTime'](0.06*(this.windV||0)*Xg.gust,XL,1.1),!XX.dive){
      for(let [Xy,XO,Xn,XV]of XB.out)(this.spotT[Xy]-=X8)>0||(this.spotT[Xy]=XO+Math.random()*(Xn-XO),(!XX.cov||Math.random()<0.5)&&this.spot(Xy,true,XX.cov,XV));
      for(let [XM,Xm,Xa,Xf]of XB.in)XX.cov&&((this.spotT[XM]-=X8)>0||(this.spotT[XM]=Xm+Math.random()*(Xa-Xm),this.spot(XM,false,false,Xf)));
    }
  }['spot'](X8,X9,Xg,XX={
  }){
    let XL=this.ctx,XB=XL.currentTime,Xy=Math.random()*Math.PI*2,XO=X9?8+Math.random()*(XX.r||14):2.5+Math.random()*6,Xn=(this.lx||0)+Math.cos(Xy)*XO,XV=(this.lz||0)+Math.sin(Xy)*XO,XM=(this.ly||0)+(X9?(XX.up??3)+Math.random()*4:Math.random()*1.5-0.5),Xm=this.panner(Xn,XM,XV,6,60),Xa=XL.createBiquadFilter(),Xf=XL.createGain();
    Xa.type='lowpass',Xa.frequency['value']=Xg?700:X9?7000:12000,Xf.gain['value']=Xg?0.45:1,Xf.connect(Xa),Xa.connect(Xm),Xm.connect(this.amb);
    let XP=XL.createGain();
    XP.gain['value']=Math.min(0.8,(this.envW||0.05)*1.6),Xa.connect(XP),XP.connect(this.vb),setTimeout(()=>{
      try{
        Xm.disconnect(),XP.disconnect();
      }catch{
      }
    },8000);
    let Xp=XX.v||1,XF=(XC,XY,XW,XD,Xs,XH=1,Xd=0.4)=>{
      let Xv=XL.createBufferSource(),Xh=XL.createBiquadFilter(),Xk=XL.createGain();
      return Xv.buffer=this.noise,Xv.loop=true,Xh.type=XD,Xh.frequency['value']=Xs,Xh.Q['value']=XH,Xk.gain['setValueAtTime'](0.0001,XC),Xk.gain['linearRampToValueAtTime'](XW,XC+XY*Xd),Xk.gain['linearRampToValueAtTime'](0.0001,XC+XY),Xv.connect(Xh),Xh.connect(Xk),Xk.connect(Xf),Xv.start(XC,Math.random()*0.5),Xv.stop(XC+XY+0.05),Xh;
    },Xi=(XC,XY,XW,XD,Xs,XH,Xd,Xv=0,Xh=1,Xk=0.01)=>{
      let Xc=this.osc(XC,XY,Xs,XH,Xf,Xd,Xk,Xv,Xh);
      return Xc.frequency['setValueAtTime'](XY,Xs),Xc.frequency['linearRampToValueAtTime'](XW,Xs+XH*0.25),Xc.frequency['exponentialRampToValueAtTime'](XD,Xs+XH),Xc;
    },XJ=(XC,XY,XW,XD,Xs)=>{
      let XH=new Float32Array(24);
      for(let Xd=0;
      Xd<24;
      Xd++)XH[Xd]=XY+Math.random()*(XW-XY);
      try{
        XC.frequency['setValueCurveAtTime'](XH,Xs,XD);
      }catch{
      }
    },Xw=Math.random,Xr={
      'bird':'amb_birds','crow':'amb_crow','drip':'amb_drip'
    }[X8];
    if(!(Xr&&this.snip(Xr,Xf,0.8*Xp,X8==='drip'?2.2:3.2)))switch(X8){
      case'bird':{
        let XC=3+Math.floor(Xw()*4),XY=2600+Xw()*1600;
        for(let XW=0;
        XW<XC;
        XW++)Xi('sine',XY,XY*1.5,XY*(0.9+Xw()*0.4),XB+XW*(0.09+Xw()*0.06),0.07,0.05*Xp,0,1,0.004);
        break;
      }case'crow':for(let XD=0,Xs=2+Math.floor(Xw()*2);
      XD<Xs;
      XD++)Xi('sawtooth',560,600,430,XB+XD*0.42,0.3,0.07*Xp,1200,5,0.02),XF(XB+XD*0.42,0.3,0.03*Xp,'bandpass',950,3,0.2);
      break;
      case'gull':for(let XH=0,Xd=2+Math.floor(Xw()*3);
      XH<Xd;
      XH++)Xi('sine',1500,2150,1150,XB+XH*0.34,0.27,0.05*Xp,0,1,0.02),Xi('triangle',3000,4300,2300,XB+XH*0.34,0.27,0.012*Xp,0,1,0.02);
      break;
      case'horn':this.osc('sawtooth',87,XB,2.6,Xf,0.12*Xp,0.3,380),this.osc('sawtooth',130.5,XB,2.6,Xf,0.07*Xp,0.3,420);
      break;
      case'clank':[1230,1870,2710,3390]['forEach'](Xv=>this.osc('sine',Xv*(0.96+Xw()*0.08),XB,0.5+Xw()*0.5,Xf,0.025*Xp,0.001)),this.nz(XB,0.05,Xf,0.08*Xp,'bandpass',2500,2);
      break;
      case'leaf':XF(XB,1.6+Xw(),0.06*Xp,'bandpass',3000+Xw()*1500,0.7);
      break;
      case'cow':Xi('sawtooth',165,190,135,XB,1.6,0.08*Xp,650,2,0.2);
      break;
      case'creakW':{
        let Xv=this.osc('sawtooth',150,XB,0.9+Xw()*0.5,Xf,0.05*Xp,0.08,950,7);
        XJ(Xv,115,210,1,XB);
        break;
      }case'creakM':{
        let Xh=this.osc('triangle',310,XB,1.4,Xf,0.06*Xp,0.2,1400,9);
        XJ(Xh,270,345,1.4,XB),this.osc('sine',62,XB,1.2,Xf,0.05*Xp,0.3);
        break;
      }case'drip':for(let Xk=0,Xc=1+Math.floor(Xw()*2);
      Xk<Xc;
      Xk++)Xi('sine',1100,1400,2600,XB+Xk*0.7,0.06,0.09*Xp,0,1,0.001);
      break;
      case'clatter':for(let Xb=0;
      Xb<6;
      Xb++)this.nz(XB+Xw()*0.6,0.04+Xw()*0.05,Xf,0.06*Xp,'bandpass',1800+Xw()*2500,2);
      break;
      case'school':[76,72,74,67]['forEach']((XG,Xx)=>{
        this.osc('sine',L(XG),XB+Xx*0.75,1.3,Xf,0.05*Xp,0.005),this.osc('triangle',L(XG+12),XB+Xx*0.75,0.6,Xf,0.008*Xp,0.005);
      });
      break;
      case'tbell':[[98,0.12],[245,0.04],[392,0.025],[622,0.012]]['forEach'](([XG,Xx])=>this.osc('sine',XG,XB,5.5,Xf,Xx*Xp,0.004));
      break;
      case'steps':for(let XG=0;
      XG<5;
      XG++)this.nz(XB+XG*0.42+Xw()*0.04,0.05,Xf,0.07*Xp,'bandpass',900+Xw()*200,2);
      break;
      case'sand':XF(XB,2.4+Xw(),0.05*Xp,'highpass',4200,0.7);
      break;
      case'rumble':XF(XB,3.5,0.2*Xp,'lowpass',85,1,0.3);
      break;
      case'spark':for(let Xx=0;
      Xx<7;
      Xx++)this.nz(XB+Xw()*0.4,0.015+Xw()*0.02,Xf,0.07*Xp,'highpass',5000);
      break;
      case'car':{
        let XK=XF(XB,3,0.1*Xp,'bandpass',420,0.8,0.5);
        XK.frequency['setValueAtTime'](520,XB),XK.frequency['linearRampToValueAtTime'](360,XB+3);
        break;
      }case'horn2':this.osc('square',415,XB,0.32,Xf,0.025*Xp,0.01,1500),this.osc('square',523,XB,0.32,Xf,0.02*Xp,0.01,1500);
      break;
      case'siren':{
        let XN=this.osc('sine',660,XB,4.2,Xf,0.03*Xp,0.6,2200);
        for(let XQ=0;
        XQ<8;
        XQ++)XN.frequency['setValueAtTime'](XQ%2?880:660,XB+XQ*0.52);
        break;
      }case'train':XF(XB,6,0.12*Xp,'lowpass',260,1,0.45);
      for(let XI=0;
      XI<10;
      XI++)this.nz(XB+0.7+XI*0.46+XI%2*0.12,0.04,Xf,0.05*Xp,'bandpass',1700,2);
      break;
      case'twinkle':{
        let Xl=[84,86,88,91,93,96];
        for(let Xq=0;
        Xq<5;
        Xq++)this.osc('sine',L(Xl[Math.floor(Xw()*Xl.length)]),XB+Xq*0.09,0.35,Xf,0.03*Xp,0.003);
        break;
      }case'bubble':for(let Xz=0;
      Xz<3;
      Xz++)Xi('sine',300,500,950,XB+Xz*0.16+Xw()*0.05,0.08,0.06*Xp,0,1,0.003);
      break;
      case'chimeA':[67,71,74,79]['forEach']((XU,Xu)=>this.osc('triangle',L(XU),XB+Xu*0.38,0.7,Xf,0.04*Xp,0.004));
      break;
      case'digi':for(let XU=0,Xu=3+Math.floor(Xw()*3);
      XU<Xu;
      XU++)this.osc('square',1500+Xw()*2200,XB+Xw()*0.5,0.03,Xf,0.02*Xp,0.001,4500);
      break;
    }
  }['snip'](X8,X9,Xg,XX){
    let XL=this.buf&&this.buf[X8];
    if(!XL)return this.hasSe(X8)&&this.buf[X8]===void 0&&this.getBuf(X8),false;
    let XB=this.ctx,Xy=XB.createBufferSource(),XO=XB.createGain(),Xn=XB.currentTime,XV=Math.min(XX,XL.duration),XM=Math.random()*Math.max(0,XL.duration-XV);
    return Xy.buffer=XL,XO.gain['setValueAtTime'](0,Xn),XO.gain['linearRampToValueAtTime'](Xg*(this.pack['vol']&&this.pack['vol'][X8]||1),Xn+0.3),XO.gain['setValueAtTime'](Xg*(this.pack['vol']&&this.pack['vol'][X8]||1),Xn+Math.max(0.35,XV-0.5)),XO.gain['linearRampToValueAtTime'](0,Xn+XV),Xy.connect(XO),XO.connect(X9),Xy.start(Xn,XM,XV+0.05),true;
  }['ambVol'](X8){
    if(!this.ctx)return;
    let X9=this.ctx['currentTime'];
    this.amb['gain']['setTargetAtTime'](X8?this.seVol*0.8:0,X9,0.3),X8||(this.envE=null,this.mufF['frequency']['setTargetAtTime'](20000,X9,0.2),this.send['gain']['setTargetAtTime'](0.05,X9,0.3),this.verbTo('room'));
  }['vo'](X8,X9){
    if(!this.voice||!this.ctx)return;
    let Xg=this.vbuf&&this.vbuf[X8];
    if(Xg){
      if(this.voSrc)try{
        this.voSrc['stop']();
      }catch{
      }let XX=this.voSrc=this.ctx['createBufferSource']();
      XX.buffer=Xg,XX.connect(this.vox),XX.start(),this.duck(Xg.duration);
      return;
    }X9&&this.say(X9);
  }['duck'](X8){
    let X9=this.mus['gain'],Xg=this.ctx['currentTime'],XX=this.bgmVol*0.55;
    X9.cancelScheduledValues(Xg),X9.setTargetAtTime(XX*0.45,Xg,0.08),X9.setTargetAtTime(XX,Xg+X8,0.4);
  }['say'](X8){
    if(!(!this.voice||!window.speechSynthesis))try{
      speechSynthesis.cancel();
      let X9=new SpeechSynthesisUtterance(X8);
      X9.lang='ja-JP',X9.rate=1.1,X9.pitch=0.9,X9.volume=this.seVol,speechSynthesis.speak(X9);
    }catch{
    }
  }
},bs=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],gs=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],as={
  'home':{
    'bpm':102,'fn'(X8,X9,Xg,XX){
      let XL=Math.floor(X9/16)%4,XB=X9%16,Xy=gs[XL],XO=X8.mus;
      if(XB===0){
        for(let XV of Xy)X8.osc('sawtooth',L(XV),Xg,XX*15,XO,0.025,0.4,900),X8.osc('sawtooth',L(XV)*1.004,Xg,XX*15,XO,0.02,0.4,900);
      }XB%4===0&&X8.kick(Xg,0.55),(XB===4||XB===12)&&X8.nz(Xg,0.12,XO,0.1,'bandpass',1800,0.8),XB%2===1&&X8.nz(Xg,0.03,XO,0.035,'highpass',8000),(XB%4===0||XB===6||XB===14)&&X8.osc('triangle',L(Xy[0]-12),Xg,XX*1.6,XO,0.22,0.005,600);
      let Xn=[0,2,1,3,2,1,0,2][(XB>>1)%8];
      if(XB%2===0&&(X9*7+XB)%5!==0){
        let XM=X8.osc('square',L(Xy[Xn]+12),Xg,XX*0.9,X8.dly,0.035,0.003,2400);
        X8.osc('square',L(Xy[Xn]+12),Xg,XX*0.9,XO,0.04,0.003,2400);
      }
    }
  },'game':{
    'bpm':128,'fn'(X8,X9,Xg,XX,XL){
      let XB=Math.floor(X9/16)%4,Xy=X9%16,XO=bs[XB],Xn=X8.mus;
      if(Xy===0){
        for(let XV of XO)X8.osc('sawtooth',L(XV),Xg,XX*15,Xn,0.018+XL*0.01,0.2,700+XL*1200);
      }if(X8.osc('sawtooth',L(XO[0]-24+(Xy%4===2?12:0)),Xg,XX*0.8,Xn,0.14,0.004,300+XL*900,5),Xy%4===0&&X8.kick(Xg,0.8),(Xy===4||Xy===12)&&XL>0.15&&X8.nz(Xg,0.15,Xn,0.14,'bandpass',2000,0.8),(Xy%2===1||XL>0.6)&&X8.nz(Xg,0.03,Xn,0.03+XL*0.03,'highpass',8000),XL>0.35){
        let XM=XO[[0,1,2,1,2,0,1,2][Xy%8]]+12+(Xy>7?12:0);
        X8.osc('square',L(XM),Xg,XX*0.7,X8.dly,0.025,0.002,3000),X8.osc('square',L(XM),Xg,XX*0.7,Xn,0.03*XL,0.002,3000);
      }XL>0.8&&Xy%8===0&&X8.osc('sawtooth',L(XO[0]+24),Xg,XX*6,Xn,0.03,0.05,2500);
    }
  },'infect':{
    'bpm':84,'fn'(X8,X9,Xg,XX,XL){
      let XB=Math.floor(X9/16)%4,Xy=X9%16,XO=X8.mus,Xn=[45,44,45,41][XB];
      Xy===0&&(X8.osc('sawtooth',L(Xn-12),Xg,XX*15.5,XO,0.05+XL*0.03,0.8,260+XL*400,3),X8.osc('sawtooth',L(Xn-11.9),Xg,XX*15.5,XO,0.03,0.8,300)),(Xy===0||Xy===3||XL>0.5&&(Xy===8||Xy===11))&&X8.kick(Xg,0.6+XL*0.3),Xy%8===6&&X8.osc('sine',L(Xn+24+(XB%2?1:6)),Xg,XX*5,X8.dly,0.03,0.01),Xy%4===2&&XL>0.3&&X8.nz(Xg,0.06,XO,0.03+XL*0.03,'bandpass',3000,2),XL>0.6&&Xy%2===0&&X8.osc('square',L(Xn+12+[0,1,0,3][Xy/2%4]),Xg,XX*0.4,XO,0.02*XL,0.002,1600);
    }
  },'treasure':{
    'bpm':116,'fn'(X8,X9,Xg,XX,XL){
      let XB=Math.floor(X9/16)%4,Xy=X9%16,XO=X8.mus,Xn=[[50,57,62],[48,55,60],[46,53,58],[48,55,60]][XB],XV=[62,64,67,69,72,74,76,79];
      if(Xy===0){
        for(let XM of Xn)X8.osc('triangle',L(XM),Xg,XX*15,XO,0.03,0.05,1800);
      }if(X8.osc('triangle',L(Xn[0]-12+(Xy%4===2?7:0)),Xg,XX*0.7,XO,0.11,0.004,900),Xy%4===0&&X8.kick(Xg,0.55),(Xy===4||Xy===12)&&X8.nz(Xg,0.1,XO,0.07,'bandpass',2400,1),Xy%2===0&&X8.nz(Xg,0.02,XO,0.025,'highpass',9000),[0,3,6,8,10,13]['includes'](Xy)){
        let Xm=XV[(Xy*3+XB*2)%XV.length];
        X8.osc('square',L(Xm),Xg,XX*0.9,X8.dly,0.02,0.002,2600),X8.osc('square',L(Xm),Xg,XX*0.9,XO,0.025+XL*0.01,0.002,2600);
      }
    }
  },'win':{
    'bpm':140,'len':32,'fn'(X8,X9,Xg,XX){
      let XL=[72,76,79,84,79,84,88,91][X9%8];
      if(X9<16&&X8.osc('square',L(XL),Xg,XX*1.5,X8.mus,0.07,0.003,4000),X9%4===0&&X9<20&&X8.kick(Xg,0.6),X9===16){
        for(let XB of[72,76,79,84])X8.osc('sawtooth',L(XB),Xg,1.6,X8.mus,0.04,0.02,3000);
      }
    }
  },'lose':{
    'bpm':90,'len':16,'fn'(X8,X9,Xg,XX){
      let XL=[64,62,60,59,57,55,53,52][X9%8];
      if(X9<8&&X8.osc('triangle',L(XL),Xg,XX*1.8,X8.mus,0.1,0.01),X9===8){
        for(let XB of[45,52,57])X8.osc('sawtooth',L(XB),Xg,2,X8.mus,0.04,0.05,800);
      }
    }
  }
},Bt=class{
  constructor(X8){
    this.el=X8,this.keys={
    },this.mx=0,this.mz=0,this.look=[0,0],this.btn={
    },this.pressed={
    },this.sens=1,this.inv=false,this.stick=null,this.lookId=null,this.enabled=false,this.touch=matchMedia('(pointer: coarse)').matches,addEventListener('keydown',Xy=>{
      if(Xy.target['tagName']==='INPUT')return;
      let XO=g3(Xy.code);
      XO&&(this.keys[XO]||(this.pressed[XO]=true),this.keys[XO]=true,this.enabled&&(['Space','ArrowUp','ArrowDown','Enter','Tab']['includes'](XO)||Xy.code==='Space')&&Xy.preventDefault());
    }),addEventListener('keyup',Xy=>{
      let XO=g3(Xy.code);
      XO&&(this.keys[XO]=false);
    }),addEventListener('blur',()=>{
      this.keys={
      },this.btn={
      };
    });
    let X9=Xy=>{
      if(!this.enabled)return;
      if(Xy.pointerType==='mouse'){
        Xy.button===0&&(document.pointerLockElement&&g3('Mouse0')==='Mouse0'&&(this.pressed['Mouse0']=true),this.drag={
          'x':Xy.clientX,'y':Xy.clientY
        },this.lockReq());
        return;
      }this.touch=true,Xy.isPrimary&&(this.stick&&(this.stick=null,this.onStick&&this.onStick(null)),this.lookId=null);
      let XO=ga();
      Xy.clientX<XO*0.42&&!this.stick?(this.stick={
        'id':Xy.pointerId,'x':Xy.clientX,'y':Xy.clientY,'cx':Xy.clientX,'cy':Xy.clientY
      },this.onStick&&this.onStick(this.stick)):this.lookId===null&&(this.lookId=Xy.pointerId,this.lp={
        'x':Xy.clientX,'y':Xy.clientY
      });
      try{
        X8.setPointerCapture(Xy.pointerId);
      }catch{
      }
    },Xg=Xy=>{
      if(this.enabled){
        if(Xy.pointerType==='mouse'){
          document.pointerLockElement===X8||this.freeLook&&!this.drag?(this.look[0]+=Xy.movementX||0,this.look[1]+=Xy.movementY||0):this.drag&&(this.look[0]+=Xy.clientX-this.drag['x'],this.look[1]+=Xy.clientY-this.drag['y'],this.drag={
            'x':Xy.clientX,'y':Xy.clientY
          });
          return;
        }this.stick&&Xy.pointerId===this.stick['id']?(this.stick['cx']=Xy.clientX,this.stick['cy']=Xy.clientY,this.onStick&&this.onStick(this.stick)):Xy.pointerId===this.lookId&&(this.look[0]+=(Xy.clientX-this.lp['x'])*1.4,this.look[1]+=(Xy.clientY-this.lp['y'])*1.4,this.lp={
          'x':Xy.clientX,'y':Xy.clientY
        });
      }
    },XX=Xy=>{
      if(Xy.pointerType==='mouse'){
        this.drag=null;
        return;
      }this.stick&&Xy.pointerId===this.stick['id']&&(this.stick=null,this.onStick&&this.onStick(null)),Xy.pointerId===this.lookId&&(this.lookId=null);
    };
    this.lockReq=()=>{
      if(!(!this.plock||!this.enabled||document.pointerLockElement===X8)&&(this.freeLook=true,!!X8.requestPointerLock))try{
        let Xy=X8.requestPointerLock();
        Xy&&Xy.catch&&Xy.catch(()=>{
        });
      }catch{
      }
    },X8.addEventListener('mousedown',Xy=>{
      Xy.button===0&&this.lockReq();
    }),X8.addEventListener('click',()=>this.lockReq()),document.addEventListener('pointerlockchange',()=>{
      document.pointerLockElement!==X8&&this.wasLocked&&(this.freeLook=false),this.wasLocked=document.pointerLockElement===X8;
    }),addEventListener('keydown',Xy=>{
      Xy.code==='Escape'&&(this.freeLook=false);
    }),addEventListener('blur',()=>{
      this.freeLook=false;
    });
    let XL=(Xy,XO)=>{
      let Xn=g3(Xy);
      return!Xn||Xn===Xy?false:(XO?(this.keys[Xn]||(this.pressed[Xn]=true),this.keys[Xn]=true):this.keys[Xn]=false,true);
    };
    X8.addEventListener('mousedown',Xy=>{
      this.enabled&&XL('Mouse'+Xy.button,true)&&Xy.button!==0&&Xy.preventDefault();
    }),addEventListener('mouseup',Xy=>{
      this.enabled&&XL('Mouse'+Xy.button,false),this.enabled&&(Xy.button===3||Xy.button===4)&&g3('Mouse'+Xy.button)!=='Mouse'+Xy.button&&Xy.preventDefault();
    }),X8.addEventListener('contextmenu',Xy=>{
      this.enabled&&Xy.preventDefault();
    }),X8.addEventListener('wheel',Xy=>{
      if(!this.enabled)return;
      let XO=Xy.deltaY<0?'WheelUp':'WheelDown';
      XL(XO,true)&&(Xy.preventDefault(),setTimeout(()=>XL(XO,false),80));
    },{
      'passive':false
    }),X8.addEventListener('pointerdown',X9),addEventListener('pointermove',Xg),addEventListener('pointerup',XX),addEventListener('pointercancel',XX),X8.addEventListener('lostpointercapture',XX);
    let XB=Xy=>{
      (!Xy.touches||Xy.touches['length']===0)&&this.resetTouch();
    };
    addEventListener('touchend',XB,{
      'passive':true
    }),addEventListener('touchcancel',XB,{
      'passive':true
    });
    for(let Xy of['fullscreenchange','webkitfullscreenchange','visibilitychange'])document.addEventListener(Xy,()=>this.resetTouch());
    addEventListener('orientationchange',()=>this.resetTouch()),addEventListener('blur',()=>this.resetTouch());
    for(let XO of['gesturestart','gesturechange'])document.addEventListener(XO,Xn=>Xn.preventDefault(),{
      'passive':false
    });
  }['resetTouch'](){
    this.stick&&(this.stick=null,this.onStick&&this.onStick(null)),this.lookId=null;
    for(let X8 in this.btn)this.btn[X8]=false;
    for(let X9 of this.btnNodes||[])X9.classList['remove']('on');
  }['bindBtn'](X8,X9){
    (this.btnNodes||(this.btnNodes=[])).push(X8);
    let Xg=XL=>{
      XL.preventDefault(),XL.stopPropagation();
      try{
        X8.setPointerCapture(XL.pointerId);
      }catch{
      }this.btn[X9]||(this.pressed['B_'+X9]=true),this.btn[X9]=true,X8.classList['add']('on');
    },XX=XL=>{
      this.btn[X9]=false,X8.classList['remove']('on');
    };
    X8.addEventListener('pointerdown',Xg),X8.addEventListener('pointerup',XX),X8.addEventListener('lostpointercapture',XX),X8.addEventListener('pointerleave',XX),X8.addEventListener('pointercancel',XX);
  }['update'](){
    let X8=0,X9=0,Xg=this.keys;
    if((Xg.KeyW||Xg.ArrowUp)&&(X9+=1),(Xg.KeyS||Xg.ArrowDown)&&(X9-=1),(Xg.KeyA||Xg.ArrowLeft)&&(X8-=1),(Xg.KeyD||Xg.ArrowRight)&&(X8+=1),this.stick){
      let XL=this.stick['cx']-this.stick['x'],XB=this.stick['cy']-this.stick['y'],Xy=Math.hypot(XL,XB),XO=55*(this.stickK||1);
      if(Xy>6){
        let Xn=Math.min(1,Xy/XO);
        X8=XL/Xy*Xn,X9=-XB/Xy*Xn;
      }
    }let XX=Math.hypot(X8,X9);
    XX>1&&(X8/=XX,X9/=XX),this.mx=X8,this.mz=X9;
  }['take'](X8){
    let X9=this.pressed[X8];
    return this.pressed[X8]=false,!!X9;
  }['any'](...X8){
    let X9=false;
    for(let Xg of X8)this.take(Xg)&&(X9=true);
    return X9;
  }['held'](...X8){
    return X8.some(X9=>X9.startsWith('B_')?this.btn[X9.slice(2)]:this.keys[X9]);
  }['lookDelta'](){
    let X8=[this.look[0]*this.sens,this.look[1]*this.sens*(this.inv?-1:1)];
    return this.look[0]=this.look[1]=0,X8;
  }['clear'](){
    this.pressed={
    },this.look=[0,0];
  }
},hs=X8=>String(X8).replace(/[&<>"]/g,X9=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'
}[X9]));
function Ut(X8,X9){
  let Xg=document.getElementById('lobL');
  if(!!!(X9&&X8.state==='game'&&!X9.over&&X9.map&&X9.map['lobby']&&!(X9.player&&X9.player['diveIn']))){
    Xg&&Xg.style['display']!=='none'&&(Xg.style['display']='none');
    return;
  }Xg||(Xg=document.createElement('div'),Xg.id='lobL',(document.getElementById('hud')||document.body).prepend(Xg)),Xg.style['display']='';
  let XX=X9.map['labels']||[];
  (Xg._m!==X9.map||Xg.childElementCount!==XX.length)&&(Xg._m=X9.map,Xg.innerHTML=XX.map(Xa=>'<div class=\"ll ll-'+Xa.k+'\" style=\"--c:'+Xa.c+'\">'+hs(Xa.t)+'</div>').join(''));
  let XL=X8.ui,XB=X9.o&&X9.o['room']&&XL.lb,Xy=null;
  if(XB){
    let Xa=XL.lbRule();
    Xy={
      'rule':Xa,'c':XB.kind==='cpu'?{
      }:XL.voteCount(),'mine':XB.kind==='cpu'?XL.curMap(Xa,true):XB.vote
    };
  }let XO=X8.gfx,Xn=XO.VP,XV=XO.cam,XM=ga(),Xm=gf();
  for(let Xf=0;
  Xf<XX.length;
  Xf++){
    let XP=XX[Xf],Xp=Xg.children[Xf],XF=Math.hypot(XP.x-XV[0],XP.y-XV[1],XP.z-XV[2]),Xi=Xn[0]*XP.x+Xn[4]*XP.y+Xn[8]*XP.z+Xn[12],XJ=Xn[1]*XP.x+Xn[5]*XP.y+Xn[9]*XP.z+Xn[13],Xw=Xn[3]*XP.x+Xn[7]*XP.y+Xn[11]*XP.z+Xn[15];
    if(XP.door){
      let XD=XP.door,Xs=!!(Xy&&XD.r!==Xy.rule),XH=Xy&&!Xs&&Xy.c[XD.m]||0,Xd=Xy&&!Xs&&Xy.mine===XD.m,Xv=''+(Xd?'★ ':'')+hs(XP.t)+(XH?'<i class=\"lv\">'+XH+'票</i>':'');
      Xp._t!==Xv&&(Xp._t=Xv,Xp.innerHTML=Xv),Xp.classList['toggle']('ldoff',Xs),Xp.classList['toggle']('ldme',!!Xd);
    }if(Xw<0.2||XF>XP.far){
      Xp.style['display']!=='none'&&(Xp.style['display']='none');
      continue;
    }let Xr=(Xi/Xw*0.5+0.5)*XM,XC=(1-(XJ/Xw*0.5+0.5))*Xm;
    if(Xr<-200||Xr>XM+200||XC<-100||XC>Xm+100){
      Xp.style['display']='none';
      continue;
    }let XY=Math.max(0.55,Math.min(1.25,(XP.k==='sec'?22:XP.k==='door'?9:6)/XF)),XW=Math.min(1,(XP.far-XF)/4);
    Xp.style['display']='',Xp.style['transform']='translate3d('+Xr.toFixed(1)+'px,'+XC.toFixed(1)+'px,0) translate(-50%,-50%) scale('+XY.toFixed(3)+')',Xp.style['opacity']=XW.toFixed(2);
  }
}var z=X8=>document.querySelector(X8),Et=[1,0.62],Y={
  'low':{
    'scale':0.7,'shadow':1024,'pcf':false,'spec':false,'fps':30
  },'mid':{
    'scale':1.35,'shadow':2048,'pcf':true,'spec':false,'fps':60
  },'high':{
    'scale':2,'shadow':2048,'pcf':true,'spec':true,'fps':60
  }
};
gP();
var $t=X8=>{
  let X9=2166136261;
  for(let Xg=0;
  Xg<X8.length;
  Xg++)X9^=X8.charCodeAt(Xg),X9=Math.imul(X9,16777619);
  return(X9>>>0)/4294967296;
},rs=Object.keys(g8).slice(0,10),ys=(X8,X9)=>$t(X8.id+X9)<0.6&&!(g8[X9]||{
}).sp?X9:rs[Math.floor($t(X8.id+'x'+X9)*rs.length)],ht=class ht{
  constructor(X8){
    let X9=X8.gfx;
    this.app=X8;
    let Xg=new gZ(16384),XX=new gZ(4096);
    XX.hex(1920196),XX.plane(-40,-40,40,30,0,4),XX.hex(1523630),XX.box(0,9,-11.1,90,18,0.2,'bk'),go(XX,[[0,3,2,0.6,0.7,0.9,10],[0,6,-6,0.3,0.6,1,14]],null),this.hexMesh=X9.upload(XX),Xg.hex(16777215),Xg.cyl(0,0,0,1.45,1.4,0.18,28,2),Xg.hex(14164026),Xg.cyl(0,0.18,0,1.32,1.3,0.08,28,2),Xg.hex(1989336),Xg.cyl(0,0.26,0,1.05,1.05,0.03,28,2),Xg.hex(1710628);
    for(let Xy=0;
    Xy<12;
    Xy++){
      let XO=Xy/12*Math.PI*2;
      Xg.box(Math.cos(XO)*1.18,0.265,Math.sin(XO)*1.18,0.07,0.02,0.07);
    }go(Xg,[[0,3,2,0.6,0.7,0.9,8]],null),this.stage=X9.upload(Xg);
    let XL=new gZ(4096),XB=Math.random;
    this.cubes=[];
    for(let Xn=1;
    Xn<12;
    Xn++){
      XL.bone=Xn;
      let XV=0.4+XB()*0.9,XM=(XB()-0.5)*22,Xm=1+XB()*5,Xa=-3-XB()*6.5;
      XL.hex(6272255,30),XL.box(0,0,0,XV,XV,XV),this.cubes['push']({
        'x':XM,'y':Xm,'z':Xa,'s':XV,'r':XB()*6,'sp':0.2+XB()*0.5
      });
    }this.cubeMesh=X9.upload(XL),this.cubeBones=new Float32Array(256),this.cubeBones['set'](gq(),0),this.shadow=X9.bakeShadow([this.stage],gR.sun,[0,0,0],6,512),this.glow=X9.makeGlow([[3,3,-6,0.6,0.85,1,2.5],[-4,4,-8,0.6,0.85,1,3],[6,5.5,-12,0.6,0.85,1,4],[-7,2,-10,0.6,0.85,1,3]]),this.M=gq(),this.t=0,this.setChar();
  }['setChar'](X8=null){
    let X9=this.app['gfx'],Xg=X8?X8.char:gD.char,XX=X8?X8.pet:gD.pet;
    this.actor=new gB(X9,Xg,(X8?X8.skin:gD.skin)[Xg],gb(X8?X8.acc:gD.acc)),this.actor['y']=0.29,this.actor['yaw']=0.25,this.pet=XX&&XX!=='none'?gg(X9,XX):null;
  }['emote'](X8){
    this.actor['anim']=X8,this.emoteT=2.4;
  }['emoteBy'](X8,X9,Xg,XX=false){
    let XL=g8[X9];
    if(!XL)return;
    let XB=null,Xy=null;
    if(X8==='me'?(XB=this.actor,this.emoteT=gF(X9)):X8[0]==='L'?(Xy=this.lob&&this.lob[+X8.slice(1)],XB=Xy&&Xy.actor):(Xy=this.party&&this.party['find'](Xn=>Xn.uid===X8),XB=Xy&&Xy.actor),!XB)return;
    XB.anim=XL.a,XB.emA=null,Xy&&(Xy.emT=gF(X9)),X2[X9]&&XB.setExpr&&XB.setExpr(X2[X9],XL.ride||gF(X9)>6?Math.min(2.6,gF(X9)):gF(X9)),gY(X8,X9,Xg);
    let XO=this.net&&this.net['room'];
    !XX&&XO&&X8[0]==='L'&&this.ui['lb']&&(XO.bots||[]).forEach((Xn,XV)=>{
      let XM=y(Xn.id),Xm=XO.roster['length']+XV;
      XM&&Xm<8&&'L'+Xm!==X8&&O(XM,X8+Math.floor(Date.now()/4000))&&setTimeout(()=>{
        this.ui['lb']&&this.emoteBy('L'+Xm,ys(XM,X9),XM.name,true);
      },900+$t(XM.id+X8)*1800);
    });
  }['setParty'](X8){
    let X9=this.app['gfx'],Xg=this.party||[];
    if(!this.pstage){
      let XX=new gZ(4096);
      XX.hex(15332095),XX.cyl(0,0,0,0.66,0.62,0.12,24,2),XX.hex(1522319),XX.cyl(0,0.12,0,0.58,0.58,0.04,24,2),XX.hex(16732080,160),XX.cyl(0,0.16,0,0.53,0.53,0.012,24,2),XX.hex(1522319),XX.cyl(0,0.17,0,0.46,0.46,0.01,24,2),go(XX,[[0,3,2,0.6,0.7,0.9,8]],null),this.pstage=X9.upload(XX);
    }this.party=X8.slice(0,3).map((XL,XB)=>{
      let Xy=XL.uid+':'+XL.char+':'+XL.skin+':'+XL.pet+':'+(XL.acc||''),XO=Xg.find(XV=>XV.key===Xy);
      if(XO)return{
        ...XO,'i':XB
      };
      let Xn=new gB(X9,XL.char,XL.skin,XL.acc||'');
      return Xn.anim='wave',{
        'key':Xy,'uid':XL.uid,'actor':Xn,'pet':XL.pet&&XL.pet!=='none'?gg(X9,XL.pet):null,'ph':Math.random()*6,'emT':1.8,'inT':0,'i':XB
      };
    });
  }['lockerStage'](){
    if(this.kstage)return;
    let X8=this.app['gfx'],X9=new gZ(32768);
    X9.hex(727626),X9.plane(-20,-20,20,6,0,2),X9.hex(3137791,70);
    for(let Xg=-20;
    Xg<=20;
    Xg+=1.2)X9.box(Xg,0.005,-7,0.015,0.01,26,'b');
    for(let XX=-20;
    XX<=6;
    XX+=1.2)X9.box(0,0.005,XX,40,0.01,0.015,'b');
    X9.hex(1714794),X9.cyl(0,0,0,1.25,1.2,0.14,40,2),X9.hex(3137791,200),X9.cyl(0,0.14,0,1.2,1.2,0.012,40,0),X9.cyl(0,0.07,0,1.26,1.26,0.02,40,0),X9.hex(925007),X9.cyl(0,0.14,0,1.1,1.1,0.03,40,2),X9.hex(1986504,70),X9.cyl(0,0.17,0,0.62,0.62,0.008,40,2),X9.hex(660544),X9.box(0,3,-6.5,30,6,0.2);
    for(let XL=-6;
    XL<=6;
    XL++)XL&&(X9.hex(XL%2?3137791:16732080,220),X9.box(XL*1.6,2.6,-6.38,0.06,5,0.04),X9.hex(1714794),X9.box(XL*1.6+0.8,3,-6.36,1.3,5.2,0.04));
    X9.hex(3137791,140),X9.box(0,5.2,-6.35,30,0.05,0.05),X9.box(0,0.4,-6.35,30,0.05,0.05),go(X9,[[0,3,2,0.5,0.7,1,8],[-3,2.5,1,1,0.3,0.8,6],[3,2.5,1,0.2,0.9,1,6]],null),this.kstage=X8.upload(X9),this.kshadow=X8.bakeShadow([],gR.sun,[0,0,0],4,512),this.kenv={
      ...gR,'top':[0.01,0.03,0.12],'mid':[0.03,0.08,0.3],'hor':[0.08,0.25,0.6],'sunC':[1.12,1.1,1.06],'skyC':[0.62,0.64,0.7],'gndC':[0.42,0.41,0.43],'fogC':[0.04,0.1,0.3],'fogD':0.006,'clouds':0,'stars':0.5,'em':1.8
    },this.kglow=X8.makeGlow([[-3.2,2.6,-6.2,0.2,0.9,1,3],[3.2,2.6,-6.2,1,0.3,0.75,3]]);
  }['renderLocker'](X8,X9,Xg){
    this.lockerStage();
    let XX=this.app['gfx'],XL=this.kenv,XB=X9/Xg;
    this.t+=X8,XX.time+=X8;
    let Xy=XB<1.5?5.4:4.2,XO=0,Xn=document.getElementById('lkc');
    if(Xn){
      let XF=Xn.getBoundingClientRect();
      XO=-((XF.left+XF.right)/2/ga()*2-1)*Math.tan(0.36)*Xy*XB,this.lkSx=(this.lkSx??XO)+(XO-(this.lkSx??XO))*Math.min(1,X8*6);
    }XX.cam=[this.lkSx||0,1.25,Xy];
    let XV=0.82,XM=0,Xm=XV-XX.cam[1],Xa=-Xy,Xf=Math.hypot(XM,Xm,Xa);
    XX.camF=[XM/Xf,Xm/Xf,Xa/Xf],XX.fov=0.72,XX.begin(XL,X9,Xg,this.kshadow),XX.drawMesh(this.kstage);
    let XP=this.actor,Xp=(this.dragYaw||0)+0.35;
    if(this.emoteT>0?(this.emoteT-=X8,this.emoteT<=0&&(XP.anim='idle')):XP.anim='idle',XP.y=0.17,XP.yaw=Xp,XP.pose(X8),XX.chr=Et,XX.setObj(XX.I,XP.bones,0.28,[0.42,0.43,0.47],1),XX.drawMesh(XP.mesh),XX.chr=null,XP.hv&&gO(XX,XP),this.pet){
      let Xi=Math.cos(Xp)*0.75,XJ=-Math.sin(Xp)*0.75,Xw=this.pet['ground'];
      gU(this.M,Xi,Xw?0.17:1.15+Math.sin(this.t*2.5)*0.08,XJ+0.2,Xp,0,0,1.2),gL(XX,this.M,this.pet,0.5,[0.25,0.35,0.6],1);
    }XX.blobs([[0,0.172,0,0.42,0.5]]),XX.sky(XL),gd(XX,XP,{
      'demo':true
    }),XX.glow(this.kglow,0.6),XX.fov=1.05;
  }static['LP'](X8,X9=8){
    let Xg=X9<8?9.1/(X9-1)*0.85:1.3;
    return[(X8-(X9-1)/2)*Xg,X8%2?-2.1:0.9];
  }['lobbyStage'](X8=8){
    if(this.lst=this.lst||{
    },this.lst[X8]){
      this.lstage=this.lst[X8]['m'],this.lshadow=this.lst[X8]['sh'];
      return;
    }let X9=this.app['gfx'],Xg=new gZ(32768);
    for(let XX=0;
    XX<X8;
    XX++){
      let [XL,XB]=ht.LP(XX,X8);
      Xg.hex(15332095),Xg.cyl(XL,0,XB,0.62,0.6,0.12,24,2),Xg.hex(1522319),Xg.cyl(XL,0.12,XB,0.55,0.55,0.04,24,2),Xg.hex(3137791,140),Xg.cyl(XL,0.16,XB,0.5,0.5,0.01,24,2),Xg.hex(1522319),Xg.cyl(XL,0.17,XB,0.44,0.44,0.01,24,2);
    }if(go(Xg,[[0,4,3,0.6,0.7,0.9,10]],null),this.lstage=X9.upload(Xg),!this.lok){
      let Xy=new gZ(2048);
      Xy.hex(2293658,160),Xy.cyl(0,0.13,0,0.66,0.66,0.035,24,2),this.lok=X9.upload(Xy);
      let XO=new gZ(2048);
      XO.hex(16765503,160),XO.cyl(0,0.13,0,0.66,0.66,0.035,24,2),this.lme=X9.upload(XO);
    }this.lshadow=X9.bakeShadow([this.lstage],gR.sun,[0,0,0],7,512),this.lst[X8]={
      'm':this.lstage,'sh':this.lshadow
    };
  }['setLobby'](X8,X9=8){
    if(!X8){
      this.lob=null;
      return;
    }this.lobN=X9,this.lobbyStage(X9);
    let Xg=this.app['gfx'],XX=this.lob||[];
    this.lob=X8.map((XL,XB)=>{
      if(!XL)return null;
      let Xy=XX[XB],XO=XL.char+':'+XL.skin+':'+XL.pet+':'+(XL.acc||''),Xn=Xy&&Xy.key===XO?Xy:{
        'key':XO,'actor':new gB(Xg,XL.char==='hunter'?'hunter':XL.char,XL.skin,XL.acc||''),'pet':XL.pet&&XL.pet!=='none'?gg(Xg,XL.pet):null,'ph':Math.random()*6
      };
      return Xy&&Xy.key===XO&&(Xn.actor=Xy.actor,Xn.pet=Xy.pet),XL.ok&&!(Xy&&Xy.ok)&&(Xn.actor['anim']='wave',Xn.emT=1.6),Object.assign(Xn,{
        'ok':XL.ok,'me':XL.me,'hc':XL.hc,'uid':XL.uid||'','bot':!!XL.bot
      });
    });
  }['renderLobby'](X8,X9,Xg){
    let XX=this.app['gfx'],XL=gR,XB=X9/Xg;
    this.t+=X8,XX.time+=X8;
    let Xy=XB<1.5?13:XB<1.9?10.6:9.2,XO=XB<1.5?0.6:1.25;
    XX.cam=[XO,4.7,Xy];
    let Xn=XO,XV=1.15,XM=-0.6,Xm=Xn-XX.cam[0],Xa=XV-XX.cam[1],Xf=XM-XX.cam[2],XP=Math.hypot(Xm,Xa,Xf);
    XX.camF=[Xm/XP,Xa/XP,Xf/XP],XX.fov=0.72,XX.begin(XL,X9,Xg,this.lshadow),XX.hexFx(1,this.t,0,-0.6),XX.drawMesh(this.hexMesh),XX.hexFx(0),XX.drawMesh(this.lstage);
    for(let Xr=0;
    Xr<this.cubes['length'];
    Xr++){
      let XC=this.cubes[Xr];
      gU(this.M,XC.x,XC.y+1+Math.sin(this.t*XC.sp+Xr)*0.4,XC.z-1,this.t*XC.sp+XC.r,this.t*XC.sp*0.7,XC.r),this.cubeBones['set'](this.M,(Xr+1)*16);
    }XX.setObj(XX.I,this.cubeBones,0.6,[0.2,0.35,0.6],1),XX.drawMesh(this.cubeMesh);
    let Xp=[],XF=XX.VP,Xi=[],XJ=new Map(),Xw=this.lobN||8;
    for(let XY=0;
    XY<Xw;
    XY++){
      let [XW,XD]=ht.LP(XY,Xw),Xs=this.lob&&this.lob[XY],XH=Xv=>{
        let Xh=XF[0]*XW+XF[4]*Xv+XF[8]*XD+XF[12],Xk=XF[1]*XW+XF[5]*Xv+XF[9]*XD+XF[13],Xc=XF[3]*XW+XF[7]*Xv+XF[11]*XD+XF[15];
        return[(Xh/Xc*0.5+0.5)*ga(),(1-(Xk/Xc*0.5+0.5))*gf()];
      };
      if(Xi.push({
        'top':XH(XY%2?2.05:1.85),'base':XH(0)
      }),!Xs)continue;
      {
        let Xv=XH(XY%2?2.05:1.85);
        XJ.set('L'+XY,[Xv[0],Xv[1]-gf()*0.2]);
      }(Xs.me||Xs.ok)&&(gU(this.M,XW,0,XD,0,0,0),XX.setObj(this.M,XX.bonesId,0.5,[0.2,0.25,0.35],1),XX.drawMesh(Xs.ok?this.lok:this.lme));
      let Xd=Xs.actor;
      Xd.x=XW,Xd.y=0.18,Xd.z=XD,Xd.yaw=Math.atan2(XX.cam[0]-XW,XX.cam[2]-XD)*0.6+Math.sin(this.t*0.5+Xs.ph)*0.1,Xs.emT>0?(Xs.emT-=X8,Xs.emT<=0&&(Xd.anim='idle')):Xd.anim='idle',Xd.pose(X8),XX.chr=Et,XX.setObj(XX.I,Xd.bones,0.5,[0.18,0.22,0.32],1),XX.drawMesh(Xd.mesh),XX.chr=null,Xd.hv&&gO(XX,Xd),Xs.pet&&(gU(this.M,XW+0.55,Xs.pet['ground']?0.18:0.75+Math.sin(this.t*2.5+Xs.ph)*0.07,XD+0.25,-0.3,0,0,0.9),gL(XX,this.M,Xs.pet,0.5,[0.2,0.25,0.35],1,0,this.t+Xs.ph)),Xp.push([XW,0.18,XD,0.4,0.45]);
    }XX.blobs(Xp),XX.sky(XL);
    for(let Xh=0;
    Xh<8;
    Xh++){
      let Xk=this.lob&&this.lob[Xh];
      Xk&&Xk.actor&&gd(XX,Xk.actor);
    }XX.glow(this.glow,0.5),XX.fov=1.05,this.app['ui']['lobbyPos']&&this.app['ui']['lobbyPos'](Xi),gW(XJ);
  }['render'](X8,X9,Xg){
    if(this.view==='locker')return gW(null),this.renderLocker(X8,X9,Xg);
    if(this.lob&&!this.solo)return this.renderLobby(X8,X9,Xg);
    let XX=this.app['gfx'],XL=gR;
    this.t+=X8,XX.time+=X8;
    let XB=X9/Xg<1.5,Xy=this.view==='locker';
    XX.cam=Xy?[0,1.2,XB?4.9:4]:[0,1.25,XB?6.2:5];
    let XO=0,Xn=Xy?0.85:0.95,XV=0,XM=XO-XX.cam[0],Xm=Xn-XX.cam[1],Xa=XV-XX.cam[2],Xf=Math.hypot(XM,Xm,Xa);
    XX.camF=[XM/Xf,Xm/Xf,Xa/Xf],XX.fov=0.72,XX.begin(XL,X9,Xg,this.shadow),XX.hexFx(1,this.t,0,0),XX.drawMesh(this.hexMesh),XX.hexFx(0),XX.drawMesh(this.stage);
    for(let Xw=0;
    Xw<this.cubes['length'];
    Xw++){
      let Xr=this.cubes[Xw];
      gU(this.M,Xr.x,Xr.y+Math.sin(this.t*Xr.sp+Xw)*0.4,Xr.z,this.t*Xr.sp+Xr.r,this.t*Xr.sp*0.7,Xr.r),this.cubeBones['set'](this.M,(Xw+1)*16);
    }XX.setObj(XX.I,this.cubeBones,0.6,[0.2,0.35,0.6],1),XX.drawMesh(this.cubeMesh);
    let XP=this.actor;
    if(this.emoteT>0)this.emoteT-=X8,this.emoteT<=0&&(XP.anim='idle');
    else{
      if(XP.anim='idle',this.autoT=(this.autoT??4)-X8,this.autoT<=0&&!Xy){
        let XC=gJ(),XY=XC.length?XC[Math.floor(Math.random()*XC.length)]:null;
        this.autoT=6+Math.random()*6,XY?(XP.anim=XY.a,XP.emA=null,this.emoteT=Math.min(gF(XY.id),XY.ride?7:9)):this.emote(Math.random()<0.5?'wave':'dance');
      }
    }XP.y=0.29,XP.yaw=Xy?(this.dragYaw||0)+Math.sin(this.t*0.4)*0.05:0.18+Math.sin(this.t*0.4)*0.12,XP.pose(X8),XX.chr=Et,XX.setObj(XX.I,XP.bones,0.5,[0.18,0.22,0.32],1),XX.drawMesh(XP.mesh),XX.chr=null,XP.hv&&gO(XX,XP),this.pet&&(this.pet['ground']?gU(this.M,0.95,0.29,0.35,-0.5+Math.sin(this.t*0.4)*0.15,0,0,1.3):gU(this.M,1.05,1.25+Math.sin(this.t*2.5)*0.08,0.3,-0.4+Math.sin(this.t)*0.2,0,Math.sin(this.t*1.7)*0.1,1.3),gL(XX,this.M,this.pet,0.5,[0.2,0.25,0.35],1));
    let Xp=[[0,0.29,0,0.42,0.45]],XF=XX.VP,Xi=[],XJ=new Map();
    {
      let XW=(XD,Xs,XH)=>{
        let Xd=XF[0]*XD+XF[4]*Xs+XF[8]*XH+XF[12],Xv=XF[1]*XD+XF[5]*Xs+XF[9]*XH+XF[13],Xh=XF[3]*XD+XF[7]*Xs+XF[11]*XH+XF[15];
        return[(Xd/Xh*0.5+0.5)*ga(),(1-(Xv/Xh*0.5+0.5))*gf()];
      };
      XJ.set('me',XW(0,2.05,0));
    }for(let XD=0;
    XD<3;
    XD++){
      let [Xs,XH]=ht.PP[XD],Xd=this.party&&this.party['find'](XG=>XG.i===XD),Xv=XG=>{
        let Xx=XF[0]*Xs+XF[4]*XG+XF[8]*XH+XF[12],XK=XF[1]*Xs+XF[5]*XG+XF[9]*XH+XF[13],XN=XF[3]*Xs+XF[7]*XG+XF[11]*XH+XF[15];
        return[(Xx/XN*0.5+0.5)*ga(),(1-(XK/XN*0.5+0.5))*gf()];
      };
      if(Xi.push({
        'top':Xv(2),'base':Xv(0.15)
      }),!Xd)continue;
      XJ.set(Xd.uid,Xv(2.15)),Xd.inT=Math.min(1,Xd.inT+X8*2.2);
      let Xh=Xd.inT,Xk=1-Math.pow(1-Xh,3),Xc=(1-Xk)*1.4;
      gU(this.M,Xs,0,XH,0,0,0,0.6+Xk*0.4),XX.setObj(this.M,XX.bonesId,0.5,[0.2,0.25,0.35],1),XX.drawMesh(this.pstage);
      let Xb=Xd.actor;
      Xb.x=Xs,Xb.y=0.18+Xc,Xb.z=XH,Xb.yaw=Math.atan2(XX.cam[0]-Xs,XX.cam[2]-XH)*0.5+Math.sin(this.t*0.45+Xd.ph)*0.12,Xd.emT>0?(Xd.emT-=X8,Xd.emT<=0&&(Xb.anim='idle')):(Xb.anim='idle',Math.random()<X8*0.04&&(Xb.anim=Math.random()<0.5?'wave':'dance',Xd.emT=2.2)),Xb.pose(X8),XX.chr=Et,XX.setObj(XX.I,Xb.bones,0.5,[0.18,0.22,0.32],1),XX.drawMesh(Xb.mesh),XX.chr=null,Xb.hv&&gO(XX,Xb),Xd.pet&&(gU(this.M,Xs+0.6,Xd.pet['ground']?0.18+Xc:1+Xc+Math.sin(this.t*2.5+Xd.ph)*0.07,XH+0.25,-0.3,0,0,0.95),gL(XX,this.M,Xd.pet,0.5,[0.2,0.25,0.35],1,0,this.t+Xd.ph)),Xp.push([Xs,0.18,XH,0.4*Xk,0.45]);
    }if(XX.blobs(Xp),XX.sky(XL),gd(XX,XP,{
      'demo':!!Xy
    }),this.party){
      for(let XG of this.party)XG.actor&&gd(XX,XG.actor);
    }XX.glow(this.glow,0.5),XX.fov=1.05,this.app['ui']['partyPos']&&this.app['ui']['partyPos'](Xi),gW(this.view?null:XJ);
  }
};
X6(ht,'PP',[[-1.55,-0.45],[1.55,-0.45],[-2.9,-1.3]]);
var jt=ht,Ht=class{
  constructor(){
    this.cv=z('#cv'),this.snd=new Pt(),this.snd['onBg']=(X8,X9)=>ws(X8,X9),this.input=new Bt(this.cv),this.state='load',this.lowPower=false,this.paused=false,this.fpsS=60,this.frames=0,this.fpsT=0,this.scaleK=1;
    try{
      matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches&&screen.orientation?.['lock']?.('landscape').catch(()=>{
      });
    }catch{
    }
  }async['preloadShots'](){
    let X8=p(),X9=Xn=>{
      let XV=Xn.split('_'),XM=XV[XV.length-1]==='w';
      return!!XV[1]&&XV[1]!=='w'&&!gK.includes(XV[0])?false:X8?XM||!P[Xn+'_w']:!XM;
    },Xg=Xn=>typeof Xn=='string'&&!Xn.startsWith('data:'),XX=[...new Set(Object.values(P).filter(Xg))];
    if(!XX.length)return;
    let XL=[...new Set(Object.keys(P).filter(X9).map(Xn=>P[Xn]).filter(Xg))],XB=XX.filter(Xn=>!XL.includes(Xn)),Xy=null;
    try{
      Xy=await caches.open('ne-assets');
    }catch{
    }if(Xy)try{
      let Xn=new Set(XX.map(XV=>new URL(XV,location.href).pathname));
      for(let XV of await Xy.keys()){
        let XM=new URL(XV.url).pathname;
        XM.startsWith('/img/shot_')&&!Xn.has(XM)&&await Xy.delete(XV);
      }
    }catch{
    }let XO=async Xm=>{
      let Xa=new URL(Xm,location.href).href;
      if(Xy)try{
        if(!await Xy.match(Xa)){
          let XP=await fetch(Xa);
          XP.ok&&await Xy.put(Xa,XP);
        }
      }catch{
      }let Xf=new Image();
      Xf.decoding='async',Xf.src=Xm;
      try{
        await Xf.decode();
      }catch{
      }return Xf;
    };
    this.shotImgs=await Promise.all(XL.map(XO)),((async()=>{
      for(let Xm=0;
      Xm<XB.length;
      Xm+=4){
        let Xa=await Promise.all(XB.slice(Xm,Xm+4).map(XO));
        this.shotImgs['push'](...Xa);
      }
    })());
  }async['boot'](){
    window.__neBoot=1;
    try{
      sessionStorage.removeItem('ne_rl');
    }catch{
    }/[?&]r=\d/['test'](location.search)&&history.replaceState(null,'','/');
    let X8=(Xf,XP)=>{
      z('#lp').style['width']=Xf+'%',z('#lt').textContent=XP;
      let Xp=z('#lpct');
      return Xp&&(Xp.textContent=Xf+'%'),new Promise(XF=>setTimeout(XF,16));
    };
    i.init(),g9(),gh()&&gv(),gc()&&gv(),gD.set['plockV']!==1&&(gD.set['plock']=true,gD.set['plockV']=1,gv());
    let X9=document.fonts&&document.fonts['load']?[['NK',400],['SFUI',400],['KK',400],['KK',700],['KK',900],['AUX',400],['OX',700],['OX',900],['NE',400]]['map'](([Xf,XP])=>document.fonts['load'](XP+' 16px \''+Xf+'\'','あアA1').catch(()=>{
    })):[],Xg=(getComputedStyle(document.documentElement).getPropertyValue('--logo').match(/url\(["']?([^"')]+)/)||[])[1],XX=Xg?new Promise(Xf=>{
      let XP=new Image();
      XP.onload=XP.onerror=Xf,XP.src=Xg,XP.decode&&XP.decode().then(Xf,Xf);
    }):0;
    this.assetsP=Promise.all([...X9,XX]);
    let XL=['空中でもう一度ジャンプすると前転ジャンプ','走りながらスライディングで低いすき間をくぐれる','救出パネルはみんなで長押しすると早く進む','木箱を足場にコンテナの上へ登れる','EMPで近くのハンターを一時停止','ミッション失敗でハンターが増える…'],XB=0,Xy=()=>{
      let Xf=z('#ltip');
      Xf&&(Xf.textContent=XL[XB++%XL.length],Xf.classList['remove']('rw-in'),Xf.offsetWidth,Xf.classList['add']('rw-in'));
    };
    Xy(),this.tipT=setInterval(Xy,1800);
    let XO=this.qual();
    X3(XO!==Y.low),await X8(20,'グラフィック初期化…');
    try{
      this.gfx=new gT(this.cv,{
        'aa':gD.set['q']==='high'||gD.set['q']==='auto'&&gD.set['autoQ']==='high','pcf':XO.pcf,'spec':XO.spec
      });
    }catch(Xf){
      z('#lt').textContent='この端末ではWebGLが使えません: '+Xf.message;
      return;
    }gM(this.gfx);
    let Xn=this.gfx['gl']['getExtension']('WEBGL_debug_renderer_info');
    this.gpu=Xn?this.gfx['gl']['getParameter'](Xn.UNMASKED_RENDERER_WEBGL):'unknown',this.autoQ=this.detectQ(),await X8(55,'キャラクター準備中…'),this.mini=new X5(z('#mini'),this.snd),this.net=new m(this),this.party=new d(this),this.tutorial=new _t(this),this.ui=new u(this),gp&&gi(),this.home=new jt(this),this.game=new g(this),g6(),g5().then(XP=>XP&&this.ui&&this.ui['refresh']&&this.ui['refresh']()),gD.set['vo2']||(gD.set['voice']=true,gD.set['vo2']=1,gv()),this.hud=this.ui,this.applySettings();
    {
      let XP=(Xp,XF)=>{
        z('#lp').style['width']=Xp+'%',z('#lt').textContent=XF;
        let Xi=z('#lpct');
        Xi&&(Xi.textContent=Xp+'%');
      };
      await this.snd['preloadAll']((Xp,XF)=>XP(Math.min(95,60+Math.round(Xp/Math.max(1,XF)*35)),'サウンド読み込み中… '+Xp+'/'+XF)).catch(()=>{
      }),XP(96,'マップ画像読み込み中…'),await Promise.race([this.preloadShots(),new Promise(Xp=>setTimeout(Xp,20000))]);
    }if(await X8(100,'完了！'),await this.bootUpdate())return;
    this.ops=new v(this.net),this.netPending=true;
    try{
      let Xp=this.net['cfg']&&this.net['cfg']['databaseURL'];
      if(Xp){
        let XF=document.createElement('link');
        XF.rel='preconnect',XF.href=new URL(Xp).origin,document.head['appendChild'](XF);
      }
    }catch{
    }let XV=new Promise(Xi=>setTimeout(Xi,60)).then(()=>this.net['init']()).catch(()=>false),XM=this.netWhy=()=>{
      let Xi=this.net;
      if(Xi.online||!Xi.configured||!Xi.configured())return;
      let XJ=Xi.err;
      this.ui['toastHome'](XJ?'オンラインに接続できません（'+(Xi.errStep||'')+': '+String(XJ.code||XJ.message||XJ).slice(0,80)+'）':'オンライン接続に時間がかかっています（'+(Xi.step||'準備中')+'）');
    };
    setTimeout(XM,20000),XV.then(()=>this.netReady()),addEventListener('online',()=>this.netRetry(true));
    try{
      let Xi=navigator.connection;
      Xi&&Xi.addEventListener&&Xi.addEventListener('change',()=>this.netRetry(true));
    }catch{
    }setInterval(()=>this.campTick(),1000),document.addEventListener('visibilitychange',()=>{
      document.hidden||(this.netRetry(true),this.state==='home'&&(g9()&&this.ui['refresh'](),this.ui['lbKick']()),this.dayTimer());
    }),await Promise.race([this.assetsP,new Promise(XJ=>setTimeout(XJ,6000))]),g0(this)&&await Promise.race([t(this),new Promise(XJ=>setTimeout(XJ,30000))]),clearInterval(this.tipT),z('#load').classList['add']('out'),setTimeout(()=>z('#load').classList['add']('hide'),450);
    let Xm=/[?&]upd=/['test'](location.search);
    try{
      Xm=Xm||!!sessionStorage.getItem('ne_upd');
    }catch{
    }this.ui['guides']();
    {
      let XJ=E();
      S.opi&&g0(this)&&(XJ.force||XJ.play&&!Xm)&&await g1(this,XJ.force);
    }this.toTitle(),R(this),this.afterUpdate(),this.checkUpdate(false),setInterval(()=>this.checkUpdate(false),600000),document.addEventListener('visibilitychange',async()=>{
      if(document.hidden){
        this.hiddenAt=Date.now();
        return;
      }let Xw=this.hiddenAt&&Date.now()-this.hiddenAt>30000,Xr=await this.checkUpdate(false);
      Xr&&Xr.newer&&Xw&&(this.state==='home'||this.state==='title')&&!(this.party&&this.party['together'])&&!this.ui['lb']&&!document.querySelector('#modal.show')&&this.applyUpdate();
    }),addEventListener('keydown',Xw=>{
      if(this.state==='game'&&!Xw.repeat&&!/INPUT|TEXTAREA/['test'](Xw.target&&Xw.target['tagName']||'')&&g3(Xw.code)==='KeyH'&&this.ui['uiToggle']){
        this.ui['uiToggle']();
        return;
      }
    }),addEventListener('keydown',Xw=>{
      if(Xw.code==='Escape'){
        if(z('#modal.show'))return this.ui['close']();
        if(z('#setw'))return this.ui['closeSettings']();
        this.state==='game'&&this.pause(!z('#pause'));
      }
    }),document.addEventListener('visibilitychange',()=>{
      this.state==='game'&&(document.hidden?(this.game['mode']==='host'&&this.net['send']({
        't':'resign'
      }),this.pause(true)):this.game['mode']!=='off'&&this.net&&this.net['resume']());
    });
    let Xa=()=>{
      this.snd['init'](),this.state==='home'?this.snd['play']('home'):this.state==='title'&&this.snd['play'](this.titleBgm());
    };
    addEventListener('pointerdown',Xa,{
      'once':true
    }),addEventListener('keydown',Xa,{
      'once':true
    }),this.last=performance.now(),requestAnimationFrame(Xw=>this.loop(Xw));
  }['qual'](){
    let X8=gD.set['q'];
    return X8==='auto'&&(X8=this.autoQ||gD.set['autoQ']||'mid'),Y[X8];
  }['detectQ'](){
    let X8={
      'low':0,'mid':1,'high':2
    },X9=this.baseQ=this.calcQ();
    return gD.set['autoQ']&&gD.set['autoGpu']===this.gpu&&X8[gD.set['autoQ']]<=X8[X9]?gD.set['autoQ']:(gD.set['autoQ']=X9,gD.set['autoGpu']=this.gpu,gv(),X9);
  }['calcQ'](){
    let X8=String(this.gpu||'').toLowerCase(),X9=navigator.deviceMemory||4,Xg=navigator.hardwareConcurrency||4,XX=!!this.input['touch'],XL='mid';
    return/swiftshader|llvmpipe|software|mali-4|mali-t|mali-g(31|51|52|57)\b|adreno \(tm\) (3|4|50|51|52|60|61)\d|powervr|sgx/['test'](X8)||X9<=2||Xg<=2||XX&&X9<=3?XL='low':(!XX&&/nvidia|geforce|radeon|rtx|gtx|apple m\d|iris xe|intel.*arc/['test'](X8)&&Xg>=6||XX&&X9>=8&&/adreno \(tm\) (7[3-9]|8)\d|mali-g7[1-9]\d|immortalis/['test'](X8))&&(XL='high'),XL;
  }['applySettings'](){
    this.loadHiSigns&&setTimeout(()=>this.loadHiSigns(),0);
    let X8=gD.set;
    a(),this.input['stickK']=f(),this.snd['setVol'](X8.bgm,X8.se,X8.vvol??0.9),this.snd['voice']=X8.voice,this.input['sens']=X8.sens,this.input['inv']=X8.inv,this.input['plock']=X8.plock,g2(),g4();
    let X9=this.qual();
    if(this.fpsCap=X8.fps===30||gD.set['q']==='low'?30:60,this.snd['hq']=X9!==Y.low,document.body['classList']['toggle']('lowq',X9===Y.low),this.gfx){
      let Xg=this.gfx;
      Xg.setQuality({
        ...X9,'shadowOn':X8.shadow!==false
      }),this.world&&this.world['shadow']['size']!==X9.shadow&&this.world['rebakeShadow'](Xg,X9.shadow),Xg.far=330;
      {
        let XX={
          'near':[60,35],'mid':[95,55],'far':[1000000000,90]
        }[X8.dist]||[95,55];
        Xg.cullD=XX[0],Xg.lodD=X9===Y.low?Math.min(XX[1],40):XX[1];
      }
    }this.net&&this.net['online']&&this.net['status'](this.state==='game'?'game':'home'),this.scaleK=1;
  }['perfInfo'](){
    return'自動の判定: '+({
      'low':'低','mid':'中','high':'高'
    }[this.autoQ]||'-')+' / GPU: '+this.gpu+' / '+Math.round(this.fpsS)+'fps / 解像度x'+(this.renderScale||1).toFixed(2)+(this.world?' / ポリゴン '+Math.round(this.world['tris']/1000)+'k / 構築 '+Math.round(this.world['buildMs'])+'ms':'');
  }['prebuild'](X8,X9){
    try{
      this.state!=='game'&&gx[X8]&&this.ensureWorld(X8,X9);
    }catch(Xg){
      console.warn('prebuild',Xg);
    }
  }['qName'](){
    return gD.set['q']==='auto'?this.autoQ:gD.set['q'];
  }['loadHiSigns'](){
    this.qName()!=='high'||this._hiP||(this._hiP=import('./js/signdata_hi-NJUKOLGP.js').then(X8=>{
      if(globalThis.SIGN_HI=X8.SIGN_HI,this.state!=='game'&&this.world&&!this.world['hq']){
        let X9=this.world['id'],Xg=this.world['rule'],XX=this.world['xmas'];
        this.world['dispose'](this.gfx),this.world=null,this.ensureWorld(X9,Xg,XX);
      }
    }).catch(X8=>{
      console.warn('hi signs',X8),this._hiP=null;
    }));
  }['titleBgm'](){
    return g0(this)&&this.snd['hasBgm']&&this.snd['hasBgm']('opsong')?'opsong':'title';
  }['jst'](){
    return new Date(Date.now()+9*3600000);
  }['isDec'](){
    return this.jst().getUTCMonth()===11;
  }['treeOn'](){
    let X8=this.jst();
    return X8.getUTCMonth()===11&&X8.getUTCDate()>=15;
  }['snowRoll'](X8){
    let X9=X8&&X8.cfg&&X8.cfg['ts'];
    return X9==null?Math.random()<0.25:(Math.imul(X9>>>0^1540483477,2654435761)>>>0)%100<25;
  }['xmasCan'](){
    return this.isDec()||!!(this.net&&this.net['isAdmin']);
  }['seasonOn'](X8){
    let X9={
      'tree':false,'snow':false
    };
    if(X8&&X8.map==='cyber')return X9;
    let Xg=!!(X8&&X8.o&&X8.o['training']&&!X8.o['hunters']);
    return Xg&&this.xmasCan()&&gD.set['xmas']===false?X9:Xg&&this.net&&this.net['isAdmin']?{
      'tree':true,'snow':true
    }:{
      'tree':this.treeOn(),'snow':this.isDec()&&this.snowRoll(X8)
    };
  }['ensureWorld'](X8,X9,Xg=this.treeOn()){
    let XX=this.qName()==='high'&&!!globalThis.SIGN_HI,XL=gN(X8,X9);
    if(this.world&&this.world['id']===X8&&!!this.world['hq']===XX&&this.world['vr']===XL&&!!this.world['xmas']==!!Xg)return this.world;
    let XB=X8+'|'+XX+'|'+XL+'|'+!!Xg,Xy=this.wCache;
    if(Xy&&Xy.k===XB){
      let XO=Xy.w;
      return this.wCache=null,this.world&&this.keepWorld(),this.world=XO,this.game['setWorld'](XO),XO;
    }this.world&&this.keepWorld(),globalThis.SIGN_HQ=XX,globalThis.XMAS_ON=!!Xg;
    try{
      this.world=new At(this.gfx,X8,this.qual().shadow,X9);
    }finally{
      globalThis.XMAS_ON=false;
    }return this.world['hq']=XX,this.world['rule']=X9,this.world['xmas']=!!Xg,globalThis.SIGN_HQ=false,this.game['setWorld'](this.world),this.world;
  }['keepWorld'](){
    let X8=this.world;
    this.world=null;
    let X9=X8.id==='cyber',Xg=this.lastOpts&&this.lastOpts['o']&&(this.lastOpts['o']['fromLobby']||this.lastOpts['o']['lobby']);
    this.wCache&&this.wCache['w']!==X8&&(this.wCache['w']['dispose'](this.gfx),this.wCache=null),X9||Xg?this.wCache={
      'k':X8.id+'|'+!!X8.hq+'|'+X8.vr+'|'+!!X8.xmas,'w':X8
    }:X8.dispose(this.gfx);
  }['warpStart'](){
    this.wfx=null;
    let X8=document.getElementById('wcov');
    X8&&X8.remove();
  }['warpCover'](X8){
    setTimeout(()=>requestAnimationFrame(()=>X8()),280);
  }['warpCam'](){
    return[0,0];
  }['resize'](){
    let X8=this.qual(),X9=devicePixelRatio||1,Xg=gD.set['q']==='auto',XX=gD.set['res'],XL=(XX&&XX!=='auto'?Math.min(X9,+XX):Math.min(X9,X8.scale))*(Xg&&(!XX||XX==='auto')?this.scaleK:1);
    if(this.state==='home'||this.state==='title'){
      let XO=X8===Y.high?3:2;
      XL=gD.set['q']==='low'?Math.min(X9,1):Math.min(X9,XO)*(XX&&XX!=='auto'?Math.min(1,+XX/Math.min(X9,XO)):1);
    }this.lowPower&&(XL=Math.min(XL,0.6)),this.state==='game'&&X8===Y.mid&&this.input&&this.input['touch']&&X9>=2.5&&(XL=Math.min(XL,1.25)),this.renderScale=XL,this.gfx&&(this.gfx['spotOcc']=X8===Y.low||this.lowPower?0:3);
    let XB=Math.max(1,Math.round(ga()*XL)),Xy=Math.max(1,Math.round(gf()*XL));
    return(this.cv['width']!==XB||this.cv['height']!==Xy)&&(this.cv['width']=XB,this.cv['height']=Xy),[XB,Xy];
  }['adapt'](X8){
    if(this.frames++,this.fpsT+=X8,this.fpsT>=1){
      if(this.fpsS=this.frames/this.fpsT,this.frames=0,this.fpsT=0,gD.set['q']==='auto'&&this.state==='game'){
        let X9=this.fpsCap*0.9;
        this.fpsS<X9?this.scaleK=Math.max(0.5,this.scaleK*0.88):this.fpsS>this.fpsCap*0.97&&this.scaleK<1&&(this.scaleK=Math.min(1,this.scaleK*1.05)),this.slowS=this.fpsS<X9*0.8&&this.scaleK<=0.51?(this.slowS||0)+1:0,this.slowS>=10&&this.autoQ!=='low'&&(this.autoQ=gD.set['autoQ']=this.autoQ==='high'?'mid':'low',gv(),this.slowS=0);
        let Xg={
          'low':0,'mid':1,'high':2
        };
        this.fastS=this.fpsS>=this.fpsCap*0.95&&this.scaleK>=1?(this.fastS||0)+1:0,this.fastS>=40&&Xg[this.autoQ]<Xg[this.baseQ||'mid']&&(this.autoQ=gD.set['autoQ']=this.autoQ==='low'?'mid':'high',gv(),this.fastS=0);
      }this.showPerf&&(z('#perf').textContent=Math.round(this.fpsS)+'fps x'+this.renderScale['toFixed'](2));
    }
  }['loop'](X8){
    requestAnimationFrame(XB=>this.loop(XB)),gm.on=!!(this.net&&this.net['isAdmin']===true);
    let X9=(X8-this.last)/1000,Xg=this.state==='home'||this.state==='title'?this.lowPower?10:this.qual()===Y.low?20:30:this.paused?10:this.fpsCap;
    if(X9<1/Xg-0.004)return;
    this.last=X8,X9=Math.min(X9,0.05),this.adapt(X9),this.bgGame&&this.bgGame['bg']&&this.bgGame['bgStep'](X9);
    let [XX,XL]=this.resize();
    if(!(this.portrait&&(this.state==='home'||this.state==='title'))&&!(this.state==='title'&&!this.entering)){
      if(this.state==='home'||this.state==='title')this.home['render'](X9,XX,XL);
      else{
        if(this.state==='gacha')this.gcine['frame'](X9,XX,XL);
        else{
          if(this.state==='dive')this.dive['frame'](X9,XX,XL);
          else{
            if(this.state==='game'){
              if(this.paused||this.game['update'](X9),this.home['view']==='locker'&&this.ui['lb']){
                this.home['render'](X9,XX,XL);
                return;
              }this.world&&this.game['world']!==this.world&&this.game['setWorld'](this.world);
              let XB=this.gfx,Xy=this.world,XO=this.warpCam();
              XB.fov=1.15+(this.game['fovAdd']||0)+XO[0],(XO[1]||this._wr)&&(XB.roll=(XB.roll||0)-(this._wr||0)+XO[1],this._wr=XO[1]),XB.begin(this.game['viewEnv']?this.game['viewEnv'](Xy.env):Xy.env,XX,XL,Xy.shadow),this.game['render'](this.paused?0:X9),XB.glowFlush(),this.ui['labelsUpdate'](this.game),Ut(this,this.game);
              let Xn=this.game['relay']&&!document.body['classList']['contains']('uioff')&&this.ui['relayRect']();
              if(Xn){
                let XV=XX/ga(),XM=[Math.round(Xn.left*XV),Math.round(XL-Xn.bottom*XV),Math.round(Xn.width*XV),Math.round(Xn.height*XV)],Xm=XB.cam['slice'](),Xa=XB.camF['slice']();
                this.game['relayCam'](XB),XB.fov=0.95,XB.begin(Xy.env,XX,XL,Xy.shadow,XM),this.game['render'](0),XB.glowFlush(),XB.endSub(),XB.cam['set']?XB.cam['set'](Xm):(XB.cam[0]=Xm[0],XB.cam[1]=Xm[1],XB.cam[2]=Xm[2]),XB.camF[0]=Xa[0],XB.camF[1]=Xa[1],XB.camF[2]=Xa[2];
              }
            }
          }
        }
      }
    }
  }['admin'](){
    this.net&&this.net['isAdmin']&&import('./js/admin-DLZV7EY5.js').then(X8=>X8.adminPanel(this)).catch(X8=>console.warn('admin',X8));
  }['toTitle'](X8){
    this.camReset(),this.ui&&this.ui['lb']&&this.ui['lobbyClose'](),this.net&&this.net['quiet'](false),this.net&&this.state==='game'&&this.net['leave'](),this.net&&this.net['sessRelease']&&this.net['sessRelease'](),this.state='title',this.paused=false,z('#hud').classList['add']('hide'),z('#home').classList['add']('hide'),z('#pause')&&z('#pause').remove(),this.ui['closeSettings'](true),z('#over').innerHTML='',this.input['enabled']=false,this.mini['close'](),this.ui['close'](),this.ui['labelsUpdate'](null),this.snd['play'](this.titleBgm()),this.snd['ambVol'](false),this.input['freeLook']=false,document.pointerLockElement&&document.exitPointerLock(),this.ui['title'](X8);
  }['lbClosed'](){
    if(gD.slbShow===gk()){
      this.ui['lbKick']();
      return;
    }if(this._newsAfterLb){
      let X8=this.ui['newsLbBgm']()&&this.snd['want']==='lb';
      this._newsAfterLb=false,this._lbMus=X8,this.newsFirst().then(X9=>{
        X9||this.lbMusEnd();
      });
    }
  }['lbMusEnd'](){
    this._lbMus&&(this._lbMus=false,this.ui['bgmBack']());
  }['dayTimer'](){
    clearTimeout(this._dayT);
    let X8=new Date(),X9=new Date(X8.getFullYear(),X8.getMonth(),X8.getDate()+1,0,0,1);
    this._dayT=setTimeout(()=>{
      this.state==='home'&&g9()&&(this.ui['refresh'](),this.ui['lbKick']()),this.dayTimer();
    },Math.min(X9-X8,2147483000));
  }['netReady'](){
    this.netPending=false,this.net&&this.net['seasonPrize']&&this.net['seasonPrize'](),this.state==='home'&&(g9()&&this.ui['refresh'](),this.ui['lbKick']()),this.net['online']&&this.state==='home'&&!this._newsNet&&(this._newsNet=Date.now(),setTimeout(()=>this.newsFirst(),1500)),this.net['online']&&(this.ops['watchGifts'](()=>this.ui['refresh']()),this.ops['loadNews']().then(()=>this.ui['refresh']()).catch(()=>{
    }),setTimeout(()=>T(this).then(X8=>X8&&X8.length&&o(this.ui,X8)).catch(()=>{
    }),2500)),this.ui['refresh'](),this.state==='title'&&this.ui['title'](),this.ui['payReturn'](),!this.net['online']&&this.net['err']&&!this.netTry&&setTimeout(()=>this.netWhy&&this.netWhy(),1500),!this.net['online']&&this.net['configured']&&this.net['configured']()?this.netRetry(false):this.netTry=0;
  }['netRetry'](X8){
    let X9=this.net;
    if(X9.online||!X9.configured||!X9.configured()||this.netPending)return;
    clearTimeout(this.netT);
    let Xg=this.netTry=(this.netTry||0)+(X8?0:1);
    this.netT=setTimeout(()=>{
      X9.online||(this.netPending=true,this.state==='title'&&this.ui['title'](),X9.init().catch(()=>false).then(()=>this.netReady()));
    },X8?300:Math.min(30000,3000*2**Math.max(0,Xg-1)));
  }async['newsFirst'](){
    this._newsBusy=(this._newsBusy||0)+1;
    try{
      return await this.newsFirst0();
    }finally{
      this._newsBusy--;
    }
  }['campTick'](){
    let X8=Date.now();
    if(X8<c||X8>=N)return;
    let X9=null;
    try{
      X9=localStorage.getItem('ne.ivPop');
    }catch{
    }if(X9==='hide'||X9===gk())return;
    let Xg=this.net;
    if(this.state!=='home'||!gH('home')||!Xg||!Xg.online||this.entering||!this._newsNet||X8-this._newsNet<4000||this._newsBusy>0||this._newsAfterLb||gD.lbShow===gk()||gD.slbShow===gk()||document.hidden||document.querySelector('.pg, #modal.show, #upfix, #ivpop, #op, #tutbox:not(.hide)')){
      this._ivOk=0;
      return;
    }(this._ivOk=(this._ivOk||0)+1)>=3&&(this._ivOk=0,this.ui['invitePop']());
  }async['newsFirst0'](){
    if(!gH('home'))return;
    if(gD.lbShow===gk()||gD.slbShow===gk()){
      this._newsAfterLb=true,this.ui['lbKick']();
      return;
    }let X8=null,X9=null,Xg=null;
    try{
      X8=localStorage.getItem('ne.newsV'),X9=localStorage.getItem('ne.newsSeen'),Xg=localStorage.getItem('ne.newsHide');
    }catch{
    }let XX=await this.ui['newsAll']();
    if(!XX.length)return;
    let XL=this.ui['newsSig'](XX);
    if(Xg!==XL){
      if(Xg&&Xg!==XL)try{
        localStorage.removeItem('ne.newsHide');
      }catch{
      }else{
        if(X8===M&&X9===XL)return;
      }return new Promise(XB=>setTimeout(()=>{
        if(this.state!=='home'||document.querySelector('.pg')||document.querySelector('#modal.show')||document.getElementById('upfix')||document.getElementById('ivpop'))return XB(false);
        try{
          localStorage.setItem('ne.newsV',M),localStorage.setItem('ne.newsSeen',XL);
        }catch{
        }this.ui['_onClose']=()=>{
          this.lbMusEnd(),this.ui['lbKick']();
        },this.ui['newsModal'](true,XX),XB(true);
      },450));
    }
  }async['enter'](){
    let X8=this.net;
    if(X8.banned)return this.ui['titleMsg'](X8.banText(),'r');
    if(X8.inMaint())return this.ui['titleMsg']('メンテナンス中です。終了までお待ちください','r');
    if(this.outdated)return this.ui['updateModal'](true);
    if(this.updateReady&&!this.updSoft(this.updateReady))return this.ui['updateModal'](false,this.updateReady);
    if(!X8.online&&!gp)return this.ui['titleMsg'](this.netPending?'<b>サーバーに接続中…</b><div>つながったらもう一度タップしてください</div>':'<b>オンラインに接続できません</b><div>通信環境を確かめてから、もう一度お試しください（自動でもつなぎ直しています）</div><button class=\"tretry\" data-t=\"retry\">再接続する</button>','r');
    if(!this.entering){
      if(this.ui['tosGate']&&!this._tosOk)return this.ui['tosGate'](()=>{
        this._tosOk=true,this.enter();
      });
      if(this.entering=true,X8.online&&X8.sessClaim){
        let X9=true;
        try{
          X9=await X8.sessClaim();
        }catch{
        }if(!X9)return this.entering=false,this.ui['titleMsg']('<b>ほかの端末でログイン中です</b><div>同時にログインできる端末は1台までです。もう一方の端末でゲームを閉じるか、タイトルに戻ってから、もう一度タップしてください</div>','r');
      }this.ui['titleGo'](()=>{
        this.entering=false,this.toHome(),this.ui['guides'](),this.newsFirst(),this.maybeTutorial(),g7(this);
      });
    }
  }async['maybeTutorial'](){
    if(this.tutShown)return;
    if(gH('home')){
      this.nameAskMaybe();
      return;
    }let X8=Date.now();
    for(;
    this.netPending&&Date.now()-X8<8000;
    )await new Promise(X9=>setTimeout(X9,200));
    await new Promise(X9=>setTimeout(X9,1200)),!(this.tutShown||gH('home')||this.state!=='home'||this.ui['lb']||document.querySelector('#modal.show, #setw, .coach, #qkm'))&&(this.tutShown=true,this.tutorial['home'](X9=>{
      X9&&this.state==='home'&&!this.ui['lb']?this.startTutorial():this.ui['nameAsk'](()=>this.ui['lbKick']())||this.ui['lbKick']();
    }));
  }async['nameAskMaybe'](){
    if(this._nameAsked||!this.ui['nameDefault']()||gD.nameAskDay===new Date().toDateString())return;
    this._nameAsked=true;
    let X8=Date.now();
    for(;
    this.netPending&&Date.now()-X8<8000;
    )await new Promise(X9=>setTimeout(X9,200));
    for(let X9=0;
    X9<60&&(await new Promise(Xg=>setTimeout(Xg,X9?2000:1500)),!(this.state!=='home'||!this.ui['nameDefault']()));
    X9++)if(!this.ui['lb']&&!document.querySelector('.pg, #modal.show, #setw, .coach, #qkm, #bgmwait')){
      this.ui['nameAsk'](()=>this.ui['lbKick']());
      return;
    }this._nameAsked=false;
  }['onMaint'](X8){
    if(this.ui&&this.ui['maintUpdate']&&this.ui['maintUpdate'](X8),!!this.net['inMaint']()){
      if(this.state==='game'){
        (this.game['mode']!=='off'||!this.game['over'])&&(this.maintPending=true,this.ui['toast']('まもなくメンテナンスです。この試合の終了後にタイトルへ戻ります','r'));
        return;
      }this.state==='home'&&this.saveThen(()=>{
        this.net['inMaint']()&&this.state==='home'&&this.toTitle('メンテナンスを開始しました');
      });
    }
  }['onBan'](X8){
    this.net['banned']&&(this.state==='home'?this.saveThen(()=>{
      this.net['banned']&&this.state==='home'&&this.toTitle(this.net['banText']());
    }):this.state==='game'&&(this.maintPending=true));
  }['onKicked'](){
    let X8=()=>this.saveThen(()=>this.toTitle('ほかの端末でログインしたため、タイトルに戻りました（同時にログインできるのは1台までです）'));
    this.state==='home'?X8():this.state==='game'&&(this.kickPending=true);
  }['updSoft'](X8=this.updateReady){
    return(X8&&X8.upd||this.net&&this.net['updMode']||'soft')!=='force';
  }['updPrompt'](X8=this.updateReady){
    if(!X8||this.state==='game')return;
    let X9=this.updSoft(X8);
    X9&&this.upLater===X8.build||this.ui['updateModal'](false,X8,X9);
  }['onUpdMode'](){
    let X8=document.getElementById('upfix');
    X8&&this.updSoft()!==X8.classList['contains']('soft')&&X8.remove(),this.updateReady&&this.state!=='game'&&(this.updSoft()||(this.upLater=null),this.updPrompt());
  }['onOutdated'](){
    this.outdated=true,this.state!=='game'&&this.ui['updateModal'](true);
  }['saveThen'](X8){
    let X9=this.net&&this.net['online']&&gD._dirty?this.net['push']().catch(()=>{
    }):Promise.resolve();
    Promise.race([X9,new Promise(Xg=>setTimeout(Xg,4000))]).then(X8);
  }async['bootUpdate'](){
    if(M==='dev'||gp)return false;
    let X8=null;
    try{
      X8=JSON.parse(sessionStorage.getItem('ne_upd')||'null');
    }catch{
    }if(X8&&X8.n>=2)return false;
    try{
      let X9=new AbortController(),Xg=setTimeout(()=>X9.abort(),5000),XX=await fetch('/version.json?t='+Date.now(),{
        'cache':'no-store','signal':X9.signal
      });
      if(clearTimeout(Xg),!XX.ok)return false;
      let XL=await XX.json();
      if(!XL.build||XL.build===M)return false;
      this.latest=this.updateReady=XL;
      let XB=z('#lt');
      return XB&&(XB.textContent='最新のバージョンを読み込んでいます…'),await this.applyUpdate(),true;
    }catch{
      return false;
    }
  }['seasonRoll'](){
    if(this._roll||gp||gw().key===gC.key||this.state==='game'||this.state==='load')return;
    this._roll=true;
    let X8=document.createElement('div');
    X8.id='seaRoll',X8.innerHTML='<div class=\"srbox\"><b>シーズンが切り替わりました</b><p>シーズンが切り替わったため再起動します。</p><i class=\"srbar\"><i></i></i></div>',document.body['appendChild'](X8),requestAnimationFrame(()=>X8.classList['add']('on'));
    try{
      this.snd['sfx']('ok');
    }catch{
    }let X9=Date.now();
    this.saveThen(()=>setTimeout(()=>location.reload(),Math.max(0,3500-(Date.now()-X9))));
  }async['checkUpdate'](X8){
    try{
      let X9=await fetch('/version.json?t='+Date.now(),{
        'cache':'no-store'
      });
      if(!X9.ok)throw 0;
      let Xg=await X9.json();
      this.latest=Xg;
      let XX=Xg.build&&M!=='dev'&&Xg.build!==M;
      return XX&&(this.updateReady=Xg,this.state!=='game'&&this.updPrompt(Xg)),{
        'newer':XX,'v':Xg
      };
    }catch{
      return{
        'newer':false,'err':true
      };
    }
  }async['applyUpdate'](){
    let X8=this.updateReady&&this.updateReady['build']||this.latest&&this.latest['build']||Date.now();
    try{
      sessionStorage.setItem('ne_upd',JSON.stringify({
        'b':X8,'n':(JSON.parse(sessionStorage.getItem('ne_upd')||'{}').n||0)+1
      }));
    }catch{
    }try{
      for(let X9 of await navigator.serviceWorker?.['getRegistrations']()||[])await X9.unregister();
    }catch{
    }try{
      for(let Xg of await caches.keys())Xg!=='ne-assets'&&await caches.delete(Xg);
    }catch{
    }this.net&&this.net['online']&&gD._dirty&&await Promise.race([this.net['push']().catch(()=>{
    }),new Promise(XX=>setTimeout(XX,3000))]),location.replace('/?upd='+encodeURIComponent(X8)+(/[?&]pwa=1/['test'](location.search)?'&pwa=1':''));
  }['afterUpdate'](){
    let X8=null;
    try{
      X8=JSON.parse(sessionStorage.getItem('ne_upd')||'null');
    }catch{
    }if(/[?&]upd=/['test'](location.search))try{
      history.replaceState(null,'',location.pathname+location.search['replace'](/[?&]upd=[^&]*/,'').replace(/^&/,'?')+location.hash);
    }catch{
    }if(X8){
      if(M==='dev'||X8.b===M||X8.n>=2){
        try{
          sessionStorage.removeItem('ne_upd');
        }catch{
        }return;
      }setTimeout(()=>this.applyUpdate(),1500);
    }
  }['partyGame'](){
    let X8=this.net&&this.net['room'];
    return!!(this.state==='game'&&this.game['mode']!=='off'&&X8&&X8.opts&&X8.opts['party']);
  }['homeBgm'](){
    return this.party&&this.party['together']?'party':'home';
  }['camReset'](){
    try{
      this.game&&this.game['freeCam']&&this.game['freeCamStop']();
    }catch{
    }this.gfx['roll']=0,this.game&&(this.game['fovAdd']=0);
  }['toHome'](){
    this.camReset(),document.body['classList']['remove']('uioff','cybdive','incyb'),this.cyLobbyEnd(),this.game&&this.game['diveAud']&&(this.game['diveAud']['stop'](),this.game['diveAud']=null),this.outdated?setTimeout(()=>this.ui['updateModal'](true,this.updateReady),400):this.updateReady&&setTimeout(()=>this.updPrompt(),400),this.ui['lb']&&this.ui['lobbyClose'](),this.net&&this.net['quiet'](false),this.net&&(this.net['status']('home'),this.state==='game'&&this.net['leave']()),this.state='home',this.homeAt=performance.now(),this.paused=false,z('#hud').classList['add']('hide'),z('#home').classList['remove']('intro'),z('#home').classList['remove']('hide'),z('#pause')&&z('#pause').remove(),this.ui['closeSettings'](true),this.input['enabled']=false,this.mini['close'](),this.ui['refresh'](),this.home['setChar'](),setTimeout(()=>A(this),2500),this.snd['play'](this.homeBgm()),this.snd['ambVol'](false),this.snd['steps'](false),this.snd['zStop'](),this.snd['spatial']=false,this.ui['labelsUpdate'](null),this.input['freeLook']=false,document.pointerLockElement&&document.exitPointerLock(),this.net&&this.net['seasonPrize']&&this.net['seasonPrize'](),g9()&&this.ui['refresh'](),this.ui['lbKick'](),this.dayTimer();
  }['gachaCine'](X8,X9){
    if(!this.gcine){
      import('./js/gachacine-FHCVKXZH.js').then(XX=>{
        this.gcine||(this.gcine=new XX.GachaCine(this)),this.gachaCine(X8,X9);
      }).catch(XX=>{
        console.warn('gacha cine',XX),X9();
      });
      return;
    }let Xg=this.state;
    this.state='gacha',document.body['classList']['add']('ingcine'),this.snd['ambVol'](true);
    try{
      this.gcine['start'](X8,()=>{
        this.state=Xg==='gacha'?'home':Xg,document.body['classList']['remove']('ingcine'),this.snd['ambVol'](false),X9();
      });
    }catch(XX){
      console.warn('gacha cine',XX),this.state=Xg,document.body['classList']['remove']('ingcine'),X9();
    }
  }['cyOn'](){
    return!gw().beta||!!(this.net&&this.net['isAdmin']===true);
  }['diveStart'](X8=false){
    return this.state!=='home'||this._diving||!this.cyOn()?false:(this._diving=true,import('./js/dive-ZFHLNJKN.js').then(X9=>{
      if(this._diving=false,this.state==='home'){
        this.dive||(this.dive=new X9.Dive(this));
        try{
          this.ensureWorld('cyber',X8&&this.ui['lb']?'only:'+this.ui['lbRule']():'escape',false);
        }catch(Xg){
          console.warn('cyber',Xg);
        }X8||this.ui['close'](),this.state='dive',document.body['classList']['add']('cybdive'),Ut(this,null),this.uiSlideOut(X8?[]:['#home','.pg'],()=>{
          this.state==='dive'&&document.body['classList']['add']('ingcine');
        }),this.dive['start'](XX=>{
          if(document.body['classList']['remove']('ingcine'),this.diveSt=XX,!X8)return this.lobbyStart(true);
          this.ui['lb']?this.cyLobby():(XX.aud&&XX.aud['stop'](),this.diveSt=null,this.state='game',this.toHome());
        });
      }
    }).catch(X9=>{
      this._diving=false,console.warn('dive',X9),X8&&this.ui['lb']&&this.cyLobby();
    }),true);
  }['uiSlideOut'](X8,X9){
    let Xg=innerWidth,XX=innerHeight,XL=[],XB=(Xy,XO)=>{
      for(let Xn of Xy.children){
        let XV=getComputedStyle(Xn);
        if(XV.display==='none'||XV.visibility==='hidden'||+XV.opacity==0)continue;
        let XM=Xn.getBoundingClientRect();
        if(!(XM.width<2||XM.height<2)){
          if(XO<3&&XM.width>Xg*0.6&&XM.height>XX*0.6&&Xn.children['length']){
            XB(Xn,XO+1);
            continue;
          }XL.push([Xn,XM]);
        }
      }
    };
    for(let Xy of X8)for(let XO of document.querySelectorAll(Xy))XB(XO,0);
    XL.forEach(([Xn,XV],XM)=>{
      let Xm=(XV.left+XV.width/2-Xg/2)/(Xg/2),Xa=(XV.top+XV.height/2-XX/2)/(XX/2),Xf=Math.abs(Xm)>=Math.abs(Xa)*1.1,XP=Xf?Math.sign(Xm||1)*(Xg/2+XV.width):0,Xp=Xf?0:Math.sign(Xa||1)*(XX/2+XV.height),XF=Xn.style['cssText'];
      Xn._slo=XF,Xn.style['transition']='translate .5s cubic-bezier(.55,0,.8,.3) '+Math.min(90,XM*12)+'ms, filter .45s ease-in '+Math.min(90,XM*12)+'ms',requestAnimationFrame(()=>{
        Xn.style['translate']=XP+'px '+Xp+'px',Xn.style['filter']='opacity(0)';
      });
    }),setTimeout(()=>{
      X9&&X9();
      for(let [Xn]of XL)Xn.style['cssText']=Xn._slo||'',delete Xn._slo;
    },XL.length?620:0);
  }['lobbyStart'](X8){
    this.startGame({
      'o':{
        'rule':'escape','role':'runner','hunters':0,'runners':1,'time':3600,'diff':1,'training':true,'lobby':true,'dive':!!X8
      },'map':'cyber'
    });
  }['inLobbyGame'](){
    return this.state==='game'&&!!(this.game['o']&&this.game['o']['room']);
  }['cyLobby'](){
    try{
      this.ensureWorld('cyber','only:'+(this.ui['lb']?this.ui['lbRule']():gD.rule||'escape'),false);
    }catch(Xy){
      console.warn('cyber',Xy);
    }let X8=this.game,X9=this.state==='game'&&X8&&X8.map&&X8.map['lobby']&&!this.diveSt&&X8.player&&!X8.player['diveIn']?{
      'x':X8.player['a']['x'],'y':X8.player['a']['y'],'z':X8.player['a']['z'],'yaw':X8.player['a']['yaw'],'cy':X8.cy,'cp':X8.cp
    }:null;
    !this.diveSt&&!X9&&(this.diveSt={
      'ly':-10,'vy':-32,'x':0,'z':0,'yaw':0.8,'dvP':Math.PI*0.96,'aud':new gG(this.snd)
    });
    let Xg={
      'rule':'escape','role':'runner','hunters':0,'runners':1,'time':36000,'diff':1,'training':true,'lobby':true,'room':true,'dive':!X9
    },XX=I(gx.cyber,Xg,[{
      'nslot':0,'uid':'','name':gD.name,'char':gD.char,'skin':gD.skin[gD.char],'pet':gD.pet,'acc':gb(gD.acc),'pref':'runner','job':''
    }]),XL=XX.roster['findIndex'](XO=>XO.human===0);
    if(this.camReset(),this.ui['titleOut']&&this.ui['titleOut'](),this.state='game',z('#home').classList['add']('hide'),z('#hud').classList['remove']('hide'),document.body['classList']['add']('cyblb'),this.input['enabled']=true,this.input['clear'](),this._plock==null&&(this._plock=this.input['plock']),this.input['plock']=false,this.scaleK=1,this.paused=false,this.game['snowOn']=false,this.game['start']({
      ...XX,'o':Xg,'mode':'off','me':XL
    }),this.ui['xmbPaint']&&this.ui['xmbPaint'](false),X9){
      let XO=this.game,Xn=XO.player['a'];
      Xn.x=X9.x,Xn.y=X9.y,Xn.z=X9.z,Xn.yaw=X9.yaw,Xn.vx=Xn.vz=Xn.vy=0,XO.cy=X9.cy,XO.cp=X9.cp,XO.pet&&(XO.pet['x']=Xn.x,XO.pet['y']=Xn.y+1.6,XO.pet['z']=Xn.z);
    }this.lbUnw&&this.lbUnw(),this.lbPos=new Map();
    let XB=this.net;
    XB&&XB.online&&XB.room&&(this.lbUnw=XB.lobbyWatch((XV,XM)=>{
      let [Xm,Xa,Xf,XP,Xp,XF]=XM.split('|');
      isFinite(+Xm)&&this.lbPos['set'](XV,{
        'x':+Xm,'y':+Xa,'z':+Xf,'yaw':+XP,'anim':Xp||'idle','em':XF||'','t':performance.now()
      });
    }));
  }['cyRuleSync'](X8){
    let X9='only:'+X8;
    if(!(!this.world||this.world['vr']===X9||!this.game))try{
      this.ensureWorld('cyber',X9,false),this.game['setWorld'](this.world),this.game['portalList']=null;
    }catch(Xg){
      console.warn('cyRuleSync',Xg);
    }
  }['lobbyBack'](){
    if(!(this._tpGo||this.state!=='game')){
      this._tpGo=true,this.tpInNext=true;
      try{
        this.lobbyStart(false);
      }finally{
        this._tpGo=false;
      }
    }
  }['cyLobbyEnd'](){
    this.lbUnw&&(this.lbUnw(),this.lbUnw=null),this.lbPos=null,document.body['classList']['remove']('cyblb'),this._plock!=null&&(this.input['plock']=this._plock,this._plock=null);
  }['lobbyGo'](X8){
    if(!this._tpGo){
      this._tpGo=true,this.tpInNext=true;
      try{
        this.startGame({
          'o':{
            'rule':X8.r,'role':'runner','hunters':0,'runners':1,'time':3600,'diff':1,'training':true,'solo':X8.r!=='escape','fromLobby':true
          },'map':X8.m
        });
      }finally{
        this._tpGo=false;
      }
    }
  }['startGame'](X8){
    this.game['hostSeen']=null,this.lastOpts=X8,this.inLobbyGame()&&(this.tpInNext=true),X8.o&&X8.o['lobby']||this.cyLobbyEnd();
    let X9=this.seasonOn(X8);
    this.ensureWorld(X8.map,X8.o&&X8.o['rule'],X9.tree),this.game['snowOn']=X9.snow,this.ui['xmbPaint']&&this.ui['xmbPaint'](!!(X8.o&&X8.o['lobby']&&!X8.o['room']&&X8.o['training'])&&this.xmasCan());
    let Xg=X8.cfg,XX=X8.me;
    if(X8.o&&X8.o['watch']&&!Xg){
      let XB=X8.o={
        ...X8.o,'role':'random','training':false
      },Xy=XB.rule==='treasure',XO=Math.max(2,Math.min(8,Xy?XB.runners+(XB.hunters||0):XB.runners+XB.hunters)),Xn=B().slice().sort(()=>Math.random()-0.5).slice(0,XO);
      Xg=I(gQ(X8.map,XB.rule)||gx[X8.map],XB,Xn.map(XV=>({
        'nslot':-1,'uid':'','name':XV.name,'char':XV.char,'skin':XV.skin,'pet':XV.pet,'acc':XV.acc,'pref':'random','bot':XV.id
      }))),XX=0,this.preNames=null;
    }Xg||(Xg=I(gQ(X8.map,X8.o&&X8.o['rule'])||gx[X8.map],X8.o,[{
      'nslot':0,'uid':'','name':gD.name,'char':gD.char,'skin':gD.skin[gD.char],'pet':gD.pet,'acc':gb(gD.acc),'pref':X8.o['role'],'job':X8.o['job']||''
    }],this.ui['lb']&&this.ui['lb']['cpu']?this.ui['lb']['cpu']['filter'](XV=>!XV.me).map(XV=>XV.name):this.preNames||null),this.preNames=null,XX=Xg.roster['findIndex'](XV=>XV.human===0)),this.ui['lb']&&this.ui['lobbyClose'](),this.ui['titleOut'](),this.state='game',z('#home').classList['add']('hide'),z('#hud').classList['remove']('hide'),this.ui['close'](),z('#over').innerHTML='',this.input['enabled']=true,this.input['clear'](),this.scaleK=1,this.paused=false;
    let XL=(X8.mode||'off')==='off';
    this.net&&(XL?this.net['quiet'](true):(this.net['quiet'](false),this.net['status']('game'))),this.game['start']({
      ...Xg,'o':X8.o,'mode':X8.mode||'off','me':XX
    }),this.snd['ambVol'](true);
  }['restart'](){
    let X8=this.lastOpts;
    this.startGame({
      'o':X8.o,'map':X8.o['training']?X8.map:this.ui['pickMap'](X8.o['rule']||'escape',true)
    });
  }['startTreasureTutorial'](){
    this.ui['close']&&this.ui['close'](),this.startGame({
      'o':{
        'rule':'treasure','role':'runner','hunters':0,'runners':3,'time':3600,'diff':0,'training':false,'tutorial':'treasure'
      },'map':(gl.treasure||[])[0]||'pyramid'
    });
  }['startInfectTutorial'](){
    this.ui['close']&&this.ui['close'](),this.startGame({
      'o':{
        'rule':'infect','role':'runner','hunters':1,'runners':3,'time':3600,'diff':0,'training':false,'tutorial':'infect','zomb':1
      },'map':'haikou'
    });
  }['startTutorial'](){
    this.startGame({
      'o':{
        'role':'runner','hunters':0,'runners':1,'time':3600,'diff':0,'training':true,'tutorial':true
      },'map':'port'
    });
  }['startOnline'](){
    let X8=this.net,X9=X8.room;
    if(!X9||!X8.isHost||this.state==='game'&&!this.inLobbyGame())return;
    let Xg=X9.opts||{
    },XX=this.ui['lb']?this.ui['voteWinner']():Xg.map||'random',[XL,XB]=gu(X9.map),Xy=gz[Xg.rule]?Xg.rule:gz[XL]?XL:'escape',XO=gl[Xy]&&gl[Xy]['length']?gl[Xy]:gI,Xn=XO.includes(XX)||Xg.custom&&Xg.mix&&XX!=='random'&&gQ(XX,Xy)?XX:XX!=='random'&&XO.includes(XB)?XB:XO[Math.floor(Math.random()*XO.length)],XV=X9.roster['filter'](Xd=>!Xd.spec),XM=X9.roster['filter'](Xd=>Xd.spec).map(Xd=>Xd.uid),Xm=!!Xg.custom,Xa=Math.min((X9.bots||[]).length,8-XV.length),Xf=Xm?Math.max(2,Math.min(8,XV.length+Xa+(Xg.cpu||0))):s(Xy),XP=Xy==='treasure'?0:Xy==='infect'?Xm?Math.max(1,Math.min(Xf-1,Xg.zomb||1)):1:Math.max(1,Math.min(Xf-1,Xg.hunters||2)),Xp={
      'rule':Xy,'role':'random','hunters':XP,'runners':Xf-XP,'time':Xg.time||300,'diff':Xg.diff??1,'training':false,...Xm?{
        'custom':true,'jobN':Xg.jobN||null,'taskN':Xg.taskN||10,'taskLv':Xg.taskLv||2,...Xy==='treasure'&&Xg.tt>=2?{
          'tt':Math.min(4,Xg.tt|0),'tm':Xg.tm||null
        }:{
        }
      }:{
      }
    },XF=X9.you,Xi=this.ui['lb']&&this.ui['lb']['hc'],XJ=this.ui['lb']&&this.ui['lb']['job']||'',Xw=Xd=>Xy!=='treasure'&&V(Xd,X9.code,Xy),Xr=XV.some(Xd=>Xd.uid===XF?Xi:Xd.hc)||(X9.bots||[]).some(Xd=>{
      let Xv=y(Xd.id);
      return Xv&&Xw(Xv);
    }),XC=XV.map(Xd=>({
      'nslot':Xd.nslot,'uid':Xd.uid,'name':Xd.name,'char':Xd.char,'skin':Xd.skin,'pet':Xd.pet,'acc':Xd.uid===XF?gb(gD.acc):Xd.acc,'pref':(Xd.uid===XF?Xi:Xd.hc)?'hunter':Xr||(Xd.uid===XF?XJ:Xd.job)?'runner':'random','job':Xy==='infect'&&(Xd.uid===XF?XJ:Xd.job)||''
    })),XY=(X9.bots||[]).slice(0,Math.max(0,Xf-XV.length)).map(Xd=>y(Xd.id)).filter(Boolean),XW=I(gQ(Xn,Xy)||gx[Xn],Xp,[...XC.sort(()=>Math.random()-0.5),...XY.map(Xd=>({
      'nslot':-1,'uid':'','name':Xd.name,'char':Xd.char,'skin':Xd.skin,'pet':Xd.pet,'acc':Xd.acc,'pref':Xw(Xd)?'hunter':Xr||n(Xd,Xy)==='dislike'?'runner':'random','bot':Xd.id
    }))]),XD=Xg.party?X9.you:X8.pickHub();
    X8.send({
      't':'start','cfg':XW,'o':Xp,'map':Xn,'hub':XD,'spec':XM
    }),X8.addRecent(XV,Xn),X8.addRecent(XY.map(Xd=>({
      'uid':Xd.id,'name':Xd.name
    })),Xn);
    let Xs=XW.roster['findIndex'](Xd=>Xd.human===X9.you),XH=Xs<0&&XM.includes(X9.you);
    this.startGame({
      'o':XH?{
        ...Xp,'watch':true,'specOn':true
      }:Xp,'map':Xn,'cfg':XW,'mode':XD===X9.you?'host':'client','me':XH?0:Xs
    });
  }['onRoom'](X8,X9){
    let Xg=this.net,XX=this.game,XL=this.state==='game'&&!XX.over&&XX.mode!=='off';
    if(X8.t==='bin'){
      XL&&XX.netBin(X9,X8.from);
      return;
    }switch(X8.t){
      case'start':if(this.state!=='game'||this.inLobbyGame()){
        clearInterval(this.ui['rqt']);
        let XB=X8.cfg['roster']['findIndex'](XO=>XO.human===Xg.room['you']),Xy=XB<0&&Array.isArray(X8.spec)&&X8.spec['includes'](Xg.room['you']);
        if(Xy&&(XB=0),XB<0){
          Xg.leave(),this.ui['lobbyClose'](),this.ui['toastHome']('満員のため参加できませんでした');
          return;
        }Xg.addRecent(Xg.room['roster'],X8.map),Xg.addRecent((X8.cfg['roster']||[]).filter(XO=>XO.bot).map(XO=>({
          'uid':XO.bot,'name':XO.name
        })),X8.map),this.startGame({
          'o':Xy?{
            ...X8.o,'watch':true,'specOn':true
          }:X8.o,'map':X8.map,'cfg':X8.cfg,'mode':X8.hub&&X8.hub===Xg.room['you']?'host':'client','me':XB
        });
      }return;
      case'autostart':Xg.isHost&&this.startOnline();
      return;
      case'host':if(XL&&Xg.isHost&&XX.mode==='client')XX.becomeHost(),this.partyGame()&&this.ui['toast']('メニューから試合を終了できます','c');
      else{
        if(XL&&X8.host&&X8.host!==(Xg.room&&Xg.room['you'])&&XX.hostSeen&&XX.hostSeen!==X8.host){
          let XO=Xg.room&&Xg.room['roster']['find'](Xn=>Xn.uid===X8.host);
        }
      }if(XL&&X8.host&&(XX.hostSeen=X8.host),XL&&X8.host&&!Xg.isHost&&XX.mode==='host'){
        XX.mode='client',XX.auth=false;
        for(let Xn of XX.ents)Xn.nb['length']=0;
      }this.ui['roomUpdate']();
      return;
      case'leave':XL?XX.playerLeft(X8.nslot):this.ui['roomUpdate']();
      return;
      case'opts':Xg.room&&(Xg.room['opts']=X8.opts),this.ui['roomUpdate']();
      return;
      case'emo':{
        if(X8.e==='_off'){
          XL&&Xg.room&&XX.netEmoteOff(X8.from);
          return;
        }if(!gr(X8.e)||!Xg.room)return;
        let XV=Xg.room,XM=XV.roster['findIndex'](Xa=>Xa.uid===X8.from),Xm=XV.roster[XM];
        if(XM<0)return;
        XL?XX.netEmote(X8.from,X8.e):this.ui['lb']&&this.home['emoteBy']('L'+XM,X8.e,Xm.name);
        return;
      }case'roster':case'welcome':this.ui['roomUpdate']();
      return;
      case'chat':return;
      case'closed':if(XL){
        XX.mode='off',XX.auth=true;
        for(let Xa of XX.ents)Xa.pl||(Xa.ctl='cpu',Xa.ai['mode']='idle');
        this.ui['toast']('通信が切れたため、CPU戦として続行します','r');
      }else z('#rslots')&&(this.ui['lobbyClose'](),this.ui['toastHome']('ルームから切断されました'));
      return;
    }XL&&XX.onNet(X8,X8.from);
  }['pause'](X8){
    if(this.state!=='game'||this.game['over']||this.inLobbyGame())return;
    let X9=this.game['mode']!=='off';
    this.paused=X8&&!X9,this.input['clear']();
    let Xg=z('#pause');
    if(!X8){
      this.ui['closeSettings'](true),Xg&&(Xg.classList['add']('out'),setTimeout(()=>Xg.remove(),200));
      return;
    }Xg&&Xg.remove(),this.input['freeLook']=false,document.pointerLockElement&&document.exitPointerLock(),this.ui['pauseMenu'](),this.snd['sfx']('ui');
  }['onEnd'](X8){
    document.body['classList']['remove']('uioff'),this.net&&this.net['quiet'](false);
    let X9=X8.player;
    this.input['enabled']=false,this.mini['close'](),z('#pause')&&z('#pause').remove(),this.ui['closeSettings'](true);
    let Xg=!!(X8.training||X8.tutorial);
    Xg||gD.stats['games']++;
    let XX=0,XL=0,XB=gn,Xy=Xg?JSON.stringify(gD.stats):null;
    if(X8.role==='runner'?(gD.stats['runner']++,XX=Math.floor((X9.final||0)/100),XB+=Math.floor((X9.final||0)/gV)+(X9.tasks||0)*5+(X9.rescues||0)*10,X8.win&&(gD.stats['runnerWins']++,gD.stats['wins']++),Xg||(gD.total+=X9.final||0,gD.best=Math.max(gD.best,X9.final||0)),X9.st==='escaped'&&gD.stats['escapes']++):(gD.stats['hunter']++,XX=40+X9.catches*60+(X8.win?150:0),XB+=(X9.catches||0)*30+(X8.win?60:0),X8.win&&(gD.stats['hunterWins']++,gD.stats['wins']++),gD.stats['catches']+=X9.catches,X8.rule==='infect'&&X9.final>0&&(XX+=Math.floor(X9.final/100),XB+=Math.floor(X9.final/gV),Xg||(gD.total+=X9.final,gD.best=Math.max(gD.best,X9.final)))),Xg&&(XX=0,XB=0),X8.online?XB=Math.floor(XB*1.2):Xg||(XB=Math.floor(XB*0.5),XX=Math.floor(XX*0.5)),this.net&&this.net['leave'](),!X8.training&&!X8.tutorial){
      let Xf=X8.role==='runner',XP=X8.stats||{
      };
      e({
        'play':1,'runner':Xf?1:0,'hunter':Xf?0:1,'win':X8.win?1:0,'rwin':Xf&&X8.win?1:0,'hwin':!Xf&&X8.win?1:0,'escape':X9.st==='escaped'?1:0,'task':X9.tasks||0,'rescue':X9.rescues||0,'catch':Xf?0:X9.catches||0,'prize':Xf&&X9.final||0,'prize1':Xf&&X9.final||0,'jump':XP.jumps||0,'flip':XP.flips||0,'slide':XP.slides||0,'zip':XP.zips||0,'item':XP.items||0,'mobj':XP.mobj||0
      });
    }Xg?gD.stats=JSON.parse(Xy):(gD.stats['tasks']+=X9.tasks||0,gD.stats['rescues']+=X9.rescues||0);
    let XO=gy(gD.xp).lv;
    gD.xp+=XB;
    let Xn=gy(gD.xp).lv,XV=0;
    for(let Xp=XO+1;
    Xp<=Xn;
    Xp++)XV=Xp;
    let XM=h().xp,Xm=gD.charXp[gD.char]||0;
    !X8.training&&!X8.tutorial&&k(XB),Xg||(gD.charXp[gD.char]=Xm+XB);
    let Xa={
      'bp':!X8.training&&!X8.tutorial?[XM,h().xp]:null,'ch':[Xm,gD.charXp[gD.char]],'char':gD.char,'skin':(gD.skin||{
      })[gD.char]
    };
    gD.coins+=XX,gD.gems+=XL,gv(),this.snd['play'](X8.win?'win':'lose'),this.snd['intensity']=0,this.snd['steps'](false),this.snd['zStop'](),this.snd['focus'](null),this.snd['vo']('v_end','ゲーム終了。お疲れさまでした'),this.ui['finishBanner'](X8),setTimeout(()=>{
      z('#hud').classList['add']('hide'),this.ui['labelsUpdate'](null),this.ui['results'](X8,{
        'coins':XX,'gems':XL,'xp':XB,'lvup':XV,'lvx':Xa,'solo':Xg
      });
    },1700),this.net&&this.net['online']&&this.net['push']().catch(()=>{
    }),this.kickPending&&(this.kickPending=false,setTimeout(()=>this.saveThen(()=>this.toTitle('ほかの端末でログインしたため、タイトルに戻りました（同時にログインできるのは1台までです）')),3000)),this.maintPending||this.net&&this.net['inMaint']()?(this.maintPending=false,setTimeout(()=>this.saveThen(()=>this.toTitle(this.net['banned']?this.net['banText']():'メンテナンスのためタイトルに戻りました')),5200)):this.updateReady&&setTimeout(()=>this.updPrompt(),5200);
  }
};
try{
  let b=navigator.serviceWorker;
  b&&(b.addEventListener('message',X8=>{
    X8.data==='ne-swup'&&X8.ports&&X8.ports[0]&&X8.ports[0]['postMessage']('ok');
  }),b.startMessages&&b.startMessages());
}catch{
}setInterval(()=>K.seasonRoll&&K.seasonRoll(),5000),setInterval(()=>{
  K.state==='home'&&!document.hidden&&g9()&&(K.ui['refresh'](),K.ui['lbKick']());
},30000);
var K=new Ht();
l(()=>K.ui&&K.ui['refresh']&&K.ui['refresh']()),location.hash==='#perf'&&(K.showPerf=true),K.boot();
var cs=0;
function ws(X8,X9){
  let Xg=document.getElementById('bgld');
  Xg||(Xg=document.createElement('div'),Xg.id='bgld',Xg.setAttribute('aria-hidden','true'),Xg.innerHTML='<span>♪</span><em><i></i></em><b></b>',document.body['appendChild'](Xg),setTimeout(()=>{
    let XL=document.getElementById('bgld');
    XL&&!XL.dataset['done']&&XL.classList['add']('on');
  },1500));
  let XX=Math.min(100,Math.floor(X8/Math.max(1,X9)*100));
  if(Xg.querySelector('i').style['width']=XX+'%',Xg.querySelector('b').textContent=XX+'%',X8>=X9){
    Xg.dataset['done']=1,clearTimeout(cs);
    let XL=Xg.classList['contains']('on');
    cs=setTimeout(()=>{
      Xg.classList['remove']('on'),setTimeout(()=>Xg.remove(),500);
    },XL?900:0);
  }
}
