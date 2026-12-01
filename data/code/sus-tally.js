['sus'](LO,LV,LM){
    if(!LO||!LV)return;
    let Lm=LO.sus||(LO.sus={
    }),LP=Lm[LV]||(Lm[LV]={
    });
    LP[LM]=(LP[LM]||0)+1;
  }