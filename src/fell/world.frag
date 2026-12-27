#version 300 es
#include "common.glsl"
precision highp sampler2DShadow;
uniform sampler2DShadow shadowMap;
uniform vec3 pane;
in vec3 pos,n,tint;
in vec2 woodUV;
const int LOG=6, END_GRAIN=7, CORDWOOD=8;
flat in int material;
out vec4 color;

float sunlight(vec3 normal){
  vec3 uv=lightSpace(pos+normal*.026)*.5+.5;
  if(any(greaterThan(abs(uv-.5),vec3(.499))))return .54;
  uv.z-=.00073;
  float sun=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    sun+=texture(shadowMap,uv+vec3(float(i)*.00062,float(j)*.00085,0.));
  }
  return sun/9.;
}

float lightAt(vec3 source,vec3 normal,float size){
  vec3 d=source-pos;
  return (.16+.84*max(dot(normal,normalize(d)),0.))*size/(size+dot(d,d));
}

void main(){
  vec3 norm=normalize(n);
  vec3 ray=pos-eye;
  vec2 p=ray.xy/-ray.z;
  vec2 screen=(p-shift)/lens;
  float dawn=exp(-length(p-vec2(-.21,-.01))*6.);
  bool snow=material==1||material==5;
  vec3 base=tint;
  if(material==5){
    vec2 uv=pos.xz*vec2(1.4,6.);
    float crust=noise(uv)+.37*noise(uv*4.);
    norm=normalize(norm+vec3(.027*(noise(uv*3.)-.5),0.,(crust-.68)*.095));
    base*=.968+.048*crust;
  }
  // Each log has its own origin. Keep the fibres running along the trunk
  // and darken the narrow contact area between courses.
  float occlusion=1.;
  if(material==LOG || material==CORDWOOD){
    vec2 g=woodUV;
    g.y+=tint.r*9.;
    g.y+=.013*noise(g*vec2(2.,11.))+.003*sin(5.*g.x);
    float fibre=noise(g*vec2(2.4,74.));
    float crack=smoothstep(.69,.9,noise(g*vec2(1.16,46.)));
    float grey=smoothstep(.26,.77,noise(g*vec2(.92,7.))+.16*(fibre-.5));
    base=mix(base,vec3(.387,.366,.337),grey*.71);
    base*=.749+.481*fibre-.381*crack;
    float seam=abs(woodUV.y)/(material==LOG?.105:.078);
    occlusion=1.-.72*smoothstep(.7,1.,seam);
    occlusion*=1.-.26*smoothstep(1.8,2.25,pos.y);
  }
  if(material==END_GRAIN){
    float r=length(woodUV);
    float rings=sin(r*24.+noise(woodUV*3.)*2.);
    float angle=53.*tint.r;
    vec2 split=vec2(cos(angle),sin(angle));
    float check=abs(dot(woodUV,split)+.035*sin(11.*r));
    float depth=smoothstep(.11,.64,dot(woodUV,vec2(split.y,-split.x)));
    base*=.96+.094*rings+.24*(noise(woodUV*7.)-.5);
    base*=1.-.52*depth*(1.-smoothstep(.0,.13,check));
    occlusion=1.-.57*smoothstep(.71,1.,r);
  }
  // Use the board's own axes on the door, frame and pitched roof trim.
  if(material==2||material==4){
    vec2 g=woodUV;
    g.y+=.008*noise(g*vec2(2.,11.));
    float fibre=noise(g*vec2(2.6,64.));
    float split=smoothstep(.78,.93,noise(g*vec2(1.2,43.)));
    float worn=noise(g*vec2(4.,15.))+.16*fibre;
    float foot=1.-smoothstep(.23,.66,pos.y);
    float wear=smoothstep(.83,1.09,worn+.26*foot);
    base=mix(base,vec3(.36,.316,.261),.72*wear);
    base*=.835+.315*fibre-.229*split;
    occlusion=(1.-.17*foot)*(1.-.25*smoothstep(1.86,2.6,pos.y));
  }
  float direct=max(0.,dot(norm,normalize(vec3(-.24,.165,-1.))));
  float sun=sunlight(norm);
  float hemi=norm.y*.5+.5;
  vec3 col=base*mix(vec3(.175,.218,.287),vec3(.562,.605,.68),hemi);
  if(snow){
    col=base*mix(vec3(.064,.102,.164),vec3(.287,.375,.492),pow(hemi,1.58));
    col+=base*sun*vec3(.071,.058,.067)*smoothstep(.0,.44,direct);
    col+=base*vec3(.091,.046,.054)*dawn;
  }else{
    col+=base*vec3(.19,.132,.126)*direct*sun;
  }
  float fire=.95+.029*sin(3.*time)+.018*sin(8.7*time);
  col+=fire*lightAt(pane,norm,.34)*vec3(.33,.128,.03)*(snow?.56:1.);
  col*=occlusion;
  if(material==3){
    vec3 delta=pos-pane;
    vec2 uv=vec2(dot(delta.xz,vec2(.82,.573)),delta.y);
    float hot=exp(-length(uv+vec2(.075,.083))*2.45);
    float ice=smoothstep(.205,.414,max(abs(uv.x)*.8,abs(uv.y))+.158*(clouds(uv*31.)-.46));
    col=fire*mix(vec3(.47,.185,.049),vec3(1.,.616,.213),hot);
    col=mix(col,vec3(.31,.295,.286),.83*ice);
  }
  float mist=1.-exp(-.025*max(0.,length(ray)-24.));
  col=mix(col,vec3(.331,.387,.473),mist);
  col+=vec3(.124,.061,.056)*dawn*smoothstep(16.,33.,length(ray));
  color=vec4(finishColor(col,screen,gl_FragCoord.xy),1.);
}
