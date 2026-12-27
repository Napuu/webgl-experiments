var An=Object.defineProperty;var kn=(e,n,c)=>n in e?An(e,n,{enumerable:!0,configurable:!0,writable:!0,value:c}):e[n]=c;var en=(e,n,c)=>(kn(e,typeof n!="symbol"?n+"":n,c),c);import"./modulepreload-polyfill.c7c6310f.js";import{c as pn,m as Rn}from"./webglBoilerplate.1e3603dd.js";const Pn=[0,1,0],b=(e,n,c=1)=>[e[0]+c*n[0],e[1]+c*n[1],e[2]+c*n[2]],N=(e,n)=>[n*e[0],n*e[1],n*e[2]],K=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],Z=e=>N(e,1/(Math.hypot(...e)||1)),dn=(e,n,c)=>e+(n-e)*c,Q=e=>Math.max(0,Math.min(e,1)),q=Math.PI*2;let mn=54236;function f(){return mn=Math.imul(mn,1664525)+1013904223>>>0,mn/4294967296}const Fn=Float32Array.from({length:65536},()=>f()*2-1);function fn(e,n){return Fn[(e&255)+((n&255)<<8)]}const bn=e=>e*e*(3-2*e);function W(e,n){const c=Math.floor(e),m=Math.floor(n),v=bn(e-c),T=bn(n-m);return dn(dn(fn(c,m),fn(c+1,m),v),dn(fn(c,m+1),fn(c+1,m+1),v),T)}var M=(e=>(e[e.Matte=0]="Matte",e[e.Snow=1]="Snow",e[e.Timber=2]="Timber",e[e.Glass=3]="Glass",e[e.Plank=4]="Plank",e[e.Ground=5]="Ground",e[e.Log=6]="Log",e[e.EndGrain=7]="EndGrain",e[e.Cordwood=8]="Cordwood",e))(M||{});const sn=class{constructor(){en(this,"vertices",new Float32Array(sn.stride*16384));en(this,"indices",new Uint32Array(98304));en(this,"size",0);en(this,"count",0)}data(){return this.vertices.subarray(0,this.size)}elements(){return this.indices.subarray(0,this.count)}vertex(n,c,m,v,T=0,y=0){if(this.size===this.vertices.length){const _=new Float32Array(this.size*2);_.set(this.vertices),this.vertices=_}const w=this.size;return this.vertices.set(n,w),this.vertices.set(c,w+3),this.vertices.set(m,w+6),this.vertices[w+9]=v,this.vertices[w+10]=T,this.vertices[w+11]=y,this.size+=sn.stride,w/sn.stride}triangle(n,c,m){if(this.count===this.indices.length){const v=new Uint32Array(this.count*2);v.set(this.indices),this.indices=v}this.indices[this.count++]=n,this.indices[this.count++]=c,this.indices[this.count++]=m}grid(n,c,m){let v=this.size/sn.stride;for(let T=0;T<=c;T++)for(let y=0;y<=n;y++,v++)m(y/n,T/c),y&&T&&(this.triangle(v-n-2,v-1,v),this.triangle(v-n-2,v,v-n-1))}pole(n,c,m,v,T,y=6,w=0,_){const z=Z(b(c,n,-1)),p=Z(K(z,Math.abs(z[1])>.9?[1,0,0]:Pn)),a=K(z,p),h=o=>b(N(p,Math.cos(o*q)),a,Math.sin(o*q)),u=w===6||w===8,t=(o,r)=>{const l=N(h(o),r);return w===6&&(l[1]=Math.max(-.105,Math.min(.105,l[1]))),l},i=u?Math.hypot(...b(c,n,-1)):0,s=u?Math.sin(n[1]*412.7+n[0]*73.16)*13:0;if(this.grid(y,1,(o,r)=>{const l=h(o),g=t(o,r?v:m);this.vertex(b(r?c:n,g),l,T,w,s+r*i,g[1])}),_)for(const o of[-1,1]){const r=N(z,o),l=o>0?c:n,g=u?7:w,R=this.vertex(l,r,_,g);for(let E=0;E<=y;E++){const L=E/y,k=this.vertex(b(l,t(L,o>0?v:m)),r,_,g,Math.cos(L*q),Math.sin(L*q));E&&this.triangle(R,k-1,k)}}}pillow(n,c,m,v=0,T=0,y=10,w=1){const _=Math.cos(v),z=Math.sin(v),p=(a,h,u)=>[a*_-u*z,h,u*_+a*z];this.grid(y,Math.ceil(y*.55),(a,h)=>{const u=(h-.5)*Math.PI,t=Math.cos(u)*Math.cos(q*a),i=Math.cos(u)*Math.sin(q*a),s=Math.sin(u),o=Z(p(t/c[0]-T*s/c[1],s/c[1],i/c[2]));this.vertex(b(n,p(t*c[0],s*c[1]+T*t*c[0],i*c[2])),o,m,w)})}};let rn=sn;en(rn,"stride",12);const an=Math.cos(.61),hn=Math.sin(.61);function A(e,n,c){return[2.65+e*an-c*hn,n,c*an+e*hn]}const Un=A(.83,4.36,-.72),Ln=A(-1.26,1.31,2.96),Y=[.319,.268,.224],tn=[.407,.348,.277],on=[.094,.088,.08],G=[.088,.097,.106],xn=[.26,.152,.111],cn=[1,1,1],Dn=[.428,.193,.122];function Sn(e){function n(t,i,s,o,r,l,g,R=M.Timber,E=0,L=!1){const k=Math.cos(E),S=Math.sin(E);function d(x,P,O){const F=(x*o*k-P*r*S)*.5;return A(t+(L?O*l*.5:F),i+(x*o*S+P*r*k)*.5,s+(L?F:O*l*.5))}for(let x=0;x<3;x++)for(const P of[-1,1]){const O=(j,V)=>x===0?d(P,j,V):x===1?d(V,P,j):d(j,V,P),F=O(-1,-1),I=Z(K(b(O(1,-1),F,-1),b(O(-1,1),F,-1))),J=A(t,i,s);e.grid(1,1,(j,V)=>{const H=O(j*2-1,V*2-1),C=b(H,J,-1),nn=L?-hn*C[0]+an*C[2]:an*C[0]+hn*C[2],D=k*nn+S*C[1],U=k*C[1]-S*nn,B=R===M.Plank;e.vertex(H,N(I,L?-P:P),g,R,(B?U:D)+t*3.1+i*7.7,(B?D:U)+s*3.4+t*6.2)})}}const c=()=>N(Y,.71+f()*.5),m=()=>N(tn,.53+f()*.61),v=.21,T=()=>.119+.006*f(),y=()=>N(Y,.91+f()*.21),w=()=>N(tn,.84+f()*.19);for(let t=0;t<12;t++){const i=t*v-.135;for(const s of[-2.65,2.65]){const o=2.652+f()*.034,r=2.652+f()*.034,l=.96+f()*.08;e.pole(A(-o,i,s),A(r,i,s),T(),T(),N(y(),l),24,M.Log,w())}if(t<11)for(const s of[-2.41,2.41]){const o=i+v*.5;e.pole(A(s,o,-2.889-f()*.031),A(s,o,2.889+f()*.031),.121,T(),y(),24,M.Log,w())}}const _=3.12,z=.356,p=Math.atan(z);for(let t=0;t<4;t++){const i=2.385+t*v,s=y();e.grid(24,1,(o,r)=>{const l=Math.max(-v/2,Math.min(v/2,.121*Math.sin(q*o))),R=Math.max(0,(_-i-l-.025)/z)*(r*2-1),E=[-hn*Math.cos(q*o),Math.sin(q*o),an*Math.cos(q*o)];e.vertex(A(R,i+l,2.65+.121*Math.cos(q*o)),E,s,M.Log,R+t*4.3,l)})}for(const t of[-1,1])n(1.45*t,_-1.45*z,0,3.11,.146,6.51,on,M.Timber,-t*p),n(1.45*t,_-1.45*z,3.29,3.15,.187,.109,c(),M.Timber,-t*p),n(2.89*t,2.053,0,.118,.217,6.54,Y),n(t*1.52,_-1.52*z-.132,2.945,.135,.158,.58,on);for(const t of[-1.89,.52,2.7]){const i=-Math.sign(t)*p,s=_-Math.abs(t)*z;n(t,s,3.356,.41,.13,.021,xn,M.Matte,i);for(const o of[-1,1])n(t+o*.146,s+o*.146*Math.tan(i),3.37,.024,.024,.016,G)}function a(t,i){const s=.055*Math.sin(t*2+i*1.6)+.029*Math.cos(4*i-t)+.015*Math.sin(8*i+5*t),o=Math.max(0,Math.abs(t)-2.73,Math.abs(i)-3.08)/.29,r=.204*Math.exp(-((t-2.46)**2)*3)*(.5+.5*Math.cos(i*2.7)),l=_-z*Math.abs(t),g=.39+z*(Math.abs(t)-Math.hypot(t,.29))+s-r;return A(t,l+g*(1-o**3)+.025*o**3,i)}e.grid(108,105,(t,i)=>{const s=(t-.5)*6.04,o=(i-.5)*6.74,r=a(s,o),l=Z(K(b(a(s,o+.01),r,-1),b(a(s+.01,o),r,-1)));e.vertex(r,l,cn,M.Snow)});for(let t=0;t<28;t++){const i=f()*6.2-3.1;e.pole(A(2.94,2.13,i),A(2.94,1.949-f()*.25,i),.015,.002,[.39,.48,.54],5)}n(-1.26,1.31,2.813,1.099,.943,.098,on),n(-1.26,1.31,2.869,.857,.665,.031,cn,M.Glass);for(const t of[-1,1])n(-1.26+t*.475,1.31,2.923,.106,.892,.138,m(),M.Plank),n(-1.26,1.31+t*.387,2.93,1.137,.116,.159,Y);n(-1.26,1.31,2.912,.043,.686,.054,on),n(-1.26,1.302,2.915,.88,.036,.054,on),e.pillow(A(-1.25,1.005,2.998),[.565,.067,.095],cn,.61,-.045);const h=[.36,.307,.248];n(.51,1.087,2.772,1.165,1.959,.07,on);for(let t=0;t<5;t++)n(.51+(t-2)*.181,1.085,2.831,.177,1.773,.054,N(Dn,.91+.15*f()),M.Plank);for(const t of[-1,1])n(.51+t*.537,1.071,2.824,.14,1.861,.21,h,M.Plank),n(.51+t*.476,1.075,2.92,.025,1.859,.036,tn,M.Plank);n(.51,2.062,2.844,1.252,.145,.213,h),n(.51,.153,2.881,1.18,.084,.162,Y);for(const t of[.49,1.68]){n(.796,t,2.872,.379,.052,.025,G,M.Matte),n(.967,t,2.922,.048,.128,.057,G,M.Matte);for(const i of[.649,.785,.921])e.pole(A(i,t,2.882),A(i,t,2.897),.013,.011,G,6,M.Matte,Y)}n(.194,1.077,2.868,.073,.197,.025,G,M.Matte),n(.197,1.105,2.896,.047,.044,.058,G,M.Matte),n(.262,1.105,2.93,.164,.038,.045,G,M.Matte),n(.51,.279,2.87,.901,.123,.032,Y);for(let t=0;t<2;t++){const i=3.12+t*.345,s=.104-t*.128;n(.51,s,i,1.343,.157,.352,c());for(const o of[-1,1])e.pillow(A(.51+o*.597,s+.083,i),[.183,.041,.19],cn,.61)}n(.83,2.967,-.72,.839,.108,.745,G,M.Matte,-p);const u=(t,i,s,o,r)=>e.pole(A(.83,t,-.72),A(.83,t+i,-.72),s,o,r,14,M.Matte,r);u(2.846,1.43,.107,.099,G),u(3.022,.436,.254,.118,xn),u(3.8,.084,.116,.116,xn),u(4.209,.054,.123,.123,G);for(const t of[-1,1])n(.83+t*.104,4.319,-.72,.019,.164,.022,G);u(4.394,.074,.184,.029,G);for(const t of[-1.49,2.58])e.pole(A(2.998,0,t),A(2.963,1.48,t),.051,.045,Y,7,M.Timber,tn);for(let t=0;t<25;t++){const i=-1.351+t*.155,s=Math.floor(7.7+1.65*Math.sin(t*.24)+f()*1.5);for(let o=0;o<s;o++){const r=o*.134+.04,l=i+o%2*.0775;e.pole(A(2.49,r,l),A(2.973+f()*.062,r,l+f()*.008),.078,.078,Y,10,M.Cordwood,m()),o===s-1&&e.pillow(A(2.82,r+.087,l),[.297,.067+f()*.038,.139],cn,.61)}}n(1.773,.36,3.29,.463,.454,.058,Y,M.Plank,.205),n(1.817,.154,3.328,.469,.074,.042,G,M.Matte,.205),e.pole(A(1.74,.462,3.308),A(1.456,1.82,2.828),.033,.027,tn,8,M.Timber),n(1.456,1.815,2.861,.237,.056,.075,tn,M.Timber,.175)}const Cn=[.13,.098,.092];function ln(e){const n=1-Q(e);return Math.sqrt(1-n*n)}function Nn(e,n,c,m,v){const T=(f()-.41)*c*(.06+.19*v),y=v*v*c*(f()-.35)*.145,w=s=>b(n,[T*s*s+y*s**7,s*c,.17*T*s**3]);for(let s=0;s<10;s++){const o=r=>c*(.021-.019*r);e.pole(w(s/10),w((s+1)/10),o(s/10),o((s+1)/10),Cn,7)}const _=(.17+.083*f())*(1-.39*v),z=Math.floor(29+m*23+f()*11),p=.057+f()*.15,a=7+f()*6,h=f()*q;function u(s,o){const r=W(h+Math.cos(o)*1.36+s*2.7,s*6.7+Math.sin(o)*1.36),l=Math.cos(o+.86*Math.sin(h+s*11)),g=Math.sin(h+s*19+1.6*Math.sin(o));return Q(.08+.83*v+.22*l+.26*g+.53*r)}for(let s=0;s<z;s++){let o=function(D,U){const B=q*D,X=U*V,$=ln(U*3.4)*ln((1-U)*2.65),vn=.5+.5*Math.cos(U*10+nn),zn=1+.105*Math.sin(B*3+nn+U*7)+.086*Math.sin(B*2-U*10),wn=H*$*zn*(1.13-.41*vn+C*U*.31),_n=b(I(X),L,Math.cos(B)*wn*1.24+H*.18*Math.sin(U*7+nn));return b(_n,[0,H*(.57-.26*U)+Math.sin(B)*wn,0])};const r=s/z,l=p+(.965-p)*(r+.007*Math.sin(r*a*q)),g=w(l),R=s*2.4+h+f()*.85,E=[Math.cos(R),0,Math.sin(R)],L=[-E[2],0,E[0]],k=Math.sin(h+l*a*q),S=Q(v+.18*k+.16*E[0]+.23*(f()-.5)),d=W(h+s*3.1,n[0]),x=Q(u(l,R)+.29*d),P=c*_*(.1+(1-l)**.73)*(.64+.55*f()+.12*k),O=.14+.36*f()+x*.64,F=c*(.011+.023*x)+P*.031,I=D=>b(b(g,E,D*P),[0,-P*O*D**1.55,0]),J=N([.077,.134,.152],.72+f()*.43),j=N([1,1,1],.58+.29*l+.13*f());if(e.pole(g,I(.59),F*.69,F*.42,J,5),e.pole(I(.59),I(1),F*.42,.005,J,5),m>0&&S<.8)for(let D=0;D<m*5+4;D++){const U=.14+.82*f(),B=P*(1.15-U)*(.23+.2*f()),X=b(b(b(I(U),E,B*.42),L,B*(D%2?1:-1)),[0,-B*(.52+.8*f()),0]);e.pole(I(U),X,F*.61,.004,J,5);const $=x+.37*W(s*2.8,D*.41);$>.36&&D%2===0&&e.pillow(b(I(U),b(X,I(U),-1),.47),[F*1.17,F*(.57+$*.51),F],j,R,-O,6)}const V=Q(.37+.64*x+.31*(f()-.4)),H=F*(.54+x*.98)*(.73+.52*f());if(x<.08)continue;const C=W(h*3,s*4.62),nn=s*2.66+h;if(m){const D=m===2?14:11;e.grid(D,D,(U,B)=>{const X=.5-.5*Math.cos(B*Math.PI),$=o(U,X),vn=X===0?N(E,-1):X===1?E:Z(K(b(o(U,X+.002),$,-1),b(o(U+.002,X),$,-1)));e.vertex($,vn,N(j,.83+.17*X),M.Snow)})}else e.pillow(b(I(V*.49),[0,H*.46,0]),[P*V*.58,H,F*(1.24+.52*x)],j,R,-O*V*.92,6);if(x>.42&&C>-.21){const D=F*(.86+.32*C);e.pillow(b(I(V*.91),[0,-D*.27,0]),[D,D*(1.06+.93*C),D*.87],j,R,-O,m?10:6)}}const t=.09+.84*v**2;function i(s,o){const r=1.032-t*o,l=q*s,g=1+.18*Math.sin(l*3+r*18)+.089*Math.sin(l*5-r*24)+.132*Math.sin(h+r*52),R=u(r,l),E=c*(.29+.93*R)*(.013+.033*v+.038*o*v)*g*ln(o*7)*ln((1-o)*6);return b(w(r),[Math.cos(l)*E,0,Math.sin(l)*E])}e.grid(m?28:11,Math.ceil(12+t*(m?72:38)),(s,o)=>{const r=i(s,o),l=o===0?[0,1,0]:o===1?[0,-1,0]:Z(K(b(i(s+.001,o),r,-1),b(i(s,o+.001),r,-1)));e.vertex(r,l,N([1,1,1],.98-.26*o),M.Snow)})}const En=[1,1,1],yn=e=>1.29-.39*(e-3)+.77*Math.sin((e-3)*.51);function un(e,n){const c=Q((Math.hypot(e-2.65,n)-3.4)*.36),m=.28*W(.32*e,.47*n)+.115*W(.64*e,1.3*n)+.039*W(1.38*e,2.77*n),v=Math.max(e-4,0)*.19+Math.min(e+1,0)*.115+Math.min(n+5,0)*.138,T=Q((n-3)*1.5)*Math.exp(-((e-yn(n))**2)*1.33);return .061+v*c+(.34+c*.72)*m*(1-T*.76)-T*.135+.14*W(e*.15,n*.17)+.008*W(5*e,7*n)}function On(e){const n=[];function c(p,a,h,u,t){Nn(e,[p,un(p,a)-.23,a],h,u,t),n.push([p,a,h*.255])}for(const[p,a,h,u,t]of[[8.14,5.15,8.75,2,.92],[7.68,1.1,5.86,1,.28],[9.2,-4,7.36,1,.61],[6.8,-6,5.65,1,.86],[5.3,-7.2,3.8,0,.49],[6.68,6.58,2.38,1,.47],[-8.04,4.69,7.9,2,.38],[-7.8,1,5.44,1,.95],[-6.33,2.96,2.35,1,.25],[-8.2,-6.8,4.57,1,.33],[-5.83,-3,3.2,1,.71],[-4.72,-2.62,1.86,1,.37],[-4.86,7.92,1.45,1,.8],[5.23,10,1.7,1,.52]])c(p,a,h,u,t);for(let p=0;p<42;p++){const a=f()*36-18,h=-7-f()*23,u=1.56+f()*3.92;c(a,h,a>-3&&a<6.2?u*.61:u,0,.2+f()*.79)}function m(p,a,h){const u=un(p,a);n.push([p,a,h*1.41]),e.pillow([p,u,a],[h,.59*h,.72*h],[.18,.18,.21],.29,.04,7,M.Matte),e.pillow([p,u+.37*h,a],[1.04*h,.51*h,.86*h],En,.29,.12,15)}for(const[p,a,h]of[[-4.9,8.3,.89],[-3.97,8.46,.38],[4.72,10.43,1.08],[3.67,10.7,.49],[3.34,11,.24],[-1.85,3.1,.46],[5.81,5,.64],[-4.13,13.71,.76]])m(p,a,h);for(const[p,a,h]of[[-3.61,8.47,.31],[-4.39,7.19,.25],[3.11,10.6,.24],[4.02,11.31,.32],[-2.26,3.34,.33],[-1.42,3.14,.18],[2.46,6.08,.24],[-3.63,12.81,.22],[2.96,11.15,.16],[-5.1,1.14,.26],[5.38,5.6,.28]]){const u=Math.floor(4+f()*7);for(let t=0;t<u;t++){const i=p+f()*.23,s=a+f()*.21,o=[i,un(i,s)-.044,s],r=h*(.35+.78*f()),l=r*(.6+.7*f())*(f()<.18?-1:1),g=(f()-.5)*h,R=.83+f()*.64,E=N([.414,.387,.324],.75+.54*f());let L=o;for(let k=1;k<=7;k++){const S=k/7,d=b(o,[l*S**1.52,r*S*(1.54-R*S),g*S]);e.pole(L,d,.006-.003*S,.0055-.003*S,E,5),L=d}}}const v=[];for(let p=0;p<28;p++){const a=3.98+p*.466+f()*.09;v.push([yn(a)+(p%2?.13:-.13),.39-.39*Math.cos((a-3)*.51),a])}function T(p,a,h,u){const t=Math.max(0,Math.abs(p)-u)/(1-u);return p*a+Math.sign(p)*t**2*(h-a)}const y=440,w=410,_=[];for(let p=0;p<=w;p++)for(let a=0;a<=y;a++){const h=a/y,u=p/w,t=T(h*2-1,8.7,57,.7),i=8+T(u*2-1,10,58,.69);let s=un(t,i),o=1;const r=Math.abs((t-2.65)*.82+i*.573)-2.5,l=Math.abs(i*.82-(t-2.65)*.573)-2.77,g=Math.max(0,r,l);o-=.51*Math.exp(-g*1.47);const R=Q((Math.abs(t-1.23)-.46)*1.85);s+=(.39+.153*W(t*1.21,i)+.043*W(t*2.7,i*2.6))*Math.exp(-g*g*1.53)*R;for(const[k,S,d]of n){if(Math.abs(k-t)>d*2||Math.abs(S-i)>d*2)continue;const x=((k-t)**2+(S-i)**2)/(d*d);o*=1-.56*Math.exp(-2*x),s+=.105*Math.exp(-1.5*x)}if(i>3.5&&Math.abs(t-yn(i))<.8)for(const[k,S,d]of v){if(Math.abs(d-i)>.39)continue;const x=((t-k+(i-d)*S)*9)**2+((i-d)*5.8)**2,P=Math.exp(-x*1.28);s+=.018*Math.exp(-((x-1.68)**2)*.94)-.088*P,o*=1-.49*P}const L=[t,s,i];_.push({p:L,ao:o})}function z(p,a){return _[Math.min(w,Math.max(0,a))*(y+1)+Math.min(y,Math.max(0,p))].p}e.grid(y,w,(p,a)=>{const h=Math.round(p*y),u=Math.round(a*w),{p:t,ao:i}=_[u*(y+1)+h],s=Z(K(b(z(h,u+1),z(h,u-1),-1),b(z(h+1,u),z(h-1,u),-1)));e.vertex(t,s,N(En,i),M.Ground)})}var In=`#version 300 es
out vec2 screen;
void main(){
  screen=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(screen,1.,1.);
}`,qn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
in vec2 screen;
out vec4 color;

