  }['mvCheck'](LO,LV,LM,Lm,LP){
    let Lp=LO.nb[LO.nb['length']-1];
    if(LO.tpT>LP&&LO.tpP&&Math.hypot(LV-LO.tpP[0],Lm-LO.tpP[2])>4)return'tpw';
    if(!this.inBounds(LV,Lm,-0.8)&&!this.inOpenGate(LV,Lm)||LM<-4)return'oob';
    let LF=this.mvExempt(LO,LV,LM,Lm,LP);
    if(!LF&&Lp){
      let LC=Math.min(0.5,(LP-Lp.t)/1000);
      if(LO.inT=this.inSolid(LV,LM,Lm)?(LO.inT||0)+LC:0,LO.inT>0.6)return'clip';
    }else LO.inT=0;
    if(!Lp&&!(LO.tpT>LP)&&Math.hypot(LV-LO.a['x'],Lm-LO.a['z'])>6)return'speed';
    if(!(LO.tpT>LP)&&Lp){
      let LY=null,LW=null;
      for(let LH=LO.nb['length']-1;
      LH>=0;
      LH--){
        let Lv=LO.nb[LH],Lk=LP-Lv.t;
        if(!LY&&Lk>=350&&(LY=Lv),Lk>=1500&&Lk<=2600){
          LW=Lv;
          break;
        }
      }let LD=(Lb,LG)=>Lb&&Math.hypot(LV-Lb.x,Lm-Lb.z)/((LP-Lb.t)/1000)>LG;
      if(LD(LY||Lp,LF?40:15)&&(LY||LP-Lp.t>90)||!LF&&LD(LW,11))return'speed';
      if(!LF&&this.wallBetween(Lp,LV,LM,Lm))return'wall';
    }if(LF)return LO.airT=0,'';
    let LJ=LM-this.groundBelow(LV,LM,Lm),Lw=!Lp||LM>=Lp.y-0.05;
    return LJ>6.5&&Lw?'fly':(LO.airT=LJ>1.2&&Lw&&Lp?(LO.airT||0)+Math.min(0.5,(LP-Lp.t)/1000):0,LO.airT>1.6?'fly':'');
  }['mvExempt'](LO,LV,LM,Lm,LP){
    if(LO.tpT>LP&&!LO.tpP||LO.padT>LP||LO.movT>LP||LO.ride||LO.rideEndT>LP)return true;
    for(let LF of this.map['pads']||[])if(Math.hypot(LV-LF[0],Lm-LF[1])<LF[2]+2.5&&Math.abs(LM-LF[3])<2)return LO.padT=LP+3500,true;
    for(let LJ of this.map['zips']||[]){
      let Lw=LJ.a[0],LC=LJ.a[1],LY=LJ.b[0]-Lw,LW=LJ.b[1]-LC,LD=Math.max(0,Math.min(1,((LV-Lw)*LY+(Lm-LC)*LW)/(LY*LY+LW*LW||1)));
      if(Math.hypot(LV-Lw-LY*LD,Lm-LC-LW*LD)<3)return LO.padT=LP+2500,true;
    }let Lp=this.wtime();
    for(let LH of this.world['movers'])if(LH.box){
      let Lv=LH.box(Lp);
      if(LV>Lv[0]-2&&LV<Lv[3]+2&&Lm>Lv[2]-2&&Lm<Lv[5]+2&&LM>Lv[1]-2&&LM<Lv[4]+2.5)return LO.movT=LP+2500,true;
    }return false;
  }['inBounds'](LO,LV,LM=0){
    let Lm=this.map['bounds'];
    if(!Lm){
      let LP=(this.map['half']||60)-0.6;
      return Math.abs(LO)<=LP&&Math.abs(LV)<=LP;
    }for(let Lp of Lm)if(LO>=Lp[0]+LM-0.01&&LO<=Lp[2]-LM+0.01&&LV>=Lp[1]+LM-0.01&&LV<=Lp[3]-LM+0.01)return true;
    return false;