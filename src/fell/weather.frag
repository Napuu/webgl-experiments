#version 300 es
#include "common.glsl"
flat in int kind;
in float opacity,phase;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=length(p);
  if(kind==0){
    color=vec4(1.,.457,.093,opacity*exp(-r*4.4)*(1.-smoothstep(.64,1.,r)));
  }else if(kind==1){
    float curl=clouds(p*2.2+phase*.47);
    color=vec4(.476,.508,.581,opacity*(1.-smoothstep(.01,.96,r))*(.21+curl*1.6));
  }else if(kind==3){
    p.y=p.y*8.+.17*sin(p.x*6.+phase);
    if(abs(p.y)>1.)discard;
    float powder=noise(p*vec2(2.,3.)+phase)+.42*noise(p*vec2(4.,13.)+phase);
    color=vec4(.46,.548,.68,opacity*powder*(1.-smoothstep(.0,1.,length(p))));
  }else{
    vec2 axis=normalize(vec2(1.63+.32*phase,1.));
    float d=length(vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))*1.91));
    color=vec4(.597,.685,.8,opacity*(1.-smoothstep(.19,1.,d)));
  }
}
