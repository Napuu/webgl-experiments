#version 300 es
#include "common.glsl"
in vec2 screen;
out vec4 color;

void main(){
  vec2 p=screen*lens+shift;
  float y=p.y;
  // First light is still below the horizon, under a bank of low cloud.
  float dawn=exp(-abs(p.x+.21)*2.7);
  float band=exp(-max(0.,y+.009)*16.);
  vec3 sky=mix(vec3(.29,.335,.445),vec3(.047,.105,.191),smoothstep(.0,.28,y));
  sky+=dawn*band*vec3(.45,.19,.08);
  vec2 wind=vec2(time*.013,0);
  vec2 uv=vec2(p.x*3.9,p.y*23.+p.x*.52);
  float wisp=clouds(uv-wind);
  float cloud=clouds(uv*1.83+vec2(0.,wisp*1.7)-wind);
  float cover=smoothstep(.33,.69,cloud+.21*(wisp-.48));
  sky=mix(sky,sky*vec3(.59,.7,.84),cover);
  sky+=vec3(.168,.063,.029)*dawn*exp(-abs(y-.012)*61.)*(1.-cover);

  // Broad low summits across the valley, fading into the inversion.
  for(int i=0;i<5;i++){
    float layer=float(i);
    float x=p.x*(2.5+layer*.35)+layer*17.;
    float hill=-.017-layer*.021+.014*noise(vec2(x,15.2))+.008*cos(x*2.6+layer)
               +.004*noise(vec2(x*2.8,11.3))+.001*noise(vec2(x*13.,3.));
    float forest=smoothstep(.7,3.8,layer);
    float trees=(noise(vec2(x*260.,layer))+.57*noise(vec2(x*550.,layer)))*forest;
    float below=hill-y;
    float mask=smoothstep(-.0006,.0006,below+trees*.005);
    vec3 ridge=mix(vec3(.295,.314,.423),vec3(.06,.118,.181),layer*.25);
    ridge+=vec3(.157,.056,.042)*dawn*(1.-layer*.22);
    float detail=clouds(vec2(x*4.,y*71.));
    ridge+=(detail-.45)*.078+.032*forest*(trees-.6);
    float mist=smoothstep(.0,.031,below+.017*(detail-.47));
    ridge=mix(ridge,vec3(.39,.425,.528),mist*.42);
    sky=mix(sky,ridge,mask);
  }
  color=vec4(finishColor(sky,screen,gl_FragCoord.xy),1.);
}
