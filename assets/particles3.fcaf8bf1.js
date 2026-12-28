import"./modulepreload-polyfill.c7c6310f.js";import{W as X,S as Y,P as Q,B as $,i as J,a as E,j as N,d as Z,A as ee,G as te,k as ne,M as k,V as ae,l as oe}from"./three.module.0e95c56b.js";import{S as ie}from"./stats.min.9233e90c.js";function re(){const e=navigator.audioSession;e&&(e.type="playback");const t=new AudioContext;t.resume().catch(console.error);const n=t.createGain();n.gain.value=0,n.connect(t.destination);const l=t.createBufferSource();l.loop=!0;const m=t.createGain();l.connect(m).connect(n),fetch(new URL("/webgl-experiments/assets/waves.d27d57b7.mp3",self.location)).then(i=>i.arrayBuffer()).then(i=>t.decodeAudioData(i)).then(i=>{l.buffer=i,l.start()}).catch(console.error);const x=t.createBufferSource(),G=t.createBuffer(1,t.sampleRate*3,t.sampleRate),_=G.getChannelData(0);for(let i=0;i<_.length;i++)_[i]=Math.random()*2-1;x.buffer=G,x.loop=!0;const b=t.createBiquadFilter();b.type="bandpass",b.Q.value=1.2;const z=t.createGain();z.gain.value=0;const W=t.createStereoPanner();return x.connect(b).connect(z).connect(W).connect(n),x.start(),{resume(){y&&!document.hidden&&t.state!=="running"&&t.resume().catch(console.error)},sync(){const i=y&&!document.hidden;this.resume(),n.gain.setTargetAtTime(i?.72:0,t.currentTime,.08),m.gain.setTargetAtTime(P?1:0,t.currentTime,.25)},update(i,U){const S=t.currentTime;z.gain.setTargetAtTime(i*.32,S,.055),b.frequency.setTargetAtTime(180+680*i,S,.055),W.pan.setTargetAtTime(Math.max(-1,Math.min(1,U)),S,.04)}}}let a,y=!1,P=!0,A=!0;function B(){a!=null||(a=re()),y=!y,a.sync()}function se(e){!a||!e?B():a.resume()}window.addEventListener("touchend",()=>a==null?void 0:a.resume(),{passive:!0});window.addEventListener("pageshow",()=>a==null?void 0:a.sync());document.addEventListener("visibilitychange",()=>a==null?void 0:a.sync());window.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey||e.altKey||e.repeat)){switch(e.key.toLowerCase()){case" ":e.preventDefault(),B();return;case"m":P=!P;break;case"s":A=!A;break;default:return}a==null||a.sync()}});function ce(e,t){a==null||a.update(y&&A?e:0,t)}var le=`uniform vec4 current;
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
}`,ue=`varying vec4 dye;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  float edge = min(0.18, 0.5 * fwidth(radius));
  float coverage = 1.0 - smoothstep(0.35 - edge, 0.35 + edge, radius);
  gl_FragColor = vec4(dye.rgb, dye.a * coverage);
}`;const o=document.querySelector("canvas"),M=new X({canvas:o});M.setClearColor(132370);const V=new Y,d=new Q(54,1,.1,40),f=new URLSearchParams(location.search).has("stats")?new ie:null;f&&document.body.append(f.dom);const D=matchMedia("(pointer: coarse)").matches?28e4:8e5,v=new Float32Array(D*3);for(let e=0;e<v.length;e+=3)v[e]=Math.random()*Math.PI*2,v[e+1]=Math.random()*2-1,v[e+2]=Math.pow(Math.random(),4)*(Math.random()-.5);const F=new $;F.setAttribute("position",new J(v,3));const u={time:{value:0},size:{value:1},pointer:{value:new E},current:{value:new N(6,1,1,.45)},strength:{value:0}},de=new Z({uniforms:u,vertexShader:le,fragmentShader:ue,transparent:!0,depthWrite:!1,blending:ee}),T=8,L=new te;V.add(L);const j=Array.from({length:4},(e,t)=>{const n=new ne(F,de);return n.frustumCulled=!1,n.position.z=-T*(t+1),n.rotation.set(.65*Math.sin(t*2),t*1.7,.6*Math.cos(t*2)),L.add(n),n});function C(){M.setPixelRatio(Math.min(devicePixelRatio,3));const{clientWidth:e,clientHeight:t}=o;M.setSize(e,t,!1),d.aspect=e/t;const n=1-k.smoothstep(d.aspect,.55,1);L.rotation.z=n*Math.PI/2,d.fov=54+14*n,d.updateProjectionMatrix(),u.size.value=Math.max(1.8,Math.sqrt(o.width*o.height/D)*1.35)}C();new ResizeObserver(C).observe(o);window.addEventListener("resize",C);const h=new E,I=u.current.value.clone(),s=k.randFloat,g=()=>Math.random()<.5?-1:1;function H(e){return{start:e,duration:s(2.2,4.2),direction:g(),height:s(-.4,.4),slope:s(-.38,.38),bend:g()*s(.15,.45),turns:Math.random()<.4?2:1,vertical:Math.random()<(d.aspect<1?.7:.2),travel:g()*s(3,5),spin:g()*s(.65,1.1),falloff:s(.25,.55),power:s(.3,.48)}}let r=H(2);function K(e){r=H(e+s(4,10))}function pe(e){const t=(e-r.start)/r.duration;if(t<0)return 0;if(t>=1)return K(e),0;const n=Math.PI*t,l=2*t-1;return h.set(r.direction*l*1.25,r.height+r.slope*l+r.bend*Math.sin(r.turns*n)),r.vertical&&h.set(h.y,h.x),I.set(7.5-r.travel*Math.cos(n),r.spin,-Math.sign(r.travel)*2.8,r.falloff),Math.sin(n)**2}let p=!1,c,w=0;o.onpointerdown=e=>{!e.isPrimary||e.button!==0||c||(o.setPointerCapture(e.pointerId),c=e)};function O(e){if(!c||e.pointerId!==c.pointerId)return;const t=Math.hypot(e.clientX-c.clientX,e.clientY-c.clientY);if(!p&&t<(e.pointerType==="touch"?12:6))return;const n=Math.max(.008,(e.timeStamp-c.timeStamp)/1e3),l=t/(n*Math.min(o.clientWidth,o.clientHeight));w=Math.max(w,Math.min(1,l)),h.set(e.clientX/o.clientWidth*2-1,1-e.clientY/o.clientHeight*2),p||(I.set(s(4,8),g()*s(.65,1),s(-1,1),s(.35,.6)),u.pointer.value.copy(h)),c=e,p=!0}o.onpointermove=O;function R(e){e.pointerId===(c==null?void 0:c.pointerId)&&(e.type==="pointerup"&&(O(e),e.pointerType==="touch"?se(p):p||B()),c=void 0,p&&K(u.time.value),p=!1)}o.onpointerup=R;o.onpointercancel=R;o.onlostpointercapture=R;function q(e,t){return t.set(1.25*Math.min(1,d.aspect)*Math.sin(.46*e),.65*Math.sin(.68*e+.4),-2.25*e)}const fe=new ae,he=new oe;M.setAnimationLoop(()=>{f==null||f.begin();const e=Math.min(he.getDelta(),.15),t=u.time.value+=e;q(t,d.position),d.lookAt(q(t+1.4,fe));for(const m of j)m.position.z>d.position.z+T&&(m.position.z-=j.length*T);const n=p?0:pe(t),l=p?.09+.26*w:n*r.power;u.current.value.lerp(I,1-Math.exp(-7*e)),ce(Math.max(w,n),h.x),w*=Math.exp(-7*e),u.pointer.value.lerp(h,1-Math.exp(-12*e)),u.strength.value=k.damp(u.strength.value,l,p?4:12,e),M.render(V,d),f==null||f.end()});
