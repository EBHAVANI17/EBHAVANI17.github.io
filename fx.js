/* Visual effects for the portfolio. No libraries: raw WebGL and 2D canvas.
   FX.silk(canvas, getColors)      liquid silk background
   FX.morph(canvas, getStage)      particles that morph: galaxy > network > shield > globe
   FX.films[id](ctx, seconds)      a looping motion graphic for a project, drawn on 1280 x 800 */
window.FX=(()=>{
const TAU=Math.PI*2,DPR=()=>Math.min(devicePixelRatio||1,2);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const program=(gl,vs,fs)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}gl.attachShader(p,o)}gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null};
/* calls draw(seconds) only while the element is on screen; one still frame when still=true */
const loop=(el,draw,still)=>{let on=false,id=0;const t0=performance.now();const f=n=>{id=0;if(!on)return;draw((n-t0)/1000);if(!still)id=requestAnimationFrame(f)};
 const o=new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;if(on&&!id)id=requestAnimationFrame(f)});o.observe(el);return()=>{if(on&&!id)id=requestAnimationFrame(f)}};

const SILK=`precision highp float;uniform vec2 r,m,f;uniform float t,a;uniform vec3 c0,c1,c2,c3;
float h(vec2 p){p+=.22*exp(-5.*dot(p-m,p-m))*normalize(p-m+.001);vec2 q=p*1.25;
 for(int i=1;i<6;i++){float k=float(i);q.x+=.62/k*sin(k*1.55*q.y+t*.32+k*1.3);q.y+=.56/k*cos(k*1.35*q.x-t*.26+k*.7);}
 return .5+.5*sin(q.x*1.4+q.y*1.7);}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);float e=.004,v=h(p);
 vec3 n=normalize(vec3(v-h(p+vec2(e,0)),v-h(p+vec2(0,e)),e*1.5));
 vec3 l=normalize(vec3(-.45,.7,.55));float d=clamp(dot(n,l),0.,1.),s=pow(clamp(dot(reflect(-l,n),vec3(0,0,1)),0.,1.),22.);
 vec3 c=mix(c1,c2,smoothstep(.15,.85,v));float lt=step(.5,c0.g);c=mix(mix(c*.42+c0*.12,mix(c1,c2,.3)*.94,lt),c,smoothstep(0.,.75,d));c+=c3*s*mix(.55,.4,lt);
 vec2 w=(u-f)*vec2(a,1.);float k=1.-smoothstep(.12,.78,length(w));
 c=mix(c0,c,k);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.025;gl_FragColor=vec4(c,1);}`;
const silk=(cv,colors,{focus=[.5,.55],still=false,aspect=1.35}={})=>{
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const p=program(gl,'attribute vec2 q;void main(){gl_Position=vec4(q,0,1);}',SILK);if(!p)return null;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'q');const q=gl.getAttribLocation(p,'q');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(p,n),u={r:U('r'),m:U('m'),f:U('f'),t:U('t'),a:U('a')},uc=['c0','c1','c2','c3'].map(U);
 let mx=5,my=5,tx=5,ty=5,cur=colors().map(hex);
 (cv.parentElement).addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect(),s=Math.min(b.width,b.height);tx=(e.clientX-b.left-b.width/2)/s;ty=-(e.clientY-b.top-b.height/2)/s;if(mx===5){mx=tx;my=ty}},{passive:true});
 const kick=loop(cv,t=>{const w=Math.max(2,Math.round(cv.clientWidth*.6)),h=Math.max(2,Math.round(cv.clientHeight*.6));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
  mx+=(tx-mx)*.06;my+=(ty-my)*.06;const to=colors().map(hex);cur=to;
  gl.uniform2f(u.r,w,h);gl.uniform2f(u.m,mx,my);gl.uniform2f(u.f,...focus);gl.uniform1f(u.t,still?6:t+6);gl.uniform1f(u.a,w>h?aspect:.8);cur.forEach((c,i)=>gl.uniform3f(uc[i],...c));gl.drawArrays(gl.TRIANGLES,0,3)},still);
 return kick};

