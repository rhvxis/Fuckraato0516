['rqOk'](LO,LV,LM){
    let Lm=LO.rqg||(LO.rqg={
    }),LP=Lm[LV]||(Lm[LV]={
      'top':0,'seen':new Set(),'w':0,'c':0
    }),Lp=performance.now();
    if(Lp-LP.w>1000&&(LP.w=Lp,LP.c=0),++LP.c>wf)return this.sus(LO,LV,'flood'),false;
    if(LM.n!==void 0){
      if(!Number.isInteger(LM.n)||LM.n<1||LM.n<=LP.top-64||LP.seen['has'](LM.n))return this.sus(LO,LV,'replay'),false;
      if(LP.seen['add'](LM.n),LM.n>LP.top&&(LP.top=LM.n),LP.seen['size']>128){
        for(let LF of LP.seen)LF<=LP.top-64&&LP.seen['delete'](LF);
      }
    }return true;
  }