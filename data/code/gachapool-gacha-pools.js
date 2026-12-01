gachaPool=function(LY){
    return this.pool().filter(LW=>!LW.shop&&(LY.pool==='vt'?true:!LW.vt)&&(LY.pool==='pet'?!!LW.pet:LY.pool==='acc'?!!LW.acc:LY.pool==='char'?!!LW.ch||!!LW.k&&!!LW.nw:LY.pool==='rare'?!LW.pet:true)&&LY.rates[LW.r]);
  }