/* ---------- morphing particles ---------- */
const shapes=n=>{const R=Math.random,G=()=>(R()+R()+R()-1.5)/1.5,A=[0,1,2,3].map(()=>new Float32Array(n*3)),set=(k,i,x,y,z)=>{A[k][i*3]=x;A[k][i*3+1]=y;A[k][i*3+2]=z};
 const N=[];for(let i=0;i<18;i++){const y=1-2*(i+.5)/18,r=Math.sqrt(1-y*y),a=i*2.39996;N.push([Math.cos(a)*r*1.12,y*1.02,Math.sin(a)*r*1.12])}
 const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),E=[];N.forEach((a,i)=>N.map((b,j)=>[D(a,b),j]).sort((x,y)=>x[0]-y[0]).slice(1,4).forEach(([,j])=>E.push([a,N[j]])));for(let i=0;i<18;i+=3)E.push([N[i],[0,0,0]]);
 const wid=y=>y>.15?.92:.92*Math.pow(Math.max(0,1-Math.pow((.15-y)/1.4,2)),.62);
 for(let i=0;i<n;i++){
  {const r=Math.pow(R(),.6)*1.5,a=(i%4)*TAU/4+r*2.6+G()*.42;R()<.16?set(0,i,G()*.3,G()*.26,G()*.3):set(0,i,Math.cos(a)*r,G()*.13*(1.6-r*.7),Math.sin(a)*r)}
  if(R()<.46){const c=R()<.22?[0,0,0]:N[i%18],s=c[0]||c[1]?.085:.22,a=R()*TAU,z=R()*2-1,q=Math.sqrt(1-z*z);set(1,i,c[0]+Math.cos(a)*q*s,c[1]+z*s,c[2]+Math.sin(a)*q*s)}
  else{const [a,b]=E[i%E.length],k=R();set(1,i,a[0]+(b[0]-a[0])*k+G()*.012,a[1]+(b[1]-a[1])*k+G()*.012,a[2]+(b[2]-a[2])*k+G()*.012)}
  {const k=R();let x,y;if(k<.36){y=1.08-2.33*R();x=wid(y)*(R()<.5?-1:1);if(R()<.24){x=(R()*2-1)*.92;y=1.08+.1*(1-Math.abs(x)/.92)}x+=G()*.02;y+=G()*.02}
   else if(k<.66){const s=R();if(s<.34){const v=s/.34;x=-.42+v*.3;y=.02-v*.32}else{const v=(s-.34)/.66;x=-.12+v*.58;y=-.3+v*.72}x+=G()*.055;y+=G()*.055}
   else{y=1.02-2.2*R();x=wid(y)*(R()*2-1)*.95}set(2,i,x,y+.08,(k<.66&&k>=.36?.36:.26)*(1-x*x)+G()*.02)}
  {const k=R();if(k<.5){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996;set(3,i,Math.cos(a)*r*1.1,y*1.1,Math.sin(a)*r*1.1)}
   else if(k<.78){const a=R()*TAU;if(R()<.5){const la=(Math.floor(R()*7)-3)*.4,r=Math.cos(la)*1.1;set(3,i,Math.cos(a)*r,Math.sin(la)*1.1,Math.sin(a)*r)}else{const lo=Math.floor(R()*8)*Math.PI/8,r=1.1;set(3,i,Math.cos(a)*Math.cos(lo)*r,Math.sin(a)*r,Math.cos(a)*Math.sin(lo)*r)}}
   else{const j=Math.floor(R()*12),a=N[j],b=N[(j*7+5)%18],v=R(),q=[0,1,2].map(z=>a[z]*(1-v)+b[z]*v),l=Math.hypot(...q)||1,h=1.1+Math.sin(v*Math.PI)*.26;set(3,i,q[0]/l*h,q[1]/l*h,q[2]/l*h)}}
 }return A};
