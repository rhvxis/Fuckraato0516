)*100)+'%',this.over){
        LY();
        return;
      }requestAnimationFrame(LW);
    };
    requestAnimationFrame(LW);
  }['animAll'](LO){
    for(let LV of this.ents){
      let LM=LV.a,Lm=Math.hypot(LM.vx,LM.vz);
      if(LM.speed=Lm,LV.netAnim!==void 0&&!this.movable(LV))LM.anim=LV.st==='caught'?'caught':LV.netAnim;
      else{
        if(!LV.pl&&LV.ai['mode']!=='holding'&&LM.anim==='task'&&(LM.anim='idle'),LV.st==='caught')LM.anim='caught';
        else{
          if(LV.zip)LM.anim='zip';
          else{
            if(LV.ride)LM.anim='sit';
            else{
              if(LV.slideT>0)LM.anim='slide';
              else{
                if(LV.crouch)LM.anim='crouch';
                else{
                  if(LV.punchT>0)LM.anim='punch';
                  else{
                    if(LV.gunT>0||LV.aiming&&(LM.ground!==false||!(LV.airT>0.12||LM.vy>0.5)))LM.anim='shoot',LM.shAir=!LM.ground&&(LV.airT>0.12||LM.vy>0.5),LV.aiming&&(LM.aim=Math.min(1,(LM.aim||0)+0.12));
                    else{
                      if(LV.diveIn){
                        let LF=LM.y-(LM.gy||0),LJ=Math.max(0,Math.min(1,(11-LF)/8)),Lw=LJ*LJ*(3-2*LJ);
                        LV.diveTrip?(LM.anim=LJ>0.8?'jump':'slide',LM.dvP=-Math.PI*0.42*(1-Lw),LM.dvR=Math.sin(this.t*9)*0.22*(1-Lw)):LV.diveStand?(LM.anim=LJ>0.8?'jump':'fall',LM.dvP=0,LM.dvR=0):(LM.anim=LJ>0.8?'jump':'dive',LM.dvP=Math.PI*(1.22+0.78*Lw),LM.dvR=0);
                      }else!LM.ground&&(LV.flipT>0||LV.airT>0.12||LM.vy>0.5)?LM.anim=LV.flipT>0?'flip':'jump':LM.anim==='task'&&Lm<1?LM.anim='task':LM.anim=Lm>0.6?'run':'idle';
                    }
                  }
                }
              }
            }
          }
        }LV.st==='wait'&&(LM.anim='idle'),LV.team==='hunter'&&(LV.fx['stun']>0||this.freezeT>0)&&(LM.anim='stun');
      }if(this.movable(LV)||(LV.pgoT!=null&&this.t-LV.pgoT<Ve&&(LM.anim='punch'),LM.anim==='punch'?(!LV.pSeen&&!(this.t-(LV.pgoT??-9)<1.2)&&(LV.pSeen=true,LV.punchT=Ve,LM.pside=LM.pside?0:1,LV!==this.player&&this.app['snd']['at']('punch',LM.x,LM.y+1,LM.z,0.8)),LV.pSeen=true):LV.pSeen=false),this.movable(LV)||(LM.anim==='shoot'?LV.gSeen||(LV.gSeen=true,LV.gunT=0.45,LM.recoil=1,LM.aim=1,LV!==this.player&&this.app['snd']['at']('gun',LM.x,LM.y+1,LM.z,0.7)):LV.gSeen=false),LV.gunT>0&&(LV.gunT-=LO),LV.punchT>0&&(LV.punchT-=LO,LM.anim==='punch'&&(LM.act=Math.min(1,1-Math.max(0,LV.punchT)/Ve))),LV.st==='escaped'&&(LM.anim='win',LM.vx=LM.vz=0),!LV.emo&&LM.hvRide&&(LM.hvRide=false),(LM.hvRide||LV.hvTr&&LV.hvTr['length'])&&F(LV.hvTr||(LV.hvTr=[]),LM,LO),LV.emo){
        LV.emo['t']-=LO;
        {
          let LW=XI[LV.emo['id']],LD=g[LV.emo['id']];
          LV.emo['age']=(LV.emo['age']||0)+LO,LW&&LM.setExpr&&!(LD&&(LD.ride||S(LV.emo['id'])>6)&&LV.emo['age']>2.6)&&LM.setExpr(LW,0.35);
        }let LC=g[LV.emo['id']],LY=LV.st==='free'||LV.st==='wait'||LV.st==='jailed';
        if(LV.emo['t']<=0||LC.ride&&!LY)LM.hvRide=false,LC.ride&&LM.hv&&this.efx('burst',LM.x,LM.y+0.3,LM.z,{
          'n':10,'sp':2,'up':1.5,'dur':0.45,'col':[0.6,0.95,1]
        }),LV.emo=null;
        else{
          if(LC.ride&&LY){
            if(LM.hvRide=true,(LM.anim==='idle'||LM.anim==='run'||LM.anim==='jump'||LM.anim==='flip')&&(LM.rideSpin=LM.anim==='flip'&&LV.flipT>0?1-LV.flipT/f0:0,LM.anim=