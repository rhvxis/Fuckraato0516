
attribute vec3 aP;attribute vec4 aN;attribute vec4 aC;attribute vec4 aL;
uniform mat4 uVP,uM,uSVP;uniform mat4 uB[16];uniform float uEG[16];uniform float uAT;
varying vec3 vC,vN,vW;varying vec4 vL;varying highp vec4 vS;varying float vE;
void main(){int bi=int(aN.w+.5);mat4 m=uM*uB[bi];vec4 w=m*vec4(aP,1.);vW=w.xyz;vN=(m*vec4(aN.xyz,0.)).xyz;
vC=aC.rgb;vE=aC.a*uEG[bi];float ca=aC.a*255.;
if(ca>250.5&&ca<252.5){float ph=uAT*1.7+aP.y*3.+abs(aP.x)*4.;vE=.9*uEG[bi];
if(ca<251.5)vC=mix(vec3(.2,.94,1.),vec3(1.,.3,.7),.5+.5*sin(ph));else vC=.55+.45*cos(6.2832*(fract(ph*.15)+vec3(0.,.33,.67)));}
vL=aL;vS=uSVP*w;gl_Position=uVP*w;}