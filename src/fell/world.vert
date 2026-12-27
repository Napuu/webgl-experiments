#version 300 es
#include "common.glsl"
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 albedo;
layout(location=3) in float kind;
layout(location=4) in vec2 uv;
out vec2 woodUV;
out vec3 pos,n,tint;
flat out int material;

void main(){
  woodUV=uv;
  pos=position;
  n=normal;
  tint=albedo;
  material=int(kind);
  gl_Position=project(pos);
}
