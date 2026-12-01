['cpuPunch'](LO,LV,LM){
    if(LO.punchCd>0&&(LO.punchCd-=LM),LO.punchHit>0){
      LO.punchHit-=LM;
      let Lw=LO.punchAim;
      Lw&&Lw.st==='free'&&(LO.a['yaw']=Math.atan2(Lw.a['x']-LO.a['x'],Lw.a['z']-LO.a['z'])),LO.punchHit<=0&&this.doReq(LO,'punch');
      return;
    }if(LO.st!=='free'||LO.punchCd>0||LO.punchT>0||LO.zip||LO.slideT>0)return;
    let Lm=0.2,LP=LO.a,Lp=[5,10,24][this.o['diff']??1]||10,LF=null,LJ=1000000000;
    for(let LC of LV){
      if(LC.st!=='free'||LC.fx['inv']>0||Math.abs(LC.a['y']-LP.y)>1.4)continue;
      let LY=LC.a['x']+LC.a['vx']*Lm-(LP.x+LP.vx*Lm*0.6),LW=LC.a['z']+LC.a['vz']*Lm-(LP.z+LP.vz*Lm*0.6),LD=Math.hypot(LY,LW);
      LD<ma+ua*0.85&&LD<LJ&&this.nav['los'](LP.x,LP.z,LC.a['x'],LC.a['z'])&&(LJ=LD,LF=LC);
    }!LF||Math.random()>Lp*LM||(LP.yaw=Math.atan2(LF.a['x']-LP.x,LF.a['z']-LP.z),LP.pside=LP.pside?0:1,LO.punchT=Ve,LO.punchCd=ya,LO.punchHit=0.15,LO.punchAim=LF,this.fx('pgo',{
      'h':LO.slot,'s':LP.pside
    }));
  }