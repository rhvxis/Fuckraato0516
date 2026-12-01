
precision mediump float;
uniform sampler2D uSh;uniform vec3 uSun,uSunC,uSkyC,uGndC,uFogC,uCam,uProbe;uniform float uCull,uFogD,uEm,uRim,uSpec,uTime;uniform vec2 uChr;uniform vec4 uTint,uHex;uniform vec2 uShT;
// æä¸­é»ç¯ï¼ã¹ãããã©ã¤ãï¼: ä½ç½®ã»åãã»è²ï¼å¼·ãè¾¼ã¿ï¼ãuSpN=ä½¿ãæ°
uniform float uSpN,uSpO;uniform vec3 uSpP[8],uSpD[8],uSpC[8];uniform vec3 uSpY[8];
// å£ãããï¼éãã¨ã®å£ = åãéããªãï¼ãuWmT = (åç¹x, åç¹z, 1/å¹, æå¹)
uniform sampler2D uWm;uniform vec4 uWmT;
float wallHit(vec2 a,vec2 b,float ch){if(uWmT.w<.5)return 0.;vec2 dv=b-a;float L=length(dv);if(L<.7)return 0.;vec2 st=dv/L;float h=0.;
for(int k=0;k<8;k++){float t=.3+(L-.6)*float(k)/7.;vec2 q=(a+st*t-uWmT.xy)*uWmT.z;vec4 w=texture2D(uWm,q);float v=ch<.5?w.r:ch<1.5?w.g:ch<2.5?w.b:w.a;h=max(h,v);}return smoothstep(.15,.85,h);}
varying vec3 vC,vN,vW;varying vec4 vL;varying highp vec4 vS;varying float vE;
highp float up(highp vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
float sh(float nl){
#if SHADOW==0
return 1.;
#endif
highp vec3 p=vS.xyz/vS.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;highp float z=p.z-(.00035+.0009*(1.-nl));
#if PCF
highp vec2 tc=p.xy*uShT.x-.5;highp vec2 f=fract(tc);highp vec2 b=(floor(tc)+.5)*uShT.y;highp float o=uShT.y;
float a=step(z,up(texture2D(uSh,b))),c=step(z,up(texture2D(uSh,b+vec2(o,0.)))),d=step(z,up(texture2D(uSh,b+vec2(0.,o)))),e=step(z,up(texture2D(uSh,b+vec2(o,o))));
return mix(mix(a,c,f.x),mix(d,e,f.x),f.y);
#else
return step(z,up(texture2D(uSh,p.xy)));
#endif
}
void main(){
if(uTint.a<1.&&uTint.a>=0.){if(fract(dot(floor(gl_FragCoord.xy),vec2(.5,.25)))*1.2>uTint.a)discard;}
vec3 n=normalize(vN);vec3 al=vC*vC*uTint.rgb;float nl=dot(n,uSun);float s=nl>0.?sh(nl):0.;nl=max(nl,0.);
vec3 hemi=mix(uGndC,uSkyC,n.y*.5+.5)*vL.a;vec3 bk=vL.rgb*vL.rgb*3.;
vec3 v=normalize(uCam-vW);
vec3 lt=hemi+uSunC*nl*s+bk+uProbe;
if(uSpN>0.){for(int i=0;i<8;i++){if(float(i)>=uSpN)break;
// åºã»å¤©äºãéããªã: æã£ã¦ããäººã®éï¼y ã®ç¯å²ï¼ã®ä¸­ã ãç§ãã
if(vW.y<uSpY[i].x||vW.y>uSpY[i].y)continue;
vec3 L=uSpP[i]-vW;float d=length(L);L/=d;float cs=dot(-L,uSpD[i]);
float cone=smoothstep(.78,.93,cs)+smoothstep(-.2,.6,cs)*.06*step(d,3.5);float at=1./(1.+d*d*.035)*clamp(1.-d/26.,0.,1.);
float e=cone*at;if(e<.004)continue;
if(float(i)<uSpO)e*=1.-wallHit(vW.xz+n.xz*.02,uSpP[i].xz,uSpY[i].z);
lt+=uSpC[i]*e*(max(dot(n,L),0.)*.85+.15);}}
// ã­ã£ã©: ã¾ããã®åã®è²ã«å¼ã£ã±ãããªããããè²ã¯ã»ã¼ç½ã«å¯ããæãããä¸ä¸ãæããï¼ãã¼ã ã§ç½é£ã³ã»ç®±ã®ä¸­ã§è²ãå¤ããã®ãé²ãï¼
if(uChr.x>0.){float l=dot(lt,vec3(.3,.55,.15));vec3 hu=lt/max(l,.001);lt=mix(lt,mix(vec3(1.),hu,.3)*clamp(l,uChr.y,1.05),uChr.x);}
vec3 c=al*lt+al*vE*uEm;
#if SPEC
vec3 h=normalize(uSun+v);c+=uSunC*s*pow(max(dot(n,h),0.),40.)*uSpec*nl;c+=bk*uSpec*.25*pow(max(n.y,0.),4.);
#endif
c+=uRim*(1.-uChr.x*.6)*pow(1.-max(dot(n,v),0.),3.)*min(uSkyC+uProbe*2.+uSunC*.3,vec3(1.));
float hg=0.;
if(uHex.x>0.){
// å­è§å½¢ã¿ã¤ã«: ä¸­å¿ããå¤å´ã¸åã®è¼ªãåºããï¼åºã¯ xzãå£ã¯ xyï¼
bool fl=abs(n.y)>.5;vec2 p=(fl?vW.xz:vW.xy)/.55;vec2 S=vec2(1.,1.7320508);
vec2 ha=mod(p,S)-S*.5,hb=mod(p-S*.5,S)-S*.5;vec2 g=dot(ha,ha)<dot(hb,hb)?ha:hb;vec2 q=abs(g);
float e=max(q.x,dot(q,vec2(.5,.8660254)));float ed=smoothstep(.40,.47,e);
vec2 cid=(p-g)*.55;float dd=length(cid-(fl?uHex.zw:vec2(uHex.z,2.6)));
float ph=fract(uHex.y/3.2),R=ph*26.;
float ring=(1.-smoothstep(.3,1.5,abs(dd-R)))*(1.-smoothstep(10.,26.,R));
float core=(1.-smoothstep(.8,2.6,dd))*(1.-smoothstep(.0,.16,ph));
float gw=ring+core;
c*=1.-ed*.55+(1.-ed)*.1*(.5-e);hg=(ed*gw*3.2+gw*.28)*uHex.x;}
float d=length(uCam-vW);c=mix(c,uFogC,max(1.-exp(-d*uFogD),smoothstep(uCull*.72,uCull,d)));c+=vec3(.14,.7,1.)*hg;
c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),uTint.a<0.?-uTint.a:1.);}