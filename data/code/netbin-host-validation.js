    let LM=new DataView(LO),Lm=LM.getUint8(1),LP=performance.now(),Lp=this.mode==='host',LF=2;
    if(!(LO.byteLength<2+Lm*12))for(let LJ=0;
    LJ<Lm;
    LJ++,LF+=12){
      let Lw=this.ents&&this.ents[LM.getUint8(LF)];
      if(!(!Lw||Lw.pl||this.movable(Lw))){
        if(Lp){
          if(LV&&Lw.uid!==LV)continue;
          let LC=LM.getInt16(LF+1)/400,LY=LM.getInt16(LF+5)/400,LW=Lw.nb[Lw.nb['length']-1];
          {
            let LD=Lw.st==='free'?this.mvCheck(Lw,LC,LM.getInt16(LF+3)/400,LY,LP):'';
            if(LD){
              if(LD==='tpw')continue;
              if(Lw.strike=(Lw.strike||0)+1,this.net&&this.net['sus']&&this.net['sus'](this.net['room'],LV,LD),!(Lw.tpT>LP)&&(Lw.badN=(Lw.badN||0)+1)>=3){
                Lw.badN=0;
                let LH=LW||Lw.a;
                this.tp(Lw,LH.x,LH.y,LH.z);
              }continue;
            }Lw.badN=0;
          }Lw.raw=new Uint8Array(LO.slice(LF,LF+12)),Lw.nv=(Lw.nv||0)+1,LM.getUint8(LF+11)&2?Lw.rhold=LP+900:Lw.rhold=0;
        }else{
          if(this.net&&this.net['room']&&Lw.uid&&Lw.uid===this.net['room']['host']&&Lw.st==='free'){
            let Lv=LM.getInt16(LF+1)/400,Lk=LM.getInt16(LF+5)/400,Lb=null;
            for(let LG=Lw.nb['length']-1;
            LG>=0;
            LG--)if(LP-Lw.nb[LG]['t']>=350){