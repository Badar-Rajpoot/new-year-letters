(() => {
 const $ = s => document.querySelector(s);
 const gallery=$("#gallery"), dialog=$("#password-dialog"), form=$("#password-form");
 const passwordInput=$("#password-input"), error=$("#password-error");
 let selected=null, audio=$("#letter-audio"), currentTheme=null, effectTimer=null;

 const safeText = (s) => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 window.LETTERS.forEach(person=>{
   const card=document.createElement("button");
   card.className="envelope-card"; card.type="button";
   card.style.setProperty("--accent",person.accent);
   card.innerHTML=`<div class="envelope-art"><div class="envelope-shape"></div><div class="seal">${person.symbol}</div></div><div class="envelope-name">${safeText(person.name)}</div><div class="envelope-meta">${safeText(person.tagline)}</div><span class="lock-mark">⌑ &nbsp; SEALED</span>`;
   card.addEventListener("click",()=>openPassword(person));
   gallery.appendChild(card);
 });
 function openPassword(person){selected=person;$("#password-title").textContent=`A letter for ${person.name}`;error.textContent="";passwordInput.value="";dialog.showModal();setTimeout(()=>passwordInput.focus(),100);}
 form.addEventListener("submit",async e=>{
   e.preventDefault(); if(!selected)return;
   const password=passwordInput.value;
   if(!password.trim()){error.textContent="Please enter your password.";return;}
   error.textContent="Opening your envelope…";
   try{
     const response=await fetch(`encrypted-letters/${selected.id}.json`,{cache:"no-store"});
     if(!response.ok) throw new Error("This letter has not been prepared yet.");
     const encrypted=await response.json();
     const payload=await decryptLetter(encrypted,password);
     dialog.close(); showLetter(selected,payload);
   }catch(err){error.textContent=err.message==="Incorrect password or damaged letter."?err.message:"That password didn't unlock this letter. Please check it and try again.";}
 });
 async function decryptLetter(record,password){
   try{
     if(record.version!==1||!record.salt||!record.iv||!record.ciphertext)throw new Error();
     const enc=new TextEncoder(), salt=Uint8Array.from(atob(record.salt),c=>c.charCodeAt(0)), iv=Uint8Array.from(atob(record.iv),c=>c.charCodeAt(0)), data=Uint8Array.from(atob(record.ciphertext),c=>c.charCodeAt(0));
     const material=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveKey"]);
     const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["decrypt"]);
     const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,data);
     return JSON.parse(new TextDecoder().decode(plain));
   }catch(e){throw new Error("Incorrect password or damaged letter.");}
 }
 function showLetter(person,payload){
   currentTheme=person; document.body.classList.add("reading");
   $("#letter-view").hidden=false; $("#recipient-name").textContent=payload.heading||person.name;
   $("#letter-signoff").textContent=payload.signoff||"Wishing you a wonderful 2027.";
   $("#letter-message").innerHTML="";
   $("#finale").hidden=true;
   const scene=$("#letter-scene");scene.style.setProperty("--accent",person.accent);scene.style.setProperty("--paper",person.paper);scene.style.setProperty("--paper-ink",person.ink);
   scene.dataset.theme=person.theme;
   const paragraphs=Array.isArray(payload.paragraphs)?payload.paragraphs:[];
   paragraphs.forEach((text,i)=>{const p=document.createElement("p");p.textContent=text; p.style.animationDelay=`${i*2.2}s`;$("#letter-message").appendChild(p);});
   const finaleDelay=Math.max(2500,paragraphs.length*2200+1600);
   setTimeout(()=>{$("#finale").hidden=false;launchFinale(person);},finaleDelay);
   startEffects(person);
   audio.pause();audio.currentTime=0;audio.src=person.audio;
   audio.volume=.35;
   // The submit action follows the password form interaction, which satisfies browser gesture policy in most browsers.
   audio.play().then(()=>$("#music-status").textContent="♪ Playing").catch(()=>$("#music-status").textContent="♪ Tap play");
 }
 function startEffects(person){
   const layer=$("#theme-effects");layer.innerHTML="";
   const sets={
    violet:["🦋","✿","❀","🍃","✧"],literary:["✦","❦","✧","✽"],gentleman:["✦","❧","✧"],midnight:["✦","◆","✧"],nordic:["❄","✦","✧"],explorer:["✧","✦","⌖"],desi:["✿","❀","✦"],cinematic:["✧","✦","⋆"],art:["✦","✒","✧","✿"]
   };
   const symbols=sets[person.theme]||["✦"];
   if(effectTimer)clearInterval(effectTimer);
   effectTimer=setInterval(()=>{
     const el=document.createElement("span");el.className="effect";
     const symbol=symbols[Math.floor(Math.random()*symbols.length)];el.textContent=symbol;
     el.classList.add(person.theme==="violet"?"butterfly":person.theme==="art"?"brush":person.theme==="literary"||person.theme==="desi"?"petal":"star");
     el.style.left=Math.random()*96+"%";el.style.top="-35px";el.style.animationDuration=(7+Math.random()*8)+"s";el.style.fontSize=(12+Math.random()*18)+"px";
     layer.appendChild(el);setTimeout(()=>el.remove(),16000);
   },person.theme==="violet"?650:1000);
 }
 function launchFinale(person){
   const layer=$("#theme-effects");
   for(let i=0;i<22;i++){const s=document.createElement("span");s.className="effect star";s.textContent="✦";s.style.left=(5+Math.random()*90)+"%";s.style.top=(15+Math.random()*65)+"%";s.style.animationDuration=(2+Math.random()*3)+"s";layer.appendChild(s);setTimeout(()=>s.remove(),5000);}
 }
 $("#music-toggle").addEventListener("click",()=>{if(audio.paused){audio.play().then(()=>$("#music-status").textContent="♪ Playing").catch(()=>{});}else{audio.pause();$("#music-status").textContent="♪ Paused";}});
 $("#back-button").addEventListener("click",()=>{audio.pause();audio.removeAttribute("src");audio.load();if(effectTimer)clearInterval(effectTimer);$("#letter-view").hidden=true;$("#theme-effects").innerHTML="";});
 // Small canvas fireworks on the gallery landing page.
 const canvas=$("#fireworks"),ctx=canvas.getContext("2d");let particles=[];
 function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
 addEventListener("resize",resize);resize();
 // Give the fixed night sky a gentle upward drift as the visitor scrolls.
 const starLayers=[...document.querySelectorAll(".stars")];
 let scrollFrame=0;
 function moveStarsWithScroll(){
   if(scrollFrame)return;
   scrollFrame=requestAnimationFrame(()=>{
     const y=window.scrollY||0;
     starLayers.forEach((layer,i)=>{layer.style.transform=`translate3d(0,${-y*(.055+i*.035)}px,0)`;});
     scrollFrame=0;
   });
 }
 addEventListener("scroll",moveStarsWithScroll,{passive:true});
 moveStarsWithScroll();
 // Occasional shooting stars add movement without competing with the fireworks.
 const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function makeShootingStar(){
   if(reducedMotion||document.hidden)return;
   const star=document.createElement("span");
   star.className="shooting-star";
   star.style.left=(48+Math.random()*55)+"%";
   star.style.top=(5+Math.random()*42)+"%";
   document.querySelector(".sky").appendChild(star);
   star.addEventListener("animationend",()=>star.remove(),{once:true});
 }
 if(!reducedMotion){
   setTimeout(makeShootingStar,2600);
   setInterval(makeShootingStar,8500);
 }
 function burst(){const x=innerWidth*(.12+Math.random()*.76),y=innerHeight*(.08+Math.random()*.42),hue=38+Math.random()*35;for(let i=0;i<30;i++){const a=Math.PI*2*i/30,v=1+Math.random()*2;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:55+Math.random()*25,hue});}}
 setInterval(burst,2100);
 function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.012;p.life--;ctx.globalAlpha=Math.max(0,p.life/75);ctx.fillStyle=`hsl(${p.hue},75%,75%)`;ctx.fillRect(p.x,p.y,2,2);});ctx.globalAlpha=1;requestAnimationFrame(draw);}draw();
})();