const MV=`attribute vec3 p0,p1,p2,p3;attribute float e;uniform float s,t,z;uniform vec2 res,off,mo;uniform vec4 an;varying vec3 vc;varying float va;
vec3 ry(vec3 p,float a){float c=cos(a),d=sin(a);return vec3(p.x*c+p.z*d,p.y,p.z*c-p.x*d);}vec3 rx(vec3 p,float a){float c=cos(a),d=sin(a);return vec3(p.x,p.y*c-p.z*d,p.y*d+p.z*c);}
float m(float x){return smoothstep(0.,1.,clamp(x*1.7-e*.7,0.,1.));}
void main(){float a=m(s),b=m(s-1.),c=m(s-2.);
 vec3 p=mix(mix(mix(rx(ry(p0,an.x),.62),rx(ry(p1,an.y),.18),a),ry(p2,an.z),b),rx(ry(p3,an.w),.3),c);
 float k=4.*(a*(1.-a)+b*(1.-b)+c*(1.-c));float g=e*43.;p+=k*.55*vec3(sin(g*3.1+t*.7+p.y*3.),cos(g*5.3+t*.6+p.x*3.),sin(g*7.7+p.z*2.));p+=.012*vec3(sin(t+g*9.),cos(t*1.2+g*7.),0.);
 p=rx(ry(p,mo.x*.35),mo.y*.22);float d=3.6/(3.6-p.z);vec2 q=p.xy*d*z;q.x*=res.y/res.x;gl_Position=vec4(q+off,0,1);
 gl_PointSize=(1.1+2.1*fract(g*13.))*d*d*res.y/900.*(1.+k*.5);
 vec3 u=mix(vec3(.86,1.,.12),vec3(1.,1.,.75),fract(g*3.)),v=mix(vec3(.86,1.,.12),vec3(1.,1.,.75),fract(g*5.)),w=mix(vec3(.86,1.,.12),vec3(1.,1.,.75),fract(g*7.)),x=mix(vec3(.86,1.,.12),vec3(1.,1.,.75),fract(g*11.));
 vc=mix(mix(mix(u,v,a),w,b),x,c);va=clamp(.28+.62*(p.z+1.2)/2.4,.12,.95);}`;
const MF=`precision mediump float;varying vec3 vc;varying float va;uniform float L;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vc*va,(1.-vc*vc*.08)*min(1.,va*1.25),L)*smoothstep(.5,.12,d),1.);}`;
const morph=(cv,stage,still,dark=()=>true)=>{const gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return null;const p=program(gl,MV,MF);if(!p)return null;gl.useProgram(p);
 const n=innerWidth<760?9000:20000,S=shapes(n),att=(name,d,k)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);const l=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,0,0)};
 S.forEach((d,i)=>att('p'+i,d,3));att('e',Float32Array.from({length:n},Math.random),1);
 const u={};for(const k of ['s','t','z','res','off','mo','an'])u[k]=gl.getUniformLocation(p,k);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);const L=gl.getUniformLocation(p,"L");
 let mx=0,my=0,tx=0,ty=0,s=stage();cv.parentElement.addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
 return loop(cv,t=>{const d=DPR(),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;s+=(stage()-s)*(still?1:.14);const wide=w>h*1.05;const k=dark();k?gl.clearColor(.0392,.0431,.0275,1):gl.clearColor(.8627,1.,.1176,1);k?gl.blendFunc(gl.ONE,gl.ONE):gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_COLOR);gl.uniform1f(L,k?0:1);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(u.s,s);gl.uniform1f(u.t,t);gl.uniform1f(u.z,wide?.54:Math.min(.52,.66*w/h));gl.uniform2f(u.res,w,h);gl.uniform2f(u.off,wide?.4:0,wide?-.03:.26);gl.uniform2f(u.mo,mx,my);gl.uniform4f(u.an,t*.16,t*.2,Math.sin(t*.55)*.5,t*.22);gl.drawArrays(gl.POINTS,0,n)},still)};

