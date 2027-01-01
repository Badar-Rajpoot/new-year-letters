const people=[
{slug:'elif',name:'Elif',theme:'Violet Serenity',key:'violet',icon:'✿',accent:'#c8a5e8',glow:'#a76de4',song:'Vazgeçtim — Müslüm Gürses',spotify:'https://open.spotify.com/search/M%C3%BCsl%C3%BCm%20G%C3%BCrses%20Vazge%C3%A7tim'},
{slug:'zainab',name:'Zainab',theme:'Literary Elegance',key:'literary',icon:'❧',accent:'#d8b78b',glow:'#b88a4e',song:'Iraaday — Rovalio, Abdul Hannan',spotify:'https://open.spotify.com/track/6qrifdo7QINdPQr80IelGi'},
{slug:'asim',name:'Asim',theme:'The Vintage Gentleman',key:'vintage',icon:'✦',accent:'#d6b67e',glow:'#c69b54',song:'Daylight — Taylor Swift',spotify:'https://open.spotify.com/track/1fzAuUVbzlhZ1lJAx9PtY6'},
{slug:'tahir',name:'Tahir',theme:'Midnight Drive',key:'drive',icon:'⌁',accent:'#b8c4d8',glow:'#748eaf',song:'Kahin Door Jab Din Dhal Jaye — Mukesh',spotify:'https://open.spotify.com/search/Mukesh%20Kahin%20Door%20Jab%20Din%20Dhal%20Jaye'},
{slug:'hassan',name:'Hassan',theme:'Nordic Horizons',key:'nordic',icon:'❄',accent:'#a9d6e7',glow:'#69b5d0',song:'Alfaaz (Alan Walker Relight) — Alan Walker, Hamza Malik, Zain Zohaib & James Arthur',spotify:'https://open.spotify.com/search/Alfaaz%20Alan%20Walker%20Relight'},
{slug:'umar',name:'Umar',theme:'The Explorer’s Journal',key:'journal',icon:'✒',accent:'#d7bd8b',glow:'#b58a50',song:'Tu Kisi Rail Si — Swanand Kirkire',spotify:'https://open.spotify.com/track/38GXsI5NhQGQnZpibjwXOV'},
{slug:'rabbiya',name:'Rabbiya Ji',theme:'Desi Vintage',key:'desi',icon:'❀',accent:'#e0b49a',glow:'#c77f69',song:'Afreen Afreen (Coke Studio Season 9) — Rahat Fateh Ali Khan & Momina Mustehsan',spotify:'https://open.spotify.com/track/7pBcon5GqvUfn58HRfF8wv'},
{slug:'adil',name:'Adil',theme:'The Final Chapter',key:'finale',icon:'☄',accent:'#c4b7b1',glow:'#b36d55',song:'The End Of The World — Sienna Spiro',spotify:'https://open.spotify.com/search/Sienna%20Spiro%20The%20End%20Of%20The%20World'},
{slug:'huzaifa',name:'Huzaifa',theme:'The Art House',key:'art',icon:'✧',accent:'#e3a9c9',glow:'#cb6fa3',song:'A Sky Full of Stars — Coldplay',spotify:'https://open.spotify.com/track/1SbfNip4BWEnnluxxboZqc'}
];
const $=s=>document.querySelector(s);let selected=null,currentText='',audioCtx=null,osc=null,gain=null;
function render(){ $('#gallery').innerHTML=people.map((p,i)=>`<button class="envelope" data-person="${p.slug}" style="--accent:${p.accent};--glow:${p.glow}"><div class="env-top"><span class="env-number">NO. 0${i+1}</span><span class="env-icon">${p.icon}</span></div><div class="env-name">${p.name}</div><div class="env-theme">${p.theme}</div><div class="env-open">OPEN ENVELOPE <span aria-hidden="true">↗</span></div></button>`).join('');document.querySelectorAll('[data-person]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.person)));}
function show(id){$('#'+id).classList.remove('hidden')}function hide(id){$('#'+id).classList.add('hidden')}
function choose(slug){selected=people.find(p=>p.slug===slug);$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}
function openPassword(){hide('musicModal');$('#passwordSpotify').href=selected.spotify;$('#passwordTitle').textContent=`A letter for ${selected.name}.`;$('#passwordInput').value='';$('#passwordError').textContent='';show('passwordModal');window.launchPasswordFireworks?.();setTimeout(()=>$('#passwordInput').focus(),80)}
function b64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function decrypt(obj,password){const salt=b64(obj.salt),iv=b64(obj.iv),cipher=b64(obj.ciphertext);const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:obj.iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,cipher);return new TextDecoder().decode(plain)}
$('#passwordForm').addEventListener('submit',async e=>{e.preventDefault();const pw=$('#passwordInput').value;$('#passwordError').textContent='Checking…';try{const res=await fetch(`letters/${selected.slug}.json`);if(!res.ok)throw Error('Letter file not found');const obj=await res.json();const text=await decrypt(obj,pw);currentText=text;hide('passwordModal');openLetter(text)}catch(err){$('#passwordError').textContent='That password did not work. Please check it and try again.'}});
$('#passwordInput').addEventListener('focus',()=>window.launchPasswordFireworks?.(),{once:true});
function openLetter(text){
 $('#letterHeading').textContent=selected.name;
 $('#letterBody').textContent=text;
 $('#letterCard').className='letter-card theme-'+selected.key+' letter-enter';
 $('#letterDecoration').textContent=selected.icon;
 addThemeScene();
 show('letterModal');
 document.body.style.overflow='hidden';
}
function addThemeScene(){
 const modal=$('#letterModal'),card=$('#letterCard');
 modal.querySelectorAll('.scene-backdrop,.scene-overlay').forEach(n=>n.remove());
 const backdrop=document.createElement('div');
 backdrop.className='scene-backdrop scene-'+selected.key;
 backdrop.setAttribute('aria-hidden','true');
 const overlay=document.createElement('div');
 overlay.className='scene-overlay overlay-'+selected.key;
 overlay.setAttribute('aria-hidden','true');
 const rand=(a,b)=>a+Math.random()*(b-a);
 const add=(parent,cls,styles={})=>{
  const el=document.createElement('i');el.className=cls;
  Object.entries(styles).forEach(([k,v])=>el.style.setProperty(k,v));
  parent.appendChild(el);return el;
 };
 const count=selected.key==='violet'?24:selected.key==='nordic'?42:selected.key==='desi'?30:24;
 for(let i=0;i<count;i++){
  if(selected.key==='violet'){
   add(backdrop,'tiny-butterfly',{
    '--x':rand(2,98)+'%','--y':rand(5,92)+'%','--dx':rand(-95,95)+'px',
    '--dy':rand(-100,100)+'px','--dx2':rand(-110,110)+'px','--dy2':rand(-120,120)+'px',
    '--turn':rand(-28,28)+'deg','--duration':rand(13,23)+'s','--delay':(-rand(0,22))+'s',
    '--scale':rand(.55,.95)
   });
  }else{
   const symbols={literary:['✧','❧','✦'],vintage:['✦','·','✧'],drive:['✧','·','✦'],nordic:['❄','✧','·'],journal:['⌁','✧','·'],desi:['✿','❀','✽'],finale:['✦','✹','·'],art:['✦','✿','●']}[selected.key]||['✧'];
   const p=add(backdrop,'ambient-mote',{});
   p.textContent=symbols[i%symbols.length];
   p.style.left=rand(2,98)+'%';p.style.top=rand(3,95)+'%';
   p.style.setProperty('--drift',rand(-80,80)+'px');
   p.style.animationDelay=(-rand(0,18))+'s';
   p.style.animationDuration=rand(11,22)+'s';
  }
 }
 for(let i=0;i<22;i++){
  const spark=add(overlay,'scene-spark',{'--left':rand(5,95)+'%','--top':rand(4,96)+'%','--delay':(-rand(0,12))+'s','--duration':rand(7,15)+'s','--drift':rand(-35,35)+'px'});
  spark.textContent=['✧','·','✦'][i%3];
 }
 if(selected.key==='violet'||selected.key==='desi'){
  for(let i=0;i<48;i++){
   const p=add(overlay,'letter-petal '+(i<18?'opening-petal':'reading-petal'),{
    '--left':rand(12,88)+'%','--delay':(i<18?rand(0,.75):rand(0,12))+'s',
    '--duration':rand(9,17)+'s','--sway':rand(-65,65)+'px','--spin':rand(-240,240)+'deg',
    '--petal-size':rand(7,13)+'px'
   });
   p.textContent=['✿','❀','✽'][i%3];
  }
 }
 if(selected.key==='nordic')for(let i=0;i<3;i++)add(backdrop,'aurora aurora-'+i);
 if(selected.key==='drive')for(let i=0;i<14;i++)add(backdrop,'road-light',{top:(12+i*6)+'%',animationDelay:(-i*.43)+'s'});
 if(selected.key==='journal')for(let i=0;i<6;i++)add(backdrop,'ink-trail',{top:(18+i*11)+'%',left:(8+i*4)+'%',animationDelay:(-i*.8)+'s'});
 if(selected.key==='finale')for(let i=0;i<26;i++)add(overlay,'ember',{left:rand(12,88)+'%',bottom:rand(8,22)+'%',animationDelay:(-rand(0,9))+'s',animationDuration:rand(5,10)+'s'});
 if(selected.key==='art'){
  const year=document.createElementNS('http://www.w3.org/2000/svg','svg');
  year.setAttribute('viewBox','0 0 600 180');year.setAttribute('class','art-year');
  year.innerHTML='<text x="300" y="126" text-anchor="middle">2027</text>';backdrop.appendChild(year);
  for(let i=0;i<12;i++)add(backdrop,'paint-blob blob-'+(i%7),{left:rand(4,88)+'%',top:rand(6,88)+'%',animationDelay:(-rand(0,9))+'s'});
 }
 modal.insertBefore(backdrop,card);
 modal.insertBefore(overlay,card.nextSibling);
}
function closeLetter(){hide('letterModal');document.body.style.overflow=''}
$('#startSpotify').onclick=()=>{window.open(selected.spotify,'_blank','noopener');openPassword()};$('#noSound').onclick=openPassword;$('#soundToggle').onclick=()=>{if(ambientEnabled){ambientEnabled=false;stopAmbient();$('#soundToggle span').textContent='Ambient off';$('#soundToggle').setAttribute('aria-label','Turn ambient sound on');$('#soundToggle').setAttribute('aria-pressed','false')}else{ambientEnabled=true;startAmbient();$('#soundToggle span').textContent='Ambient on';$('#soundToggle').setAttribute('aria-label','Turn ambient sound off');$('#soundToggle').setAttribute('aria-pressed','true')}};
let ambientEnabled=true;function startAmbient(){try{if(audioCtx){if(audioCtx.state==='suspended')audioCtx.resume();return}audioCtx=new (window.AudioContext||window.webkitAudioContext)();osc=audioCtx.createOscillator();gain=audioCtx.createGain();const lfo=audioCtx.createOscillator(),lfoGain=audioCtx.createGain();osc.type='sine';osc.frequency.value=110;gain.gain.value=.012;lfo.frequency.value=.075;lfoGain.gain.value=8;lfo.connect(lfoGain);lfoGain.connect(osc.frequency);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();lfo.start();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch(e){}}
function stopAmbient(){if(audioCtx){audioCtx.close();audioCtx=null}}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>hide(b.dataset.close));$('#closeLetter').onclick=closeLetter;document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m){if(m.id==='letterModal')closeLetter();else hide(m.id)}}));
$('#downloadLetter').onclick=()=>{const html=`<!doctype html><html><head><meta charset="utf-8"><title>A letter for ${selected.name}</title><style>body{max-width:720px;margin:60px auto;padding:30px;background:#f1e9dc;color:#29251f;font:18px/1.8 Georgia;white-space:pre-wrap}h1{text-align:center;font-weight:normal}</style></head><body><h1>A letter for ${selected.name}</h1>${escapeHtml(currentText)}</body></html>`;download(`${selected.slug}-new-year-2027.html`,html,'text/html')};$('#copyLetter').onclick=async()=>{try{await navigator.clipboard.writeText(currentText);$('#copyLetter').textContent='Copied!';setTimeout(()=>$('#copyLetter').textContent='Copy text',1500)}catch(e){$('#copyLetter').textContent='Copy unavailable'}};
$('#shareLetter').onclick=async()=>{const url=new URL(location.href);url.hash='letter='+selected.slug;try{await navigator.clipboard.writeText(url.href);$('#shareLetter').textContent='Link copied';setTimeout(()=>$('#shareLetter').textContent='Copy private link',1500)}catch(e){$('#shareLetter').textContent='Copy unavailable'}};
$('#storyCard').onclick=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,'#171c35');g.addColorStop(1,'#080b19');x.fillStyle=g;x.fillRect(0,0,1080,1920);x.strokeStyle=selected.accent;x.lineWidth=2;x.strokeRect(70,70,940,1780);x.textAlign='center';x.fillStyle='#d9bd8b';x.font='28px Georgia';x.fillText('A LITTLE SOMETHING, WITH LOVE',540,250);x.fillStyle='#f4f0eb';x.font='76px Georgia';x.fillText('For '+selected.name,540,770);x.fillStyle=selected.accent;x.font='42px Georgia';x.fillText(selected.theme,540,860);x.fillStyle='#c9c5d0';x.font='32px Georgia';x.fillText('A new year · 2027',540,1510);x.fillStyle='#d9bd8b';x.font='italic 48px Georgia';x.fillText('Badr',540,1660);c.toBlob(blob=>{const a=document.createElement('a');const u=URL.createObjectURL(blob);a.href=u;a.download=selected.slug+'-story-card.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)})};
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function download(name,data,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('#openStudio').onclick=()=>show('studioModal');$('#studioForm').addEventListener('submit',async e=>{e.preventDefault();const name=$('#studioName').value.trim(),text=$('#studioText').value.trim(),password=$('#studioPassword').value,theme=$('#studioTheme').value;if(password.length<6)return;const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt']);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(text));const b=x=>btoa(String.fromCharCode(...x));const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');const obj={version:1,kdf:'PBKDF2-SHA256',iterations:310000,cipher:'AES-256-GCM',salt:b(salt),iv:b(iv),ciphertext:b(new Uint8Array(ct)),recipient:name,theme,themeKey:theme};download(`${slug||'new-letter'}.json`,JSON.stringify(obj,null,2),'application/json');$('#studioStatus').textContent='Encrypted letter exported. Add this JSON to the letters folder and add its card/entry to js/app.js to publish it.'});
if(location.hash.startsWith('#letter=')){const slug=location.hash.slice(8);if(people.some(p=>p.slug===slug)){selected=people.find(p=>p.slug===slug);$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}}
function stars(){
 const canvas=$('#sky'),ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,field=[],scrollY=window.scrollY||0,raf=0,last=0,shooting=[];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);field=Array.from({length:Math.round(w*(h>900?0.22:0.28))},()=>({x:Math.random()*w,y:Math.random()*h,r:rand(.35,1.45),depth:rand(.035,.22),phase:rand(0,Math.PI*2),speed:rand(.35,1.25),hue:rand(195,48),warm:Math.random()<.18,glow:Math.random()<.12}));}
 function shoot(){if(reduced)return;shooting.push({x:rand(w*.08,w*.92),y:rand(h*.05,h*.42),vx:rand(5,9),vy:rand(2.3,4.4),life:0,max:rand(34,55),trail:[]})}
 function draw(t){if(!last)last=t;const dt=Math.min(2,(t-last)/16.67);last=t;ctx.clearRect(0,0,w,h);
  const wrap=(v,m)=>(v%m+m)%m;
  for(const s of field){const y=wrap(s.y-scrollY*s.depth,h),twinkle=.56+.38*Math.sin(t*.0007*s.speed+s.phase),alpha=twinkle*(s.glow?.95:.7);ctx.globalAlpha=alpha;
   if(s.glow){const g=ctx.createRadialGradient(s.x,y,0,s.x,y,s.r*8);g.addColorStop(0,s.warm?'#ffe8c6aa':'#c5dcffaa');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,y,s.r*8,0,Math.PI*2);ctx.fill()}
   ctx.fillStyle=s.warm?'#ffe6c4':'#dbe8ff';ctx.beginPath();ctx.arc(s.x,y,s.r*(s.glow?1.25:1),0,Math.PI*2);ctx.fill();
  }
  if(!reduced&&Math.random()<.0015)shoot();
  shooting=shooting.filter(p=>p.life<p.max);for(const p of shooting){p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.trail.push([p.x,p.y]);if(p.trail.length>12)p.trail.shift();ctx.globalAlpha=Math.max(0,1-p.life/p.max);ctx.strokeStyle='#e8edff';ctx.lineWidth=1.2;ctx.beginPath();p.trail.forEach((pt,i)=>i?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1]));ctx.stroke();ctx.fillStyle='#fff6dc';ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,Math.PI*2);ctx.fill()}
  ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
 }
 addEventListener('resize',resize,{passive:true});addEventListener('scroll',()=>{scrollY=window.scrollY||0},{passive:true});resize();if(!reduced)raf=requestAnimationFrame(draw);else draw(0);
}
function fireworks(){
 const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,particles=[],last=0,next=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const palette=['#f3d39a','#d9b9f0','#a9d6ef','#f1a9a9','#fff0d0'];
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
 function burst(x,y,small=false){if(reduced)return;const color=palette[Math.floor(Math.random()*palette.length)],n=small?30:48;for(let i=0;i<n;i++){const angle=Math.PI*2*i/n+rand(-.08,.08),speed=rand(small?1.1:1.5,small?3.1:4.1);particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:0,max:rand(42,70),color,size:rand(.8,1.8),spark:Math.random()<.22})}}
 function launchPasswordFireworks(){if(reduced)return;burst(w*.09,h*.33,true);burst(w*.91,h*.68,true);setTimeout(()=>burst(w*.86,h*.23,true),360)}
 window.launchPasswordFireworks=launchPasswordFireworks;
 function draw(t){const dt=last?Math.min(2,(t-last)/16.67):1;last=t;ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life<p.max);
  for(const p of particles){p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.025*dt;p.vx*=.994;p.life+=dt;const alpha=Math.max(0,1-p.life/p.max);ctx.globalAlpha=alpha*.82;ctx.strokeStyle=p.color;ctx.lineWidth=p.spark?1.5:.85;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();if(p.spark&&p.life%5<1){ctx.fillStyle='#fff8e9';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}}
  ctx.globalAlpha=1;if(!reduced&&t>next){if(Math.random()<.38)burst(rand(w*.12,w*.88),rand(h*.12,h*.56),true);next=t+rand(6500,12500)}requestAnimationFrame(draw);
 }
 addEventListener('resize',resize,{passive:true});resize();if(!reduced)requestAnimationFrame(draw);
}
stars();fireworks();startAmbient();$('#soundToggle').setAttribute('aria-pressed','true');$('#soundToggle').setAttribute('aria-label','Turn ambient sound off');$('#soundToggle span').textContent='Ambient on';
const resumeAudio=()=>{if(ambientEnabled&&audioCtx&&audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})};addEventListener('pointerdown',resumeAudio,{passive:true});addEventListener('keydown',resumeAudio);render();
