let people=[
 {"slug":"elif","name":"Elif","theme":"Violet Serenity","key":"violet","icon":"✿","accent":"#c8a5e8","glow":"#a76de4","song":"Vazgeçtim — Müslüm Gürses","spotify":"https://open.spotify.com/search/M%C3%BCsl%C3%BCm%20G%C3%BCrses%20Vazge%C3%A7tim"},
 {"slug":"zainab","name":"Zainab","theme":"Literary Elegance","key":"literary","icon":"❧","accent":"#d8b78b","glow":"#b88a4e","song":"Iraaday — Rovalio, Abdul Hannan","spotify":"https://open.spotify.com/track/6qrifdo7QINdPQr80IelGi"},
 {"slug":"asim","name":"Asim","theme":"The Vintage Gentleman","key":"vintage","icon":"✦","accent":"#d6b67e","glow":"#c69b54","song":"Daylight — Taylor Swift","spotify":"https://open.spotify.com/track/1fzAuUVbzlhZ1lJAx9PtY6"},
 {"slug":"tahir","name":"Tahir","theme":"Midnight Drive","key":"drive","icon":"⌁","accent":"#b8c4d8","glow":"#748eaf","song":"Kahin Door Jab Din Dhal Jaye — Mukesh","spotify":"https://open.spotify.com/search/Mukesh%20Kahin%20Door%20Jab%20Din%20Dhal%20Jaye"},
 {"slug":"hassan","name":"Hassan","theme":"Nordic Horizons","key":"nordic","icon":"❄","accent":"#a9d6e7","glow":"#69b5d0","song":"Alfaaz (Alan Walker Relight) — Alan Walker, Hamza Malik, Zain Zohaib & James Arthur","spotify":"https://open.spotify.com/search/Alfaaz%20Alan%20Walker%20Relight"},
 {"slug":"umar","name":"Umar","theme":"The Explorer’s Journal","key":"journal","icon":"✒","accent":"#d7bd8b","glow":"#b58a50","song":"Tu Kisi Rail Si — Swanand Kirkire","spotify":"https://open.spotify.com/track/38GXsI5NhQGQnZpibjwXOV"},
 {"slug":"rabbiya","name":"Rabbiya Ji","theme":"Desi Vintage","key":"desi","icon":"❀","accent":"#e0b49a","glow":"#c77f69","song":"Afreen Afreen (Coke Studio Season 9) — Rahat Fateh Ali Khan & Momina Mustehsan","spotify":"https://open.spotify.com/track/7pBcon5GqvUfn58HRfF8wv"},
 {"slug":"adil","name":"Adil","theme":"The Final Chapter","key":"finale","icon":"☄","accent":"#c4b7b1","glow":"#b36d55","song":"The End Of The World — Sienna Spiro","spotify":"https://open.spotify.com/search/Sienna%20Spiro%20The%20End%20Of%20The%20World"},
 {"slug":"huzaifa","name":"Huzaifa","theme":"The Art House","key":"art","icon":"✧","accent":"#e3a9c9","glow":"#cb6fa3","song":"A Sky Full of Stars — Coldplay","spotify":"https://open.spotify.com/track/1SbfNip4BWEnnluxxboZqc"}
];
async function loadPublishedPeople(){
 try{const response=await fetch('letters/index.json?v='+Date.now(),{cache:'no-store'});if(response.ok){const published=await response.json();if(Array.isArray(published)&&published.length)people=published;}}catch(_){}
 render();
 handleLetterHash();
}
const $=s=>document.querySelector(s);let selected=null,currentText='',audioCtx=null,osc=null,gain=null;
function render(){ $('#gallery').innerHTML=people.map((p,i)=>`<button class="envelope" data-person="${p.slug}" style="--accent:${p.accent};--glow:${p.glow}"><span class="env-flap" aria-hidden="true"></span><span class="hover-effects" aria-hidden="true"></span><div class="env-top"><span class="env-number">NO. 0${i+1}</span><span class="env-icon">${p.icon}</span></div><div class="env-name">${p.name}</div><div class="env-theme">${p.theme}</div><div class="env-open">OPEN ENVELOPE <span aria-hidden="true">↗</span></div></button>`).join('');document.querySelectorAll('[data-person]').forEach(b=>{b.addEventListener('click',()=>choose(b.dataset.person));b.addEventListener('pointerenter',()=>playEnvelopeEffect(b));b.addEventListener('pointerleave',()=>{const layer=b.querySelector('.hover-effects');if(layer)layer.replaceChildren()});});}
function playEnvelopeEffect(card){
 const layer=card.querySelector('.hover-effects');if(!layer)return;layer.replaceChildren();
 const effects={
  elif:['❀','✿','❁','❀'],zainab:['✧','❧','·','✦'],asim:['✦','·','✧','✴'],tahir:['smoke','light','smoke','light'],hassan:['❄','✧','❅','·'],umar:['⌁','✒','·','✧'],rabbiya:['✿','❀','✽','❁'],adil:['✦','✹','·','✧'],huzaifa:['●','✦','✧','✿']
 };
 const symbols=effects[card.dataset.person]||['✧'];
 const count=card.dataset.person==='tahir'?18:24;
 for(let i=0;i<count;i++){
  const particle=document.createElement('i');particle.className='hover-particle';
  const kind=symbols[i%symbols.length];
  if(kind==='smoke'||kind==='light')particle.classList.add(kind==='smoke'?'smoke-particle':'light-particle');
  else particle.textContent=kind;
  particle.style.setProperty('--x',(Math.random()*88+6)+'%');
  particle.style.setProperty('--y',(Math.random()*88+6)+'%');
  particle.style.setProperty('--delay',(Math.random()*.9)+'s');
  particle.style.setProperty('--duration',(4.8+Math.random()*2.8)+'s');
  particle.style.setProperty('--drift',(Math.random()*90-45)+'px');
  particle.style.setProperty('--scale',(0.65+Math.random()*.85).toFixed(2));
  layer.appendChild(particle);
 }
}
function show(id){$('#'+id).classList.remove('hidden')}function hide(id){$('#'+id).classList.add('hidden')}
function choose(slug){selected=people.find(p=>p.slug===slug);$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}
function openPassword(){hide('musicModal');$('#passwordSpotify').href=selected.spotify;$('#passwordTitle').textContent=`A letter for ${selected.name}.`;$('#passwordInput').value='';$('#passwordError').textContent='';show('passwordModal');window.launchPasswordFireworks?.();setTimeout(()=>$('#passwordInput').focus(),80)}
function b64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function decrypt(obj,password){const salt=b64(obj.salt),iv=b64(obj.iv),cipher=b64(obj.ciphertext);const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:obj.iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,cipher);return new TextDecoder().decode(plain)}
$('#passwordForm').addEventListener('submit',async e=>{e.preventDefault();const pw=$('#passwordInput').value;$('#passwordError').textContent='Checking…';try{const res=await fetch(`letters/${selected.slug}.json`);if(!res.ok)throw Error('Letter file not found');const obj=await res.json();const text=await decrypt(obj,pw);currentText=text;hide('passwordModal');openLetter(text)}catch(err){$('#passwordError').textContent='That password did not work. Please check it and try again.'}});
$('#passwordInput').addEventListener('focus',()=>window.launchPasswordFireworks?.(),{once:true});
function openLetter(text){
 const card=$('#letterCard'),modal=$('#letterModal');
 $('#letterHeading').textContent=selected.name;
 $('#letterBody').textContent=text;
 card.className='letter-card theme-'+selected.key+' letter-awaiting';
 $('#letterDecoration').textContent=selected.icon;
 addThemeScene();
 show('letterModal');
 document.body.style.overflow='hidden';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){card.classList.remove('letter-awaiting');return;}
 const opening=document.createElement('div');
 opening.className='letter-opening';
 opening.setAttribute('aria-hidden','true');
 opening.innerHTML='<div class="opening-envelope"><div class="opening-back"></div><div class="opening-paper"><span></span><span></span><span></span></div><div class="opening-pocket"></div><div class="opening-flap"></div><div class="opening-seal">✦</div></div>';
 modal.appendChild(opening);
 requestAnimationFrame(()=>opening.classList.add('is-opening'));
 setTimeout(()=>{opening.classList.add('is-releasing')},1750);
 setTimeout(()=>{opening.remove();card.classList.remove('letter-awaiting');card.classList.add('letter-enter')},2750);
}
function addThemeScene(){
 const modal=$('#letterModal'),card=$('#letterCard');
 modal.querySelectorAll('.scene-backdrop,.scene-overlay').forEach(n=>n.remove());
 card.querySelectorAll('.scene-petal-layer').forEach(n=>n.remove());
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
 if(selected.key==='violet'){
  for(let i=0;i<12;i++){
   const mote=add(backdrop,'soft-mote',{
    '--x':rand(4,96)+'%','--y':rand(5,94)+'%',
    '--dx':rand(-70,70)+'px','--dy':rand(-80,80)+'px',
    '--duration':rand(18,30)+'s','--delay':(-rand(0,30))+'s',
    '--scale':rand(.65,1.05)
   });
   mote.setAttribute('aria-hidden','true');
  }
  const layer=document.createElement('div');
  layer.className='scene-petal-layer';
  layer.setAttribute('aria-hidden','true');
  const height=Math.max(card.scrollHeight,card.clientHeight);
  layer.style.height=height+'px';
  for(let i=0;i<54;i++){
   add(layer,'letter-petal',{
    '--left':rand(3,97)+'%',
    '--delay':(-rand(0,28))+'s',
    '--duration':rand(17,27)+'s',
    '--sway':rand(-55,55)+'px',
    '--spin':rand(-240,240)+'deg',
    '--fall-distance':(height+60)+'px',
    '--petal-size':rand(5,9)+'px'
   });
  }
  card.appendChild(layer);
  const glowLayer=document.createElement('div');
  glowLayer.className='scene-glow-layer';
  glowLayer.setAttribute('aria-hidden','true');
  for(let i=0;i<15;i++){
   add(glowLayer,'pink-light',{
    '--left':rand(4,96)+'%','--top':rand(4,96)+'%',
    '--delay':(-rand(0,12))+'s','--duration':rand(8,15)+'s',
    '--drift':rand(-22,22)+'px','--size':rand(5,11)+'px'
   });
  }
  card.appendChild(glowLayer);
  requestAnimationFrame(()=>{layer.style.height=Math.max(card.scrollHeight,card.clientHeight)+'px';layer.querySelectorAll('.letter-petal').forEach(p=>p.style.setProperty('--fall-distance',(Math.max(card.scrollHeight,card.clientHeight)+60)+'px'))});
 }else{
  const count=selected.key==='nordic'?30:selected.key==='desi'?22:18;
  for(let i=0;i<count;i++){
   const symbols={literary:['✧','❧','✦'],vintage:['✦','·','✧'],drive:['✧','·','✦'],nordic:['❄','✧','·'],journal:['⌁','✧','·'],desi:['✿','❀','✽'],finale:['✦','✹','·'],art:['✦','✿','●']}[selected.key]||['✧'];
   const p=add(backdrop,'ambient-mote',{});
   p.textContent=symbols[i%symbols.length];
   p.style.left=rand(2,98)+'%';p.style.top=rand(3,95)+'%';
   p.style.setProperty('--drift',rand(-80,80)+'px');
   p.style.animationDelay=(-rand(0,18))+'s';
   p.style.animationDuration=rand(11,22)+'s';
  }
 }
 if(selected.key!=='violet')for(let i=0;i<22;i++){
  const spark=add(overlay,'scene-spark',{'--left':rand(5,95)+'%','--top':rand(4,96)+'%','--delay':(-rand(0,12))+'s','--duration':rand(7,15)+'s','--drift':rand(-35,35)+'px'});
  spark.textContent=['✧','·','✦'][i%3];
 }
 if(selected.key==='desi'){
  for(let i=0;i<34;i++){
   const p=add(overlay,'letter-petal blossom '+(i<14?'opening-petal':'reading-petal'),{
    '--left':rand(12,88)+'%','--delay':(i<18?rand(0,.75):rand(0,12))+'s',
    '--duration':rand(9,17)+'s','--sway':rand(-65,65)+'px','--spin':rand(-240,240)+'deg',
    '--petal-size':rand(17,25)+'px'
   });
   p.setAttribute('aria-hidden','true');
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
$('#startSpotify').onclick=()=>{window.open(selected.spotify,'_blank','noopener');openPassword()};$('#noSound').onclick=openPassword;$('#soundToggle').onclick=()=>{};
let ambientEnabled=false;function startAmbient(){}
function stopAmbient(){if(audioCtx){audioCtx.close();audioCtx=null}}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>hide(b.dataset.close));$('#closeLetter').onclick=closeLetter;document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m){if(m.id==='letterModal')closeLetter();else hide(m.id)}}));
$('#downloadLetter').onclick=()=>{const html=`<!doctype html><html><head><meta charset="utf-8"><title>A letter for ${selected.name}</title><style>body{max-width:720px;margin:60px auto;padding:30px;background:#f1e9dc;color:#29251f;font:18px/1.8 Georgia;white-space:pre-wrap}h1{text-align:center;font-weight:normal}</style></head><body><h1>A letter for ${selected.name}</h1>${escapeHtml(currentText)}</body></html>`;download(`${selected.slug}-new-year-2027.html`,html,'text/html')};$('#copyLetter').onclick=async()=>{try{await navigator.clipboard.writeText(currentText);$('#copyLetter').textContent='Copied!';setTimeout(()=>$('#copyLetter').textContent='Copy text',1500)}catch(e){$('#copyLetter').textContent='Copy unavailable'}};
$('#shareLetter').onclick=async()=>{const url=new URL('https://badar-rajpoot.github.io/new-year-letters/');url.hash='letter='+selected.slug;const shareData={title:`A New Year letter for ${selected.name}`,text:`A little New Year letter is waiting for you.`,url:url.href};try{if(navigator.share){await navigator.share(shareData)}else{await navigator.clipboard.writeText(url.href);$('#shareLetter').textContent='Link copied';setTimeout(()=>$('#shareLetter').textContent='Share on Instagram',1800)}}catch(e){if(e&&e.name==='AbortError')return;try{await navigator.clipboard.writeText(url.href);$('#shareLetter').textContent='Link copied';setTimeout(()=>$('#shareLetter').textContent='Share on Instagram',1800)}catch(_){$('#shareLetter').textContent='Copy link manually'}}};

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function download(name,data,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('#openStudio').onclick=()=>show('studioModal');
function toBase64Utf8(value){return btoa(unescape(encodeURIComponent(value)))}
async function githubPut(path,content,token,sha){
 const url='https://api.github.com/repos/Badar-Rajpoot/new-year-letters/contents/'+path;
 const body={message:'Publish new encrypted letter: '+path.split('/').pop(),content:toBase64Utf8(content),branch:'main'};
 if(sha)body.sha=sha;
 const response=await fetch(url,{method:'PUT',headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},body:JSON.stringify(body)});
 const data=await response.json();
 if(!response.ok)throw new Error(data.message||'GitHub rejected the publish request.');
 return data;
}
$('#studioForm').addEventListener('submit',async e=>{
 e.preventDefault();
 const name=$('#studioName').value.trim(),letterText=$('#studioText').value.trim(),password=$('#studioPassword').value,themeKey=$('#studioTheme').value,token=$('#studioToken').value.trim();
 const status=$('#studioStatus');
 if(password.length<6){status.textContent='Please use a password with at least 6 characters.';return}
 if(!token){status.textContent='Paste a GitHub fine-grained token with Contents: Read and write permission to publish.';return}
 const slug=name.toLowerCase().normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 if(!slug){status.textContent='Please enter a recipient name using at least one letter or number.';return}
 if(people.some(p=>p.slug===slug)){status.textContent='A letter with this recipient slug already exists. Choose a different name.';return}
 const themeOptions={
  violet:{theme:'Violet Serenity',icon:'✿',accent:'#c8a5e8',glow:'#a76de4'},
  literary:{theme:'Literary Elegance',icon:'❧',accent:'#d8b78b',glow:'#b88a4e'},
  vintage:{theme:'The Vintage Gentleman',icon:'✦',accent:'#d6b67e',glow:'#c69b54'},
  drive:{theme:'Midnight Drive',icon:'⌁',accent:'#b8c4d8',glow:'#748eaf'},
  nordic:{theme:'Nordic Horizons',icon:'❄',accent:'#a9d6e7',glow:'#69b5d0'},
  journal:{theme:'The Explorer’s Journal',icon:'✒',accent:'#d7bd8b',glow:'#b58a50'},
  desi:{theme:'Desi Vintage',icon:'❀',accent:'#e0b49a',glow:'#c77f69'},
  finale:{theme:'The Final Chapter',icon:'☄',accent:'#c4b7b1',glow:'#b36d55'},
  art:{theme:'The Art House',icon:'✧',accent:'#e3a9c9',glow:'#cb6fa3'}
 };
 const theme=themeOptions[themeKey];if(!theme){status.textContent='Please choose a valid theme.';return}
 status.textContent='Encrypting your letter…';
 try{
  const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt']);
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(letterText));
  const b=x=>btoa(String.fromCharCode(...x));
  const letterFile={version:1,kdf:'PBKDF2-SHA256',iterations:310000,cipher:'AES-256-GCM',salt:b(salt),iv:b(iv),ciphertext:b(new Uint8Array(encrypted)),recipient:name,theme:theme.theme,themeKey};
  const newPerson={slug,name,theme:theme.theme,key:themeKey,icon:theme.icon,accent:theme.accent,glow:theme.glow,song:'Choose your song on Spotify',spotify:'https://open.spotify.com/search/'+encodeURIComponent(name)};
  const list=[...people,newPerson];
  status.textContent='Publishing encrypted letter to GitHub…';
  await githubPut('letters/'+slug+'.json',JSON.stringify(letterFile,null,2),token);
  let manifestSha;
  const manifestResponse=await fetch('https://api.github.com/repos/Badar-Rajpoot/new-year-letters/contents/letters/index.json',{headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28'}});
  if(manifestResponse.ok){const manifestData=await manifestResponse.json();manifestSha=manifestData.sha;}
  else if(manifestResponse.status!==404)throw new Error('Could not read the published letters list from GitHub.');
  await githubPut('letters/index.json',JSON.stringify(list,null,2),token,manifestSha);
  people=list;render();$('#studioToken').value='';$('#studioPassword').value='';status.textContent='Published! The new envelope is now in the gallery. GitHub Pages may take a minute or two to deploy.';
 }catch(error){status.textContent='Publish failed: '+error.message+' Your letter text is still in the form; nothing was cleared.'}
});
function handleLetterHash(){if(location.hash.startsWith('#letter=')){const slug=location.hash.slice(8);if(people.some(p=>p.slug===slug)){selected=people.find(p=>p.slug===slug);$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}}}
function stars(){
 const canvas=$('#sky'),ctx=canvas.getContext('2d');
 let w=0,h=0,dpr=1,field=[],targetScroll=window.scrollY||0,smoothScroll=targetScroll,raf=0,last=0,shooting=[],nextShot=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){
  dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  field=Array.from({length:Math.round(w*(h>900?.36:.42))},()=>({
   x:Math.random()*w,y:Math.random()*h,r:rand(.28,1.25),
   depth:rand(.075,.28),phase:rand(0,Math.PI*2),speed:rand(.32,1.05),
   warm:Math.random()<.16,glow:Math.random()<.075
  }));
 }
 function shoot(){if(reduced)return;shooting.push({x:rand(w*.08,w*.92),y:rand(h*.05,h*.42),vx:rand(4.5,7.5),vy:rand(2,3.6),life:0,max:rand(38,58),trail:[]})}
 function draw(t){
  if(!last)last=t;const dt=Math.min(2.5,(t-last)/16.67||1);last=t;
  smoothScroll+=(targetScroll-smoothScroll)*(1-Math.pow(.86,dt));
  ctx.clearRect(0,0,w,h);
  const wrap=(v,m)=>(v%m+m)%m;
  for(const s of field){
   const y=wrap(s.y-smoothScroll*s.depth,h);
   const twinkle=.58+.34*Math.sin(t*.00062*s.speed+s.phase);
   ctx.globalAlpha=twinkle*(s.glow?.9:.68);
   if(s.glow){
    const g=ctx.createRadialGradient(s.x,y,0,s.x,y,s.r*7);
    g.addColorStop(0,s.warm?'#ffe8c6a8':'#c5dcffa0');g.addColorStop(1,'transparent');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,y,s.r*7,0,Math.PI*2);ctx.fill();
   }
   ctx.fillStyle=s.warm?'#ffe6c4':'#dbe8ff';
   ctx.beginPath();ctx.arc(s.x,y,s.r*(s.glow?1.2:1),0,Math.PI*2);ctx.fill();
  }
  if(!reduced&&t>nextShot){shoot();nextShot=t+rand(6500,11500);}
  shooting=shooting.filter(p=>p.life<p.max);
  for(const p of shooting){
   p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.trail.push([p.x,p.y]);
   if(p.trail.length>13)p.trail.shift();
   ctx.globalAlpha=Math.max(0,1-p.life/p.max);ctx.strokeStyle='#e8edff';ctx.lineWidth=1;
   ctx.beginPath();p.trail.forEach((pt,i)=>i?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1]));ctx.stroke();
   ctx.fillStyle='#fff6dc';ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
 }
 addEventListener('resize',resize,{passive:true});
 addEventListener('scroll',()=>{targetScroll=window.scrollY||0},{passive:true});
 resize();if(!reduced)raf=requestAnimationFrame(draw);else draw(0);
}
function fireworks(){
 const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,particles=[],last=0,next=0,started=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const palette=['#f3d39a','#d9b9f0','#a9d6ef','#f1a9a9','#fff0d0'];
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
 function burst(x,y,size='small'){
  if(reduced)return;
  const color=palette[Math.floor(Math.random()*palette.length)];
  const profile=size==='grand'?{n:112,min:2.1,max:5.9,life:[68,92],radius:3.1}:size==='medium'?{n:76,min:1.7,max:4.4,life:[54,76],radius:2.4}:{n:34,min:1.1,max:3.1,life:[42,60],radius:1.7};
  for(let i=0;i<profile.n;i++){const angle=Math.PI*2*i/profile.n+rand(-.08,.08),speed=rand(profile.min,profile.max);particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:0,max:rand(...profile.life),color,size:rand(.75,profile.radius),spark:Math.random()<.28})}
 }
 function launchPasswordFireworks(){if(reduced)return;burst(w*.09,h*.33,'medium');burst(w*.91,h*.68,'small');setTimeout(()=>burst(w*.86,h*.23,'medium'),260)}
 window.launchPasswordFireworks=launchPasswordFireworks;
 function draw(t){
  const dt=last?Math.min(2,(t-last)/16.67):1;last=t;ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life<p.max);
  for(const p of particles){p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.025*dt;p.vx*=.994;p.life+=dt;const alpha=Math.max(0,1-p.life/p.max);ctx.globalAlpha=alpha*.82;ctx.strokeStyle=p.color;ctx.lineWidth=p.spark?1.5:.85;ctx.beginPath();ctx.moveTo(p.px,p.py);ctx.lineTo(p.x,p.y);ctx.stroke();if(p.spark&&p.life%5<1){ctx.fillStyle='#fff8e9';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}}
  ctx.globalAlpha=1;
  if(!reduced){
   if(!started){burst(w*.5,h*.34,'grand');started=true;next=t+1050}
   else if(t>next){const size=Math.random()<.17?'medium':'small';burst(rand(w*.14,w*.86),rand(h*.13,h*.58),size);next=t+rand(1350,2550)}
  }
  requestAnimationFrame(draw);
 }
 addEventListener('resize',resize,{passive:true});resize();if(!reduced)requestAnimationFrame(draw);
}
loadPublishedPeople();stars();fireworks();$('#soundToggle').setAttribute('aria-pressed','false');$('#soundToggle').setAttribute('aria-label','Your music will be added soon');$('#soundToggle span').textContent='Music coming soon';
const resumeAudio=()=>{if(ambientEnabled&&audioCtx&&audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})};addEventListener('pointerdown',resumeAudio,{passive:true});addEventListener('keydown',resumeAudio);render();
