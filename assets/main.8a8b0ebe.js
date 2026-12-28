import{e as K,M as U,W as _e,S as Ie,P as je,V as oe,f as X,g as ie,h as we,c as se,i as ye,E as be,I as We,j as Be,k as Me,A as De,l as Fe,D as Ue,Q as Ge}from"./three.module.dddebb19.js";const Ve={flight:new URL("/webgl-experiments/assets/flight.ec211d05.wav",self.location),drift:new URL("/webgl-experiments/assets/drift.190f5035.mp3",self.location)};function Se(){const e=new AudioContext,t=e.createGain(),a=e.createGain(),o=e.createGain();o.connect(t),t.gain.value=a.gain.value=0,a.connect(t),t.connect(e.destination);const i={};async function n(c){const s=await fetch(Ve[c]);if(!s.ok)throw new Error("Missing audio: "+c);const u=await e.decodeAudioData(await s.arrayBuffer());if(i[c]=u,c==="drift"){const f=e.createBufferSource();f.buffer=u,f.loop=!0,f.connect(a),f.start(),a.gain.setTargetAtTime(j?.24:0,e.currentTime,.55)}}for(const c of["flight","drift"])n(c).catch(console.warn);function r(c,s,u){const f=i.flight;if(!f||e.state!=="running")return;const h=e.createBufferSource();h.buffer=f,h.playbackRate.value=s;const d=e.createStereoPanner();d.pan.value=Math.max(-.8,Math.min(.8,c));const w=e.createGain();w.gain.value=u,h.connect(d).connect(w).connect(o),h.start()}return{context:e,master:t,music:a,effects:o,play:r}}let v,A=!1,j=!0,I=!0;function ce(){if(!v)return;const{context:e,master:t,music:a}=v,o=A&&!document.hidden;o&&e.resume(),t.gain.setTargetAtTime(o?1:0,e.currentTime,.025),a.gain.setTargetAtTime(j?.24:0,e.currentTime,.25)}function me(){v!=null||(v=Se()),A=!A,ce()}function Z(e,t=!1){t&&!A?(v!=null||(v=Se()),A=!0,j=e==="music",I=e==="effects"):e==="music"?j=!j:I=!I,v&&v.effects.gain.setTargetAtTime(I?1:0,v.context.currentTime,.015),ce()}function Oe(){return{music:A&&j,effects:A&&I}}document.addEventListener("visibilitychange",ce);function Qe(e){!A||!I||document.hidden||v==null||v.play(e%2?.58:-.58,.85+Math.random()*.32,.76)}function Ke(e,t){const a=document.querySelector("#controls"),o=l=>a.querySelector("#"+l);let i=0;function n(){a.classList.add("visible"),window.clearTimeout(i),i=window.setTimeout(()=>a.classList.remove("visible"),3200)}function r(){const l=Oe();for(const y of["music","effects"])o(y).setAttribute("aria-pressed",String(l[y]))}function c(l){const{seconds:y,slowest:C,fastest:p}=t(l);o("pace").textContent=y.toFixed(2)+" s",o("slower").disabled=C,o("faster").disabled=p}c(0),o("slower").onclick=()=>c(-1),o("faster").onclick=()=>c(1),o("pace").onclick=()=>c(0);for(const l of["music","effects"])o(l).onclick=()=>{Z(l,!0),r()};a.addEventListener("pointerdown",n),a.addEventListener("click",n),window.addEventListener("keydown",l=>{if(!(l.ctrlKey||l.metaKey||l.altKey||l.repeat)){switch(l.key.toLowerCase()){case"+":case"=":c(1);break;case"-":case"\u2212":c(-1);break;case"0":c(0);break;case" ":if(a.contains(l.target))return;l.preventDefault(),me();break;case"m":Z("music");break;case"s":Z("effects");break;default:return}r(),a.classList.contains("visible")&&n()}});let s=.29,u=.84,f=0,h=!1,d,w=0,x=0,z=!1;e.addEventListener("pointerdown",l=>{!l.isPrimary||l.button!==0||d!==void 0||(d=l.pointerId,w=l.clientX,x=l.clientY,l.buttons&&e.setPointerCapture(d))});function E(l){if(l.pointerId!==d)return;const y=l.clientX-w,C=l.clientY-x;if(!z&&Math.hypot(y,C)<6)return;z=!0,a.classList.remove("visible");const p=Math.min(e.clientWidth,e.clientHeight);s-=y*4/p,C&&(h=!0,u=Math.max(.19,Math.min(1.42,u+C*1.6/p))),w=l.clientX,x=l.clientY}e.addEventListener("pointermove",E);function S(l){l.pointerId===d&&(l.type==="pointerup"&&E(l),d=void 0,!z&&l.type==="pointerup"&&(l.pointerType==="mouse"?me():n(),r()),z=!1)}return e.addEventListener("pointerup",S),e.addEventListener("pointercancel",S),e.addEventListener("lostpointercapture",S),l=>(d===void 0&&(s+=l*.056,f+=l,h||(u=.84+.14*Math.sin(.148*f))),{angle:s,elevation:u})}const ke=Math.sqrt(3)/2;function ze(e,t){const a=t-17,o=9-e;return(e+t)%2===0?[[a,o],[a-1,o-1],[a+1,o-1]]:[[a,o-1],[a+1,o],[a-1,o]]}const Y=Array.from({length:18},(e,t)=>{const a=Math.max(8-t,t-9);return Array.from({length:35-2*a},(o,i)=>{const n=i+a;return{r:t,i:n,up:(t+n)%2===0,vertices:ze(t,n)}})}).flat(),re=[[[[0,0]],[[0,1]]],[[[0,0],[0,1]],[[0,0],[1,0]],[[0,1],[0,2]]],[[[0,0],[0,1],[0,2]],[[0,0],[0,1],[1,0]],[[0,0],[1,-1],[1,0]],[[0,0],[1,0],[1,1]],[[0,1],[0,2],[0,3]],[[0,1],[0,2],[1,2]]],[[[0,0],[1,-1],[1,0],[1,1]],[[0,1],[0,2],[0,3],[1,2]]],[[[0,0],[0,1],[0,2],[0,3]],[[0,0],[0,1],[1,-1],[1,0]],[[0,0],[1,-1],[1,0],[2,-1]],[[0,0],[1,0],[1,1],[2,1]],[[0,1],[0,2],[0,3],[0,4]],[[0,1],[0,2],[1,2],[1,3]]],[[[0,0],[0,1],[0,2],[1,0]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[1,-2],[1,-1],[1,0]],[[0,0],[1,0],[1,1],[1,2]],[[0,1],[0,2],[1,1],[1,2]]],[[[0,0],[0,1],[0,2],[0,3],[0,4]],[[0,0],[0,1],[1,-1],[1,0],[2,-1]],[[0,0],[1,-1],[1,0],[2,-2],[2,-1]],[[0,0],[1,0],[1,1],[2,1],[2,2]],[[0,1],[0,2],[0,3],[0,4],[0,5]],[[0,1],[0,2],[1,2],[1,3],[2,3]]],[[[0,0],[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,0],[1,2]],[[0,0],[0,1],[0,2],[1,1],[1,2]],[[0,0],[0,1],[1,0],[1,1],[1,2]],[[0,0],[0,2],[1,0],[1,1],[1,2]],[[0,1],[0,2],[1,0],[1,1],[1,2]]],[[[0,0],[0,1],[0,2],[0,3],[1,0]],[[0,0],[0,1],[0,2],[1,-1],[1,0]],[[0,0],[0,1],[0,2],[1,2],[1,3]],[[0,0],[0,1],[1,-2],[1,-1],[1,0]],[[0,0],[0,1],[1,0],[1,1],[2,1]],[[0,0],[1,-1],[1,0],[2,-1],[2,0]],[[0,0],[1,-3],[1,-2],[1,-1],[1,0]],[[0,0],[1,0],[1,1],[1,2],[1,3]],[[0,0],[1,0],[1,1],[2,0],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,4]],[[0,1],[0,2],[1,1],[1,2],[2,1]],[[0,1],[0,2],[1,2],[1,3],[1,4]]],[[[0,0],[0,1],[0,2],[0,3],[1,2]],[[0,0],[0,1],[1,-1],[1,0],[1,1]],[[0,0],[1,-1],[1,0],[1,1],[1,2]],[[0,0],[1,-1],[1,0],[1,1],[2,-1]],[[0,0],[1,-1],[1,0],[1,1],[2,1]],[[0,0],[1,-2],[1,-1],[1,0],[1,1]],[[0,0],[1,-2],[1,-1],[1,0],[2,-1]],[[0,0],[1,0],[1,1],[1,2],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,2]],[[0,1],[0,2],[0,3],[1,1],[1,2]],[[0,1],[0,2],[0,3],[1,2],[1,3]],[[0,1],[0,2],[1,1],[1,2],[1,3]]],[[[0,0],[1,-1],[1,0],[1,1],[1,2],[2,1]],[[0,0],[1,-2],[1,-1],[1,0],[1,1],[2,-1]],[[0,1],[0,2],[0,3],[1,1],[1,2],[1,3]]],[[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5]],[[0,0],[0,1],[1,-1],[1,0],[2,-2],[2,-1]],[[0,0],[1,-1],[1,0],[2,-2],[2,-1],[3,-2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6]],[[0,1],[0,2],[1,2],[1,3],[2,3],[2,4]]],[[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]]],[[[0,0],[0,1],[0,2],[1,-2],[1,-1],[1,0]],[[0,0],[0,1],[0,2],[1,2],[1,3],[1,4]],[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1]],[[0,0],[1,-3],[1,-2],[1,-1],[1,0],[2,-3]],[[0,0],[1,0],[1,1],[1,2],[1,3],[2,3]],[[0,1],[0,2],[1,1],[1,2],[2,1],[2,2]]],[[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0]],[[0,0],[0,1],[0,2],[0,3],[0,4],[1,4]],[[0,0],[0,1],[0,2],[1,-1],[1,0],[2,-1]],[[0,0],[0,1],[0,2],[1,2],[1,3],[2,3]],[[0,0],[0,1],[1,-1],[1,0],[2,-1],[2,0]],[[0,0],[0,1],[1,0],[1,1],[2,1],[2,2]],[[0,0],[1,-1],[1,0],[2,-3],[2,-2],[2,-1]],[[0,0],[1,-4],[1,-3],[1,-2],[1,-1],[1,0]],[[0,0],[1,0],[1,1],[1,2],[1,3],[1,4]],[[0,0],[1,0],[1,1],[2,1],[2,2],[2,3]],[[0,1],[0,2],[1,1],[1,2],[2,0],[2,1]],[[0,1],[0,2],[1,2],[1,3],[2,2],[2,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,-1],[1,0],[1,2]],[[0,0],[0,1],[0,2],[1,0],[1,1],[2,1]],[[0,0],[0,1],[0,2],[1,0],[1,2],[1,3]],[[0,0],[0,1],[0,2],[1,1],[1,2],[2,1]],[[0,0],[0,1],[1,0],[1,1],[1,2],[1,3]],[[0,0],[0,2],[0,3],[1,0],[1,1],[1,2]],[[0,0],[1,-1],[1,0],[2,-1],[2,0],[2,1]],[[0,0],[1,0],[1,1],[2,-1],[2,0],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,3],[1,4]],[[0,1],[0,2],[0,4],[1,2],[1,3],[1,4]],[[0,1],[0,2],[1,-1],[1,0],[1,1],[1,2]]],[[[0,0],[0,1],[0,2],[0,3],[1,-1],[1,0]],[[0,0],[0,1],[1,-3],[1,-2],[1,-1],[1,0]],[[0,0],[1,-1],[1,0],[2,-1],[2,0],[3,0]],[[0,0],[1,0],[1,1],[2,0],[2,1],[3,0]],[[0,1],[0,2],[0,3],[0,4],[1,4],[1,5]],[[0,1],[0,2],[1,2],[1,3],[1,4],[1,5]]],[[[0,0],[0,1],[0,2],[0,3],[0,4],[1,2]],[[0,0],[0,1],[1,-1],[1,0],[1,1],[2,-1]],[[0,0],[1,-2],[1,-1],[1,0],[1,1],[1,2]],[[0,0],[1,-2],[1,-1],[1,0],[2,-2],[2,-1]],[[0,0],[1,0],[1,1],[1,2],[2,1],[2,2]],[[0,1],[0,2],[1,1],[1,2],[1,3],[2,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,1],[1,2]],[[0,0],[0,1],[1,-1],[1,0],[1,1],[1,2]],[[0,0],[0,2],[1,0],[1,1],[1,2],[2,1]],[[0,0],[1,-1],[1,0],[1,1],[2,-1],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3]],[[0,1],[0,2],[1,0],[1,1],[1,2],[1,3]]],[[[0,0],[0,1],[0,2],[0,3],[1,2],[1,3]],[[0,0],[0,1],[1,-1],[1,0],[1,1],[2,1]],[[0,0],[0,1],[1,-2],[1,-1],[1,0],[1,1]],[[0,0],[1,-1],[1,0],[1,1],[1,2],[2,-1]],[[0,0],[1,-2],[1,-1],[1,0],[1,1],[2,1]],[[0,0],[1,-2],[1,-1],[1,0],[2,-1],[2,0]],[[0,0],[1,-3],[1,-2],[1,-1],[1,0],[2,-1]],[[0,0],[1,0],[1,1],[1,2],[1,3],[2,1]],[[0,0],[1,0],[1,1],[1,2],[2,0],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,1],[1,2]],[[0,1],[0,2],[1,1],[1,2],[1,3],[1,4]],[[0,1],[0,2],[1,1],[1,2],[1,3],[2,1]]],[[[0,0],[0,1],[0,2],[0,3],[1,0],[1,2]],[[0,0],[0,1],[0,2],[1,-1],[1,0],[1,1]],[[0,0],[0,1],[0,2],[1,1],[1,2],[1,3]],[[0,0],[0,1],[1,0],[1,1],[1,2],[2,1]],[[0,0],[0,2],[1,-1],[1,0],[1,1],[1,2]],[[0,0],[0,2],[1,0],[1,1],[1,2],[1,3]],[[0,0],[1,-1],[1,0],[1,1],[2,-1],[2,0]],[[0,0],[1,-1],[1,0],[1,1],[2,0],[2,1]],[[0,1],[0,2],[0,3],[0,4],[1,2],[1,4]],[[0,1],[0,2],[0,3],[1,0],[1,1],[1,2]],[[0,1],[0,2],[0,3],[1,2],[1,3],[1,4]],[[0,1],[0,2],[1,0],[1,1],[1,2],[2,1]]],[[[0,0],[0,1],[1,-2],[1,-1],[1,0],[2,-1]],[[0,0],[1,-1],[1,0],[1,1],[1,2],[1,3]],[[0,0],[1,-1],[1,0],[1,1],[2,-2],[2,-1]],[[0,0],[1,-1],[1,0],[1,1],[2,1],[2,2]],[[0,0],[1,-1],[1,0],[2,-2],[2,-1],[2,0]],[[0,0],[1,-3],[1,-2],[1,-1],[1,0],[1,1]],[[0,0],[1,0],[1,1],[2,0],[2,1],[2,2]],[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2]],[[0,1],[0,2],[0,3],[0,4],[0,5],[1,4]],[[0,1],[0,2],[0,3],[1,1],[1,2],[2,1]],[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],[[0,1],[0,2],[1,2],[1,3],[1,4],[2,3]]]],he=re.reduce((e,t)=>e+t[0].length,0);function Xe(e){const t=Array.from({length:e},()=>({remaining:he,blocked:!1,winner:!1,dim:0,clock:0}));function a(){for(const n of t)n.remaining=he,n.blocked=n.winner=!1,n.dim=0}function o(n,r){t[n.player].remaining-=n.ids.length;const c=Math.min(...t.map(s=>s.remaining));t.forEach((s,u)=>{s.winner=r&&s.remaining===c,s.blocked=n.blocked[u]})}function i(n){for(const r of t)r.dim=U.damp(r.dim,r.blocked&&!r.winner?1:0,3,n),r.clock+=n*(1-.88*r.dim)}return{reset:a,place:o,update:i,seats:t}}function Ye(e,t,a){const o=e.projectionMatrix.elements;t.applyMatrix4(e.matrixWorldInverse);const i=-t.z;function n(r,c){const s=c/r;return s*i-a*Math.hypot(1,s)}t.x=U.clamp(t.x,-n(o[0],.86),n(o[0],.86)),t.y=U.clamp(t.y,-n(o[5],.92-o[9]),n(o[5],.92+o[9])),t.applyMatrix4(e.matrixWorld)}const $e=re.map(([e])=>e.map(([t,a])=>ze(t,a))),ee=new K;function Je(e,t,a,o,i){const n=a*2.39996+t*1.72,r=Math.sqrt((a+.5)/re.length),c=n+.29*Math.sin(.46*o+t),s=r*Math.cos(c)+.065*Math.sin(o*.83+n*3),u=r*Math.sin(c)+.065*Math.cos(o*.74+n*2),f=e.aspect>=1.2,h=(t%2?-1:1)*(f?-.691-.117*s+.081*u:-.46-.31*s),d=(t<2?1:-1)*(f?.525+.328*u:.76+.099*u-.064*s),w=1.4+.83*Math.sin(o*.94+n),x=e.projectionMatrix.elements[5];ee.set(h*e.aspect/x,(d+e.projectionMatrix.elements[9])/x,-1).applyQuaternion(e.quaternion);const z=e.position.length()*1.15,E=Math.min(z,(e.position.z-w)/Math.max(-ee.z,.001));i.copy(e.position).addScaledVector(ee,E);const S=f?Math.min(.032,.02*e.aspect):Math.min(.027,.047*e.aspect);return E*S/x}var le=`varying vec3 p;
varying vec3 n;
varying float face;
void main(){
  face = abs(normal.z);
  p = (modelMatrix * vec4(position,1.)).xyz;
  n = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}`,Ne=`varying vec3 p;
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
    
    vec2 delta = abs(q-impact.xy);
    float ring = max(delta.y,dot(delta,vec2(H,.5)))-.35-3.4*impact.z;
    float energy = (1.-impact.z)*(1.-impact.z);
    col += impactTint*energy*(.31*exp(-abs(ring)*3.)+
      .92*exp(-abs(ring)*8.)*line(grid,.034));
    col *= 1.-.4*smoothstep(7.5,7.8,r);
    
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
}`,Ze=`varying vec3 p;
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
}`,et=`varying vec3 p;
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
  
  float thread=arc+.14*sin(6.*wave+t*3.);
  col+=light*.24*exp(-abs(thread)*23.);
  float r=hexRadius(p.xy);
  col+=celebration*exp(-abs(r-9.)*.55)*(.28+.09*wave);
  col*=.53+.47*smoothstep(8.,11.,r);
  col+=blue*.44*exp(-abs(r-8.3)*1.6);
  
  float rail=hexRadius(p.xy-v*(-p.z-.25))-8.27;
  col+=vec3(.17,.55,.95)*(.3*exp(-abs(rail)*12.)+.09*exp(-abs(rail)*2.));
  vec2 uv=(p.xy-v*(.22-p.z))/20.+.5;
  vec3 reflection=texture2D(pieces,uv,3.).rgb;
  col+=reflectionStrength*(reflection*.5+texture2D(pieces,uv,5.).rgb*.28);
  col*=1.-smoothstep(.2,.8,length(screen))*.55;
  
  col=mix(col,vec3(16.,24.,51.)/255.,smoothstep(27.,62.,length(p.xy)));
  gl_FragColor=vec4(col,1.);
}`;const G=document.querySelector("canvas"),D=new _e({canvas:G,antialias:!0});D.setClearColor(1054771);const W=new Ie,m=new je(33,1,.1,350);m.up.set(0,0,1);const $={value:0},qe={value:new oe};function J(){var o,i;const e=window.visualViewport,t=Math.min(document.documentElement.clientWidth,(o=e==null?void 0:e.width)!=null?o:innerWidth),a=Math.min(document.documentElement.clientHeight,(i=e==null?void 0:e.height)!=null?i:innerHeight);!t||!a||(G.style.width=t+"px",G.style.height=a+"px",m.aspect=t/a,m.updateProjectionMatrix(),D.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(4e6/(t*a)))),D.setSize(t,a,!1),D.getDrawingBufferSize(qe.value))}J();window.addEventListener("resize",J);var xe;(xe=window.visualViewport)==null||xe.addEventListener("resize",J);new ResizeObserver(J).observe(document.documentElement);function tt(e){const t=document.createElement("canvas");t.width=t.height=e;const a=t.getContext("2d"),o=e/20;a.setTransform(o,0,0,-o,e/2,e/2);const i=new Me(t);return{texture:i,clear(){a.clearRect(-10,-10,20,20),i.needsUpdate=!0},draw({ids:n,player:r}){const c=Ce(n.map(s=>Y[s].vertices));a.beginPath();for(const s of c.getPoints())a.lineTo(s.x,s.y);a.closePath(),a.fillStyle="#"+H[r].getHexString(),a.fill(),a.lineWidth=.055,a.strokeStyle="black",a.stroke(),i.needsUpdate=!0}}}const O=tt(512),F={value:new X(0)},ae={value:new K(0,0,1)},Te={value:new X(0)},fe=new ie(new we(200,200),new se({vertexShader:le,fragmentShader:et,uniforms:{time:$,size:qe,celebration:F,pieces:{value:O.texture},reflectionStrength:{value:1}}}));fe.position.z=-1.65;W.add(fe);const nt=new ye(Array.from({length:6},(e,t)=>new oe(Math.cos(t*Math.PI/3),Math.sin(t*Math.PI/3)).multiplyScalar(9.45))),Ee=new be(nt,{depth:.42,bevelSize:.09,bevelThickness:.085,bevelSegments:3});Ee.translate(0,0,-.505);W.add(new ie(Ee,new se({vertexShader:le,fragmentShader:Ne,uniforms:{time:$,impact:ae,impactTint:Te,celebration:F}})));function Ce(e){const t=new Map;for(const n of e)n.forEach((r,c)=>{const s=n[(c+1)%3];t.delete([s,r].join())||t.set([r,s].join(),[...r,...s])});const a=new Map(Array.from(t.values(),([n,r,c,s])=>[n+","+r,[c,s]])),o=[];let i=a.values().next().value;for(let n=0;n<t.size;n++)o.push(new oe(i[0]*.5,i[1]*ke)),i=a.get(i.join());return new ye(o)}const H=[2518015,16721495,16755724,3537219].map(e=>new X(e)),R=Xe(H.length),Q=document.createElement("canvas");Q.width=Q.height=128;const ue=Q.getContext("2d"),Ae=ue.createRadialGradient(64,64,0,64,64,64);for(let e=0;e<=16;e++)Ae.addColorStop(e/16,`rgba(255,255,255,${(1-e/16)**3})`);ue.fillStyle=Ae;ue.fillRect(0,0,128,128);const T=new We(new we(3.2,3.2),new Be({map:new Me(Q),blending:De,transparent:!0,depthWrite:!1}),Y.length);Y.forEach(({r:e,i:t,up:a},o)=>{T.setMatrixAt(o,new Fe().makeTranslation((t-17)*.5,(9-e-(a?2/3:1/3))*ke,.01)),T.setColorAt(o,new X(0))});T.renderOrder=-1;T.instanceColor.setUsage(Ue);W.add(T);function at(e,t){const a=H[t],o=new be(Ce(e),{depth:.19,bevelOffset:-.082,bevelSize:.043,bevelThickness:.043,bevelSegments:3}),i=new se({vertexShader:le,fragmentShader:Ze,uniforms:{time:$,tint:{value:a},pulse:{value:0},opacity:{value:1}},transparent:!0}),n=new ie(o,i);o.computeBoundingBox();const r=o.boundingBox.getCenter(new K);o.translate(-r.x,-r.y,0),n.position.set(r.x,r.y,.05),W.add(n),o.computeBoundingSphere();const c=o.boundingSphere;return{piece:n,target:n.position.clone(),radius:c.radius+c.center.length()}}const N=new Worker("/webgl-experiments/assets/bot.worker.f3f46995.js",{type:"module"});let B;N.onmessage=({data:e})=>{B=e};N.postMessage(null);let g=[];function ot(e){return H.flatMap((t,a)=>$e.map((o,i)=>{const n=e.findIndex(c=>c.player===a&&c.piece===i),r=n<0?o:e[n].ids.map(c=>Y[c].vertices);return{...at(r,a),player:a,index:i,turn:n}}))}let te=[];const L=[{gap:2.5,flight:1.5},{gap:1.65,flight:1.28},{gap:1.05,flight:1.08},{gap:.68,flight:.92},{gap:.43,flight:.79},{gap:.26,flight:.71},{gap:.16,flight:.66},{gap:.11,flight:.65},{gap:.07,flight:.63},{gap:.04,flight:.62},{gap:.015,flight:.6}],Pe=6;let q=Pe,b=0,k=0,_=0,M=0;const it=Ke(G,e=>{q=e===0?Pe:U.clamp(q+e,0,L.length-1);const{gap:t,flight:a}=L[q];return{seconds:t+a,slowest:q===0,fastest:q===L.length-1}}),ne=new K,st=new Ge,P=e=>Math.max(0,Math.min(1,e));function ct(e){if(B&&(!g.length||b===g.length&&k>7)){const i=g.length?0:14;te.forEach(({piece:n})=>{W.remove(n),n.geometry.dispose(),n.material.dispose()}),T.instanceColor.array.fill(0),T.instanceColor.needsUpdate=!0,te=ot(B),b=i,k=0,M=0,R.reset(),O.clear(),g=B;for(const n of g.slice(0,i))O.draw(n),R.place(n,!1);B=void 0,N.postMessage(null)}if(k+=e,b<g.length&&(!M&&k>=L[q].gap?(M=L[q].flight,_=Math.min(e,k-L[q].gap),Qe(g[b].player)):M&&(_+=e),M&&_>=M)){k=_-M,M=0;const i=g[b++];O.draw(i),R.place(i,b===g.length)}R.update(e);const t=b===g.length?k:-1,a=t-4;fe.material.uniforms.reflectionStrength.value=1-P(a/2),F.value.set(0);const o=P(t*2)*(1-P(a/1.8));R.seats.forEach((i,n)=>{i.winner&&F.value.add(H[n])}),F.value.multiplyScalar(o*(.78+.22*Math.sin(t*5))),ae.value.z=1,ne.set(1,0,0).applyQuaternion(m.quaternion),te.forEach(({piece:i,player:n,index:r,target:c,turn:s,radius:u})=>{const f=R.seats[n],h=s===b&&M>0,d=s<0||s>=b&&!h,w=s>=0&&s===b-1;w&&(ae.value.set(c.x,c.y,P(k/.54)),Te.value.copy(H[n]));const x=f.clock,z=t-1.42*s/g.length,E=f.winner&&s>=0?Math.exp(-(((z-.22)/.24)**2))+.66*Math.exp(-(((z-2.1)/.32)**2)):0,S=P((a-Math.max(s,0)*.017)/1.4),l=r*2.4+n,y=i.material.uniforms,C=h?_/M:d?0:1,p=U.smoothstep(C,0,1);if(C<1){const V=Je(m,n,r,x,i.position);i.position.lerp(c,p);const pe=Math.sin(p*Math.PI);i.position.addScaledVector(ne,pe*.9*Math.sin(l)),i.position.z+=4.65*pe*(1+.75*(p-.5)),i.scale.setScalar(V+(1-V)*p),i.rotation.set((1-p)*.25*Math.cos(x*.59+l),(1-p)*.26*Math.sin(x*.7+l),(1-p)*(1.8*Math.sin(l+x*.31))),i.quaternion.premultiply(st.setFromAxisAngle(ne,.48*(1-p))),Ye(m,i.position,u*i.scale.x)}else i.position.copy(c),i.position.z+=.65*S*S+.54*E,i.rotation.set(0,0,0),i.scale.setScalar(1);const He=f.dim*(d?.77:.29);if(y.opacity.value=(1-S)*(d?.88:1)*(1-He),d){y.pulse.value=s===b?.24*P(1+(k-L[q].gap)/.16):0;return}const de=(f.winner?.16*P(t*2)+.55*E:0)+.24*(1-p)+(w||h?.56*Math.exp(-(h?M-_:k)*11):0);y.pulse.value=de;const Re=H[n].clone().multiplyScalar((1-S)*(.19*(1-f.dim*.6)+de)*p);for(const V of g[s].ids)T.setColorAt(V,Re)}),T.instanceColor.needsUpdate=!0}let ve=!1;const rt=document.querySelector("video");let ge=performance.now();function Le(e){if(rt.src){N.terminate();return}const t=Math.min(.08,(e-ge)/1e3);ge=e,$.value+=t;const{angle:a,elevation:o}=it(t),i=Math.sin(o),n=Math.cos(o),r=9.6,c=1/Math.tan(m.fov*Math.PI/360),s=Math.max(Math.max(26,29.4+18.6*(o-.84),36*i+1),Math.hypot(r*n,(m.aspect>=1.2?55:38)/m.aspect,m.aspect<1.2?52:0));m.position.set(Math.sin(a)*n,-Math.cos(a)*n,i).multiplyScalar(s),m.lookAt(0,0,0),m.projectionMatrix.elements[9]=-c*r*r*i*n/(s*s-r*r*n*n),m.updateMatrixWorld(),ct(t),D.render(W,m),!ve&&g.length&&(ve=!0,G.dispatchEvent(new Event("hexasready"))),requestAnimationFrame(Le)}requestAnimationFrame(Le);
