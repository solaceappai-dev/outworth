// The landing page. Everything it shows is on this site; it reads nothing from the board except whether one exists.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=t=>(t=cl(t),t*t*(3-2*t)),mix=(a,b,t)=>a+(b-a)*t;
const phone=()=>innerWidth<=820,mq=matchMedia('(prefers-reduced-motion:reduce)');let calm=mq.matches;
const VID={hero:'landing/v-hero.mp4',end:'landing/v-end.mp4',c:['landing/v-c0.mp4','landing/v-c1.mp4','landing/v-c2.mp4','landing/v-c3.mp4','landing/v-c4.mp4','landing/v-c5.mp4']};
const lite=!!navigator.connection?.saveData;

/* words that light up as you read */
const W=$('[data-words]');{const t=W.textContent.split(' ');W.innerHTML=t.map(w=>`<span>${w}</span>`).join(' ')}const words=[...W.children];

/* product tour */
const T=[['Do','Three moves a day, best one first.','do'],['Own','Real things for sale, and ways in that need little cash.','own'],['See','Where you stand, and the road out.','see'],['Life','Three taps a week to see if life is getting better.','life'],['Missions','Eleven games in one city. Practice with nothing at stake.','city']];
const LI=['landing/L-do.webp','landing/L-own.webp','landing/L-see.webp','landing/L-lives.webp','landing/L-city.webp'],PI=['landing/P-do.webp','landing/P-own.webp','landing/P-see.webp','landing/P-lives.webp','landing/P-city.webp'];
$('[data-l]').innerHTML=LI.map((s,i)=>`<img decoding="async" data-src="${s}" alt="${T[i][0]} screen on a laptop">`).join('');$('[data-p]').innerHTML=PI.map((s,i)=>`<img decoding="async" data-src="${s}" alt="${T[i][0]} screen on a phone">`).join('');
const tabs=$('.tabs');tabs.innerHTML=T.map((t,i)=>`<button role="tab"><i></i><b>${t[0]}</b><span>${t[1]}</span></button>`).join('');const tb=[...tabs.children];let cur=0,touring=true;
const show=i=>{cur=i;tb.forEach((b,n)=>{b.setAttribute('aria-selected',n===i);b.tabIndex=n===i?0:-1});$$('[data-l] img').forEach((m,n)=>m.classList.toggle('on',n===i));const k=(i+(phone()?0:4))%5;$$('[data-p] img').forEach((m,n)=>m.classList.toggle('on',n===k));$('.now').textContent=T[i][1];if(phone())tabs.scrollTo({left:tb[i].offsetLeft-innerWidth/2+tb[i].offsetWidth/2,behavior:calm?'auto':'smooth'})};
tb.forEach((b,i)=>{b.onclick=()=>{touring=false;tabs.classList.remove('auto');show(i)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=(i+d+5)%5;b.blur();tb[n].click();tb[n].focus()}}});
tabs.addEventListener('animationend',()=>{if(touring&&!calm)show((cur+1)%5)});show(0);
const near=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;near.disconnect();$$('.rig img').forEach(m=>{if(m.parentNode.clientWidth)m.src=m.dataset.src})},{rootMargin:'70% 0px'});near.observe($('.rig'));addEventListener('resize',()=>$$('.rig img[src]').length&&$$('.rig img:not([src])').forEach(m=>{if(m.parentNode.clientWidth)m.src=m.dataset.src}));
new IntersectionObserver(e=>tabs.classList.toggle('auto',e[0].isIntersecting&&touring&&!calm),{threshold:.3}).observe($('.rig'));

