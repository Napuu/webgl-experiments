varying vec3 p;
varying vec3 n;
varying float face;
uniform vec3 tint;
uniform float pulse;
uniform float opacity;
uniform float time;
void main(){
  vec3 v = normalize(cameraPosition-p);
  vec3 ray = reflect(-v,n);
  float rim = 1.-max(0.,dot(n,v));
  float bevel = 4.*face*(1.-face);
  // Long reflections move across the glass as the viewing angle changes.
  vec2 ceiling = p.xy + ray.xy*12.;
  float strip = abs(dot(ceiling,vec2(.84,.54))+2.+2.7*sin(time*.59));
  float spec = .44*exp(-strip*strip*.33)+.29*exp(-abs(strip-2.6)*8.);
  float shine = pow(max(0.,dot(ray,normalize(vec3(-.6,.4,.7)))),26.);
  vec2 uv = p.xy-.12*v.xy;
  float y = uv.y/.8660254;
  vec3 k = vec3(y,uv.x-.5*y,uv.x+.5*y);
  vec3 d = abs(fract(k+.5)-.5);
  float grid = min(d.x,min(d.y,d.z));
  float facet = fract(dot(floor(k),vec3(.417,.637,.243)));
  float shimmer = sin(1.7*p.x+p.y+time*.95)*.5+.5;
  float core = .62+.23*facet+.16*shimmer+.38*exp(-grid*29.);
  vec3 col = tint*core + tint*tint*.22;
  if(face<.01) col = tint*(.4+.22*shimmer+.4*rim);
  col += (tint+.48)*(bevel*.95+.22*rim*rim);
  col += vec3(.8,.94,1.)*(spec+.39*shine);
  col += (tint+.35)*pulse;
  float alpha=mix(.55,.91,1.-face)+.24*bevel+.3*spec+.14*rim;
  gl_FragColor=vec4(col,opacity*min(1.,alpha));
}
