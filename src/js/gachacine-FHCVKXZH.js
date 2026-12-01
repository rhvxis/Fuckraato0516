import{
  Ca as L,Da as y,Ea as O,Ka as n,o as V,za as M
}from'./chunk-TNPEA43H.js';
import{
  $ as m,O as a,Oa as f,P as p,Pa as e,Q as F,R as i,S as w,Sa as r,T as C,U as W,W as D,X as s
}from'./chunk-AMMPKXSL.js';
import'./chunk-BWWREZFF.js';
var S={
  'N':[0.6,0.65,0.75],'R':[0.25,0.6,1],'SR':[0.8,0.3,1],'SSR':[1,0.75,0.2]
},B={
  'N':9082538,'R':3906559,'SR':12602111,'SSR':16756782
},rt={
  'N':1.5,'R':1.6,'SR':2.1,'SSR':2.9
},ct=d=>String(d??'').replace(/[&<>"']/g,v=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;','\'':'&#39;'
}[v])),P=Math.PI*2,nt=class{
  constructor(d){
    this.app=d,this.M=W(),this.M2=W(),this.M3=W(),this.I=W(),this.bonesI=new Float32Array(256);
    for(let v=0;
    v<16;
    v++)this.bonesI['set'](this.I,v*16);
    this.SB=new Float32Array(256),this.prizes=new Map();
  }['meshes'](){
    if(this.top)return;
    let d=this.app['gfx'];
    this.top={
    },this.shard={
    };
    for(let v of Object.keys(B))this.top[v]=d.upload(a(B[v])),this.shard[v]=d.upload(F(B[v]));
    this.bot=d.upload(p()),this.gun=d.upload(w()),this.mflash=d.upload(C()),this.conf=[16732058,16765503,3137791,12123965,16777215,12602111]['map'](h=>d.upload(i(h)));
  }get['ph'](){
    return this.app['game']['phys'];
  }['ground'](d,v,k=99){
    let c=0;
    for(let b of this.ph['near'](d,v,0.3,this._gl||(this._gl=[])))b[4]<=k+0.5&&d>b[0]&&d<b[3]&&v>b[2]&&v<b[5]&&(c=Math.max(c,b[4]));
    return c;
  }['pickDir'](v=8.6){
    let k=this.actor,b=this.ph,K=k.y,Q=14,I=(this.map['half']||62)-4,U=null;
    for(let A=0;
    A<24;
    A++){
      let j=A/24*P+Math.random()*0.12,g0=Math.sin(j),g1=Math.cos(j),g2=Q;
      for(let g8 of[0.4,1.3])for(let g9 of[-0.6,0,0.6]){
        let gg=g1*g9,gX=-g0*g9;
        g2=Math.min(g2,b.ray(k.x+gg,K+g8,k.z+gX,k.x+gg+g0*Q,K+g8,k.z+gX+g1*Q)*Q);
      }if(g2<v)continue;
      let g3=Math.min(g2-2.2,6+Math.random()*2),g4=k.x+g0*g3,g5=k.z+g1*g3;
      if(Math.abs(g4)>I||Math.abs(g5)>I||Math.abs(this.ground(g4,g5,K)-K)>0.3||this.roofed(g4,g5,K)||this.roofed(k.x+g0*g3*0.5,k.z+g1*g3*0.5,K)||this.roofed(k.x+g0*(g3+2.5),k.z+g1*(g3+2.5),K)||(this.kept||[]).some(gL=>{
        let gB=Math.max(0,Math.min(1,((gL.x-k.x)*g0+(gL.z-k.z)*g1)/(g3+2))),gy=k.x+g0*(g3+2)*gB,gO=k.z+g1*(g3+2)*gB;
        return Math.hypot(gL.x-gy,gL.z-gO)<1.2||Math.hypot(gL.x-g4,gL.z-g5)<2.4;
      }))continue;
      let g6=Math.abs(m(k.yaw,j)),g7=g2*0.15+(g6>0.5&&g6<2.3?4:g6<=0.5?1:-3)+Math.random()*3.5;
      (!U||g7>U.sc)&&(U={
        'sc':g7,'dx':g0,'dz':g1,'D':g3,'cx':g4,'cz':g5
      });
    }return U;
  }['pickMode'](){
    let d=['punch','shoot','jumpshoot','kickjump','slide','flip'];
    if(!this.bag||!this.bag['length']){
      let v=d.slice();
      for(let k=v.length-1;
      k>0;
      k--){
        let c=Math.floor(Math.random()*(k+1));
        [v[k],v[c]]=[v[c],v[k]];
      }v[v.length-1]===this.lastMode&&([v[0],v[v.length-1]]=[v[v.length-1],v[0]]),this.bag=v;
    }return this.lastMode=this.bag['pop']();
  }['nearSpot'](){
    let d=this.actor,v=this.ph,k=d.y,b=null;
    for(let x=0;
    x<24;
    x++){
      let K=x/24*P,Q=Math.sin(K),I=Math.cos(K),z=8;
      for(let R of[0.5,1.3])z=Math.min(z,v.ray(d.x,k+R,d.z,d.x+Q*8,k+R,d.z+I*8)*8);
      let U=Math.min(4.2,z-1.1);
      if(U<2.2)continue;
      let u=d.x+Q*U,A=d.z+I*U;
      Math.abs(this.ground(u,A,k)-k)>0.3||(this.kept||[]).some(j=>Math.hypot(j.x-u,j.z-A)<2)||(!b||z>b.c)&&(b={
        'c':z,'dx':Q,'dz':I,'D':U,'cx':u,'cz':A,'near':true
      });
    }return b;
  }['roofed'](d,v,h){
    return this.ph['ray'](d,h+2.2,v,d,h+18,v)<0.999;
  }['warp'](){
    let d=this.actor,v=this.map['spawns'],k=v[Math.floor(Math.random()*v.length)],[c,b]=this.app['game']['nav']['nearestFree'](k[0],k[1]);
    d.x=c,d.z=b,d.y=this.ground(c,b),d.vy=0,d.yaw=Math.random()*P,this.cam=null,this.flash();
  }['start'](d,v){
    let k=this.app;
    this.meshes();
    {
      let K=r.filter(Q=>!e.includes(Q));
      this.mapId=K[Math.floor(Math.random()*K.length)];
    }this.map=f[this.mapId],k.ensureWorld(this.mapId),this.ph['dyn']=[],this.res=d,this.onEnd=v,this.i=-1,this.t=0,this.done=false,this.slow=1,this.shake=0;
    let c=V.char,b=V.skin[c]||'default';
    this.actor=new O(k.gfx,c,b,M(V.acc));
    let x=this.actor;
    x.grav=20,this.cam=null,this.shards=[],this.halves=[],this.confs=[],this.bullets=[],this.prize=null,this.kept=[],this.bag=null,this.lastMode=null,this.fin=null,this.hitStop=0,this.flashT=0,this.muzzle=null,this.fov=1,this.fovK=0,this.app['game']['efxL']=[],this.warp(),this.ui(),this.next(),setTimeout(()=>{
      try{
        for(let Q of d)this.app['ui']['thumbOfG'](Q);
      }catch{
      }
    },400);
  }['next'](){
    if(this.prize){
      let K=this.prize;
      K.land=true,K.y=K.gy+(K.o['pet']?0.9:K.o['accm']?1.1:0),K.sc=1,K.rr=this.it['r']['r'],this.kept['push'](K),this.prize=null;
    }this.i++;
    let d=this.res['length'];
    if(this.i>=d){
      this.kept['length']>1?this.finale():this.finish();
      return;
    }let v=this.res[this.i],k=this.actor,c=this.pickDir()||this.pickDir(5.5)||this.pickDir(3.8)||this.nearSpot();
    c||(this.warp(),c=this.pickDir()||this.pickDir(4.5)),c||(c={
      'dx':Math.sin(k.yaw),'dz':Math.cos(k.yaw),'D':6,'cx':k.x+Math.sin(k.yaw)*6,'cz':k.z+Math.cos(k.yaw)*6
    });
    let b=this.ground(c.cx,c.cz,k.y),x=this.pickMode();
    this.it={
      'r':v,'cx':c.cx,'cz':c.cz,'cy':b+(x==='slide'?0.7:x==='flip'?1.75:1.3),'gy':b,'dx':c.dx,'dz':c.dz,'y':b+9,'vy':0,'landed':false,'t':0,'mode':x,'broke':false,'hold':rt[v.r]||1.6,'shots':0,'stuck':0,'lastD':1000000000,'step':0
    },this.prize=null,this.cardHide(),this.setCount(),this.jumped=false,this._an=0;
  }['update'](d){
    if(this.done)return;
    let v=this.it,k=this.actor,b=this.app['game'],x=this.ph;
    if(this.fovK+=(0-this.fovK)*Math.min(1,d*4),this.keptStep(d),this.hitStop>0&&(this.hitStop-=d,d*=0.03),this.fin){
      this.fin['t']+=d,k.anim=this.fin['t']>0.4?'win':'idle',k.speed=0,k.vx=k.vz=0,x.move(k,d),this.physBits(d),b.efxUpdate(d),this.fin['t']>2.6&&this.finish();
      return;
    }if(d*=this.slow,this.t+=d,v.t+=d,this.shake=Math.max(0,this.shake-d*2.5),v.landed||(v.vy-=30*d,v.y+=v.vy*d,v.y<=v.cy&&(v.y=v.cy,v.vy<-4?(v.vy*=-0.32,b.efx('ring',v.cx,v.gy+0.05,v.cz,{
      'r':2.2,'dur':0.4,'col':S[v.r['r']],'sz':0.35
    }),b.efx('burst',v.cx,v.gy+0.1,v.cz,{
      'n':10,'sp':3,'up':1,'dur':0.5,'col':[0.8,0.8,0.9],'sz':0.25
    }),this.app['snd']['sfx']('land',0.6)):(v.vy=0,v.landed=true))),!v.broke&&(v.r['r']==='SR'||v.r['r']==='SSR')&&Math.random()<d*(v.r['r']==='SSR'?9:4)){
      let j=Math.random()*P,g0=0.9+Math.random()*0.6;
      v.r['r']==='SSR'?b.efx('bolt',v.cx,v.y,v.cz,{
        'tx':v.cx+Math.cos(j)*g0,'ty':v.y+(Math.random()-0.3)*1.2,'tz':v.cz+Math.sin(j)*g0,'dur':0.12,'col':[1,0.85,0.3],'i':2
      }):b.efx('spark',v.cx+Math.cos(j)*0.6,v.y+(Math.random()-0.5),v.cz+Math.sin(j)*0.6,{
        'dur':0.35,'sz':0.5,'i':1.6,'col':[0.85,0.4,1],'rise':0.6
      });
    }let K=v.cx-k.x,Q=v.cz-k.z,I=Math.hypot(K,Q)||1,z=0,U='run',A=Math.atan2(K,Q);
    if(v.broke){
      let g1=v.t-v.bt,g2=(v.mode==='shoot'||v.mode==='jumpshoot')&&g1<1.1;
      z=g1<0.35&&!g2?2.5:0,U=g2?'gunpose':z>0?'run':v.r['r']==='SSR'&&g1>0.9?'win':v.r['r']==='SR'&&g1>0.9?'wave':'idle',g2&&(k.act=g1/1.1),g1>v.hold&&this.next(),this.slow<1&&g1>0.7&&(this.slow=Math.min(1,this.slow+d*2.5));
    }else{
      let g3=v.mode,g4=g3==='punch'||g3==='kickjump'?2.4:g3==='flip'?3:g3==='slide'?3.6:g3==='jumpshoot'?4.6:4.4;
      if(v.t<0.25)z=3;
      else{
        if(I>g4&&!this.jumped)z=7;
        else{
          if(g3==='shoot'){
            z=Math.max(0,I-3.6)*3,U='shoot',v.gun0==null&&(v.gun0=v.t,this.app['snd']['sfx']('ui',0.6)),v.act=(v.act||0)+d,k.aim=Math.min(1,v.act/0.45);
            let g5=v.r['r']==='SSR'?3:v.r['r']==='SR'?2:1;
            v.act>0.6&&v.shots<g5&&v.act>0.6+v.shots*0.32&&this.fire(v.shots===g5-1);
          }else g3==='slide'?(this.jumped||(this.jumped=true,v.jt=0,b.efx('ring',k.x,k.y+0.05,k.z,{
            'r':1.2,'dur':0.3,'col':[1,1,1],'sz':0.2
          }),this.app['snd']['sfx']('dash',0.6)),v.jt+=d,z=Math.max(2,9.5-v.jt*6),U='slide',Math.random()<d*30&&b.efx('burst',k.x-Math.sin(k.yaw)*0.4,k.y+0.05,k.z-Math.cos(k.yaw)*0.4,{
            'n':3,'sp':1.5,'up':1,'dur':0.4,'col':[0.85,0.85,0.95],'sz':0.22
          }),(I<1.15||v.jt>0.6)&&this.breakCap()):(this.jumped||(this.jumped=true,k.vy=g3==='flip'?8.8:7.4,v.jt=0,b.efx('ring',k.x,k.y+0.05,k.z,{
            'r':1.4,'dur':0.35,'col':[1,1,1],'sz':0.25
          }),this.app['snd']['sfx'](g3==='flip'?'flip':'jump',0.8)),z=g3==='jumpshoot'?2.5:Math.max(0,Math.min(5.5,(I-0.9)*5)),v.jt+=d,U=g3==='jumpshoot'?'shoot':g3==='kickjump'?'kick':g3==='flip'?'flip':'punch',k.act=Math.min(1,v.jt/0.55),g3==='jumpshoot'&&(v.gun0==null&&(v.gun0=v.t),k.aim=Math.min(1,v.jt/0.25)),g3==='jumpshoot'&&v.jt>0.32&&v.shots<1&&this.fire(true),(g3==='flip'?v.jt>0.42&&I<2||v.jt>0.7:g3!=='jumpshoot'&&(v.jt>0.3&&I<1.7||v.jt>0.6))&&this.breakCap());
        }
      }z>1&&v.t>0.4&&(I>v.lastD-0.02?(v.stuck+=d)>0.6&&(v.mode='shoot',v.stuck=-9):v.stuck=0),v.lastD=I;
    }k.yaw+=Math.max(-d*10,Math.min(d*10,m(k.yaw,A)));
    let R=z>0.1?Math.max(0,Math.cos(m(k.yaw,A))):0;
    k.vx=Math.sin(k.yaw)*z*R,k.vz=Math.cos(k.yaw)*z*R,x.move(k,d),k.onGround=k.ground,!k.ground&&U==='run'&&(U='jump'),k.anim=U,k.speed=z,k.ground&&z>4&&(v.step+=d)>0.26&&(v.step=0,b.efx('burst',k.x-Math.sin(k.yaw)*0.3,k.y+0.05,k.z-Math.cos(k.yaw)*0.3,{
      'n':4,'sp':1,'up':0.8,'dur':0.4,'col':[0.85,0.85,0.95],'sz':0.2
    }));
    for(let g6=this.bullets['length']-1;
    g6>=0;
    g6--){
      let g7=this.bullets[g6];
      g7.t+=d;
      {
        let g8=Math.min(1,g7.t/g7.d);
        b.efx('spark',g7.f[0]+(v.cx-g7.f[0])*g8,g7.f[1]+(v.y-g7.f[1])*g8,g7.f[2]+(v.cz-g7.f[2])*g8,{
          'dur':0.12,'sz':0.5,'i':2,'col':[0.4,1,1],'rise':0
        });
      }g7.t>=g7.d&&(this.bullets['splice'](g6,1),b.efx('spark',v.cx,v.y,v.cz,{
        'dur':0.15,'sz':1.4,'i':2.4,'col':[0.6,1,1],'rise':0
      }),g7.last?this.breakCap():(v.y+=0.12,this.shake=Math.max(this.shake,0.15)));
    }this.physBits(d),this.prizeStep(d),b.efxUpdate(d);
  }['physBits'](d){
    let v=(k,c)=>{
      k.vy-=14*d,k.x+=k.vx*d,k.y+=k.vy*d,k.z+=k.vz*d,k.r+=k.vr*d,k.y<k.gy+0.05&&(k.y=k.gy+0.05,k.vy*=-c,k.vx*=0.6,k.vz*=0.6,k.vr*=0.6),k.t+=d;
    };
    for(let k=this.shards['length']-1;
    k>=0;
    k--){
      let c=this.shards[k];
      v(c,0.3),c.t>2.2&&this.shards['splice'](k,1);
    }for(let b=this.halves['length']-1;
    b>=0;
    b--){
      let x=this.halves[b];
      v(x,0.35),x.t>2.6&&this.halves['splice'](b,1);
    }for(let K=this.confs['length']-1;
    K>=0;
    K--){
      let Q=this.confs[K];
      Q.t+=d,Q.vy=Math.max(Q.vy-9*d,-1.1),Q.vx*=1-d*1.5,Q.vz*=1-d*1.5,Q.x+=(Q.vx+Math.sin(Q.t*5+Q.ph)*0.6)*d,Q.y+=Q.vy*d,Q.z+=Q.vz*d,Q.r+=Q.vr*d,(Q.y<Q.gy+0.02||Q.t>4)&&this.confs['splice'](K,1);
    }
  }['fire'](d){
    let v=this.it,k=this.actor,b=this.app['game'];
    v.shots++;
    let x=this.muzzle,K=x?x[0]:k.x+Math.sin(k.yaw)*0.6-Math.cos(k.yaw)*0.25,Q=x?x[1]:k.y+(k.kind==='hunter'?1.45:0.95),I=x?x[2]:k.z+Math.cos(k.yaw)*0.6+Math.sin(k.yaw)*0.25;
    this.flashT=0.07,this.flashR=Math.random()*3,k.recoil=1,this.fovK=Math.min(this.fovK,-0.07),this.shake=Math.max(this.shake,d?0.28:0.16),b.efx('spark',K,Q,I,{
      'dur':0.14,'sz':1.8,'i':3,'col':[1,0.85,0.4],'rise':0
    }),b.efx('ring',K,Q,I,{
      'r':0.9,'dur':0.16,'col':[1,0.9,0.5],'sz':0.18
    }),b.efx('burst',K,Q,I,{
      'n':6,'sp':4,'up':1,'dur':0.25,'col':[1,0.8,0.3],'sz':0.12
    });
    {
      let U=Math.cos(k.yaw),u=-Math.sin(k.yaw);
      this.shards['push']({
        'x':k.x+U*0.2,'y':Q,'z':k.z+u*0.2,'gy':this.ground(k.x,k.z,k.y+0.5),'vx':U*2.5,'vy':2.8,'vz':u*2.5,'r':0,'vr':18,'t':0.9,'rr':'SSR'
      });
    }let z=Math.hypot(v.cx-K,v.y-Q,v.cz-I);
    this.bullets['push']({
      't':0,'d':Math.max(0.07,z/38),'last':d,'f':[K,Q,I]
    }),this.app['snd']['sfx']('gun'),d&&(this.slow=0.3,this.fovK=-0.14);
  }['breakCap'](){
    let d=this.it;
    if(d.broke)return;
    d.broke=true,d.bt=d.t;
    let v=this.app['game'],k=S[d.r['r']],b=d.cx,x=d.y,K=d.cz,Q=d.gy,I=d.r['r'];
    if(v.efx('burst',b,x,K,{
      'n':I==='SSR'?40:24,'sp':6,'up':4,'dur':0.9,'col':k,'sz':0.35
    }),v.efx('spark',b,x,K,{
      'dur':0.3,'sz':3.5,'i':2.4,'col':[1,1,1],'rise':0
    }),v.efx('ring',b,x,K,{
      'r':4,'dur':0.6,'col':k,'sz':0.45,'i':2
    }),v.efx('ring',b,Q+0.08,K,{
      'r':3,'dur':0.7,'delay':0.05,'col':k,'sz':0.35
    }),(I==='SR'||I==='SSR')&&v.efx('beam',b,Q,K,{
      'h':9,'dur':Math.min(1.4,d.hold),'col':k,'col2':[1,1,1],'i':0.9
    }),I==='SSR'){
      this.slow=0.35,this.flash();
      for(let u=0;
      u<3;
      u++)v.efx('ring',b,Q+0.2,K,{
        'r':10,'dur':1.4,'delay':u*0.25,'col':[1,0.8,0.3],'sz':0.6,'i':2
      });
      for(let A=0;
      A<70;
      A++){
        let R=Math.random()*P,j=1+Math.random()*3.5;
        this.confs['push']({
          'x':b,'y':x+0.5,'z':K,'gy':Q,'vx':Math.cos(R)*j,'vy':4+Math.random()*5,'vz':Math.sin(R)*j,'r':Math.random()*6,'vr':(Math.random()-0.5)*16,'ph':Math.random()*6,'t':0,'m':A%6
        });
      }
    }let z=Math.sin(this.actor['yaw']),U=Math.cos(this.actor['yaw']);
    if(this.cam){
      let g0=b-this.cam['p'][0],g1=K-this.cam['p'][2],g2=Math.hypot(g0,g1)||1;
      z=g0/g2,U=g1/g2;
    }this.halves['push']({
      'top':true,'x':b,'y':x+0.1,'z':K,'gy':Q,'vx':z*2.5+(Math.random()-0.5)*2,'vy':5,'vz':U*2.5+(Math.random()-0.5)*2,'r':0,'vr':9,'t':0
    }),this.halves['push']({
      'top':false,'x':b,'y':x-0.1,'z':K,'gy':Q,'vx':z*1.2+(Math.random()-0.5)*2,'vy':2.5,'vz':U*1.2+(Math.random()-0.5)*2,'r':0,'vr':-7,'t':0
    });
    for(let g3=0;
    g3<12;
    g3++){
      let g4=Math.random()*P,g5=2+Math.random()*4;
      this.shards['push']({
        'x':b,'y':x,'z':K,'gy':Q,'vx':Math.cos(g4)*g5,'vy':2+Math.random()*4,'vz':Math.sin(g4)*g5,'r':Math.random()*6,'vr':(Math.random()-0.5)*20,'t':0,'rr':Math.random()<0.5?I:'N'
      });
    }this.shake=I==='SSR'?0.6:0.3,d.mode==='punch'||d.mode==='kickjump'||d.mode==='slide'||d.mode==='flip'?(this.hitStop=0.11,this.shake=Math.max(this.shake,0.55),this.fovK=-0.3,this.impact()):this.fovK=-0.16,this.app['snd']['sfx'](I==='SSR'?'rare':I==='SR'?'ok':'coin'),this.spawnPrize();
  }['prizeObj'](d){
    let v=this.app['gfx'],k=(d.pet?'pet:'+d.pet:d.acc?'acc:'+d.acc:d.k+':'+d.s)+'#'+this.i;
    if(!this.prizes['has'](k)){
      let c;
      try{
        d.pet?c={
          'pet':L(v,d.pet)
        }:d.acc?c={
          'accm':n(d.acc)
        }:c={
          'actor':new O(v,d.k,d.s,'')
        };
      }catch{
        c={
        };
      }this.prizes['set'](k,c);
    }return this.prizes['get'](k);
  }['spawnPrize'](){
    let d=this.it,v=this.actor,k=this.prizeObj(d.r),b=Math.random()<0.5?1:-1,x=d.dx,K=d.dz,Q=K,I=-x;
    this.ph['ray'](d.cx,d.gy+0.6,d.cz,d.cx+Q*b*2.4+x*1.2,d.gy+0.6,d.cz+I*b*2.4+K*1.2)<0.99&&(b=-b);
    let z=Math.min(1,this.ph['ray'](d.cx,d.gy+0.6,d.cz,d.cx+Q*b*2.4+x*1.2,d.gy+0.6,d.cz+I*b*2.4+K*1.2))*0.6,U=d.cx+(Q*b*2.4+x*1.2)*z,u=d.cz+(I*b*2.4+K*1.2)*z;
    d.side=b;
    for(let A of this.kept)Math.hypot(A.x-U,A.z-u)<1.4&&(U=d.cx+(d.cx-A.x)*0.3,u=d.cz+(d.cz-A.z)*0.3);
    this.prize={
      'o':k,'x':d.cx,'y':d.y,'z':d.cz,'tx':U,'tz':u,'gy':this.ground(U,u,d.gy),'vy':7.5,'t':0,'yaw':Math.atan2(v.x-d.cx,v.z-d.cz),'spin':18,'land':false,'sc':0.15
    };
  }['prizeStep'](d){
    let v=this.prize;
    if(!v)return;
    let k=this.app['game'],c=this.it;
    if(v.t+=d,v.sc=Math.min(1,v.sc+d*3),v.land){
      let b=Math.atan2(this.cam?this.cam['p'][0]-v.x:0,this.cam?this.cam['p'][2]-v.z:1);
      v.yaw+=m(v.yaw,b)*Math.min(1,d*5),v.o['pet']&&(v.y=v.gy+0.9+Math.sin(v.t*3)*0.1),v.o['accm']&&(v.y=v.gy+1.1+Math.sin(v.t*2)*0.08,v.yaw=b+v.t*0.9),Math.random()<d*3&&k.efx('ring',v.x,v.gy+0.05,v.z,{
        'r0':0.4,'r':1.3,'dur':0.8,'col':S[c.r['r']],'sz':0.2,'i':0.7
      });
    }else{
      let x=Math.min(1,d*3);
      v.x+=(v.tx-v.x)*x,v.z+=(v.tz-v.z)*x,v.vy-=16*d,v.y+=v.vy*d,v.spin=Math.max(0,v.spin-d*14),v.yaw+=v.spin*d;
      let K=v.gy+(v.o['pet']?0.9:v.o['accm']?1.1:0);
      if(v.vy<0&&v.y<=K){
        v.y=K,v.land=true,v.lt=v.t;
        let Q=S[c.r['r']];
        k.efx('ring',v.x,v.gy+0.06,v.z,{
          'r':2.6,'dur':0.5,'col':Q,'sz':0.4,'i':1.2
        }),k.efx('burst',v.x,v.gy+0.3,v.z,{
          'n':18,'sp':3,'up':3,'dur':0.7,'col':Q,'sz':0.3
        }),this.app['snd']['sfx']('land',0.8),this.cardShow(c.r);
      }
    }if(v.o['actor']){
      let I=v.o['actor'];
      I.x=v.x,I.y=v.y,I.z=v.z,I.yaw=v.yaw,I.anim=v.land?v.t-v.lt<0.25?'idle':c.r['r']==='SSR'||c.r['r']==='SR'?'win':'wave':'flip',I.speed=0,I.onGround=v.land,I.pose(d);
    }
  }['keptStep'](d){
    let v=this.actor,k=this.app['game'];
    for(let c of this.kept){
      c.t+=d;
      let b=this.fin?Math.atan2(this.fin['dx'],this.fin['dz']):Math.atan2(v.x-c.x,v.z-c.z);
      if(c.yaw+=m(c.yaw,b)*Math.min(1,d*3),c.o['pet']&&(c.y=c.gy+0.9+Math.sin(c.t*3)*0.1),c.o['accm']&&(c.y=c.gy+1.1+Math.sin(c.t*2)*0.08,c.yaw+=d*0.9-m(c.yaw,b)*Math.min(1,d*3)),c.o['actor']){
        let x=c.o['actor'];
        x.x=c.x,x.y=c.y,x.z=c.z,x.yaw=c.yaw,x.anim=this.fin||c.rr==='SSR'?'win':c.t%6<2.2?'wave':'idle',x.speed=0,x.onGround=true,x.pose(d);
      }Math.random()<d*0.8&&k.efx('ring',c.x,c.gy+0.05,c.z,{
        'r0':0.3,'r':1,'dur':0.9,'col':S[c.rr]||S.N,'sz':0.16,'i':0.55
      });
    }
  }['finale'](){
    let d=this.actor,v=this.ph,k=this.app['game'],b=null;
    for(let R=0;
    R<16;
    R++){
      let j=R/16*P,g0=Math.sin(j),g1=Math.cos(j),g2=v.ray(d.x,d.y+1.2,d.z,d.x+g0*7,d.y+1.2,d.z+g1*7),g3=v.ray(d.x,d.y+0.8,d.z,d.x-g0*4,d.y+0.8,d.z-g1*4),g4=g2*2+g3+Math.random()*0.1;
      (!b||g4>b.sc)&&(b={
        'sc':g4,'dx':g0,'dz':g1
      });
    }let {
      dx:K,dz:Q
    }=b,I=Q,z=-K,U=this.kept['length'],A=Math.min(U,5);
    this.kept['forEach']((g5,g6)=>{
      let g7=g6>=A,g8=g7?U-A:A,g9=g7?g6-A:g6,gg=(g8>1?g9/(g8-1)-0.5:0)*(g7?1.5:1.9),gX=g7?3.1:1.9,gL=-K*Math.cos(gg)*gX+I*Math.sin(gg)*gX,gB=-Q*Math.cos(gg)*gX+z*Math.sin(gg)*gX,gy=Math.min(1,v.ray(d.x,d.y+0.6,d.z,d.x+gL,d.y+0.6,d.z+gB))*0.92;
      g5.x=d.x+gL*gy,g5.z=d.z+gB*gy,g5.gy=this.ground(g5.x,g5.z,d.y+0.5),g5.y=g5.gy+(g5.o['pet']?0.9:g5.o['accm']?1.1:0),g5.t=0,k.efx('burst',g5.x,g5.gy+0.6,g5.z,{
        'n':10,'sp':2.5,'up':2,'dur':0.6,'col':S[g5.rr]||S.N,'sz':0.3
      });
    }),d.yaw=Math.atan2(K,Q),this.fin={
      't':0,'dx':K,'dz':Q
    },this.cam=null,this.flash(),this.cardHide(),this.app['snd']['sfx']('ok');
  }['impact'](){
    let d=this.el&&this.el['querySelector']('.gcimp');
    d&&(d.classList['remove']('on'),d.offsetWidth,d.classList['add']('on'));
  }['camera'](g0){
    let g1=this.it,g2=this.actor,g3=this.app['gfx'],g4=this.prize,g5,g6,g7=1,g8=g1.dx,g9=g1.dz,gg=g9,gX=-g8,gL=Math.hypot(g1.cx-g2.x,g1.cz-g2.z);
    if(this.fin){
      let gP=this.fin,gp=this.kept['length'],ge=4.5+(gp>5?1.2:0)-Math.min(1,gP.t/3)*0.7,gF=Math.sin(gP.t*0.6)*0.18,gi=Math.cos(gF),gJ=Math.sin(gF),gw=gP.dx*gi+gP.dz*gJ,gr=-gP.dx*gJ+gP.dz*gi;
      g5=[g2.x+gw*ge,g2.y+1.7,g2.z+gr*ge],g6=[g2.x-gP.dx*1.2,g2.y+0.95,g2.z-gP.dz*1.2],g7=1;
    }else{
      if(g1.broke&&g4&&g1.t-g1.bt>0.7){
        let gC=g1.t-g1.bt,gY=Math.atan2(g8,g9)+(g1.side||1)*0.7-(g1.side||1)*gC*0.3,gW=g4.o['pet']?2.6:3.4,gD=g4.gy+(g4.o['pet']?0.9:0.8);
        g5=[g4.x+Math.sin(gY)*gW,gD+0.55,g4.z+Math.cos(gY)*gW],g6=[g4.x,gD+0.05,g4.z];
      }else{
        if(!g1.broke&&gL>7.5&&!this.jumped){
          let gs=Math.sin(g2.yaw),gH=Math.cos(g2.yaw),gd=Math.cos(g2.yaw),gv=-Math.sin(g2.yaw);
          g5=[g2.x-gs*4.3+gd*1.6,g2.y+2,g2.z-gH*4.3+gv*1.6],g6=[(g2.x+g1.cx)/2,g2.y+1.1,(g2.z+g1.cz)/2];
        }else{
          let gh=(gl,gq)=>this.ph['ray'](gl[0],gl[1],gl[2],gq[0],gq[1],gq[2])>0.97,gk=[g2.x,g2.y+1.2,g2.z],gc=[g1.cx,g1.y,g1.cz],gb=g1.mode==='shoot'||g1.mode==='jumpshoot',gG=Math.hypot(g1.cx-g2.x,g1.cz-g2.z),gx=(g1.cx+g2.x)/2,gK=(g1.cz+g2.z)/2;
          if(gb&&g1.mode==='shoot'&&g1.shots===0&&g1.gun0!=null&&(g1.act||0)<0.62){
            let gl=Math.sin(g2.yaw),gq=Math.cos(g2.yaw),gz=-Math.cos(g2.yaw),gU=Math.sin(g2.yaw),gu=[g2.x+gl*1.75+gz*0.85,g2.y+1.15,g2.z+gq*1.75+gU*0.85],gZ=[g2.x+gz*0.22+gl*0.25,g2.y+0.95,g2.z+gU*0.22+gq*0.25];
            gh(gZ,gu)&&(g5=gu,g6=gZ,g7=0.8);
          }let gN=Math.max(3.4,gG*0.75+2.6),gQ=gb?1.4:0.6,gI=[gx,(g1.cy+g2.y+0.9)/2+(gb?0:-0.1),gK];
          if(!g5){
            for(let gT of[this._sd||1,-(this._sd||1)])for(let gA of gb?[1.5,2.4]:[0.75,1.6]){
              if(g5)break;
              let go=[gx+gg*gN*gT-g8*gQ,g1.gy+gA,gK+gX*gN*gT-g9*gQ];
              gh(gI,go)&&gh(gk,go)&&gh(go,gc)&&(g5=go,this._sd=gT);
            }
          }if(g5&&!g6&&(g6=gI,g7=gb?0.92:1.05),!g5){
            let gS=Math.sin(g2.yaw),gE=Math.cos(g2.yaw),gR=Math.cos(g2.yaw),gj=-Math.sin(g2.yaw);
            g5=[g2.x-gS*3.6+gR*1.4,g2.y+2.3,g2.z-gE*3.6+gj*1.4],g6=[(g2.x+g1.cx)/2,g2.y+1,(g2.z+g1.cz)/2],g5=this.clearView(g6,g5);
          }
        }
      }
    }this.fov+=(g7-this.fov)*Math.min(1,g0*3),(g1.broke&&g4&&!this.fin&&g1.t-g1.bt>0.7||!g1.broke&&gL>7.5&&!this.jumped&&!this.fin)&&(g5=this.clearView(g6,g5)),this.cam||(this.cam={
      'p':g5.slice(),'l':g6.slice()
    });
    let gB=Math.min(1,g0*(this.fin?1.5:g1.broke?3:g1.mode==='shoot'&&gL<5?5:4));
    for(let gt=0;
    gt<3;
    gt++)this.cam['p'][gt]+=(g5[gt]-this.cam['p'][gt])*gB,this.cam['l'][gt]+=(g6[gt]-this.cam['l'][gt])*gB;
    let gy=this.ph['ray'](this.cam['l'][0],this.cam['l'][1],this.cam['l'][2],this.cam['p'][0],this.cam['p'][1],this.cam['p'][2]),gO=Math.max(0.15,gy-0.05),gn=this.shake*this.shake*0.25,gV=[0,1,2]['map'](X0=>this.cam['l'][X0]+(this.cam['p'][X0]-this.cam['l'][X0])*gO+(Math.random()-0.5)*gn);
    g3.cam[0]=gV[0],g3.cam[1]=Math.max(0.4,gV[1]),g3.cam[2]=gV[2];
    let gM=this.cam['l'][0]-g3.cam[0],gm=this.cam['l'][1]-g3.cam[1],ga=this.cam['l'][2]-g3.cam[2],gf=Math.hypot(gM,gm,ga)||1;
    g3.camF[0]=gM/gf,g3.camF[1]=gm/gf,g3.camF[2]=ga/gf;
  }['clearView'](d,v){
    let k=this.ph,b=v[0]-d[0],x=v[2]-d[2],K=v[1];
    for(let Q of[this._an||0,0,0.45,-0.45,0.9,-0.9,1.4,-1.4,2.2,-2.2,Math.PI]){
      let I=Math.cos(Q),z=Math.sin(Q),U=d[0]+b*I+x*z,u=d[2]-b*z+x*I;
      if(k.ray(d[0],d[1],d[2],U,K,u)>0.97&&k.ray(d[0],d[1]+0.6,d[2],U,K,u)>0.97)return this._an=Q,[U,K,u];
    }return v;
  }['drawAcc'](d,v,k){
    let c=d.o['accm'];
    if(!c)return;
    let b=this.app['gfx'],x=c.b,K=Math.max(x[3]-x[0],x[4]-x[1],x[5]-x[2])||0.5,Q=0.75/K*k;
    s(this.M,d.x,d.y,d.z,d.yaw,0,0,Q),s(this.M2,-(x[0]+x[3])/2,-(x[1]+x[4])/2,-(x[2]+x[5])/2,0,0,0,1),D(this.M3,this.M,this.M2),b.setObj(this.M3,this.bonesI,0.7,v,1),b.drawMesh(c.m);
  }['scaled'](d,v,k){
    if(v>=0.999)return d.bones;
    let c=this.SB,b=d.bones,x=this.M2;
    s(x,d.x,d.y+k,d.z,0,0,0,v);
    let K=this.M3;
    s(K,-d.x,-d.y-k,-d.z,0,0,0,1),D(x,x,K);
    for(let Q=0;
    Q<16;
    Q++)D(this.M,x,b.subarray(Q*16,Q*16+16)),c.set(this.M,Q*16);
    return c;
  }['frame'](v,k,K){
    if(this.done)return;
    this.update(v);
    let Q=this.app,I=Q.gfx,U=Q.world,A=Q.game,j=this.it,g0=this.actor;
    g0.pose(v*this.slow*(this.hitStop>0?0.03:1)),this.camera(v),I.fov=this.fov+this.fovK,I.begin(U.env,k,K,U.shadow),I.time+=v,I.blink(I.time),I.drawChunks(U.chunks);
    for(let g4 of U.movers)g4.fn(this.t+5,this.M),I.setObj(this.M,g4.bf?g4.bf(this.t+5):this.bonesI,0.25,null,1,null,true),I.drawMesh(g4.mesh);
    let g1=[0,0,0];
    if(U.probeAt(g0.x,g0.z,g1),I.chr=[1,0.62],I.setObj(I.I,g0.bones,0.45,g1,1,null),I.drawMesh(g0.mesh),I.chr=null,g0.anim==='shoot'||g0.anim==='gunpose'){
      let g5=g0.bones['subarray'](144,160),g6=g0.piv['elbR'],g7=g0.kind==='hunter'?0.36:0.2;
      s(this.M2,g6[0],g6[1]-g7,g6[2]+0.04,0,-Math.PI/2,0),D(this.M3,g5,this.M2);
      let g8=j&&j.gun0!=null?j.t-j.gun0:9,g9=Math.min(1,g8/0.4),gg=(1-(1-g9)*(1-g9))*Math.PI*2,gX=j&&j.broke?j.t-j.bt:0,gL=g0.anim==='gunpose'?Math.max(0,Math.min(1,(gX-0.35)/0.45)):0,gB=gL*gL*(3-2*gL)*Math.PI*2,gy=g0.recoil||0;
      s(this.M2,0,-0.02*gy,0.07*gy,0,Math.PI+gg+gB-gy*0.55,0,1.45),D(this.GM||(this.GM=W()),this.M3,this.M2),I.setObj(this.GM,this.bonesI,0.35,g1,1,null,true),I.drawMesh(this.gun);
      let gO=this.GM,gn=0.53;
      this.muzzle=[gO[12]+gO[8]*gn+gO[4]*0.025,gO[13]+gO[9]*gn+gO[5]*0.025,gO[14]+gO[10]*gn+gO[6]*0.025],this.flashT>0&&(this.flashT-=v,s(this.M2,0,0.025,gn,0,0,this.flashR,1.6+Math.random()*0.6),D(this.M,this.GM,this.M2),I.fxOn(true),I.setObj(this.M,this.bonesI,0,null,-1,null,true),I.drawMesh(this.mflash),I.fxOff());
    }let g2=[[g0.x,g0.gy??this.ground(g0.x,g0.z),g0.z,0.45,0.5]];
    if(j&&!j.broke){
      let gV=j.r['r']==='SSR'?(Math.random()-0.5)*0.04:0,gM=j.r['r']==='SSR'?4:1.5;
      s(this.M,j.cx+gV,j.y+(j.landed?Math.sin(this.t*2.4)*0.12:0),j.cz+gV,this.t*gM,Math.sin(this.t*1.3)*0.15,0,1),I.setObj(this.M,this.bonesI,0.6,g1,1,null,true),I.drawMesh(this.top[j.r['r']]||this.top['R']),I.drawMesh(this.bot),g2.push([j.cx,j.gy,j.cz,0.5,Math.max(0.15,0.55-(j.y-j.gy)*0.06)]);
    }for(let gm of this.halves)Math.hypot(gm.x-I.cam[0],gm.y-I.cam[1],gm.z-I.cam[2])<1.8||(s(this.M,gm.x,gm.y,gm.z,gm.r*0.6,gm.r,gm.r*0.3,0.8*Math.min(1,Math.max(0,(2.6-gm.t)/0.5))),I.setObj(this.M,this.bonesI,0.6,g1,1,null,true),I.drawMesh(gm.top?this.top[j.r['r']]||this.top['R']:this.bot));
    for(let ga of this.shards)s(this.M,ga.x,ga.y,ga.z,ga.r,ga.r*0.7,ga.r*0.3,1),I.setObj(this.M,this.bonesI,0.4,g1,1,null,true),I.drawMesh(this.shard[ga.rr]||this.shard['N']);
    for(let gf of this.confs)s(this.M,gf.x,gf.y,gf.z,gf.r,gf.r*1.3,gf.r*0.7,1),I.setObj(this.M,this.bonesI,0.3,g1,1,null,true),I.drawMesh(this.conf[gf.m]);
    for(let gP of this.kept){
      let gp=[0,0,0];
      U.probeAt(gP.x,gP.z,gp),gp[0]+=0.04,gp[1]+=0.04,gp[2]+=0.04,gP.o['actor']?(I.chr=[1,0.62],I.setObj(I.I,gP.o['actor']['bones'],0.45,gp,1,null),I.drawMesh(gP.o['actor']['mesh']),I.chr=null):gP.o['pet']?(s(this.M,gP.x,gP.y,gP.z,gP.yaw,0,Math.sin(gP.t*2)*0.1,1.4),y(I,this.M,gP.o['pet'],0.6,gp,1)):gP.o['accm']&&this.drawAcc(gP,gp,1),g2.push([gP.x,gP.gy,gP.z,0.5,0.5]);
    }let g3=this.prize;
    if(g3){
      let ge=[0,0,0];
      if(U.probeAt(g3.x,g3.z,ge),ge[0]+=0.05,ge[1]+=0.05,ge[2]+=0.05,g3.o['actor']){
        let gF=g3.o['actor'];
        I.chr=[1,0.62],I.setObj(I.I,this.scaled(gF,g3.sc,0.7),0.45,ge,1,null),I.drawMesh(gF.mesh),I.chr=null;
      }else g3.o['pet']?(s(this.M,g3.x,g3.y,g3.z,g3.yaw,0,Math.sin(g3.t*2)*0.1,1.4*g3.sc),y(I,this.M,g3.o['pet'],0.6,ge,1)):g3.o['accm']&&this.drawAcc(g3,ge,g3.land?1:0.5+g3.sc*0.5);
      g2.push([g3.x,g3.gy,g3.z,0.5,g3.land?0.5:0.25]);
    }I.blobs(g2),I.sky(U.env),I.glow(U.glowMesh,1),j&&!j.broke&&I.glow(A.glow1,1.4+Math.sin(this.t*(j.r['r']==='SSR'?14:6))*0.3,[j.cx,j.y,j.cz],S[j.r['r']],j.r['r']==='SSR'?2.4:1.6);
    for(let gi of this.bullets){
      let gJ=Math.min(1,gi.t/gi.d);
      for(let gw=0;
      gw<4;
      gw++){
        let gr=Math.max(0,gJ-gw*0.06);
        I.glow(A.glow1,1.6-gw*0.35,[gi.f[0]+(j.cx-gi.f[0])*gr,gi.f[1]+(j.y-gi.f[1])*gr,gi.f[2]+(j.cz-gi.f[2])*gr],[0.45,1,1],0.5-gw*0.08);
      }
    }this.flashT>0&&this.muzzle&&I.glow(A.glow1,2.2,this.muzzle,[1,0.9,0.5],1.4),g3&&I.glow(A.glow1,0.42+Math.sin(this.t*5)*0.08,[g3.x,g3.gy+0.05,g3.z],S[j.r['r']],1.25,true);
    for(let gC of this.kept)I.glow(A.glow1,0.26+Math.sin(this.t*3+gC.x)*0.05,[gC.x,gC.gy+0.05,gC.z],S[gC.rr]||S.N,1,true);
    A.efxDraw(I),I.glowFlush();
  }['ui'](){
    let d=this.el=document.createElement('div');
    d.className='gcine',d.innerHTML='<div class=\"gcflash\"></div><div class=\"gcimp\"></div><div class=\"gctop\"><span class=\"gccnt\" id=\"gccnt\"></span></div><button class=\"gcskip\" id=\"gcskip\">SKIP<i>▶▶</i></button><div class=\"gccard\" id=\"gccard\"></div>',document.body['appendChild'](d),d.querySelector('#gcskip').onclick=v=>{
      v.stopPropagation(),this.app['snd']['sfx']('ui'),this.finish();
    };
  }['setCount'](){
    let d=this.el&&this.el['querySelector']('#gccnt');
    d&&(d.textContent=this.i+1+' / '+this.res['length']);
  }['flash'](){
    let d=this.el&&this.el['querySelector']('.gcflash');
    d&&(d.classList['remove']('on'),d.offsetWidth,d.classList['add']('on'));
  }['cardShow'](d){
    let v=this.el&&this.el['querySelector']('#gccard');
    v&&(v.className='gccard on r-'+d.r,v.innerHTML='<i class=\"rb\">'+d.r+'</i><img src=\"'+this.app['ui']['thumbOfG'](d)+'\" alt=\"\"><div><b>'+ct(d.n)+'</b><small>'+(d.dup?'重複 → ダイヤ'+({
      'R':10,'SR':25,'SSR':50
    }[d.r]||10)+'に変換':'NEW!')+'</small></div>');
  }['cardHide'](){
    let d=this.el&&this.el['querySelector']('#gccard');
    d&&(d.className='gccard');
  }['finish'](){
    if(this.done)return;
    if(this.done=true,this.el){
      this.el['classList']['add']('out');
      let v=this.el;
      setTimeout(()=>v.remove(),300);
    }this.app['game']['efxL']=[];
    let d=this.onEnd;
    this.onEnd=null,d&&d();
  }
};
export{
  nt as GachaCine
};
