precision mediump float;varying vec2 vU;uniform vec3 uF,uR,uU,uTop,uMid,uHor,uSun,uSunC,uCC,uCG;uniform vec2 uTan;uniform float uStars,uCloud,uMoon,uT;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+3.1)*.3+vn(p*4.1+7.7)*.15;}
void main(){vec3 d=normalize(uF+vU.x*uTan.x*uR+vU.y*uTan.y*uU);float y=d.y;
vec3 c=y>0.?mix(uMid,uTop,pow(clamp(y*1.6,0.,1.),.7)):uHor;c=mix(uHor,c,smoothstep(-.02,.22,y));
float sd=max(dot(d,uSun),0.);c+=uSunC*(pow(sd,600.)*6.+pow(sd,12.)*.35);
if(uStars>0.&&y>.15){vec2 g=floor(vec2(atan(d.z,d.x)*120.,y*120.));float h=hs(g);c+=step(.995,h)*uStars*(y-.15);}
if(uMoon>0.){c+=vec3(.92,.96,1.)*uMoon*(smoothstep(.99955,.9998,sd)*2.5+pow(sd,90.)*.18);}
if(uCloud>0.&&y>.0){vec2 q=d.xz/(y+.12)*.55+vec2(uT*.012,uT*.004);float n=fbm(q*1.6);float k=smoothstep(.48,.78,n)*smoothstep(.0,.18,y)*uCloud;
vec3 cc=mix(uCG,uCC,smoothstep(.0,.5,y)+n*.3);c=mix(c,cc,k*.85);}
c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}