/* calculator */
const run=(b,r,p)=>{const a=[b];let int=0;for(let n=0;b>0&&n<600;n++){const i=b*r/1200;if(p<=i+.5)return null;int+=i;b=Math.max(0,b+i-p);a.push(b)}return{a,int,n:a.length-1}};
const usd=v=>'$'+Math.round(v).toLocaleString('en-US'),yr=n=>n<24?`${n} month${n===1?'':'s'}`:`${Math.floor(n/12)} yr${n%12?` ${n%12} mo`:''}`;let tw={};
const num=(el,to,f)=>{const from=tw[el]??to;tw[el]=to;const t0=performance.now(),e=$(el);if(calm||from===to){e.dataset.id=0;e.textContent=f(to);return}const id=e.dataset.id=Math.random();const st=t=>{if(+e.dataset.id!==id)return;const k=cl((t-t0)/420);e.textContent=f(mix(from,to,1-(1-k)**3));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const put=(el,v)=>{const e=$(el);e.dataset.id=0;delete tw[el];e.textContent=v},plot=$('#plot');
const calc=()=>{const g=i=>+$('#'+i).value,b=g('bal'),r=g('apr'),p=g('pay'),x=g('add');$$('.f input').forEach(e=>e.style.setProperty('--v',`calc(15px + (100% - 30px)*${(e.value-e.min)/(e.max-e.min)})`));
$('#o-bal').textContent=usd(b);$('#o-apr').textContent=r+'%';$('#o-pay').textContent=usd(p);$('#o-add').textContent='+'+usd(x);
const A=run(b,r,p),B=run(b,r,p+x),w=plot.clientWidth||600,h=plot.clientHeight||260,H=h-28;let s='';
if(A&&B){A.n===B.n?put('#r1','Same month'):num('#r1',A.n-B.n,v=>Math.round(v)+(Math.round(v)===1?' month':' months'));$('#s1').textContent=A.n===B.n?'either way':'sooner';num('#r2',A.int-B.int,usd);$('#s2').textContent='less interest'}
else if(B){put('#r1',yr(B.n));$('#s1').textContent='and it’s gone';put('#r2','Never');$('#s2').textContent=`at ${usd(p)}, which doesn’t cover the interest`}
else{put('#r1','Not yet');$('#s1').textContent=`Interest alone is about ${usd(b*r/1200)} a month`;put('#r2',usd(b*r/1200+10-p));$('#s2').textContent='more a month starts to bring it down'}
const N=Math.max(A?A.n:120,B?B.n:120,6),X=i=>i/N*w,Y=v=>8+(1-v/b)*(H-8),path=q=>q?q.a.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(''):`M0 8L${w} 8`;
const end=B?X(B.n):w;
s+=`<path d="${path(A)}L${A?X(A.n):w} ${H}L0 ${H}Z" fill="#1a5745"/>`;if(B)s+=`<path d="${path(B)}L0 ${H}Z" fill="#b8f28c" opacity=".2"/><path d="${path(B)}" fill="none" stroke="#b8f28c" stroke-width="4" stroke-linejoin="round"/><circle cx="${end}" cy="${H}" r="8" fill="#b8f28c" stroke="#0c3b2e" stroke-width="3"/>`;
s+=`<path d="${path(A)}" fill="none" stroke="#8fb5a3" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M0 ${H}H${w}" stroke="#2a6350"/>`;
const lab=B?`${usd(p+x)}: ${yr(B.n)}`:'',la=A?`${usd(p)}: ${yr(A.n)}`:`${usd(p)}: never clears`,lx=cl(end,56,w-56);if(B&&lx+75<w-70||!B||!A){if(B)s+=`<text x="${lx}" y="${h-4}" text-anchor="middle" style="fill:#b8f28c;font-weight:650">${lab}</text>`;s+=`<text x="${w}" y="${A?h-4:30}" text-anchor="end">${la}</text>`}else s+=`<text x="0" y="${h-4}" style="fill:#b8f28c;font-weight:650">${lab}</text><text x="${w}" y="${h-4}" text-anchor="end">${la}</text>`;
plot.innerHTML=s};$$('.f input').forEach(e=>e.oninput=calc);const ro=new ResizeObserver(calc);ro.observe(plot);

/* story */
const C=[['Start where you&nbsp;are.','A late shift, a mop and a few rough numbers. That’s enough to begin.'],['Break the costly&nbsp;debt.','Outworth lines up your cards by what they cost you and shows which one to clear first.'],['Keep the promise.','One next step at a time, with a weekly check-in that takes a few minutes.'],['Build what you&nbsp;own.','See real deals, run the numbers and find ways in that need little cash. Costly cards come first.'],['Lead the room.','See which skills your next role asks for, and what to practice first.'],['Live it on&nbsp;purpose.','Time, energy and people count here too. Money is only part of the picture.']];
const PO=['landing/c0.webp','landing/c1.webp','landing/c2.webp','landing/c3.webp','landing/c4.webp','landing/c5.webp'];
$('.reel').innerHTML=C.map((c,i)=>`<div><video muted playsinline preload="none" aria-hidden="true"></video></div>`).join('');$('.txt').innerHTML=C.map(c=>`<div><h2>${c[0]}</h2><p>${c[1]}</p></div>`).join('');
const reel=[...$('.reel').children],txt=[...$('.txt').children],story=$('.story');let act=-1;
const lo=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;lo.disconnect();reel.forEach((d,i)=>d.firstChild.poster=PO[i]);if(!evOn)ev.poster=calm?'landing/end.webp':'landing/end0.webp';if(calm||lite)return;clip(0);if(act>=0)play(act)},{rootMargin:'150% 0px'});lo.observe(story);
// one scene ahead at a time, and only the scene on screen moves
const clip=i=>{const v=reel[i]?.firstChild;if(!v||v.src||lite)return;v.preload='auto';v.src=VID.c[i]};
const play=i=>{if(calm)return;clip(i);reel.forEach((d,n)=>{if(Math.abs(n-i)>1)d.firstChild.pause()});const v=reel[i].firstChild;if(!v.src)return;v.currentTime=0;v.play().then(()=>clip(i+1)).catch(()=>{})};

