import"./modulepreload-polyfill.c7c6310f.js";import{W as X,S as Y,P as Q,B as $,i as J,a as G,d as N,A as Z,G as ee,j as te,V as ne,M as _,k as ae}from"./three.module.34841c9d.js";import{S as oe}from"./stats.min.9233e90c.js";function ie(){const e=navigator.audioSession;e&&(e.type="playback");const t=new AudioContext;t.resume().catch(console.error);const n=t.createGain();n.gain.value=0,n.connect(t.destination);const l=t.createBufferSource();l.loop=!0;const p=t.createGain();l.connect(p).connect(n),fetch(new URL("/webgl-experiments/assets/waves.d27d57b7.mp3",self.location)).then(i=>i.arrayBuffer()).then(i=>t.decodeAudioData(i)).then(i=>{l.buffer=i,l.start()}).catch(console.error);const g=t.createBufferSource(),B=t.createBuffer(1,t.sampleRate*3,t.sampleRate),L=B.getChannelData(0);for(let i=0;i<L.length;i++)L[i]=Math.random()*2-1;g.buffer=B,g.loop=!0;const w=t.createBiquadFilter();w.type="bandpass",w.Q.value=1.2;const M=t.createGain();M.gain.value=0;const C=t.createStereoPanner();return g.connect(w).connect(M).connect(C).connect(n),g.start(),{resume(){m&&!document.hidden&&t.state!=="running"&&t.resume().catch(console.error)},sync(){const i=m&&!document.hidden;this.resume(),n.gain.setTargetAtTime(i?.72:0,t.currentTime,.08),p.gain.setTargetAtTime(b?1:0,t.currentTime,.25)},update(i,U){const x=t.currentTime;M.gain.setTargetAtTime(i*.32,x,.055),w.frequency.setTargetAtTime(180+680*i,x,.055),C.pan.setTargetAtTime(Math.max(-1,Math.min(1,U)),x,.04)}}}let a,m=!1,b=!0,S=!0;function P(){a!=null||(a=ie()),m=!m,a.sync()}function re(e){!a||!e?P():a.resume()}window.addEventListener("touchend",()=>a==null?void 0:a.resume(),{passive:!0});window.addEventListener("pageshow",()=>a==null?void 0:a.sync());document.addEventListener("visibilitychange",()=>a==null?void 0:a.sync());window.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey||e.altKey||e.repeat)){switch(e.key.toLowerCase()){case" ":e.preventDefault(),P();return;case"m":b=!b;break;case"s":S=!S;break;default:return}a==null||a.sync()}});function se(e,t){a==null||a.update(m&&S?e:0,t)}var ce=`uniform float time;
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
}`,le=`varying vec4 dye;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  float edge = min(0.18, 0.5 * fwidth(radius));
  float coverage = 1.0 - smoothstep(0.35 - edge, 0.35 + edge, radius);
  gl_FragColor = vec4(dye.rgb, dye.a * coverage);
}`;const o=document.querySelector("canvas"),f=new X({canvas:o});f.setClearColor(132370);const W=new Y,s=new Q(54,1,.1,40),d=new URLSearchParams(location.search).has("stats")?new oe:null;d&&document.body.append(d.dom);const j=matchMedia("(pointer: coarse)").matches?28e4:8e5,h=new Float32Array(j*3);for(let e=0;e<h.length;e+=3)h[e]=Math.random()*Math.PI*2,h[e+1]=Math.random()*2-1,h[e+2]=Math.pow(Math.random(),4)*(Math.random()-.5);const q=new $;q.setAttribute("position",new J(h,3));const u={time:{value:0},size:{value:1},pointer:{value:new G},strength:{value:0}},de=new N({uniforms:u,vertexShader:ce,fragmentShader:le,transparent:!0,depthWrite:!1,blending:Z}),z=8,A=new ee;W.add(A);const I=Array.from({length:4},(e,t)=>{const n=new te(q,de);return n.frustumCulled=!1,n.position.z=-z*(t+1),n.rotation.set(.65*Math.sin(t*2),t*1.7,.6*Math.cos(t*2)),A.add(n),n});function T(){f.setPixelRatio(Math.min(devicePixelRatio,3));const{clientWidth:e,clientHeight:t}=o;f.setSize(e,t,!1),s.aspect=e/t;const n=1-_.smoothstep(s.aspect,.55,1);A.rotation.z=n*Math.PI/2,s.fov=54+14*n,s.updateProjectionMatrix(),u.size.value=Math.max(1.8,Math.sqrt(o.width*o.height/j)*1.35)}T();new ResizeObserver(T).observe(o);window.addEventListener("resize",T);const v=new G;let E=2,D=1,V=0,F=0;const ue=2.4,H=.36;function pe(e){const t=(e-E)/ue;if(t<0)return 0;if(t>=1)return K(e),0;const n=Math.sin(Math.PI*t);return v.set(D*(2*t-1)*1.25,V+F*n),H*n*n}function K(e){E=e+4+Math.random()*6,D=Math.random()<.5?-1:1,V=Math.random()-.5,F=(Math.random()-.5)*.7}let c=!1,r,y=0;o.onpointerdown=e=>{!e.isPrimary||e.button!==0||r||(o.setPointerCapture(e.pointerId),r=e)};function O(e){if(!r||e.pointerId!==r.pointerId)return;const t=Math.hypot(e.clientX-r.clientX,e.clientY-r.clientY);if(!c&&t<(e.pointerType==="touch"?12:6))return;const n=Math.max(.008,(e.timeStamp-r.timeStamp)/1e3),l=t/(n*Math.min(o.clientWidth,o.clientHeight));y=Math.max(y,Math.min(1,l)),v.set(e.clientX/o.clientWidth*2-1,1-e.clientY/o.clientHeight*2),r=e,c=!0}o.onpointermove=O;function k(e){e.pointerId===(r==null?void 0:r.pointerId)&&(e.type==="pointerup"&&(O(e),e.pointerType==="touch"?re(c):c||P()),r=void 0,c&&K(u.time.value),c=!1)}o.onpointerup=k;o.onpointercancel=k;o.onlostpointercapture=k;function R(e,t){return t.set(1.25*Math.min(1,s.aspect)*Math.sin(.46*e),.65*Math.sin(.68*e+.4),-2.25*e)}const he=new ne,me=new ae;f.setAnimationLoop(()=>{d==null||d.begin();const e=Math.min(me.getDelta(),.15),t=u.time.value+=e;R(t,s.position),s.lookAt(R(t+1.4,he));for(const p of I)p.position.z>s.position.z+z&&(p.position.z-=I.length*z);const n=c?1:pe(t),l=c?0:n/H;se(Math.max(y,l),v.x),y*=Math.exp(-7*e),u.pointer.value.lerp(v,1-Math.exp(-12*e)),u.strength.value=_.damp(u.strength.value,n,c?4:12,e),f.render(W,s),d==null||d.end()});
