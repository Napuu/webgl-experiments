uniform vec4 current;
uniform float time;
uniform float size;
uniform vec2 pointer;
uniform float strength;
varying vec4 dye;

mat2 rotateBy(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

void main() {
  float t = time;
  float u = position.y;
  float h = position.z;
  // Differential rotation draws the dye into filaments.
  float a = position.x + t * (0.32 - 0.13 * u);
  float r = 3.1 + 1.85 * u + 0.42 * sin(3.0*a - t + 2.0*u);
  vec3 p = vec3(r*cos(a), h, r*sin(a));
  p.y += 0.92*sin(2.0*a + t*0.52 + u) + 0.38*cos(5.0*a - t + 3.0*u);

  // Roll the sheet around a moving circular core, then fold it with finer waves.
  vec2 section = vec2(r - 3.15, p.y);
  section = rotateBy(4.5*exp(-0.65*dot(section, section)) + 0.8*sin(a+t*0.6)) * section;
  p.xz *= (3.15 + section.x) / r;
  p.y = section.y;
  p += 0.33*sin(p.zxy*1.65 + t*0.69);
  p += 0.095*sin(p.yzx*4.3 - t*0.83);
  p += 0.032*sin(p.zxy*9.2 + t);

  vec3 view = (modelViewMatrix * vec4(p, 1.0)).xyz;
  // Cast the pointer ray to each parcel's depth.
  vec2 center = -view.z * pointer / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  vec2 d = view.xy - center;
  float dz = -view.z - current.x;
  float eddy = sin(dot(view, vec3(1.2, -0.8, 0.7)) + t*1.3);
  float swirl = strength * exp(-dot(d,d)*current.w - 0.045*dz*dz);
  swirl *= 0.85 + 0.15*eddy;
  view.xy = center + rotateBy(5.0*current.y*swirl)*d;
  view.z += (current.z + 0.6*eddy)*swirl;
  gl_Position = projectionMatrix * vec4(view, 1.0);
  float depth = -view.z;
  gl_PointSize = size * clamp(sqrt(8.0 / max(depth, 0.1)), 0.75, 1.85);

  float band = sin(3.0*position.x + 5.0*u + t*0.35);
  vec3 ink = mix(vec3(0.09,0.19,1.0), vec3(0.05,0.94,0.98), 0.5+0.5*band);
  ink = mix(ink, vec3(1.0,0.27,0.13), smoothstep(0.42,0.85,u));
  float light = 0.12 + 0.23*pow(abs(sin(17.0*u + 2.0*a)), 12.0);
  dye = vec4(ink + swirl*0.4, light*smoothstep(0.25,2.0,depth)*(1.0-smoothstep(8.0,21.0,depth)));
}
