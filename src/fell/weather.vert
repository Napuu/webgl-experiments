#version 300 es
#include "common.glsl"
uniform vec3 chimney,pane;
uniform float height;
flat out int kind;
out float opacity,phase;
void main(){
  int i=gl_VertexID;
  float id=float(i);
  vec3 seed=vec3(hash(vec2(id,.47)),hash(vec2(id,3.54)),hash(vec2(id,92.)));
  vec3 p;
  float diameter;
  phase=id;
  if(i==0){
    kind=0;
    p=pane;
    diameter=1.86;
    opacity=.16;
    p.z+=.24;
  }else if(i<85){
    kind=1;
    float age=fract((id-1.)/84.+time*.113);
    float s=time-age*8.85;
    p=chimney+vec3(age*age*6.7+age*.42,age*1.49+.58*(1.-exp(-age*10.)),age*.47);
    p.xy+=age*vec2(.34*cos(2.2*s),.27*sin(s*1.8)+.22*cos(s*.9));
    phase=s;
    opacity=.123*(1.-age)*smoothstep(0.,.07,age);
    diameter=.33+age*2.47;
  }else if(i<142){
    // Wind scours the top of the drifts. Keep the powder below the windows.
    kind=3;
    float age=fract(seed.x+time*(.093+seed.z*.08));
    p=vec3(age*20.-10.,.15+seed.y*.36+.065*sin(time+id),4.3+seed.z*10.);
    phase=id+time*.21;
    diameter=2.2+seed.y*2.;
    opacity=.16*sin(age*3.14159)*(.65+.35*sin(time*1.1+seed.z*13.));
  }else{
    kind=2;
    float gust=.84*sin(time*.78)+.23*sin(time*1.51);
    float t=time*(.73+.57*seed.y);
    float fall=t*.9+.24*sin(t*1.5+id);
    p=vec3(mod(seed.x*37.+t*1.67+gust+.48*cos(id+t),37.)-18.5,
           mod(seed.y*16.-fall,16.)-4.,eye.z-.72-seed.z*35.);
    diameter=.016+.045*hash(seed.xy*31.);
    opacity=(.57+.43*seed.x)*smoothstep(.0,.068,seed.z);
    phase=gust;
  }
  gl_Position=project(p);
  float pixels=height*diameter/(2.*lens.y*gl_Position.w);
  gl_PointSize=kind==2?clamp(pixels,1.9,32.):pixels;
}
