varying vec3 p;
uniform float time;
uniform vec2 size;
uniform vec3 celebration;

uniform sampler2D pieces;
uniform float reflectionStrength;
const float H=.8660254;

float hexRadius(vec2 q){
  vec2 a=abs(q);
  return max(a.y,dot(a,vec2(H,.5)));
}

void main(){
  vec2 screen=gl_FragCoord.xy/size-.5;
  vec2 v=(cameraPosition.xy-p.xy)/(cameraPosition.z-p.z);
  // Silk-like bands of reflected colour, with very fine caustic lines.
  vec2 q=p.xy*.12;
  float t=time*.165;
  vec2 warp=q+.52*sin(q.yx*1.6+t)+.22*cos(q.xy*2.7-t*.7);
  float veil=sin(warp.x+.74*warp.y+t)*.5+.5;
  float arc=length(warp+vec2(.7*cos(t),.4*sin(t)))-1.96;
  float wave=sin(dot(warp,vec2(.85,-.54))+.4*t);
  vec3 violet=vec3(.37,.075,.59);
  vec3 blue=vec3(.025,.39,.62);
  vec3 light=mix(violet,blue,veil);
  vec3 col=vec3(.022,.037,.098)+light*(.15+.28*wave*wave);
  col+=light*(.17*exp(-abs(arc)*3.)+.15*exp(-abs(arc)*48.));
  col+=vec3(.25,.07,.07)*pow(.5+.5*sin(warp.y+1.6*warp.x-t),6.)*.37;
  // Fine moving caustics follow the larger bands.
  float thread=arc+.14*sin(6.*wave+t*3.);
  col+=light*.24*exp(-abs(thread)*23.);
  float r=hexRadius(p.xy);
  col+=celebration*exp(-abs(r-9.)*.55)*(.28+.09*wave);
  col*=.53+.47*smoothstep(8.,11.,r);
  col+=blue*.44*exp(-abs(r-8.3)*1.6);
  // Mirror the light from the rail and the glass across the tabletop.
  float rail=hexRadius(p.xy-v*(-p.z-.25))-8.27;
  col+=vec3(.17,.55,.95)*(.3*exp(-abs(rail)*12.)+.09*exp(-abs(rail)*2.));
  vec2 uv=(p.xy-v*(.22-p.z))/20.+.5;
  vec3 reflection=texture2D(pieces,uv,3.).rgb;
  col+=reflectionStrength*(reflection*.5+texture2D(pieces,uv,5.).rgb*.28);
  col*=1.-smoothstep(.2,.8,length(screen))*.55;
  // Fade the distant tabletop into the clear colour at grazing angles.
  col=mix(col,vec3(16.,24.,51.)/255.,smoothstep(27.,62.,length(p.xy)));
  gl_FragColor=vec4(col,1.);
}
