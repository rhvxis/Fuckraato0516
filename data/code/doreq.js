  }['doReq'](LO,LV,LM,Lm){
    let LP=LO.a;
    if(!(this.ixOn&&this.doReqInf(LO,LV,LM,Lm))){
      if(LV==='glass'){
        let Lp=this.world['glass']&&this.world['glass'][LM-1];
        Lp&&Math.hypot(LP.x-Lp.x,LP.z-Lp.z)<Lp.w/2+2.5&&this.glassBreak(LM);
        return;
      }if(LV==='scan'){
        LO.team==='hunter'&&LO.st==='free'&&!(this.t-(LO.scanAt??-99)<21)&&(LO.scanAt=this.t,LO.revT=this.t+4.7);
        return;
      }if(LV==='task'){
        let LF=this.T[LM];
        LF&&Math.hypot(LP.x-LF.x,LP.z-LF.z)<3&&LO.st==='free'&&this.taskDone(LM,LO);
      }else{
        if(LV==='mobj'){
          let LJ=this.mission&&this.mission['objs'][LM];
          LJ&&Math.hypot(LP.x-LJ.x,LP.z-LJ.z)<3&&this.missionObj(LJ,LO);
        }else{
          if(LV==='mh'){
            let Lw=this.mission&&this.mission['hobj'];
            Lw&&!(this.mhWait()>0)&&LO.team==='hunter'&&LO.st==='free'&&Math.hypot(LP.x-Lw.x,LP.z-Lw.z)<3&&this.hunterObj(Lw,LO);
          }else{
            if(LV==='pgo')LO.team==='hunter'&&LO.st==='free'&&this.fx('pgo',{
              'h':LO.slot,'s':LM?1:0
            });
            else{
              if(LV==='rstop'){
                let LC=this.world['rides']&&this.world['rides'][LM|0];
                LO.team==='hunter'&&LO.st==='free'&&LC&&Math.hypot(LO.a['x']-LC.bx,LO.a['z']-LC.bz)<(LC.br||1.8)+2&&this.rideStop(LM|0,LO);
              }else{