/* questions */
$('#qa').innerHTML=[['Is it free?','Yes, Outworth is free today, and you don’t need an account.'],['Does it connect to my bank?','No. You type rough numbers, and you can change them any time.'],['Is this financial advice?','No. Outworth gives estimates from what you type, so you can compare options and decide for yourself.'],['Will my board follow me to another device?','Yes, if you sign in. It’s free: type your email, enter the code we send, and your board is there. Without an account it stays in this browser.'],['Are the deals real?','Yes, they are public listings with a link to each one. Online businesses are open to everyone, and small buildings in parts of Florida show once you sign in. The figures come from sellers, so check them before you act.']].map((q,i)=>`<details${i?'':' open'}><summary>${q[0]}<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 3v14M3 10h14"/></svg></summary><p>${q[1]}</p></details>`).join('');

/* ---- the coin: a real 3D object, ray traced in one small canvas ---- */
const cv=$('#coin'),gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let draw=null;
const face=(front)=>{const S=768,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#555';x.fillRect(0,0,S,S);x.translate(S/2,S/2);const R=S/2;x.lineCap='round';
const ring=(r,w,v)=>{x.strokeStyle=v;x.lineWidth=w;x.beginPath();x.arc(0,0,r*R,0,7);x.stroke()};ring(.955,.09*R,'#eee');ring(.7,.018*R,'#aaa');for(let i=0;i<72;i++){const a=i/72*Math.PI*2;x.fillStyle='#bbb';x.beginPath();x.arc(Math.cos(a)*R*.875,Math.sin(a)*R*.875,R*.011,0,7);x.fill()}
const arc=(t,r,mid,flip)=>{x.font=`700 ${R*.098}px "Segoe UI",Arial,sans-serif`;x.fillStyle='#e6e6e6';x.textAlign='center';x.textBaseline='middle';const sp=R*.016,ws=[...t].map(q=>x.measureText(q).width+sp),tot=ws.reduce((a,b)=>a+b);let a=mid-(flip?-1:1)*tot/2/(r*R);[...t].forEach((q,i)=>{const h=ws[i]/2/(r*R)*(flip?-1:1);a+=h;x.save();x.rotate(a);x.translate(0,-r*R);if(flip)x.rotate(Math.PI);x.fillText(q,0,0);x.restore();a+=h})};
arc('OUTGROW YOUR PAYCHECK',.79,0,false);arc('ONE MOVE AT A TIME',.79,Math.PI,true);
if(front){for(let i=0;i<48;i++){const a=i/48*Math.PI*2;x.strokeStyle='#686868';x.lineWidth=R*.008;x.beginPath();x.moveTo(Math.cos(a)*R*.5,Math.sin(a)*R*.5);x.lineTo(Math.cos(a)*R*.66,Math.sin(a)*R*.66);x.stroke()}x.fillStyle='#f4f4f4';x.font=`800 ${R*1.02}px "Segoe UI",Arial,sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';const m=x.measureText('$');x.fillText('$',0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}
else{x.lineCap='butt';x.strokeStyle='#f4f4f4';x.lineWidth=R*.15;x.beginPath();x.arc(0,0,R*.4,.12,Math.PI*1.5-.12);x.stroke();x.save();x.translate(R*.07,-R*.07);x.beginPath();x.arc(0,0,R*.4,-Math.PI/2,0);x.stroke();x.restore()}
const d=x.getImageData(0,0,S,S).data;let h=new Float32Array(S*S);for(let i=0;i<h.length;i++)h[i]=d[i*4]/255;const bl=(s,st)=>{const o=new Float32Array(S*S);for(let i=0;i<S*S;i++){let a=0;for(let k=-2;k<=2;k++){const j=i+k*st;a+=s[j<0||j>=S*S?i:j]}o[i]=a/5}return o};for(let i=0;i<2;i++)h=bl(bl(h,1),S);
const o=new Uint8Array(S*S*4);for(let y=1;y<S-1;y++)for(let q=1;q<S-1;q++){const i=y*S+q,dx=(h[i+1]-h[i-1])*7,dy=(h[i+S]-h[i-S])*7,l=1/Math.hypot(dx,dy,1);o[i*4]=127.5-dx*l*127;o[i*4+1]=127.5+dy*l*127;o[i*4+2]=h[i]*255;o[i*4+3]=255}return{S,o}};
if(gl){const FS=`precision highp float;uniform mat3 R;uniform sampler2D A,B;uniform float L;varying vec2 p;
vec3 env(vec3 d){float y=d.y*.5+.5;vec3 c=mix(vec3(.05,.045,.03),vec3(.62,.56,.44),smoothstep(.15,.95,y));
c+=vec3(2.5,2.35,2.)*smoothstep(.5,.12,length((d.xy-vec2(-.42,.5))*vec2(1.,1.25)));c+=vec3(1.25,1.2,1.05)*smoothstep(.16,.03,abs(d.x-.66+d.y*.25))*smoothstep(-.7,.1,d.y);c+=vec3(.1,.2,.12)*smoothstep(.45,.0,length(d.xy-vec2(-.75,-.45)));c+=vec3(1.15,1.05,.82)*smoothstep(1.05,.0,length(d.xy-vec2(-.12,.22)))*step(0.,d.z);c+=vec3(.75,.5,.2)*smoothstep(-.3,-.85,d.y);return c;}
vec4 shade(vec2 q){vec3 ro=R*vec3(q*.0,4.6),rd=R*normalize(vec3(q,-4.6));const float h=.095;vec3 n,P;float ao=1.,tz=(sign(ro.z)*h-ro.z)/rd.z;P=ro+rd*tz;float rr=length(P.xy);
if(rr<1.){vec2 u=P.xy;bool f=ro.z>0.;if(!f)u.x=-u.x;vec4 t=f?texture2D(A,u*.5+.5):texture2D(B,u*.5+.5);vec2 m=(t.rg-.5)*2.;if(!f)m.x=-m.x;float e=smoothstep(.965,1.,rr);n=normalize(vec3(m+P.xy*e*.9,sqrt(max(.05,1.-dot(m,m)))*(f?1.:-1.)));ao=mix(.56,1.16,smoothstep(.3,.9,t.b));}
else{float a=dot(rd.xy,rd.xy),b=dot(ro.xy,rd.xy),c=dot(ro.xy,ro.xy)-1.,D=b*b-a*c;if(D<0.)return vec4(0.);float k=(-b-sqrt(D))/a;P=ro+rd*k;if(abs(P.z)>h)return vec4(0.);float g=atan(P.y,P.x),s=sin(g*150.);n=normalize(vec3(P.xy+vec2(-P.y,P.x)*s*.55,P.z*3.));ao=.62+.38*s;}
vec3 N=n*R,V=vec3(0.,0.,1.);mat3 M=mat3(R[0][0],R[1][0],R[2][0],R[0][1],R[1][1],R[2][1],R[0][2],R[1][2],R[2][2]);N=normalize(M*n);vec3 I=normalize(vec3(q,-4.6)),r=reflect(I,N);float F=pow(1.-max(0.,dot(N,-I)),4.);
vec3 G=mix(vec3(1.,.7,.26),vec3(1.,.93,.74),F);vec3 col=G*env(r)*ao*.8+vec3(.62,.37,.07)*(.45+.6*max(0.,dot(N,normalize(vec3(-.4,.7,.6)))))*ao;col*=L;col=col/(1.+col*.32);return vec4(pow(col,vec3(.88)),1.);}
void main(){float e=1.12/640.;vec4 c=shade(p+vec2(-.5,-.17)*e)+shade(p+vec2(.17,-.5)*e)+shade(p+vec2(.5,.17)*e)+shade(p+vec2(-.17,.5)*e);gl_FragColor=c*.25;}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a*1.12;gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
[face(true),face(false)].forEach((f,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,f.S,f.S,0,gl.RGBA,gl.UNSIGNED_BYTE,f.o);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)});
const u=n=>gl.getUniformLocation(pr,n);gl.uniform1i(u('A'),0);gl.uniform1i(u('B'),1);const uR=u('R'),uL=u('L');
draw=(ry,rx,rz,l=1)=>{const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz);
/* world to coin: Rz * Ry * Rx, column major */
const m=[a*e,-a*f,b, d*b*e*-1+c*f,d*b*f+c*e,d*a*1, -c*b*e-d*f,c*b*f-d*e,c*a];gl.uniformMatrix3fv(uR,false,m);gl.uniform1f(uL,l);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}}

