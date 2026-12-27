varying vec3 p;
varying vec3 n;
uniform float time;
uniform vec3 impact;
uniform vec3 impactTint;
uniform vec3 celebration;
const float H = .8660254;
float line(float d,float w){
  float aa = max(fwidth(d),.001)*.65;
  return 1.-smoothstep(w-aa,w+aa,abs(d));
}
void main(){
  vec2 q = p.xy;
  vec2 a = abs(q);
  float r = max(a.y,dot(a,vec2(H,.5)));
  float t = a.y > r-.0001 ? a.x : abs(dot(a,vec2(-.5,H)));
  float light = .5+.5*sin(p.x*.4+p.y*.3+time*.57);
  vec3 ice = vec3(.32,.75,1.);
  vec3 col = vec3(.048,.09,.16) + vec3(.024,.043,.066)*light;
  if(r < 9.*H && n.z>.99){
    vec3 lattice = vec3(q.y/H,q.x+.5*q.y/H,q.x-.5*q.y/H);
    vec3 d = abs(fract(lattice+.5)-.5)*H;
    float grid = min(min(d.x,d.y),d.z);
    col += ice*(.15*line(grid,.012)+.042*exp(-20.*grid));
    col += ice*.22*line(length(d),.041);
    // A landing sends light along the triangular etching.
    vec2 delta = abs(q-impact.xy);
    float ring = max(delta.y,dot(delta,vec2(H,.5)))-.35-3.4*impact.z;
    float energy = (1.-impact.z)*(1.-impact.z);
    col += impactTint*energy*(.31*exp(-abs(ring)*3.)+
      .92*exp(-abs(ring)*8.)*line(grid,.034));
    col *= 1.-.4*smoothstep(7.5,7.8,r);
    // The six starting triangles have small concentric inlays.
    vec2 s = vec2(0.,5.333333*H);
    float mark = min(length(a-s), length(a-vec2(4.,2.666667*H)));
    col += ice*(line(mark-.145,.017)*.72+line(mark,.049)+.25*exp(-6.*mark));
  } else {
    float chase=pow(.5+.5*cos(3.*atan(q.y,q.x)-time*1.65),10.);
    ice+=celebration*(.8+chase);
    col *= .42;
    col+=ice*chase*(.42*exp(-abs(r-7.81)*13.)+.24*line(r-8.,.035));
    col += ice*(.54*line(r-7.81,.018)+.19*line(r-8.13,.011));
    float tick = abs(fract(t*5.+.5)-.5);
    col += ice*line(tick,.052)*line(r-8.,.039)*.43;
    col += ice*line(r-8.,.07)*line(t,.045);
    col += ice*(.18+light*.4)*smoothstep(8.15,8.24,r);
    if(n.z<.99){
      float z = p.z;
      col = vec3(.017,.036,.078)+ice*(.5*pow(abs(n.z),4.)+.055*light);
      col += ice*(.58*line(z+.25,.023)+.13*exp(-19.*abs(z+.25)));
    }
  }
  gl_FragColor=vec4(col,1.);
}
