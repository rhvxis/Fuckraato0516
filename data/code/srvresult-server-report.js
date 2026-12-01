  },'srvResult'(LO){
    if(!this.mid||!this.mtk||this.srvSent)return;
    this.srvSent=true;
    let LV={
      'm':this.mid,'tk':this.mtk,'me':LO,'d':Math.round(this.t)
    };
    if(this.wit&&this.mode!=='host'&&(LV.w={
      'n':Math.min(999,this.wit['n']),'far':Math.min(999,this.wit['far']),'mv':Math.min(999,this.wit['mv']||0)
    }),this.mode==='host'){
      let LM={
      },Lm={
      },LP=this.net&&this.net['room'];
      for(let Lp of this.ents)Lp.uid&&(LM[Lp.uid]={
        'team':Lp.zt!==void 0?'runner':Lp.team,'st':Lp.st
      },Lp.strike&&((Lm[Lp.uid]||(Lm[Lp.uid]={
      })).speed=Lp.strike));
      if(LP&&LP.sus){
        for(let [LF,LJ]of Object.entries(LP.sus))Object.assign(Lm[LF]||(Lm[LF]={
        }),LJ);
      }LV.host={
        'p':LM,'sus':Lm
      };
    }sr(this.net,'result',LV).then(Lw=>{
      this.mver=Lw&&Lw.v||null;
    });
  }
},i0=(LO,LV,LM)=>{
  let Lm=Math.cos(LO[3]),LP=Math.sin(LO[3]),Lp=LV-LO[0],LF=LM-LO[2];