/* hero: Max tosses the coin out of the film and onto the page */
const hv=$('#hv'),hero=$('.hero'),FL=$('.flash');let toss=null,landed=false,ready=false;
const land=(fly)=>{if(landed)return;landed=true;hv.pause();hv.style.opacity=0;if(fly&&scrollY<innerHeight*.5){const r=hv.getBoundingClientRect(),k=Math.max(r.width/720,r.height/1280),vw=720*k,vh=1280*k,oy=(r.height-vh)*(phone()?.04:.09);toss={t0:performance.now(),x:r.left+r.width/2-vw/2+vw*.5,y:r.top+oy+vh*.51,s:vw*1.95};FL.animate([{opacity:.75},{opacity:0}],{duration:700,easing:'ease-out'})}};
const start=async()=>{if(calm){landed=true;return}try{if(lite)throw 0;hv.src=VID.hero;hv.playbackRate=1.15;hv.onended=()=>land(true);await hv.play()}catch(e){land(false)}setTimeout(()=>{if(hv.currentTime<.05)land(false)},4000);setTimeout(()=>land(false),11000)};

/* dust */
const dc=$('#dust'),dx=dc.getContext('2d');let D=[];const dsz=()=>{const k=Math.min(2,devicePixelRatio);dc.width=hero.clientWidth*k;dc.height=hero.clientHeight*k;dx.setTransform(k,0,0,k,0,0);D=Array.from({length:phone()?26:54},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()**3*2.6,v:.2+Math.random(),a:Math.random()*7}))};
const dust=t=>{const w=hero.clientWidth,h=hero.clientHeight;dx.clearRect(0,0,w,h);for(const q of D){const y=((q.y-t*q.v*.000028)%1+1)%1,x=q.x+Math.sin(t*.0004*q.v+q.a)*.012,g=.25+.75*(.5+.5*Math.sin(t*.0016*q.v+q.a*3));dx.globalAlpha=g*.8*Math.min(1,x*1.6+.1);dx.fillStyle=q.r>2?'#ffe3a0':'#e8b64c';dx.beginPath();dx.arc(x*w,y*h,q.r,0,7);dx.fill()}};

