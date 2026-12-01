
attribute vec3 aP;uniform mat4 uVP;uniform vec3 uC,uR,uU;uniform vec2 uHS;varying vec3 vW;varying vec2 vQ;
void main(){vQ=aP.xy;vec3 w=uC+uR*(aP.x*uHS.x)+uU*(aP.y*uHS.y);vW=w;gl_Position=uVP*vec4(w,1.);}