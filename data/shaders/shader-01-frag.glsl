
precision highp float;
uniform sampler2D uTex;uniform vec3 uCam,uR,uU,uN,uTint;uniform vec4 uImg;uniform vec2 uHS;uniform float uTime;varying vec3 vW;varying vec2 vQ;
void main(){vec3 v=normalize(vW-uCam);float vx=dot(v,uR),vy=dot(v,uU),vz=max(-dot(v,uN),.08);
vec2 p=vec2(vQ.x*uHS.x+vx/vz*uImg.z,vQ.y*uHS.y+vy/vz*uImg.w);vec2 uv=vec2(p.x/uImg.x+.5,.5-p.y/uImg.y);
vec2 e=min(uv,1.-uv);float ins=smoothstep(-.02,.02,min(e.x,e.y));vec3 c=texture2D(uTex,clamp(uv,.002,.998)).rgb;
c=(c-.5)*1.12+.48;c=mix(c*.3+uTint*.12,c,ins);
float ed=max(abs(vQ.x),abs(vQ.y));c*=1.-.22*smoothstep(.6,1.,ed);c+=uTint*.6*smoothstep(.93,1.,ed);
c*=.97+.03*sin(vW.y*55.-uTime*3.);c+=uTint*.1*smoothstep(.97,1.,sin(vW.y*2.2-uTime*1.6));
gl_FragColor=vec4(c,1.);}