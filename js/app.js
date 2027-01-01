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
const $=s=>document.querySelector(s);let selected=null,currentText='',audioCtx=null,osc=null,gain=null;const communityPeople=[];const themeInfo={violet:['Violet Serenity','✿','#c8a5e8','#a76de4'],literary:['Literary Elegance','❧','#d8b78b','#b88a4e'],vintage:['The Vintage Gentleman','✦','#d6b67e','#c69b54'],drive:['Midnight Drive','⌁','#b8c4d8','#748eaf'],nordic:['Nordic Horizons','❄','#a9d6e7','#69b5d0'],journal:['The Explorer’s Journal','✒','#d7bd8b','#b58a50'],desi:['Desi Vintage','❀','#e0b49a','#c77f69'],finale:['The Final Chapter','☄','#c4b7b1','#b36d55'],art:['The Art House','✧','#e3a9c9','#cb6fa3']};const supabaseReady=()=>window.SUPABASE_URL&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_URL.includes('YOUR_')&&!window.SUPABASE_ANON_KEY.includes('YOUR_');const dbHeaders=()=>({'apikey':window.SUPABASE_ANON_KEY,'Authorization':'Bearer '+window.SUPABASE_ANON_KEY,'Content-Type':'application/json'});
function render(){const all=[...people,...communityPeople];$('#gallery').innerHTML=all.map((p,i)=>`<button class="envelope" data-person="${p.slug}" style="--accent:${p.accent};--glow:${p.glow}"><span class="env-flap" aria-hidden="true"></span><span class="hover-effects" aria-hidden="true"></span><div class="env-top"><span class="env-number">NO. 0${i+1}</span><span class="env-icon">${p.icon}</span></div><div class="env-name">${p.name}</div><div class="env-theme">${p.theme}</div><div class="env-open">OPEN ENVELOPE <span aria-hidden="true">↗</span></div></button>`).join('');const count=$('.count');if(count)count.innerHTML=String(all.length).padStart(2,'0')+' <span>LETTERS</span>';document.querySelectorAll('[data-person]').forEach(b=>{b.addEventListener('click',()=>choose(b.dataset.person));b.addEventListener('pointerenter',()=>playEnvelopeEffect(b));b.addEventListener('pointerleave',()=>{const layer=b.querySelector('.hover-effects');if(layer)layer.replaceChildren()});});}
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
function choose(slug){stopAmbient();selected=[...people,...communityPeople].find(p=>p.slug===slug);if(selected.remote){if(selected.spotify){$('#musicSong').textContent=selected.song||'Your song is ready.';$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}else{hide('musicModal');openPassword()}return}$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}
function openPassword(){hide('musicModal');$('#passwordSpotify').href=selected.spotify;$('#passwordTitle').textContent=`A letter for ${selected.name}.`;$('#passwordInput').value='';$('#passwordError').textContent='';show('passwordModal');window.launchPasswordFireworks?.();setTimeout(()=>$('#passwordInput').focus(),80)}
function b64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function decrypt(obj,password){const salt=b64(obj.salt),iv=b64(obj.iv),cipher=b64(obj.ciphertext);const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:obj.iterations,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},key,cipher);return new TextDecoder().decode(plain)}
$('#passwordForm').addEventListener('submit',async e=>{e.preventDefault();const pw=$('#passwordInput').value;$('#passwordError').textContent='Checking…';try{let obj;if(selected.remote){const res=await fetch(`${window.SUPABASE_URL}/rest/v1/letters?id=eq.${selected.id}&select=encrypted_payload`,{headers:dbHeaders()});if(!res.ok)throw Error('Could not load published letter');const rows=await res.json();if(!rows.length)throw Error('Letter not found');obj=rows[0].encrypted_payload}else{const res=await fetch(`letters/${selected.slug}.json`);if(!res.ok)throw Error('Letter file not found');obj=await res.json()}const text=await decrypt(obj,pw);currentText=text;hide('passwordModal');openLetter(text)}catch(err){$('#passwordError').textContent='That password did not work. Please check it and try again.'}});
$('#passwordInput').addEventListener('focus',()=>window.launchPasswordFireworks?.(),{once:true});
function openLetter(text){
 stopAmbient();
 const card=$('#letterCard'),modal=$('#letterModal');
 $('#letterHeading').textContent=selected.name;
 $('#letterBody').textContent=text;
 card.className='letter-card theme-'+selected.key+' letter-awaiting';
 $('#letterDecoration').textContent=selected.icon;
 addThemeScene();
 show('letterModal');
 renderManagementActions();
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
$('#startSpotify').onclick=()=>{stopAmbient();window.open(selected.spotify,'_blank','noopener');openPassword()};['spotifyOpen','passwordSpotify','letterSpotify'].forEach(id=>$('#'+id).addEventListener('click',()=>stopAmbient()));$('#noSound').onclick=openPassword;
const ambientAudio=$('#ambientAudio');let ambientEnabled=true;let ambientBlocked=false;
function updateAmbientControl(){const playing=ambientEnabled&&!ambientAudio.paused;$('#soundToggle').setAttribute('aria-pressed',String(playing));$('#soundToggle').setAttribute('aria-label',playing?'Pause background music':'Play background music');$('#soundToggle span').textContent=playing?'Music on':(ambientBlocked?'Tap to play':'Music off')}
function startAmbient(){ambientEnabled=true;ambientAudio.play().then(()=>{ambientBlocked=false;updateAmbientControl()}).catch(()=>{ambientBlocked=true;updateAmbientControl()})}
function stopAmbient(){ambientEnabled=false;ambientAudio.pause();updateAmbientControl()}
$('#soundToggle').onclick=()=>{if(ambientEnabled&&!ambientAudio.paused){stopAmbient()}else{startAmbient()}};
ambientAudio.addEventListener('play',updateAmbientControl);ambientAudio.addEventListener('pause',updateAmbientControl);
$('#enterWithMusic').onclick=()=>{startAmbient();$('#musicEntry').classList.add('music-entry-leaving');setTimeout(()=>$('#musicEntry').remove(),650)};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>hide(b.dataset.close));$('#closeLetter').onclick=closeLetter;document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m){if(m.id==='letterModal')closeLetter();else hide(m.id)}}));
$('#downloadLetter').onclick=()=>{const html=`<!doctype html><html><head><meta charset="utf-8"><title>A letter for ${selected.name}</title><style>body{max-width:720px;margin:60px auto;padding:30px;background:#f1e9dc;color:#29251f;font:18px/1.8 Georgia;white-space:pre-wrap}h1{text-align:center;font-weight:normal}</style></head><body><h1>A letter for ${selected.name}</h1>${escapeHtml(currentText)}</body></html>`;download(`${selected.slug}-new-year-2027.html`,html,'text/html')};$('#copyLetter').onclick=async()=>{try{await navigator.clipboard.writeText(currentText);$('#copyLetter').textContent='Copied!';setTimeout(()=>$('#copyLetter').textContent='Copy text',1500)}catch(e){$('#copyLetter').textContent='Copy unavailable'}};
async function makeStoryImage(){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const ctx=canvas.getContext('2d');
 const palettes={violet:['#171225','#4b3265','#d9b7f4'],literary:['#171713','#51412d','#e0c69b'],vintage:['#171511','#55452b','#dfc184'],drive:['#0d1421','#263c58','#c6d8f2'],nordic:['#0c1c2b','#1e5368','#b8e8f6'],journal:['#1d1912','#58452b','#e5c994'],desi:['#241713','#684132','#efc0a5'],finale:['#1b1718','#55403d','#dfc6bd'],art:['#211522','#613c59','#f0b9d8']};
 const p=palettes[selected.key]||palettes.violet;
 const bg=ctx.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,p[0]);bg.addColorStop(.55,p[1]);bg.addColorStop(1,'#080b19');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1920);
 let seed=selected.name.length*19+selected.key.length*31;
 for(let i=0;i<150;i++){seed=(seed*9301+49297)%233280;const x=seed/233280*1080;seed=(seed*9301+49297)%233280;const y=seed/233280*1920;const r=1+(i%3)*.7;ctx.globalAlpha=.25+(i%5)*.11;ctx.fillStyle='#fff4df';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 ctx.strokeStyle=p[2]+'88';ctx.lineWidth=2;ctx.beginPath();ctx.arc(540,790,350,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(540,790,370,0,Math.PI*2);ctx.stroke();
 ctx.textAlign='center';ctx.fillStyle=p[2];ctx.font='500 27px Georgia';ctx.fillText('A LITTLE SOMETHING, WITH LOVE',540,280);
 ctx.font='normal 110px Georgia';ctx.fillText('2027',540,410);
 ctx.font='normal 125px Georgia';ctx.fillText(selected.icon||'✦',540,770);
 ctx.fillStyle='#fff8ed';ctx.font='normal 76px Georgia';ctx.fillText(selected.name,540,1010);
 ctx.fillStyle=p[2];ctx.font='normal 34px Georgia';ctx.fillText('A letter made just for you.',540,1090);
 ctx.fillStyle='#f3eadd';ctx.font='normal 30px Georgia';ctx.fillText('Your little New Year surprise is waiting.',540,1450);
 ctx.fillStyle=p[2];ctx.font='500 25px Arial';ctx.fillText('OPEN THE LINK IN MY STORY',540,1630);
 ctx.strokeStyle=p[2]+'88';ctx.beginPath();ctx.moveTo(250,1700);ctx.lineTo(830,1700);ctx.stroke();
 ctx.fillStyle='#d8d0c7';ctx.font='24px Arial';ctx.fillText('Tap the link sticker to read your letter',540,1760);
 return await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}
$('#shareLetter').textContent='Share to Instagram Story';
$('#shareLetter').onclick=async()=>{
 const url=new URL('https://badar-rajpoot.github.io/new-year-letters/');url.hash='letter='+selected.slug;
 const button=$('#shareLetter'),original='Share to Instagram Story';button.disabled=true;button.textContent='Preparing story…';
 try{
  const blob=await makeStoryImage();if(!blob)throw Error('Could not create story image');
  const file=new File([blob],`${selected.slug}-new-year-story.png`,{type:'image/png'});
  try{await navigator.clipboard.writeText(url.href)}catch(_){}
  if(navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({files:[file],title:`A New Year letter for ${selected.name}`,text:'Add the copied letter link using Instagram’s Link sticker.'});
   button.textContent='Link copied — add Link sticker';
  }else{
   download(file.name,blob,'image/png');
   button.textContent='Story image saved — link copied';
  }
 }catch(e){
  if(e&&e.name==='AbortError'){button.textContent=original;return}
  try{await navigator.clipboard.writeText(url.href);button.textContent='Link copied — story image unavailable'}
  catch(_){button.textContent='Could not prepare story'}
 }finally{button.disabled=false;setTimeout(()=>{button.textContent=original},5000)}
};

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function download(name,data,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

const ownerStorageKey=id=>'new-year-letter-owner-'+id;
async function sha256Hex(value){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')}
function makeOwnerToken(){const bytes=crypto.getRandomValues(new Uint8Array(32));return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function encryptLetterPayload(letter,password,name,theme,spotifyTitle='',spotifyUrl=''){
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt']);
 const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(letter));
 const b=x=>btoa(String.fromCharCode(...x));
 return {version:1,kdf:'PBKDF2-SHA256',iterations:310000,cipher:'AES-256-GCM',salt:b(salt),iv:b(iv),ciphertext:b(new Uint8Array(ct)),recipient:name,theme,themeKey:theme,spotifyTitle:spotifyTitle.trim(),spotifyUrl:spotifyUrl.trim()};
}
function validSpotifyUrl(value){if(!value)return true;try{const u=new URL(value);return u.protocol==='https:'&&['open.spotify.com','spotify.link'].includes(u.hostname.toLowerCase())}catch(e){return false}}
async function manageRemoteLetter(id,token,action,recipient=null,theme=null,payload=null){
 const response=await fetch(`${window.SUPABASE_URL}/rest/v1/rpc/manage_letter`,{method:'POST',headers:dbHeaders(),body:JSON.stringify({p_id:id,p_token:token,p_action:action,p_recipient:recipient,p_theme:theme,p_encrypted_payload:payload})});
 if(!response.ok)throw Error('Letter management request failed');
 return await response.json()===true;
}
function renderManagementActions(){
 document.querySelectorAll('[data-owner-action]').forEach(n=>n.remove());
 if(!selected?.remote)return;
 const token=localStorage.getItem(ownerStorageKey(selected.id));
 if(!token)return;
 const actions=$('#letterCard .letter-actions');
 if(!actions)return;
 const edit=document.createElement('button');edit.type='button';edit.className='secondary';edit.textContent='Edit letter';edit.dataset.ownerAction='edit';edit.addEventListener('click',openEditLetter);
 const del=document.createElement('button');del.type='button';del.className='secondary';del.textContent='Delete letter';del.dataset.ownerAction='delete';del.addEventListener('click',deleteRemoteLetter);
 actions.insertBefore(edit,actions.firstChild);actions.insertBefore(del,edit.nextSibling);
}
function openEditLetter(){
 if(!selected?.remote)return;
 $('#editName').value=selected.name;
 $('#editTheme').value=selected.key;
 $('#editText').value=currentText;
 $('#editPassword').value='';
 $('#editSpotifyTitle').value=selected.song||'';
 $('#editSpotifyUrl').value=selected.spotify||'';
 $('#editStatus').textContent='';
 show('editModal');
}
async function deleteRemoteLetter(){
 if(!selected?.remote)return;
 if(!confirm('Permanently delete this letter from the shared gallery? This cannot be undone.'))return;
 const token=localStorage.getItem(ownerStorageKey(selected.id));
 if(!token){alert('Creator access is not available on this browser.');return}
 try{
  const ok=await manageRemoteLetter(selected.id,token,'delete');
  if(!ok)throw Error('Owner verification failed');
  const id=selected.id;
  localStorage.removeItem(ownerStorageKey(id));
  const index=communityPeople.findIndex(p=>p.id===id);if(index>=0)communityPeople.splice(index,1);
  closeLetter();render();alert('Your letter has been deleted.');
 }catch(err){console.error(err);alert('The letter could not be deleted. Please check your connection and try again.')}
}
$('#editForm').addEventListener('submit',async e=>{
 e.preventDefault();
 if(!selected?.remote)return;
 const name=$('#editName').value.trim(),theme=$('#editTheme').value,letter=$('#editText').value.trim(),password=$('#editPassword').value,spotifyTitle=$('#editSpotifyTitle').value.trim(),spotifyUrl=$('#editSpotifyUrl').value.trim(),status=$('#editStatus'),button=$('#editForm button[type=submit]');
 if(!name||name.length>80||!letter||letter.length>12000||password.length<6||!validSpotifyUrl(spotifyUrl)){status.textContent='Check the recipient name, letter length, password, and Spotify link (use an open.spotify.com or spotify.link URL).';return}
 const token=localStorage.getItem(ownerStorageKey(selected.id));if(!token){status.textContent='Creator access was not found on this browser.';return}
 button.disabled=true;button.textContent='Saving changes…';status.textContent='Encrypting your updated letter…';
 try{
  const payload=await encryptLetterPayload(letter,password,name,theme,spotifyTitle,spotifyUrl);
  const ok=await manageRemoteLetter(selected.id,token,'edit',name,theme,payload);
  if(!ok)throw Error('Owner verification failed');
  const info=themeInfo[theme]||themeInfo.violet;
  Object.assign(selected,{name,theme:info[0],key:theme,icon:info[1],accent:info[2],glow:info[3],song:spotifyTitle,spotify:spotifyUrl});
  const card=communityPeople.find(p=>p.id===selected.id);if(card)Object.assign(card,{name,theme:info[0],key:theme,icon:info[1],accent:info[2],glow:info[3]});
  currentText=letter;$('#letterHeading').textContent=name;$('#letterBody').textContent=letter;$('#letterDecoration').textContent=info[1];$('#letterCard').className='letter-card theme-'+theme;$('#editStatus').textContent='Changes saved successfully.';
  hide('editModal');render();renderManagementActions();
 }catch(err){console.error(err);status.textContent='Could not save changes. Check your password and connection, then try again.'}
 finally{button.disabled=false;button.textContent='Save changes'}
});
$('#restoreOwner').addEventListener('click',async()=>{
 const id=prompt('Paste the Letter ID from your publishing confirmation:');if(!id)return;
 const token=prompt('Paste your private recovery key:');if(!token)return;
 try{const ok=await manageRemoteLetter(id.trim(),token.trim(),'verify');if(!ok)throw Error('Invalid key');
  localStorage.setItem(ownerStorageKey(id.trim()),token.trim());
  const person=communityPeople.find(p=>p.id===id.trim());if(person){selected=person;alert('Creator access restored. Open your letter to see Edit and Delete.')}
  else alert('Creator access restored on this browser. Reload the gallery and open your letter.');
 }catch(err){alert('That Letter ID and recovery key could not be verified.')}
});

$('#openStudio').onclick=()=>show('studioModal');$('#studioForm').addEventListener('submit',async e=>{e.preventDefault();const name=$('#studioName').value.trim(),letter=$('#studioText').value.trim(),password=$('#studioPassword').value,theme=$('#studioTheme').value,spotifyTitle=$('#studioSpotifyTitle').value.trim(),spotifyUrl=$('#studioSpotifyUrl').value.trim(),status=$('#studioStatus');if(!supabaseReady()){status.textContent='Publishing is not configured yet. The site owner must complete the one-time Supabase setup.';return}if(!name||name.length>80||!letter||letter.length>12000||password.length<6||!validSpotifyUrl(spotifyUrl)){status.textContent='Please check the name, letter length (maximum 12,000 characters), password (at least 6 characters), and Spotify link (use an open.spotify.com or spotify.link URL).';return}const button=$('#studioForm button[type=submit]');button.disabled=true;button.textContent='Encrypting & publishing…';status.textContent='Your letter is being encrypted and published…';try{const payload=await encryptLetterPayload(letter,password,name,theme,spotifyTitle,spotifyUrl);const ownerToken=makeOwnerToken();const ownerHash=await sha256Hex(ownerToken);const response=await fetch(`${window.SUPABASE_URL}/rest/v1/letters?select=id,recipient,theme`,{method:'POST',headers:{...dbHeaders(),'Prefer':'return=representation'},body:JSON.stringify({recipient:name,theme,encrypted_payload:payload,owner_token_hash:ownerHash})});if(!response.ok)throw Error(await response.text());const rows=await response.json();if(!rows.length)throw Error('No publication confirmation received');const row=rows[0],info=themeInfo[theme]||themeInfo.violet;try{localStorage.setItem(ownerStorageKey(row.id),ownerToken)}catch(storageError){console.warn('Recovery key could not be saved in this browser; keep the displayed key safe',storageError)}communityPeople.push({id:row.id,slug:'community-'+row.id,name,theme:info[0],key:theme,icon:info[1],accent:info[2],glow:info[3],remote:true});render();status.textContent='Published! Letter ID: '+row.id+' | PRIVATE RECOVERY KEY (save this): '+ownerToken;const copyRecovery=document.createElement('button');copyRecovery.type='button';copyRecovery.className='secondary';copyRecovery.textContent='Copy recovery details';copyRecovery.addEventListener('click',()=>navigator.clipboard.writeText('Letter ID: '+row.id+'\\nRecovery key: '+ownerToken).then(()=>{copyRecovery.textContent='Copied!'}).catch(()=>{copyRecovery.textContent='Copy unavailable'}));status.appendChild(document.createTextNode(' '));status.appendChild(copyRecovery);$('#studioForm').reset()}catch(err){console.error(err);status.textContent='Could not publish. Please try again later.'}finally{button.disabled=false;button.textContent='Publish letter'}});async function loadCommunityLetters(){if(!supabaseReady())return;try{const response=await fetch(`${window.SUPABASE_URL}/rest/v1/letters?select=id,recipient,theme,encrypted_payload&order=created_at.asc`,{headers:dbHeaders()});if(!response.ok)return;const rows=await response.json();for(const row of rows){if(communityPeople.some(p=>p.id===row.id))continue;const info=themeInfo[row.theme]||themeInfo.violet;communityPeople.push({id:row.id,slug:'community-'+row.id,name:row.recipient,theme:info[0],key:row.theme,icon:info[1],accent:info[2],glow:info[3],song:row.encrypted_payload?.spotifyTitle||'',spotify:row.encrypted_payload?.spotifyUrl||'',remote:true})}render();const hash=location.hash.startsWith('#letter=')?decodeURIComponent(location.hash.slice(8)):'';if(hash){const linked=[...people,...communityPeople].find(p=>p.slug===hash||p.id===hash);if(linked?.remote){selected=linked;openPassword()}}}catch(e){console.warn('Community letters could not be loaded',e)}}

if(location.hash.startsWith('#letter=')){const slug=decodeURIComponent(location.hash.slice(8));if(people.some(p=>p.slug===slug)){selected=people.find(p=>p.slug===slug);$('#musicSong').textContent=selected.song;$('#spotifyOpen').href=selected.spotify;$('#passwordSpotify').href=selected.spotify;$('#letterSpotify').href=selected.spotify;show('musicModal')}}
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
stars();fireworks();loadCommunityLetters();
const resumeAmbientAfterGesture=e=>{if(e.target?.closest?.('#soundToggle'))return;if(ambientEnabled&&ambientAudio.paused)startAmbient()};addEventListener('pointerdown',resumeAmbientAfterGesture,{passive:true});addEventListener('keydown',resumeAmbientAfterGesture);startAmbient();render();
