['move'](LO,LV){
    let LM=this._l||(this._l=[]),Lm=Math.max(1,Math.ceil(Math.hypot(LO.vx,LO.vz)*LV/0.25)),LP=LV/Lm;
    for(let LC=0;
    LC<Lm;
    LC++){
      LO.x+=LO.vx*LP,LO.z+=LO.vz*LP,this.near(LO.x,LO.z,LO.r+1,LM);
      for(let LY=0;
      LY<2;
      LY++)for(let LW of LM){
        if(LW[4]<=LO.y+LO.step||LW[1]>=LO.y+LO.h||LW.skip===LO)continue;
        let LD=Math.max(LW[0],Math.min(LO.x,LW[3])),LH=Math.max(LW[2],Math.min(LO.z,LW[5])),Lv=LO.x-LD,Lk=LO.z-LH,Lb=Lv*Lv+Lk*Lk;
        if(!(Lb>=LO.r*LO.r)){
          if(LW.glass&&(LO.hitG=LW),Lb>1e-8){
            let LG=Math.sqrt(Lb),Lx=LO.r-LG;
            LO.x+=Lv/LG*Lx,LO.z+=Lk/LG*Lx;
          }else{
            let LK=LO.x-LW[0]+LO.r,LN=LW[3]-LO.x+LO.r,LQ=LO.z-LW[2]+LO.r,LI=LW[5]-LO.z+LO.r,Lq=Math.min(LK,LN,LQ,LI);
            Lq===LK?LO.x-=LK:Lq===LN?LO.x+=LN:Lq===LQ?LO.z-=LQ:LO.z+=LI;
          }
        }
      }
    }LO.vy-=(LO.grav||24)*LV;
    let Lp=LO.y+LO.vy*LV;
    this.near(LO.x,LO.z,LO.r+0.5,LM);
    let LF=0,LJ=1000000000,Lw=LO.r*0.75;
    for(let Lz of LM)LO.x+Lw<Lz[0]||LO.x-Lw>Lz[3]||LO.z+Lw<Lz[2]||LO.z-Lw>Lz[5]||Lz.skip===LO||(Lz[4]<=LO.y+LO.step+0.01&&Lz[4]>LF?LF=Lz[4]:Lz[1]>=LO.y+LO.h*0.5&&Lz[1]<LJ&&(LJ=Lz[1]));
    Lp+LO.h>LJ&&LO.vy>0&&(Lp=LJ-LO.h,LO.vy=0),Lp<=LF?(Lp=LF,LO.vy<0&&(LO.vy=0),LO.ground=true):LO.ground=Lp-LF<0.04&&LO.vy<=0,LO.gy=LF,LO.y=Lp;
  }