void main(){
  vec2 p=screen*lens+shift;
  float y=p.y;
  
  float dawn=exp(-abs(p.x+.21)*2.7);
  float band=exp(-max(0.,y+.009)*16.);
  vec3 sky=mix(vec3(.29,.335,.445),vec3(.047,.105,.191),smoothstep(.0,.28,y));
  sky+=dawn*band*vec3(.45,.19,.08);
  vec2 wind=vec2(time*.013,0);
  vec2 uv=vec2(p.x*3.9,p.y*23.+p.x*.52);
  float wisp=clouds(uv-wind);
  float cloud=clouds(uv*1.83+vec2(0.,wisp*1.7)-wind);
  float cover=smoothstep(.33,.69,cloud+.21*(wisp-.48));
  sky=mix(sky,sky*vec3(.59,.7,.84),cover);
  sky+=vec3(.168,.063,.029)*dawn*exp(-abs(y-.012)*61.)*(1.-cover);

  
  for(int i=0;i<5;i++){
    float layer=float(i);
    float x=p.x*(2.5+layer*.35)+layer*17.;
    float hill=-.017-layer*.021+.014*noise(vec2(x,15.2))+.008*cos(x*2.6+layer)
               +.004*noise(vec2(x*2.8,11.3))+.001*noise(vec2(x*13.,3.));
    float forest=smoothstep(.7,3.8,layer);
    float trees=(noise(vec2(x*260.,layer))+.57*noise(vec2(x*550.,layer)))*forest;
    float below=hill-y;
    float mask=smoothstep(-.0006,.0006,below+trees*.005);
    vec3 ridge=mix(vec3(.295,.314,.423),vec3(.06,.118,.181),layer*.25);
    ridge+=vec3(.157,.056,.042)*dawn*(1.-layer*.22);
    float detail=clouds(vec2(x*4.,y*71.));
    ridge+=(detail-.45)*.078+.032*forest*(trees-.6);
    float mist=smoothstep(.0,.031,below+.017*(detail-.47));
    ridge=mix(ridge,vec3(.39,.425,.528),mist*.42);
    sky=mix(sky,ridge,mask);
  }
  color=vec4(finishColor(sky,screen,gl_FragCoord.xy),1.);
}`,Vn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 albedo;
layout(location=3) in float kind;
layout(location=4) in vec2 uv;
out vec2 woodUV;
out vec3 pos,n,tint;
flat out int material;

void main(){
  woodUV=uv;
  pos=position;
  n=normal;
  tint=albedo;
  material=int(kind);
  gl_Position=project(pos);
}`,jn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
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
}`,Bn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
layout(location=0) in vec3 position;
void main(){
  gl_Position=vec4(lightSpace(position),1.);
}`,Gn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
uniform vec3 chimney,pane;
uniform float height;
flat out int kind;
out float opacity,phase;
void main(){
  int i=gl_VertexID;
  float id=float(i);
  vec3 seed=vec3(hash(vec2(id,.47)),hash(vec2(id,3.54)),hash(vec2(id,92.)));
  vec3 p;
  float diameter;
  phase=id;
  if(i==0){
    kind=0;
    p=pane;
    diameter=1.86;
    opacity=.16;
    p.z+=.24;
  }else if(i<85){
    kind=1;
    float age=fract((id-1.)/84.+time*.113);
    float s=time-age*8.85;
    p=chimney+vec3(age*age*6.7+age*.42,age*1.49+.58*(1.-exp(-age*10.)),age*.47);
    p.xy+=age*vec2(.34*cos(2.2*s),.27*sin(s*1.8)+.22*cos(s*.9));
    phase=s;
    opacity=.123*(1.-age)*smoothstep(0.,.07,age);
    diameter=.33+age*2.47;
  }else if(i<142){
    
    kind=3;
    float age=fract(seed.x+time*(.093+seed.z*.08));
    p=vec3(age*20.-10.,.15+seed.y*.36+.065*sin(time+id),4.3+seed.z*10.);
    phase=id+time*.21;
    diameter=2.2+seed.y*2.;
    opacity=.16*sin(age*3.14159)*(.65+.35*sin(time*1.1+seed.z*13.));
  }else{
    kind=2;
    float gust=.84*sin(time*.78)+.23*sin(time*1.51);
    float t=time*(.73+.57*seed.y);
    float fall=t*.9+.24*sin(t*1.5+id);
    p=vec3(mod(seed.x*37.+t*1.67+gust+.48*cos(id+t),37.)-18.5,
           mod(seed.y*16.-fall,16.)-4.,eye.z-.72-seed.z*35.);
    diameter=.016+.045*hash(seed.xy*31.);
    opacity=(.57+.43*seed.x)*smoothstep(.0,.068,seed.z);
    phase=gust;
  }
  gl_Position=project(p);
  float pixels=height*diameter/(2.*lens.y*gl_Position.w);
  gl_PointSize=kind==2?clamp(pixels,1.9,32.):pixels;
}`,Hn=`#version 300 es
precision highp float;
uniform vec3 eye;
uniform vec2 lens, shift;
uniform float time;