/* ---------- project films ---------- */
const F='"Inter Tight",Inter,system-ui,sans-serif',W=1280,H=800;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-Math.pow(1-cl(x),4),rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const tx=(c,s,x,y,z,col,{w=600,al='left',a=1}={})=>{c.globalAlpha=a;c.font=`${w} ${z}px ${F}`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);c.globalAlpha=1};
const bgd=(c,a,b,g)=>{const l=c.createLinearGradient(0,0,W,H);l.addColorStop(0,a);l.addColorStop(1,b);c.fillStyle=l;c.fillRect(0,0,W,H);const q=c.createRadialGradient(g[0],g[1],0,g[0],g[1],g[2]);q.addColorStop(0,g[3]);q.addColorStop(1,'transparent');c.fillStyle=q;c.fillRect(0,0,W,H)};
const glow=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const tick=(c,x,y,s,col,k=1)=>{c.strokeStyle=col;c.lineWidth=s*.28;c.lineCap=c.lineJoin='round';c.setLineDash([s*3]);c.lineDashOffset=s*3*(1-k);c.beginPath();c.moveTo(x-s*.6,y);c.lineTo(x-s*.12,y+s*.5);c.lineTo(x+s*.7,y-s*.5);c.stroke();c.setLineDash([])};
const films={
 akhanda(c,t){const T=10,k=t%T;bgd(c,'#1d210a','#070804',[360,430,620,'rgba(170,200,10,.4)']);
  c.save();c.translate(330,430);c.rotate(-.04+Math.sin(t*.6)*.012);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=60;c.shadowOffsetY=34;c.fillStyle='#fdfcf8';rr(c,-215,-310,430,620,20);c.fill();c.shadowColor='transparent';
  tx(c,'Ingredients',-175,-258,32,'#14160c',{w:800});[.95,.8,.9,.55].forEach((w,i)=>{c.fillStyle='#d9dccb';rr(c,-175,-214+i*32,350*w,13,7);c.fill()});
  ['INS 102','INS 110','INS 124'].forEach((s,i)=>{const on=out((k-1.1-i*.25)/.4);c.fillStyle=on>.1?'#ff9d2e':'#e6e8dc';rr(c,-175+i*120,-76,110,44,12);c.fill();tx(c,s,-120+i*120,-53,22,'#14160c',{al:'center',w:700})});
  tx(c,'Nutrition',-175,14,30,'#14160c',{w:800});for(let i=0;i<4;i++){c.fillStyle='#14160c';c.fillRect(-175,44+i*46,350,2);if(i<3){c.fillStyle='#d9dccb';rr(c,-175,61+i*46,150+rnd(i)*50,13,7);c.fill();rr(c,95,61+i*46,80,13,7);c.fill()}}
  for(let i=0;i<34;i++){c.fillStyle='#14160c';c.fillRect(-175+i*10.4,214,2+rnd(i+4)*5,62)}
  if(k<4.4){const y=-300+600*ss(k/4.2),g=c.createLinearGradient(0,y-120,0,y),a=Math.max(-310,y-120);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(170,200,10,.4)');c.fillStyle=g;c.fillRect(-215,a,430,y-a);c.fillStyle='#6f8000';c.fillRect(-232,y-2,464,5)}
  c.strokeStyle='#dcff1e';c.lineWidth=6;c.lineCap='round';for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){c.beginPath();c.moveTo(x*250,y*290);c.lineTo(x*250,y*345);c.lineTo(x*195,y*345);c.stroke()}c.restore();
  tx(c,'Fixed rules decide',670,120,48,'#fff',{w:700});tx(c,'the model explains the result',670,172,28,'#dcff1e',{w:500});
  [['Additives','3 high concern'],['Allergens','milk, wheat, soy, nuts'],['Added sugar','19.72 g per 100 g'],['Verdict','high risk']].forEach(([a,b],i)=>{const at=1.4+i*.95,q=out((k-at)/.5),y=262+i*88,v=i===3&&q>.1;c.save();c.translate((1-q)*70,0);c.globalAlpha=.25+.75*q;c.fillStyle=v?'#ff9d2e':'rgba(255,255,255,.09)';rr(c,670,y-34,530,70,18);c.fill();tx(c,a,700,y+2,28,v?'#14160c':'#fff',{a:.3+.7*q,w:700});tx(c,b,1172,y+2,26,v?'#14160c':'#eef7b8',{a:q,al:'right',w:v?700:500});c.restore()});
  const q=out((k-5.4)/.6),L=['English','हिन्दी','தமிழ்','తెలుగు','ಕನ್ನಡ','বাংলা'],n=Math.floor(Math.max(0,k-5.4)/.8)%6;c.globalAlpha=q;c.fillStyle='#dcff1e';rr(c,670,626,200,72,36);c.fill();tx(c,L[n],770,664,30,'#14160c',{al:'center',w:700,a:q});
  for(let i=0;i<26;i++){const h=10+46*Math.abs(Math.sin(t*5+i*.7)*Math.sin(t*2.1+i*.33));c.globalAlpha=q;c.fillStyle='#fff';rr(c,900+i*11.6,662-h/2,5,h,3);c.fill()}c.globalAlpha=1;tx(c,'Read aloud in 23 languages',670,732,26,'#fff',{a:q,w:500})},
 agentops(c,t){bgd(c,'#1d210a','#070804',[760,400,640,'rgba(170,200,10,.34)']);
  tx(c,'Every action is checked',80,92,46,'#fff',{w:700});tx(c,'before a tool is called',80,142,26,'#eef7b8',{w:500});
  const Y=440,G=[['Identity',390],['Policy',590],['Injection scan',790],['Approval',990]];
  c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=2;for(let l=-2;l<3;l++){c.beginPath();c.moveTo(150,Y+l*44);c.lineTo(1200,Y+l*44);c.stroke()}
  for(let i=0;i<13;i++){const T=5.2,o=(t+i*T/13)%T/T,n=Math.floor((t+i*T/13)/T)*13+i,bad=n%4===1,lane=(i*2)%5-2,y=Y+lane*44,x=150+o*1090;
   if(bad&&x>790){const k=(x-790)/170;if(k<1)for(let j=0;j<16;j++){const a=j/16*TAU+rnd(j+n);c.fillStyle=`rgba(255,157,46,${1-k})`;c.beginPath();c.arc(790+Math.cos(a)*k*120*(.4+rnd(j)),y+Math.sin(a)*k*120*(.4+rnd(j*3)),5*(1-k)+1,0,TAU);c.fill()}continue}
   const col=bad?'#ff9d2e':x>990?'#dcff1e':'#e3ecff',g=c.createLinearGradient(x-90,0,x,0);g.addColorStop(0,'transparent');g.addColorStop(1,col);c.strokeStyle=g;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(Math.max(150,x-90),y);c.lineTo(x,y);c.stroke();glow(c,x,y,26,bad?'rgba(255,157,46,.7)':x>990?'rgba(220,255,30,.6)':'rgba(200,218,255,.5)');c.fillStyle=col;c.beginPath();c.arc(x,y,8,0,TAU);c.fill()}
  G.forEach(([s,x],i)=>{const p=.5+.5*Math.sin(t*2.4-i*1.1),hot=i===2;c.save();c.translate(x,Y);c.scale(.34,1);const g=c.createLinearGradient(-60,0,60,0);g.addColorStop(0,'rgba(255,255,255,.03)');g.addColorStop(1,hot?'rgba(255,157,46,.42)':'rgba(255,255,255,.17)');c.fillStyle=g;c.strokeStyle=hot?`rgba(255,157,46,${.6+.4*p})`:`rgba(255,255,255,${.35+.35*p})`;c.lineWidth=4;rr(c,-90,-150,180,300,60);c.fill();c.stroke();c.restore();tx(c,s,x,Y+192,25,hot?'#eef7b8':'#fff',{al:'center'})});
  rr(c,52,Y-48,96,96,28);c.fillStyle='#fff';c.fill();tx(c,'Agent',100,Y,25,'#0a1024',{al:'center',w:700});rr(c,1146,Y-48,96,96,28);c.fillStyle='#dcff1e';c.fill();tx(c,'Tools',1194,Y,25,'#04200f',{al:'center',w:700});
  tx(c,'Blocked',80,716,26,'#ff9d2e',{w:700});tx(c,'injected or not allowed',190,716,26,'#fff',{w:500,a:.75});tx(c,'Audited',740,716,26,'#dcff1e',{w:700});tx(c,'every decision, allowed or not',850,716,26,'#fff',{w:500,a:.75})},
 gst(c,t){const T=9,k=t%T;bgd(c,'#1d210a','#070804',[380,420,620,'rgba(170,200,10,.4)']);
  c.save();c.translate(345,420);c.rotate(-.05+Math.sin(t*.6)*.012);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=60;c.shadowOffsetY=34;c.fillStyle='#fdfcf8';rr(c,-235,-320,470,640,18);c.fill();c.shadowColor='transparent';
  tx(c,'Tax invoice',-190,-266,34,'#14160c',{w:800});c.fillStyle='#6f8000';rr(c,120,-284,72,36,8);c.fill();
  const rows=[.74,.55,.82,.48,.66,.38];rows.forEach((w,i)=>{const y=-196+i*56;c.fillStyle='#d7e3df';rr(c,-190,y,250*w+60,14,7);c.fill();c.fillStyle='#b7cbc5';rr(c,110,y,82,14,7);c.fill()});c.fillStyle='#14160c';rr(c,-190,166,382,3,1);c.fill();tx(c,'Total',-190,206,28,'#14160c',{w:700});c.fillStyle='#14160c';rr(c,70,196,122,20,8);c.fill();
  const sy=-310+620*ss(k/4.6);if(k<4.8){const g=c.createLinearGradient(0,sy-120,0,sy);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(170,200,10,.38)');c.fillStyle=g;c.fillRect(-235,Math.max(-320,sy-120),470,sy-Math.max(-320,sy-120));c.fillStyle='#6f8000';c.fillRect(-250,sy-2,500,5)}
  if(k>5.1){const q=out((k-5.1)/.4),z=2.4-1.4*q;c.save();c.rotate(-.2);c.scale(z,z);c.globalAlpha=q*.94;c.strokeStyle='#4d5900';c.lineWidth=8;rr(c,-130,-46,260,92,14);c.stroke();tx(c,'Checked',0,2,54,'#4d5900',{w:800,al:'center',a:q});c.restore()}c.restore();
  tx(c,'Tax calculated in code',690,150,48,'#fff',{w:700});tx(c,'the model explains the result',690,202,28,'#dcff1e',{w:500});
  ['GSTIN checksum','Tax type','Totals','Rate valid on the date'].forEach((s,i)=>{const at=.9+i*1,q=out((k-at)/.5),y=296+i*88;c.save();c.translate((1-q)*70,0);c.globalAlpha=.25+.75*q;c.fillStyle='rgba(255,255,255,.09)';rr(c,690,y-34,500,70,18);c.fill();tx(c,s,770,y+2,28,'#fff',{a:.3+.7*q});c.fillStyle=q>.1?'#6f8000':'rgba(255,255,255,.15)';c.beginPath();c.arc(728,y+1,19,0,TAU);c.fill();if(k>at)tick(c,728,y+1,14,'#fff',q);c.restore()});
  const q=out((k-5.3)/.6);tx(c,'No supporting source:',690,690,27,'#fff',{a:q,w:500});tx(c,'answer declined',968,690,27,'#dcff1e',{a:q,w:700})},
 talent(c,t){bgd(c,'#1d210a','#070804',[640,420,620,'rgba(150,175,10,.42)']);tx(c,'Semantic matching',640,88,50,'#fff',{w:700,al:'center'});tx(c,'skills compared by meaning',640,140,28,'#dcff1e',{w:500,al:'center'});
  const L=[['Built REST services','Backend engineer'],['Trained vision models','ML engineer'],['Led sprint planning','Project manager'],['Designed dashboards','Data analyst']],ord=[1,3,0,2],y=i=>262+i*132,T=2.6,f=Math.floor(t/T)%4,k=out((t%T)/.9);
  L.forEach((_,i)=>L.forEach((_,j)=>{const hit=ord[i]===j,on=hit&&i===f;c.beginPath();c.moveTo(420,y(i));c.bezierCurveTo(600,y(i),680,y(j),860,y(j));c.setLineDash([]);if(on){c.strokeStyle='rgba(220,255,30,.25)';c.lineWidth=18;c.setLineDash([900]);c.lineDashOffset=900*(1-k);c.stroke();c.strokeStyle='#fff';c.lineWidth=4}else{c.strokeStyle=`rgba(220,255,30,${hit?.3:.1})`;c.lineWidth=2}c.stroke();c.setLineDash([])}));
  const card=(x,yy,s,on,n,left)=>{c.fillStyle=on?'#fff':'rgba(255,255,255,.09)';if(on)glow(c,x+170,yy,260,'rgba(150,175,10,.6)');c.fillStyle=on?'#fff':'rgba(255,255,255,.09)';rr(c,x,yy-46,340,92,26);c.fill();const a=left?x+48:x+292;c.fillStyle=on?'#66750a':['#59660a','#333b05','#5f6d08','#434d06'][n];if(left){c.beginPath();c.arc(a,yy,26,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(a,yy-7,8,0,TAU);c.fill();c.beginPath();c.arc(a,yy+15,14,Math.PI,TAU);c.fill()}else{rr(c,a-24,yy-20,48,40,10);c.fill();c.strokeStyle='#fff';c.lineWidth=4;rr(c,a-10,yy-28,20,14,5);c.stroke()}tx(c,s,left?x+90:x+28,yy+1,23,on?'#14160c':'#fff')};
  L.forEach((r,i)=>card(80,y(i),r[0],i===f,i,true));L.forEach((_,j)=>card(860,y(j),L[ord.indexOf(j)][1],ord[f]===j&&k>.6,j,false));
  const a=y(f),b=y(ord[f]);if(k>.75){c.fillStyle='#66750a';rr(c,562,(a+b)/2-28,156,56,28);c.fill();tx(c,'Match',640,(a+b)/2+1,27,'#fff',{al:'center',w:700})}},
 openalex(c,t){const T=11,k=t%T,g=ss((k-.6)/3),z=ss((k-5)/2.2);bgd(c,'#1d210a','#070804',[700,430,660,'rgba(170,200,10,.4)']);
  const C=[['#ffcb1f',760,440],['#dcff1e',330,300],['#35d6c9',420,590],['#ffd166',1060,270],['#ff5a5a',1080,620],['#ff8a3a',620,220],['#a6ee3a',700,680],['#55b9f7',190,470]];
  for(let i=0;i<1500;i++){const m=i%3===0?0:i%8,[col,cx,cy]=C[m],a=rnd(i)*TAU,r=Math.pow(rnd(i+9e3),.65)*(m?74:78+120*z),x0=rnd(i+3e3)*W,y0=170+rnd(i+5e3)*600,w=t*.12+rnd(i)*6,x1=cx+Math.cos(a+t*.06)*r*1.15,y1=cy+Math.sin(a+t*.06)*r*.85,x=x0+(x1-x0)*g+Math.sin(w*3)*4,y=y0+(y1-y0)*g+Math.cos(w*3)*4;
   c.globalAlpha=(.35+.65*rnd(i+77))*(m?1-.65*z:1);c.fillStyle=g>.35?col:'#dcff1e';c.beginPath();c.arc(x,y,m?2.6:3.1,0,TAU);c.fill()}c.globalAlpha=1;
  tx(c,'128,795 papers',80,86,50,'#fff',{w:700});tx(c,g<.5?'embedded by meaning':'grouped into 80 topics (8 drawn here)',80,138,28,'#dcff1e',{w:500});
  if(z>0){c.globalAlpha=z;c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(760,440,236,-Math.PI/2,-Math.PI/2+TAU*z);c.stroke();rr(c,560,560,400,130,26);c.fillStyle='#fff';c.fill();tx(c,'AI in education',760,596,29,'#1c1204',{al:'center',w:700,a:z});tx(c,`about 0.9% → ${(.9+10.1*z).toFixed(z<1?1:0)}% of papers`,760,646,27,'#0d7f6a',{al:'center',w:700,a:z})}c.globalAlpha=1}
};
const film=(cv,id,active,still)=>{const c=cv.getContext('2d'),d=films[id];let t0=null;loop(cv,t=>{if(!active()&&!still){t0=null;return}t0??=t;const w=Math.min(1600,Math.round(cv.clientWidth*DPR()));if(cv.width!==w){cv.width=w;cv.height=Math.round(w*H/W)}c.setTransform(cv.width/W,0,0,cv.height/H,0,0);d(c,still?7.6:t-t0)},still)};
return{silk,morph,films,film}})();
