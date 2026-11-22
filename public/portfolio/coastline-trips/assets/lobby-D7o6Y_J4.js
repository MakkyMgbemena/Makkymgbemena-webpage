import"./modulepreload-polyfill-B5Qt9EMX.js";import{h as v,l as c,r as g,a as k,i as f,C as w,b as S,R as l,T as p}from"./region-art-DFRtsQEF.js";const a=t=>document.getElementById(t),d={default:{title:"Hey, welcome in!",body:"Make yourself at home. Let me give you a quick look around so you know the local vibe, food, and everyday etiquette before you head out.",cta:"Show me around"},US:{title:"Hey, welcome in!",body:"Make yourself at home. Let me give you a quick look around so you know the local vibe, food, and everyday etiquette before you head out.",cta:"Show me around"},CA:{title:"Coucou, installe-toi.",body:"On y va? Let me walk you through the unspoken rules, from cafe etiquette to how we actually talk, so you don't stick out.",cta:"C'est parti"},SDG:{title:"Hababak ashara!",body:"Ya zol, come sit. Let's pour some shai and I'll put you onto the real vibe around here before you step outside.",cta:"Yalla, let's go"},NG:{title:"How far! You don land.",body:"Drop your load, no form stranger. Make I run you through how we dey move here so nobody go sell you story.",cta:"Oya, show me"},INR:{title:"Aao yaar, come in!",body:"Relax bro, no tension. Let me give you the real lowdown on how things work here, food, banter, sab kuch (everything).",cta:"Chalo, dikhao"},KRW:{title:"Eoseo wa! Glad you made it.",body:"Don't stress the rules, I got you. Let me show you how we eat, drink, and read the nunchi so you blend right in.",cta:"Kaja!"}},h=[{kicker:"Coastline Trips · 2 of 3",title:"Your choices move the story",body:"Pick a chapter, then tap an option to answer. Some choices win you access with the crew, some cost you."},{kicker:"Coastline Trips · 3 of 3",title:"It remembers where you stopped",body:"Chapters, culture cards and stamps are saved on this phone. Close the tab and the boat waits where you left it."}];function C(){try{return localStorage.getItem(p)==="1"}catch{return!0}}function y(){try{localStorage.setItem(p,"1")}catch{}}let n=0;function T(){if(C())return;const t=c(),o=d[t.region]||d.default,s=[{kicker:"Coastline Trips · 1 of 3",title:o.title,body:o.body,cta:o.cta},h[0],h[1]];n=0;const e=document.createElement("div");e.className="tour-veil";function r(){const i=s[n],u=n===s.length-1,m=s.map((R,b)=>`<span class="${b===n?"on":""}"></span>`).join("");e.innerHTML=`<section class="tour-card" role="dialog" aria-modal="true" aria-label="Welcome tour">
      <div class="tour-head">
        <span class="tour-avatar"><img src="assets/bg/coastline-party.jpg" alt=""></span>
        <div>
          <p class="tour-kicker">${i.kicker}</p>
          <h2 class="tour-title">${i.title}</h2>
        </div>
      </div>
      <p class="tour-body">${i.body}</p>
      <div class="tour-dots" aria-hidden="true">${m}</div>
      <div class="tour-actions">
        <button class="tour-btn" type="button" data-tour-skip>Skip tour</button>
        <button class="tour-btn primary" type="button" data-tour-next>${i.cta||(u?"Start playing":"Show me")}</button>
      </div>
    </section>`,e.querySelector("[data-tour-skip]").addEventListener("click",()=>{y(),e.remove()}),e.querySelector("[data-tour-next]").addEventListener("click",()=>{if(u){y(),e.remove();return}n+=1,r()})}r(),document.body.appendChild(e)}function E(){const t=c(),o=g(t.region);k(t.region),a("cityChip").innerHTML=`<span class="flag" aria-hidden="true">${o.flag}</span><span>${o.city}, ${o.label}</span>`,a("profileInitials").textContent=f(t.name),a("profileName").textContent=t.name||"Guest",a("heroTitle").textContent=`${o.city}: Evening Social & Dining Etiquette`,a("chaptersDone").textContent=String(Math.min(Number(t.chapters||0),w)),a("cardsDone").textContent=String(Math.min(t.profile.cards.length,S))}function L(){try{if(sessionStorage.getItem(l)==="1")return}catch{}const t=c(),o=Number(t.chapters||0),s=t.name?", "+t.name:"",e=document.createElement("div");e.className="tour-veil",e.innerHTML=`<section class="tour-card" role="dialog" aria-modal="true" aria-label="Resume game">
    <div class="tour-head">
      <span class="tour-avatar"><img src="assets/bg/coastline-party.jpg" alt=""></span>
      <div>
        <p class="tour-kicker">Saved progress</p>
        <h2 class="tour-title">Welcome back${s}!</h2>
      </div>
    </div>
    <p class="tour-body">You stopped at chapter ${o}. Your passport and culture cards are waiting on this phone.</p>
    <div class="tour-actions">
      <button class="tour-btn" type="button" data-resume-stay>Back to lobby</button>
      <button class="tour-btn primary" type="button" data-resume-go>Continue</button>
    </div>
  </section>`;const r=()=>{try{sessionStorage.setItem(l,"1")}catch{}};e.querySelector("[data-resume-stay]").addEventListener("click",()=>{r(),e.remove()}),e.querySelector("[data-resume-go]").addEventListener("click",()=>{r(),location.href="./?play=1"}),document.body.appendChild(e)}E();v(c())?L():T();
