import"./modulepreload-polyfill-B5Qt9EMX.js";const z={title:"Coastline Trips",act:"Acts I-II",start:"01",tagline:"Lifestyle, wealth and Networking."},D={brafino:{name:"Chief Brafino",role:"The Chief",portraits:{neutral:"assets/characters/brafino/neutral.webp",cold:"assets/characters/brafino/cold.webp",grin:"assets/characters/brafino/grin.webp"}},tunde:{name:"Tunde",role:"Business partner",portraits:{anxious:"assets/characters/tunde/anxious.webp",beaming:"assets/characters/tunde/beaming.webp",deflated:"assets/characters/tunde/deflated.webp"}},caller:{name:"The Caller",role:"Unknown number",portraits:{shadow:"assets/characters/caller/shadow.webp"}},guard:{name:"Jetty Security",role:"Guard",portraits:{blank:"assets/characters/guard/blank.webp"}}},U={creed:{who:"caller",line:'"You smell like every landlord in Lekki."',access:0,note:"Neutral. The default Lekki choice."},oud:{who:"caller",line:'The guard straightens. "Corporate. Good."',access:1,note:"Reads as serious money."},sauvage:{who:"wife",line:"A wife on the main deck sneezes.",access:-1,note:"Too loud for a boat. Wives mark you."},baccarat:{who:"wife",line:'"Oh. He has taste."',access:1,note:"Main deck approves. Men are unmoved."},cocoa:{who:"caller",line:'He pauses. "Quiet money. I like that."',access:2,note:"Best access. Wives ignore you all night."}},F=[{id:"01",type:"fork",title:"The Sitting Room Pitch",bg:"sittingroom",speaker:"tunde",face:"anxious",line:"Fifty hectares, Chief. Epe. Off-market. We close Monday.",prompt:"The gold iPhone lights up. +234 803 000 0000.",options:[{text:"Let it ring. Tunde has your full attention.",reply:'Tunde smiles and adjusts his glasses. "Thank you, Chief. As I was saying..."',next:"01b",flags:{stayed:!0}},{text:"Raise one finger. Answer it.",reply:`Tunde freezes mid-sentence. A deep voice: "Brafino. Ikoyi jetty. Sunday. 4 PM. Don't be late."`,next:"02",flags:{answered:!0}}]},{id:"01b",type:"ending",title:"THE BOAT LEFT",bg:"sittingroom",body:"The pitch ran until 6 PM. The Epe land sold on Tuesday. The number never called again.",replay:{label:"Run it back",next:"01"}},{id:"02",type:"fork",title:"The Invitation",bg:"sittingroom",speaker:"tunde",face:"anxious",line:"...Chief? The Epe numbers?",prompt:"Sunday. 4 PM. Ikoyi.",options:[{text:`"Pack the iPad, Tunde. We're going to Ikoyi."`,reply:'Tunde beams, standing up fast. "Let me go change my outfit, Chief!"',next:"03",flags:{path:"loyalty"}},{text:'"Pause. My stomach is turning. I need to rest."',reply:`Tunde packs the iPad slowly. He doesn't look up. "Monday, Chief."`,next:"03",flags:{path:"greed"}}]},{id:"03",type:"loadout",title:"The Scent Profile",bg:"closet",speaker:null,prompt:"Five bottles. One jetty full of people who will notice.",confirmLabel:"Walk out",options:[{text:"Creed Aventus",vibe:"Loud and expected. Money, no mystery.",flags:{scent:"creed"},next:"04"},{text:"Tom Ford Oud Wood",vibe:"Heavy, dark, corporate. Built for handshakes.",flags:{scent:"oud"},next:"04"},{text:"Sauvage Elixir",vibe:"Way too aggressive for a boat. The wives will sneeze.",flags:{scent:"sauvage"},next:"04"},{text:"MFK Baccarat Rouge 540",vibe:"Sweet, trendy, high-end. The wives will approve.",flags:{scent:"baccarat"},next:"04"},{text:"Pure cocoa butter. No cologne.",vibe:'"I am too rich to smell like a department store."',flags:{scent:"cocoa"},next:"04"}]},{id:"04",type:"hotspot",title:"The Jetty Ticket",bg:"jetty",speaker:null,prompt:"Three men. One nod gets you on the boat.",retryLine:`The guard's hand lands on your chest. "Chief. Move."`,targets:[{id:"loudshirt",label:"The man in the tight, shiny shirt shouting at a deckhand.",box:{x:6,y:52,w:22,h:30},correct:!1,reply:"A loud spender, not a power broker. Security blocks the ramp.",access:-1,next:"04"},{id:"linen",label:"The older man in black linen, quietly sipping water near the stern.",box:{x:66,y:44,w:20,h:34},correct:!0,reply:"He catches your eye. One slow nod. He whispers to the guard. The rope drops.",access:1,next:"05",flags:{spotted:!0}},{id:"polo",label:"The man in the polo shirt spraying cash at the live band.",box:{x:38,y:56,w:22,h:26},correct:!1,reply:"A politician's nephew spending allowance. He doesn't know your name. Neither does security.",access:-1,next:"04"}]},{id:"05",type:"cutscene",title:"The Tease",bg:"deck",speaker:"caller",face:"shadow",line:"Welcome to the deep water, Chief. The wives think this is a party. The men upstairs know it's a clearing house. Watch your step.",onEnter:{scentPayoff:!0},fadeToBlack:!0,endCard:{kicker:"ACT II",title:"UP NEXT",subtitle:"THE MAIN DECK GATEKEEPERS"}}],p={meta:z,characters:D,scentPayoffs:U,scenes:F},r=document.getElementById("stage"),u=p.meta,B=["01","02","03","04","05"],d={spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe89a"/><stop offset="42%" stop-color="#f5b544"/><stop offset="100%" stop-color="#e2603f"/></linearGradient></defs><path d="M11 2.4l1.95 5.25 5.25 1.95-5.25 1.95L11 16.8l-1.95-5.25L3.8 9.6l5.25-1.95z" fill="url(#sparkGrad)"/><path d="M17.9 14.3l.85 2.25 2.25.85-2.25.85-.85 2.25-.85-2.25-2.25-.85 2.25-.85z" fill="#ffd166"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.2"/><path d="M3.6 6.9l8.4 5.7 8.4-5.7"/></svg>',pad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8.4h8a4.4 4.4 0 0 1 4.3 5.2l-.6 2.9a2.5 2.5 0 0 1-4.3 1.2l-1-1.2H9.6l-1 1.2a2.5 2.5 0 0 1-4.3-1.2l-.6-2.9A4.4 4.4 0 0 1 8 8.4Z"/><path d="M8.2 11.6v2.4M7 12.8h2.4M15.8 12h.01M17.4 13.6h.01"/></svg>',chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>'},o={scene:null,flags:{},access:0,retries:0,seen:[]};let y=null,g=null,C=null,H=null;const s=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),f=e=>p.scenes.find(t=>t.id===e),K=e=>Math.max(-2,Math.min(4,e));function k(e){o.access=K(o.access+(e||0))}function S(e){e&&Object.assign(o.flags,e)}function v(e){y=null,g=null,document.body.classList.remove("auth"),o.scene=e;const t=f(e);if(!t)return W(e);p.meta.start!==e&&!o.seen.includes(e)&&o.seen.push(e),p.meta.start!==e&&O({chapters:o.seen.length,scene:e}),L(t)}function Y(e){const t=B.indexOf(e.id),a=B.map((n,i)=>`<span class="dot${i===t?" on":""}${i<t?" done":""}"></span>`).join("");return`<header class="hud">
    <span class="chip">${s(u.title)}</span>
    <div class="dots" aria-hidden="true">${a}</div>
  </header>`}function G(e,t){const a=p.characters[e];if(!a)return"";const n=a.name.replace(/[^A-Za-z]/g,"").charAt(0)||"?";return`<div class="portrait char-${e}">
    <div class="bust"><span class="initial">${s(n)}</span></div>
    <div class="tag"><b>${s(a.name)}</b><span>${s(t||"")}</span></div>
  </div>`}function $(e,t,a=""){return`<div class="scene bg-${e.bg} ${a}">
    <div class="vignette"></div>
    ${Y(e)}
    ${t}
  </div>`}function L(e){clearTimeout(C);const a={fork:J,loadout:Z,hotspot:_,cutscene:Q,ending:V}[e.type]||W;r.innerHTML=a(e),r.dataset.scene=e.id}function J(e){const t=e.options.map((n,i)=>`<button class="opt" data-opt="${i}"><span>${s(n.text)}</span><i aria-hidden="true">›</i></button>`).join(""),a=y?`<div class="reply" role="status">
         <p>${s(y.text)}</p>
         <button class="cont" data-continue="${s(y.next)}">Continue</button>
       </div>`:`<div class="options">${t}</div>`;return $(e,`<section class="mid">${G(e.speaker,e.face)}</section>
     <section class="dialogue">
       <div class="speaker">${s(p.characters[e.speaker]?.name||"")}</div>
       <p class="line">“${s(e.line)}”</p>
       ${e.prompt?`<p class="prompt">${s(e.prompt)}</p>`:""}
       ${a}
     </section>`)}function Z(e){const t=e.options.map((a,n)=>`<button class="scent scent-${a.flags.scent}${g===n?" sel":""}" data-scent="${n}">
        <span class="bottle" aria-hidden="true"></span>
        <span class="scent-text">
          <b>${s(a.text)}</b>
          <span>${s(a.vibe)}</span>
        </span>
      </button>`).join("");return $(e,`<section class="panel top">
       <h2 class="scene-title">${s(e.title)}</h2>
       <p class="prompt">${s(e.prompt)}</p>
     </section>
     <section class="loadout">${t}</section>
     <section class="bottom">
       <button class="cont wide" data-confirm ${g===null?"disabled":""}>${s(e.confirmLabel||"Continue")}</button>
     </section>`)}function _(e){const t=e.targets.map((a,n)=>`<button class="fig fig-${a.id}" data-target="${n}"
        style="left:${a.box.x}%;top:${a.box.y}%;width:${a.box.w}%;height:${a.box.h}%"
        aria-label="${s(a.label)}">
        <span class="fig-body" aria-hidden="true"></span>
        <span class="fig-label">${s(a.label)}</span>
      </button>`).join("");return $(e,`<section class="panel top">
       <h2 class="scene-title">${s(e.title)}</h2>
       <p class="prompt">${s(e.prompt)}</p>
     </section>
     <section class="jetty">${t}</section>
     <div class="toast-zone" aria-live="assertive"></div>`)}function Q(e){const t=e.onEnter?.scentPayoff&&o.flags.scent?p.scentPayoffs[o.flags.scent]:null,a=t?`<p class="aside">${s(t.line)}</p>`:"";return t&&k(t.access),$(e,`<section class="mid">${G(e.speaker,e.face)}</section>
     <section class="dialogue center">
       ${a}
       <p class="line">“${s(e.line)}”</p>
       <button class="cont wide" data-finish>Continue</button>
     </section>
     <div class="fade" hidden></div>`)}function V(e){return $(e,`<section class="ending">
       <p class="kicker">${s(u.act)}</p>
       <h1 class="end-title">${s(e.title)}</h1>
       <p class="end-body">${s(e.body)}</p>
       <button class="cont wide" data-replay="${s(e.replay.next)}">${s(e.replay.label)}</button>
     </section>`)}function W(e){return`<div class="scene bg-lagoon"><div class="ending"><h1 class="end-title">MISSING SCENE</h1><p class="end-body">${s(e)}</p></div></div>`}const P="coastline.save.v1";function T(){try{return JSON.parse(localStorage.getItem(P)||"null")}catch{return null}}function O(e){const t={naira:0,gems:0,chapters:0,...T()||{},...e};try{localStorage.setItem(P,JSON.stringify(t))}catch{}return t}const X=e=>"₦"+Number(e||0).toLocaleString("en-NG");function R(){const e=T()||{naira:0,gems:0,chapters:0};return`<section class="auth-progress">
            <p class="auth-progress-title">${e.chapters>0?"We found progress on this phone":"Your progress shows here"}</p>
            <p class="auth-progress-stats">
              <span class="st">${X(e.naira)}</span>
              <span class="sep">&middot;</span>
              <span class="st">${e.gems} gems</span>
              <span class="sep">&middot;</span>
              <span class="st">${e.chapters} story chapters</span>
            </p>
            <p class="auth-progress-note">Create an account or sign in to keep it safe and use it on other devices.</p>
          </section>`}const q={NG:"₦",US:"$",SDG:"SDG",INR:"₹",KRW:"₩",CA:"C$"},ee=[["NG","Nigeria"],["US","America"],["SDG","Sudan"],["INR","India"],["KRW","Korea"],["CA","Canada"]];let b=null,l=null,m=!1,j="";function x(){document.body.classList.add("auth");const e=!!(b&&l&&m),t=[["under13","Under 13"],["13-17","13 - 17"],["18+","18 or over"]].map(([n,i])=>`<button class="auth-btn light gate-age${b===n?" on":""}" data-age="${n}">${i}</button>`).join(""),a=ee.map(([n,i])=>`<button class="auth-btn ghost gate-region${l===n?" on":""}" data-region="${n}">
       <span class="rg">${n}</span>
       <span class="rn">${i}</span>
       <span class="rs">${q[n]}</span>
     </button>`).join("");r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card gate">
        <div class="auth-inner">
          <h1 class="auth-title gate-title">Pick your age range</h1>
          <p class="auth-tag">A quick check before you join the crew!</p>

          <div class="gate-ages">${t}</div>

          <p class="auth-label">Where are you playing from?</p>
          <p class="gate-hint">Your game money shows in your currency.</p>
          <div class="gate-regions">${a}</div>

          <label class="gate-terms">
            <input type="checkbox" id="age-terms" ${m?"checked":""}>
            <span>I accept the Terms and Conditions and have read the Privacy Policy.</span>
          </label>

          <button class="auth-btn primary gate-continue" data-age-continue ${e?"":"disabled"}>Continue</button>
          <a href="#" class="gate-back" data-age-back>&larr; Back</a>
        </div>
      </section>
    </main>
  </div>`,r.querySelector("#age-terms")?.addEventListener("change",n=>{m=n.target.checked;const i=r.querySelector("[data-age-continue]");i&&(i.disabled=!(b&&l&&m))})}function te(e){document.body.classList.add("auth");const t=e.name?`, ${s(e.name)}`:"";r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${s(u.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome back${t}!</h1>
          <p class="auth-tag">The boat is still waiting. Pick up where you stopped.</p>
          ${R()}
          <button class="auth-btn primary" data-resume>
            <span class="ic" aria-hidden="true">${d.pad}</span>
            <span class="lbl">Enter the boat</span>
            <span class="chev" aria-hidden="true">${d.chev}</span>
          </button>
          <a href="#" class="gate-back" data-startover>Start over</a>
        </div>
      </section>
    </main>
  </div>`}function w(){const e=T();if(e&&e.scene&&e.chapters>0)return te(e);const t=s(u.title);document.body.classList.add("auth"),r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${s(u.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome to<br>${t}</h1>
          <p class="auth-tag">${s(u.tagline)}</p>

          ${R()}

          <button class="auth-btn primary" data-auth="create">
            <span class="ic" aria-hidden="true">${d.spark}</span>
            <span class="lbl">Create Account</span>
            <span class="chev" aria-hidden="true">${d.chev}</span>
          </button>
          <button class="auth-btn light" data-auth="signin">
            <span class="ic" aria-hidden="true">${d.mail}</span>
            <span class="lbl">Sign In</span>
            <span class="chev" aria-hidden="true">${d.chev}</span>
          </button>

          <div class="auth-or"><span>or play now</span></div>

          <label class="auth-label" for="guest-name">What should the crew call you?</label>
          <input class="auth-input" id="guest-name" maxlength="20" autocomplete="off"
                 placeholder="Your first name or nickname">

          <button class="auth-btn ghost" data-begin>
            <span class="ic" aria-hidden="true"><img class="ic-img" src="assets/icons/guest.png" alt=""></span>
            <span class="lbl">Continue as Guest</span>
            <span class="chev" aria-hidden="true">${d.chev}</span>
          </button>

          <p class="auth-legal">By playing ${t}, as a guest or with an account, you agree to our
            Terms and Conditions and Privacy Policy.</p>
          <p class="auth-note">Guest progress is temporary. Money, gems and progress last only until you
            close the game, and can't move to another device.</p>

          <nav class="auth-links" aria-label="Legal">
            <a href="#" data-auth="about">About</a>
            <a href="#" data-auth="privacy">Privacy Policy</a>
            <a href="#" data-auth="terms">Terms</a>
            <a href="#" data-auth="copyright">Copyright</a>
            <a href="#" data-auth="contact">Contact</a>
          </nav>
        </div>
      </section>
    </main>
    <div class="toast-zone"></div>
  </div>`,r.querySelector("#guest-name")?.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),r.querySelector("[data-begin]")?.click())})}r.addEventListener("click",e=>{const t=e.target.closest("[data-opt]");if(t){const h=f(o.scene),c=h.options[Number(t.dataset.opt)];S(c.flags),c.access&&k(c.access),y={text:c.reply||"…",next:c.next},L(h);return}const a=e.target.closest("[data-continue]");if(a)return v(a.dataset.continue);const n=e.target.closest("[data-scent]");if(n)return g=Number(n.dataset.scent),L(f(o.scene));if(e.target.closest("[data-confirm]")&&g!==null){const c=f(o.scene).options[g];return S(c.flags),v(c.next)}const E=e.target.closest("[data-target]");if(E)return ae(Number(E.dataset.target));if(e.target.closest("[data-finish]"))return se();const I=e.target.closest("[data-replay]");if(I)return o.flags={},o.access=0,o.retries=0,o.seen=[],v(I.dataset.replay);if(e.target.closest("[data-auth]"))return e.preventDefault(),M("Prototype: accounts aren't connected yet.","bad");if(e.target.closest("[data-begin]")){const h=r.querySelector("#guest-name"),c=h&&h.value.trim().slice(0,20);return c&&(o.flags.guest=c),j=c||"",x()}if(e.target.closest("[data-resume]")){location.href="lobby.html";return}if(e.target.closest("[data-startover]")){e.preventDefault();try{localStorage.removeItem(P)}catch{}return w()}const A=e.target.closest("[data-age]");if(A)return b=A.dataset.age,x();const N=e.target.closest("[data-region]");if(N)return l=N.dataset.region,x();if(e.target.closest("[data-age-back]"))return e.preventDefault(),w();if(e.target.closest("[data-age-continue]")){if(!(b&&l&&m))return;o.flags.region=l,O({age:b,region:l,currency:q[l],name:j}),location.href="lobby.html";return}});function ae(e){const t=f(o.scene),a=t.targets[e],n=r.querySelector(`[data-target="${e}"]`);a.correct?(S(a.flags),k(a.access),n?.classList.add("hit"),M(a.reply,"good"),setTimeout(()=>v(a.next),1200)):(o.retries+=1,k(a.access),n?.classList.remove("shake"),n?.offsetWidth,n?.classList.add("shake"),M(`${a.reply} ${t.retryLine||""}`,"bad"))}function M(e,t){const a=r.querySelector(".toast-zone");a&&(a.innerHTML=`<div class="toast ${t}">${s(e)}</div>`,clearTimeout(C),C=setTimeout(()=>a.innerHTML="",2600))}function se(){const e=f(o.scene),t=r.querySelector(".fade");t&&(t.hidden=!1,t.classList.add("on"),clearTimeout(H),H=setTimeout(()=>{r.innerHTML=`<div class="scene bg-deck endscene">
      <div class="vignette"></div>
      <section class="endcard">
        <p class="kicker">${s(e.endCard.kicker)}</p>
        <p class="end-sub">${s(e.endCard.title)}</p>
        <h2 class="upnext">${s(e.endCard.subtitle)}</h2>
        <button class="cont wide" data-replay="${s(u.start)}">Play again</button>
      </section>
    </div>`},900))}if(new URLSearchParams(location.search).has("play")){const e=T();e&&e.scene?(o.flags.region=o.flags.region||e.region,v(e.scene)):w()}else w();