/* one loop drives everything that follows the scroll */
const spots=$$('[data-spot]');let mx=0,my=0,tx=0,ty=0,spin=0,last=scrollY,ly=scrollY,pt=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
const nav=$('nav'),rig=$('.rig'),arc=$('#arc'),ev=$('#ev');let evOn=false;
const eo=new IntersectionObserver(e=>{if(calm||lite)return;if(e[0].isIntersecting&&!evOn){evOn=true;ev.src=VID.end;ev.playbackRate=.8;ev.play().catch(()=>{})}},{threshold:.35});eo.observe($('.end'));
const place=()=>{const V=innerHeight,y=scrollY,q=spots.map(s=>{const pin=s.dataset.pin!==undefined,r=s.getBoundingClientRect(),cy=r.top+r.height/2,h=pin?story.getBoundingClientRect():null;return{x:r.left+r.width/2,y:cy,s:r.width,i:pin?y+h.top:y+cy-V*.7,o:pin?y+h.bottom-V:y+cy-V*.36}});q[0].i=-1;q[0].o=Math.min(q[0].o,V*.08);
let n=0;while(n<q.length-1&&y>q[n].o)n++;if(n===0||y>=q[n].i)return{...q[n],f:n,k:0};const a=q[n-1],b=q[n],k=ss((y-a.o)/Math.max(1,b.i-a.o)),mid=Math.sin(k*Math.PI);return{x:mix(a.x,b.x,k),y:mix(cl(a.y,-V*.0,V),cl(b.y,0,V),k),s:mix(a.s,b.s,k)*(1-.28*mid*(b.i-a.o>V?1:0)),f:n-1+k,k:mid,off:b.i-a.o>V*.55?Math.min(1,mid*2.4):0,side:mix(a.x,b.x,k)>innerWidth*.5?1:-1}};
const tick=t=>{const V=innerHeight,y=scrollY,dt=Math.min(50,t-pt||16);pt=t;const vy=y-ly;ly=y;
nav.classList.toggle('on',y>V*.7);if(Math.abs(y-last)>8){nav.classList.toggle('up',y>last&&y>V*.7);last=y}
const wr=W.getBoundingClientRect();if(wr.top<V&&wr.bottom>-V){const k=calm?1:cl((V*.82-wr.top)/(wr.height+V*.32));words.forEach((w,i)=>w.style.setProperty('--k',cl(k*(words.length+2)-i)))}
const rr=rig.getBoundingClientRect();if(rr.top<V*1.2&&rr.bottom>0)rig.style.setProperty('--p',calm?1:ss((V*1.02-rr.top)/(V*.72)));
const sr=story.getBoundingClientRect();if(sr.top<V&&sr.bottom>0){const g=cl(-sr.top/(sr.height-V))*5.6,i=Math.min(5,Math.floor(g+.5));for(let n=0;n<6;n++){const e=n?ss((g-(n-.72))/.5):1;reel[n].style.setProperty('--r',(calm?(e>.5?1:0):e)*150+'vmax');reel[n].style.setProperty('--z',cl(g-n+.7));reel[n].style.visibility=e>0&&g<n+1.1?'visible':'hidden';const d=g-n,o=n===0?1-ss((d-.34)/.15):n===5?ss((d+.49)/.15):ss((d+.49)/.15)*(1-ss((d-.34)/.15));txt[n].style.setProperty('--o',o);txt[n].style.setProperty('--y',calm?'0px':(d<0?1:-1)*(1-o)*46+'px');txt[n].style.visibility=o>.01?'visible':'hidden'}
arc.setAttribute('stroke-dasharray',`${cl(g/5.2)*100} 200`);if(sr.top<V*.4&&i!==act){act=i;play(i)}}else if(sr.top>=V)act=-1;
if(y<V){if(!calm)dust(t);hero.firstElementChild.style.transform=calm?'':`translateY(${y*.22}px) scale(${1+y/V*.08})`}
if(draw){mx+=(tx-mx)*.06;my+=(ty-my)*.06;const c=place();spin+=calm?0:vy*.0042;const settle=Math.round(spin/(Math.PI*2))*Math.PI*2;if(Math.abs(vy)<1&&!calm)spin+=(settle-spin)*.045;
let ry=spin+(calm?-.35:Math.sin(t*.0008)*.55)+mx*.7,rx=(calm?.12:Math.sin(t*.0006)*.14)+my*.45,rz=.08,x=c.x,yy=c.y+(calm?0:Math.sin(t*.0011)*5),s=c.s,o=landed&&s>1?1:0;
if(c.f>4.4&&c.f<5.5)ry+=Math.PI*ss(c.f<5?(c.f-4.4)/.6:1-(c.f-5)/.5)*1;else if(c.f===5)ry+=Math.PI;
if(c.off)x=mix(x,c.side>0?innerWidth+s*.7:-s*.7,c.off);if(toss){const k=cl((t-toss.t0)/1500),e=1-(1-k)**4;x=mix(toss.x,x,e);yy=mix(toss.y,yy,e)-Math.sin(k*Math.PI)*V*.06;s=mix(toss.s,s,e);ry=mix(0,ry,ss(k))+(1-(1-k)**2)*Math.PI*4;rx=mix(0,rx,k)+Math.sin(k*Math.PI)*.5;if(k>=1)toss=null}
if(o&&yy>-s&&yy<V+s){draw(ry,rx,rz);cv.style.opacity=1;cv.style.transform=`translate3d(${x}px,${yy}px,0) scale(${s*1.12/640})`}else cv.style.opacity=0}
requestAnimationFrame(tick)};
const setCalm=v=>{calm=v;root.classList.toggle('calm',v);const b=$('#calm');b.textContent=v?'Play motion':'Pause motion';b.setAttribute('aria-pressed',v);if(v){land(false);if(!evOn&&ev.poster)ev.poster='landing/end.webp';$$('video').forEach(e=>e.pause());tabs.classList.remove('auto');dx.clearRect(0,0,9999,9999)}};
$('#calm').onclick=()=>setCalm(!calm);mq.onchange=e=>setCalm(e.matches);if(calm)setCalm(true);
$('.stage').onclick=()=>{if(calm||!landed||toss||scrollY>innerHeight*.4)return;landed=false;hv.style.opacity=1;hv.currentTime=.7;hv.play()};
let vw0=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw0){vw0=innerWidth;dsz();show(cur)}});dsz();calc();requestAnimationFrame(tick);start();

/* someone who already has a board here: every way in opens it */
const mine=()=>{if(!window.hasBoard?.())return;$$('a[href^="app.html"]').forEach(a=>{a.href='app.html'});$('.go').remove();$('.cta span').textContent='Open my board';$('nav .mine').classList.add('go')};mine();addEventListener('pageshow',e=>{if(e.persisted&&$('nav .mine:not(.go)'))mine()});
}
