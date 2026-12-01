['catchR'](LO,LV){
    LV.pl&&this.dbg('god')||(LV.st='caught',LV.caughtT=1.6,LV.ctl!=='remote'&&(LV.a['vx']=LV.a['vz']=0),LO.catches++,LV.items=[],this.msg(LV.name+' が確保された！','r'),this.fx('catch',{
      'h':LO.slot,'r':LV.slot
    }),LO.ai['mode']='idle',LO.ai['target']=null);
  }