vec4 project(vec3 p){
  vec3 q=p-eye;
  float depth=-q.z;
  return vec4((q.xy-depth*shift)/lens,1.001*depth-.2,depth);
}

vec3 lightSpace(vec3 p){
  return vec3((p.x-.24*p.z)/21.,(p.y+.165*p.z-2.5)/8.,p.z/45.);
}

float hash(vec2 p){
  vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
}

float noise(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}

float clouds(vec2 p){
  return .5*noise(p)+.25*noise(p*2.15)+.15*noise(p*4.4)+.07*noise(p*9.5)+.03*noise(p*20.);
}

vec3 finishColor(vec3 color,vec2 screen,vec2 pixel){
  float edge=dot(screen,screen);
  return color*(1.-edge*.085)+.026*(hash(pixel)-.5);
}
flat in int kind;
in float opacity,phase;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=length(p);
  if(kind==0){
    color=vec4(1.,.457,.093,opacity*exp(-r*4.4)*(1.-smoothstep(.64,1.,r)));
  }else if(kind==1){
    float curl=clouds(p*2.2+phase*.47);
    color=vec4(.476,.508,.581,opacity*(1.-smoothstep(.01,.96,r))*(.21+curl*1.6));
  }else if(kind==3){
    p.y=p.y*8.+.17*sin(p.x*6.+phase);
    if(abs(p.y)>1.)discard;
    float powder=noise(p*vec2(2.,3.)+phase)+.42*noise(p*vec2(4.,13.)+phase);
    color=vec4(.46,.548,.68,opacity*powder*(1.-smoothstep(.0,1.,length(p))));
  }else{
    vec2 axis=normalize(vec2(1.63+.32*phase,1.));
    float d=length(vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))*1.91));
    color=vec4(.597,.685,.8,opacity*(1.-smoothstep(.19,1.,d)));
  }
}`;function gn(e,n){const c=pn(n,In,qn),m=pn(n,Vn,jn),v=pn(n,Gn,Hn),T=pn(n,Bn,`#version 300 es
    precision highp float;
    void main(){}`),y=new rn;Sn(y),On(y);const w=n.createVertexArray();n.bindVertexArray(w),Rn(n,y.data(),n.STATIC_DRAW);const _=rn.stride*Float32Array.BYTES_PER_ELEMENT;for(let d=0;d<4;d++)n.enableVertexAttribArray(d),n.vertexAttribPointer(d,d===3?1:3,n.FLOAT,!1,_,d*12);n.enableVertexAttribArray(4),n.vertexAttribPointer(4,2,n.FLOAT,!1,_,40),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ELEMENT_ARRAY_BUFFER,y.elements(),n.STATIC_DRAW);const z=y.count;function p(){n.bindVertexArray(w),n.drawElements(n.TRIANGLES,z,n.UNSIGNED_INT,0),n.bindVertexArray(null)}const a=2048,h=n.createTexture();n.bindTexture(n.TEXTURE_2D,h),n.texStorage2D(n.TEXTURE_2D,1,n.DEPTH_COMPONENT24,a,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR);const u=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,u),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,h,0),n.drawBuffers([n.NONE]),n.readBuffer(n.NONE),n.viewport(0,0,a,a),n.enable(n.DEPTH_TEST),n.clear(n.DEPTH_BUFFER_BIT),n.useProgram(T),p(),n.bindFramebuffer(n.FRAMEBUFFER,null),n.deleteFramebuffer(u);function t(d){const x=P=>n.getUniformLocation(d,P);return n.useProgram(d),n.uniform3fv(x("chimney"),Un),n.uniform3fv(x("pane"),Ln),{program:d,time:x("time"),lens:x("lens"),eye:x("eye"),shift:x("shift"),height:x("height")}}const i=[m,c,v].map(t);n.depthFunc(n.LEQUAL);const s=matchMedia("(prefers-reduced-motion: reduce)");let o=0,r=0,l=0,g=0,R=0,E=0;e.onpointermove=d=>{o=d.clientX/innerWidth-.5,r=.5-d.clientY/innerHeight},e.onpointerleave=()=>{o=r=0};let L=0;function k(){L||(L=requestAnimationFrame(S))}function S(d){if(L=0,n.isContextLost())return;const x=Math.min(.1,(d-R)*.001);R=d;const P=Math.min(devicePixelRatio,Math.sqrt(32e5/(innerWidth*innerHeight))),O=Math.round(innerWidth*P),F=Math.round(innerHeight*P);(e.width!==O||e.height!==F)&&(e.width=O,e.height=F),n.viewport(0,0,O,F),s.matches||(E+=x,l+=(o-l)*(1-Math.exp(-x*2)),g+=(r-g)*(1-Math.exp(-x*2)));const I=O/F,J=Math.min(1,Math.max(0,(1.48-I)/.84)),j=Math.max(.291,.342/I),V=l*.86+Math.sin(E*.138)*.23,H=g*.31+.055*Math.sin(E*.195);n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT);for(const C of i)n.useProgram(C.program),n.uniform1f(C.time,E),n.uniform1f(C.height,F),n.uniform2f(C.lens,j*I,j),n.uniform3f(C.eye,V,2.4+H,23+.24*Math.cos(E*.124)),n.uniform2f(C.shift,(J*1.58-V)/23,-.052-H/23),C.program===c?n.drawArrays(n.TRIANGLES,0,3):C.program===m?p():(n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE),n.drawArrays(n.POINTS,0,1),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.drawArrays(n.POINTS,1,3780),n.depthMask(!0),n.disable(n.BLEND));s.matches||k()}s.onchange=k,window.onresize=k,e.addEventListener("webglcontextlost",d=>{d.preventDefault(),cancelAnimationFrame(L),s.onchange=null,window.onresize=null,e.addEventListener("webglcontextrestored",()=>gn(e,n),{once:!0})},{once:!0}),k()}const Mn=document.querySelector("canvas"),Tn=Mn.getContext("webgl2",{alpha:!1,antialias:!0});Tn?gn(Mn,Tn):Mn.replaceWith("This scene needs a browser with WebGL 2 enabled.");
