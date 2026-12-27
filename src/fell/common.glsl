precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

// Orthographic shear keeps the sun's grazing rays parallel to the depth axis.
vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
