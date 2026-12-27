#version 300 es
#include "common.glsl"
layout(location=0) in vec3 position;
void main(){
  gl_Position=vec4(lightSpace(position),1.);
}
