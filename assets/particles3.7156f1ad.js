import"./modulepreload-polyfill.c7c6310f.js";import{W as K,S as U,P as X,B as Y,i as O,a as C,d as Q,A as $,j as J,V as N,M as Z,k as ee}from"./three.module.118b29a9.js";import{S as te}from"./stats.min.9233e90c.js";function ne(){const e=new AudioContext,t=e.createGain();t.gain.value=0,t.connect(e.destination);const n=e.createBufferSource();n.loop=!0;const u=e.createGain();n.connect(u).connect(t),fetch(new URL("/webgl-experiments/assets/waves.d27d57b7.mp3",self.location)).then(a=>a.arrayBuffer()).then(a=>e.decodeAudioData(a)).then(a=>{n.buffer=a,n.start()}).catch(console.error);const l=e.createBufferSource(),P=e.createBuffer(1,e.sampleRate*3,e.sampleRate),A=P.getChannelData(0);for(let a=0;a<A.length;a++)A[a]=Math.random()*2-1;l.buffer=P,l.loop=!0;const f=e.createBiquadFilter();f.type="bandpass",f.Q.value=1.2;const y=e.createGain();y.gain.value=0;const k=e.createStereoPanner();return l.connect(f).connect(y).connect(k).connect(t),l.start(),{sync(){const a=g&&!document.hidden;a&&e.resume().catch(console.error),t.gain.setTargetAtTime(a?.72:0,e.currentTime,.08),u.gain.setTargetAtTime(x?1:0,e.currentTime,.25)},update(a,F){const M=e.currentTime;y.gain.setTargetAtTime(a*.32,M,.055),f.frequency.setTargetAtTime(180+680*a,M,.055),k.pan.setTargetAtTime(Math.max(-1,Math.min(1,F)),M,.04)}}}let i,g=!1,x=!0,b=!0;function L(){i!=null||(i=ne()),g=!g,i.sync()}document.addEventListener("visibilitychange",()=>i==null?void 0:i.sync());window.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey||e.altKey||e.repeat)){switch(e.key.toLowerCase()){case" ":e.preventDefault(),L();return;case"m":x=!x;break;case"s":b=!b;break;default:return}i==null||i.sync()}});function ae(e,t){i==null||i.update(g&&b?e:0,t)}var ie=`uniform float time;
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
  
  float a = position.x + t * (0.32 - 0.13 * u);
  float r = 3.1 + 1.85 * u + 0.42 * sin(3.0*a - t + 2.0*u);
  vec3 p = vec3(r*cos(a), h, r*sin(a));
  p.y += 0.92*sin(2.0*a + t*0.52 + u) + 0.38*cos(5.0*a - t + 3.0*u);

  
  vec2 section = vec2(r - 3.15, p.y);
  section = rotateBy(4.5*exp(-0.65*dot(section, section)) + 0.8*sin(a+t*0.6)) * section;
  p.xz *= (3.15 + section.x) / r;
  p.y = section.y;
  p += 0.33*sin(p.zxy*1.65 + t*0.69);
  p += 0.095*sin(p.yzx*4.3 - t*0.83);
  p += 0.032*sin(p.zxy*9.2 + t);

  vec3 view = (modelViewMatrix * vec4(p, 1.0)).xyz;
  
  vec2 center = -view.z * pointer / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  vec2 d = view.xy - center;
  float swirl = strength * exp(-dot(d,d)*0.45);
  view.xy = center + rotateBy(5.0*swirl)*d;
  view.z += 1.5*swirl;
  gl_Position = projectionMatrix * vec4(view, 1.0);
  float depth = -view.z;
  gl_PointSize = size * clamp(sqrt(8.0 / max(depth, 0.1)), 0.75, 1.85);

  float band = sin(3.0*position.x + 5.0*u + t*0.35);
  vec3 ink = mix(vec3(0.09,0.19,1.0), vec3(0.05,0.94,0.98), 0.5+0.5*band);
  ink = mix(ink, vec3(1.0,0.27,0.13), smoothstep(0.42,0.85,u));
  float light = 0.12 + 0.23*pow(abs(sin(17.0*u + 2.0*a)), 12.0);
  dye = vec4(ink + swirl*0.4, light*smoothstep(0.25,2.0,depth)*(1.0-smoothstep(8.0,21.0,depth)));
}`,oe=`varying vec4 dye;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  float edge = min(0.18, 0.5 * fwidth(radius));
  float coverage = 1.0 - smoothstep(0.35 - edge, 0.35 + edge, radius);
  gl_FragColor = vec4(dye.rgb, dye.a * coverage);
}`;const r=document.querySelector("canvas"),m=new K({canvas:r});m.setClearColor(132370);const I=new U,p=new X(54,1,.1,40),s=new URLSearchParams(location.search).has("stats")?new te:null;s&&document.body.append(s.dom);const R=matchMedia("(pointer: coarse)").matches?28e4:8e5,h=new Float32Array(R*3);for(let e=0;e<h.length;e+=3)h[e]=Math.random()*Math.PI*2,h[e+1]=Math.random()*2-1,h[e+2]=Math.pow(Math.random(),4)*(Math.random()-.5);const W=new Y;W.setAttribute("position",new O(h,3));const d={time:{value:0},size:{value:1},pointer:{value:new C},strength:{value:0}},re=new Q({uniforms:d,vertexShader:ie,fragmentShader:oe,transparent:!0,depthWrite:!1,blending:$}),S=8,T=Array.from({length:4},(e,t)=>{const n=new J(W,re);return n.frustumCulled=!1,n.position.z=-S*(t+1),n.rotation.set(.65*Math.sin(t*2),t*1.7,.6*Math.cos(t*2)),I.add(n),n});function _(){m.setPixelRatio(Math.min(devicePixelRatio,3)),m.setSize(innerWidth,innerHeight),p.aspect=innerWidth/innerHeight,p.updateProjectionMatrix(),d.size.value=Math.max(1.8,Math.sqrt(r.width*r.height/R)*1.35)}_();window.addEventListener("resize",_);const w=new C;let j=2,q=1,G=0,D=0;const se=2.4,H=.36;function ce(e){const t=(e-j)/se;if(t<0)return 0;if(t>=1)return V(e),0;const n=Math.sin(Math.PI*t);return w.set(q*(2*t-1)*1.25,G+D*n),H*n*n}function V(e){j=e+4+Math.random()*6,q=Math.random()<.5?-1:1,G=Math.random()-.5,D=(Math.random()-.5)*.7}let c=!1,o,v=0;r.onpointerdown=e=>{!e.isPrimary||e.button!==0||o||(r.setPointerCapture(e.pointerId),o=e)};function E(e){if(!o||e.pointerId!==o.pointerId)return;const t=Math.hypot(e.clientX-o.clientX,e.clientY-o.clientY);if(!c&&t<6)return;const n=Math.max(.008,(e.timeStamp-o.timeStamp)/1e3),u=t/(n*Math.min(innerWidth,innerHeight));v=Math.max(v,Math.min(1,u)),w.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),o=e,c=!0}r.onpointermove=E;function z(e){e.pointerId===(o==null?void 0:o.pointerId)&&(e.type==="pointerup"&&(E(e),c||L()),o=void 0,c&&V(d.time.value),c=!1)}r.onpointerup=z;r.onpointercancel=z;r.onlostpointercapture=z;function B(e,t){return t.set(1.25*Math.sin(.46*e),.65*Math.sin(.68*e+.4),-2.25*e)}const le=new N,de=new ee;m.setAnimationLoop(()=>{s==null||s.begin();const e=Math.min(de.getDelta(),.15),t=d.time.value+=e;B(t,p.position),p.lookAt(B(t+1.4,le));for(const l of T)l.position.z>p.position.z+S&&(l.position.z-=T.length*S);const n=c?1:ce(t),u=c?0:n/H;ae(Math.max(v,u),w.x),v*=Math.exp(-7*e),d.pointer.value.lerp(w,1-Math.exp(-12*e)),d.strength.value=Z.damp(d.strength.value,n,c?4:12,e),m.render(I,p),s==null||s.end()});
