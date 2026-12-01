['reachMap'](){
    if(this.reach)return this.reach;
    let LO=this.navl,LV=LO||this.nav,LM=LV.N,Lm=LO?LO.K:1,LP=LM*LM,Lp=new Uint8Array(LP*Lm),LF=[],LJ=(Lw,LC,LY)=>{
      let LW=LO?LO.key(Lw,LC,LY):LV.idx(Lw,LC);
      !LV.block[LW]&&!Lp[LW]&&(Lp[LW]=1,LF.push(LW));
    };
    for(let Lw of this.map['spawns']){
      let LC=LO?LO.layer(Lw[2]||0):0,LY=LO?LO.nearestFree(Lw[0],Lw[1],LC):LV.nearestFree(Lw[0],Lw[1]);
      LJ(LY[0],LY[1],LC);
    }for(;
    LF.length;
    ){
      let LW=LF.pop(),LD=LW/LP|0,LH=LW-LD*LP,Lv=LH%LM,Lk=LH/LM|0;
      for(let [Lb,LG]of[[1,0],[-1,0],[0,1],[0,-1]]){
        let Lx=Lv+Lb,LK=Lk+LG;
        if(Lx<0||LK<0||Lx>=LM||LK>=LM)continue;
        let LN=LD*LP+LK*LM+Lx;
        !LV.block[LN]&&!Lp[LN]&&(Lp[LN]=1,LF.push(LN));
      }if(LO){
        for(let [LQ]of LO.adj['get'](LW)||[])Lp[LQ]||(Lp[LQ]=1,LF.push(LQ));
      }
    }return this.reach=Lp;
  }