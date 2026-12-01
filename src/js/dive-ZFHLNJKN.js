import{
  Aa as y,Ca as O,Da as n,Ea as M,Fa as a,Ga as f,Ha as p,Ia as e,Ja as i,U as w,X as r,a as s,ba as d,da as h,ua as c,va as b,wa as N,xa as I,ya as l,za as q
}from'./chunk-AMMPKXSL.js';
import'./chunk-BWWREZFF.js';
var h0=Math.PI*1.22,i0=Math.PI*0.42,Z=-0.32,v=1.43,m=-4;
function $(z){
  let u=new s(8192),T=16,A=(E,R,j,g0,g1,g2=0)=>{
    let g3=(g4,g5,g6)=>[Math.cos(g5)*g4*z,g6,Math.sin(g5)*g4];
    for(let g4=0;
    g4<T;
    g4++){
      let g5=-Math.PI/2+Math.PI*g4/T,g6=-Math.PI/2+Math.PI*(g4+1)/T,g7=(g5+g6)/2;
      u.hex(g1,g2),u.tri([0,E+g0,0],g3(j,g5,E+g0),g3(j,g6,E+g0),[0,1,0]),u.quad(g3(R,g5,E),g3(R,g6,E),g3(j,g6,E+g0),g3(j,g5,E+g0),[Math.cos(g7)*z,0,Math.sin(g7)]);
    }u.hex(8382719,200),u.quad([0,E,-R],[0,E,R],[0,E+g0,j],[0,E+g0,-j],[-z,0,0]);
  };
  A(0,1.45,1.4,0.18,16777215),A(0.18,1.32,1.3,0.08,14164026),A(0.26,1.05,1.05,0.03,1989336),u.hex(1710628);
  for(let E=0;
  E<12;
  E++){
    let R=E/12*Math.PI*2,j=Math.cos(R);
    (j*z>0.01||Math.abs(j)<=0.01&&z>0)&&u.box(j*1.18,0.265,Math.sin(R)*1.18,0.07,0.02,0.07);
  }return d(u,[[0,3,2,0.6,0.7,0.9,8]],null),u;
}function n0(){
  let z=new s(16384),T=4;
  z.hex(1920196),z.plane(-40,-40,40,-T,0,4),z.plane(-40,T,40,30,0,4),z.plane(-40,-T,-T,T,0,4),z.plane(T,-T,40,T,0,4);
  let A=64;
  for(let E=0;
  E<A;
  E++){
    let R=E/A*Math.PI*2,j=(E+1)/A*Math.PI*2,g0=g3=>{
      let g4=Math.cos(g3),g5=Math.sin(g3),g6=T/Math.max(Math.abs(g4),Math.abs(g5));
      return[g4*g6,0,g5*g6];
    },g1=g3=>[Math.cos(g3)*v,0,Math.sin(g3)*v],g2=3;
    for(let g3=0;
    g3<g2;
    g3++){
      let g4=g3/g2,g5=(g3+1)/g2,g6=(g7,g8,g9)=>[g7[0]+(g8[0]-g7[0])*g9,0,g7[2]+(g8[2]-g7[2])*g9];
      z.quad(g6(g1(R),g0(R),g4),g6(g1(R),g0(R),g5),g6(g1(j),g0(j),g5),g6(g1(j),g0(j),g4),[0,1,0]);
    }
  }return z.hex(1523630),z.box(0,9,-11.1,90,18,0.2,'bk'),d(z,[[0,3,2,0.6,0.7,0.9,10],[0,6,-6,0.3,0.6,1,14]],null),z;
}function a0(){
  let z=new s(8192);
  return z.hex(795760,40),y(z,0,-1.2,v,v,40),z.hex(3856639,255),y(z,-0.03,-0.14,v-0.005,v-0.005,40),y(z,-0.6,-0.66,v-0.005,v-0.005,40),z.hex(928384,45),y(z,-1.2,m,v,c,40),z.hex(7334143,255),y(z,-2.4,-2.5,3.1,3.2,40),d(z,[],null),z;
}var B=class{
  constructor(z){
    let u=z.gfx;
    this.app=z,this.M=w(),this.hL=u.upload($(-1)),this.hR=u.upload($(1)),this.floor=u.upload(n0()),this.thr=u.upload(a0()),this.tun=u.upload(O(false)),this.arc=u.upload(f()),this.tgl=u.makeLines(n());
    let T=new s(256);
    T.hex(12580607,255),T.box(0,0.296,0,0.035,0.012,2.08),d(T,[],null),this.seam=u.upload(T),this.nsh=u.bakeShadow([],h.sun,[0,0,0],6,512),this.pitGlow=u.makeGlow([[0,-0.5,0,0.35,0.85,1,3.4]]),this.endGlow=u.makeGlow([[0,m-b+6,0,0.85,0.5,1,30]]);
  }['start'](z){
    this.t=0,this.done=z,this.end=false,this.snd={
    };
    let u=this.app['home']['actor'];
    this.a=u,this.y=0.29,this.vy=0,this.jumped=false,u.x=0,u.z=0,u.dvP=0,u.dvR=0,this.aud=null;
    let T=window.__diveTrip;
    this.trip=T!=null?!!T:Math.random()<0.35;
    let A=window.__diveStand;
    this.stand=!this.trip&&(A!=null?!!A:Math.random()<0.5);
  }['sfx'](z,u,T,A=1){
    this.t>=u&&!this.snd[z]&&(this.snd[z]=1,this.app['snd']['sfx'](T,A));
  }['frame'](g0,g1,g2){
    let g3=this.app,g4=g3.gfx,g5=g3.home,g6=this.a;
    this.t+=g0,g4.time+=g0,g5.t+=g0;
    let g7=this.t,g8=this.trip;
    this.sfx('o',0.06,g3.snd['hasSe']('podopen')?'podopen':'scan',0.9),g8?(this.sfx('j',0.3,'flip',0.8),this.sfx('s',0.36,'stun',0.7),this.sfx('d',0.62,g3.snd['hasSe']('divego')?'divego':'dash')):(this.sfx('j',0.32,'jump'),this.sfx('d',0.42,g3.snd['hasSe']('divego')?'divego':'dash')),g7>0.3&&!this.aud&&(this.aud=new i(g3.snd)),this.aud&&(this.aud['set'](this.vy),this.y<m&&this.aud['zip'](true));
    let g9=q((g7-0.12)/0.6)*1.75;
    if(g7<0.32)this.y=0.29-Math.sin(g7/0.32*Math.PI)*0.06,g6.anim='jump',g6.vy=-2;
    else{
      if(g8){
        this.jumped||(this.jumped=true,this.vy=2.4);
        let gi=g7<1.2?12:40;
        this.vy=Math.max(-48,this.vy-gi*g0),this.y+=this.vy*g0,g6.vy=this.vy,g6.anim=g7<0.62?'stun':'slide';
      }else{
        this.jumped||(this.jumped=true,this.vy=this.stand?4.2:5.2);
        let gJ=g7<1.15?14:40;
        this.vy=Math.max(-48,this.vy-gJ*g0),this.y+=this.vy*g0,g6.vy=this.vy,g6.anim=g7<0.5?'jump':this.stand?'fall':'dive';
      }
    }let gg=this.y-m;
    g8?(g6.dvP=-i0*q((g7-0.3)/0.45),g6.dvR=Math.sin(g7*9)*0.22*q((g7-0.32)/0.3),g6.yaw=0.18+q((g7-0.3)/1.1)*(Z-0.18)+Math.max(0,g7-0.8)*1.4):this.stand?(g6.dvP=0,g6.dvR=0,g6.x=0,g6.z=0,g6.yaw=0.18+q((g7-0.3)/1)*(p-0.18)):(g6.dvP=h0*q((g7-0.38)/0.7),g6.dvR=0,g6.yaw=0.18+q((g7-0.3)/1.2)*(Z-0.18)),g6.y=this.y,g6.pose(g0);
    let gX=g1/g2<1.5,gL=[0,1.25,gX?6.2:5],gB=[0,0.95,0],gy=[0.35,3.4,2.3],gO=[0,0.1,0],gn=e(g6.x,gg,g6.z,this.stand),gV=[gn.cam[0],gn.cam[1]+m,gn.cam[2]],gM=[gn.tgt[0],gn.tgt[1]+m,gn.tgt[2]],gm=q((g7-0.3)/0.7),ga=q((g7-0.9)/0.45),gf=(gw,gr,gC)=>[gw[0]+(gr[0]-gw[0])*gC,gw[1]+(gr[1]-gw[1])*gC,gw[2]+(gr[2]-gw[2])*gC],gP=gf(gf(gL,gy,gm),gV,ga),gp=gf(gf(gB,gO,gm),gM,ga);
    g4.cam=gP;
    {
      let gw=gp[0]-gP[0],gr=gp[1]-gP[1],gC=gp[2]-gP[2],gY=Math.hypot(gw,gr,gC)||1;
      g4.camF=[gw/gY,gr/gY,gC/gY];
    }g4.fov=0.72+(gn.fov-0.72)*ga,g4.roll=(gn.roll||0)*ga;
    let ge=gP[1]<-0.25,gF=ge?N:h;
    if(g4.begin(gF,g1,g2,g7<0.12?g5.shadow:this.nsh),ge||(g4.hexFx(1,g5.t,0,0),g4.drawMesh(this.floor),g4.hexFx(0)),g4.setObj(g4.I,g4.bonesId,0,null,1,null,true),g4.drawMesh(this.thr),r(this.M,0,m,0,I(),0,0),g4.setObj(this.M,g4.bonesId,0,null,1,null,true),g4.drawMesh(this.tun),r(this.M,0,m,0,l(),0,0),g4.setObj(this.M,g4.bonesId,0,null,1,null,true),g4.drawMesh(this.arc),g9<3&&!ge){
      for(let [gW,gD]of[[this.hL,-1],[this.hR,1]])r(this.M,gD*g9,0,0,0,0,0),g4.setObj(this.M,g4.bonesId,0.5,[0.2,0.25,0.35],1,null,true),g4.drawMesh(gW);
      g7<0.3&&(r(this.M,0,0,0,0,0,0,1),g4.setObj(this.M,g4.bonesId,0,null,Math.min(1,g7/0.1),null,true),g4.drawMesh(this.seam));
    }if(!ge&&g7<1.4){
      for(let gs=0;
      gs<g5.cubes['length'];
      gs++){
        let gH=g5.cubes[gs];
        r(this.M,gH.x,gH.y+Math.sin(g5.t*gH.sp+gs)*0.4,gH.z,g5.t*gH.sp+gH.r,g5.t*gH.sp*0.7,gH.r),g5.cubeBones['set'](this.M,(gs+1)*16);
      }g4.setObj(g4.I,g5.cubeBones,0.6,[0.2,0.35,0.6],1),g4.drawMesh(g5.cubeMesh);
    }if(g4.chr=[1,0.62],g4.setObj(g4.I,g6.bones,0.5,ge?[0.3,0.42,0.85]:[0.18,0.22,0.32],1),g4.drawMesh(g6.mesh),g4.chr=null,this.y>-0.2&&this.y<0.6&&g4.blobs([[0,0.29,0,0.42*Math.max(0,1-g9),0.45]]),g4.sky(gF),r(this.M,0,m,0,I(),0,0),g4.lines(this.tgl,this.M,M,N.fogD,1,false,a),ge||g4.glow(g5.glow,0.5),g4.glow(this.pitGlow,q((g7-0.15)/0.4)*(ge?0:1)),ge&&g4.glow(this.endGlow,0.9),g4.fov=1.05,!this.end&&g7>1.5&&gg<-26){
      this.end=true,g4.roll=0;
      let gd={
        'ly':gg,'vy':this.vy,'x':g6.x,'z':g6.z,'yaw':g6.yaw,'dvP':g6.dvP,'trip':g8,'stand':this.stand,'aud':this.aud
      };
      this.aud=null,g6.dvP=0,g6.dvR=0,g6.y=0.29,g6.anim='idle',g6.vy=0;
      let gv=this.done;
      this.done=null,gv&&gv(gd);
    }
  }
};
export{
  h0 as DIVE_P,i0 as DIVE_TRIP,Z as DIVE_YAW,B as Dive
};
