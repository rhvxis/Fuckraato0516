['applySnap'](LO){
    if(this.rem=LO.rem,this.freezeT=LO.fz,(LO.done||[]).forEach((LV,LM)=>this.done[LM]=!!LV),LO.gb){
      for(let LV of LO.gb)this.glassBreak(LV,true);
    }if(LO.ex&&!this.exitsOpen&&(this.exitsOpen=true),LO.mi){
      (!this.mission||this.mission['k']!==LO.mi['k'])&&(this.mission={
        'k':LO.mi['k'],'title':Ks[LO.mi['k']][0],'desc':Ks[LO.mi['k']][1],'htitle':we[LO.mi['k']][0],'hdesc':we[LO.mi['k']][1],'objs':[]
      },this.app['hud']['mission'](this.mission)),this.mission['t']=LO.mi['t'],this.mission['T']=LO.mi['T'];
      let LM=Qd[LO.mi['k']];
      this.mission['objs']=(LO.mi['o']||[]).map(Lm=>({
        'x':Lm[0],'z':Lm[1],'done':!!Lm[2],'y':Lm[3]||0,'col':LM
      })),LO.mi['c']?(!this.card||!this.card['on'])&&(this.card={
        'x':LO.mi['c'][0],'y':LO.mi['c'][1],'z':LO.mi['c'][2],'y0':LO.mi['c'][1]+xa,'t0':this.t-2,'on':true
      }):this.card&&this.card['on']&&LO.mi['k']==='card'&&this.t-(this.card['t0']||0)>2&&(this.card['on']=false),this.mission['hobj']=LO.mi['h']?{
        'x':LO.mi['h'][0],'z':LO.mi['h'][1],'done':!!LO.mi['h'][2],'col':ar
      }:null;
    }else this.mission&&(this.mission=null,this.app['hud']['mission'](null),this.card&&(this.card['on']=false));
    if(LO.rp){
      let Lm=this.hold&&this.hold['rescue']!==void 0;
      LO.rp['forEach']((LP,Lp)=>{
        this.rp[Lp]=Lm&&LP>0?Math.max(LP,this.rp[Lp]-0.15):LP;
      });
    }LO.rn&&LO.rn['forEach']((LP,Lp)=>{
      this.rn[Lp]=LP;
    }),this.items=(LO.it||[]).map(LP=>({
      'x':LP[0],'z':LP[1],'y':(LP[4]||0)+0.8,'type':te[LP[2]],'on':!!LP[3]
    })),(LO.e||[]).forEach((LP,Lp)=>{
      let LF=this.ents[Lp];
      LF&&(LF.st=LP[0],LF.prize=LP[1],LF.card=LP[7]||0,(!LF.pl||!(this.useLock>0))&&(LF.items=Yd(LP[2])),LF.catches=LP[4],LP[5]&&(LF.picked=true),LF.pl||(LF.fx['stealth']=LP[3]&1?0.6:0,LF.fx['boost']=LP[3]&8?0.6:0),LF.fx['inv']=LP[3]&2?Math.max(LF.fx['inv'],0.6):0,LF.fx['shield']=LP[3]&16?Math.max(LF.fx['shield']||0,0.6):0,LF.fx['stun']=LP[3]&4?Math.max(LF.fx['stun'],0.6):LF.pl?0:LF.fx['stun'],LP[6]&&!LF.zombie&&this.turnZombie&&this.turnZombie(LF));
    }),this.applyX&&this.applyX(LO),this.ixOn&&this.applyInf(LO);
  }