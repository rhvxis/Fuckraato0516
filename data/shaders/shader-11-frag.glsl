#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vC;varying vec2 vQ;varying float vL;uniform float uI,uWh;
void main(){float dx=max(max(-vQ.y,vQ.y-vL),0.);float r2=dx*dx+vQ.x*vQ.x;if(r2>1.)discard;float r=sqrt(r2);
const float T=.3;float q=min(r/T,1.);float n=sqrt(1.-q*q);float inT=1.-smoothstep(T*.82,T,r);
vec3 tube=mix(vC*(.6+.65*n),vec3(1.)*max(vC.r,max(vC.g,vC.b))*1.15,pow(n,5.)*.85*uWh)*inT;
float b=max(r-T*.6,0.)/(1.-T*.6);float halo=(exp(-b*b*5.)-.0067)*(1.-inT*.6);
gl_FragColor=vec4((tube+vC*halo*.55)*uI,1.);}