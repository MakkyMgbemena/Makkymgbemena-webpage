const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/auth-ui-D4Fgh4VC.js","assets/auth-zNMqe-mZ.js","assets/firebase-iVAu7Ys6.js","assets/store-CEBF3G-u.js","assets/auth-ui-CHlIQ-Za.css"])))=>i.map(i=>d[i]);
import{s as J,_ as V,a as q,g as Z,c as Q,C as X}from"./store-CEBF3G-u.js";const ee={title:"Coastline Trips",act:"Acts I-II",start:"01",tagline:"Lifestyle, wealth and Networking."},te={brafino:{name:"Chief Brafino",role:"The Chief",portraits:{neutral:"assets/characters/brafino/neutral.webp",cold:"assets/characters/brafino/cold.webp",grin:"assets/characters/brafino/grin.webp"}},tunde:{name:"Tunde",role:"Business partner",portraits:{anxious:"assets/characters/tunde/anxious.webp",beaming:"assets/characters/tunde/beaming.webp",deflated:"assets/characters/tunde/deflated.webp"}},caller:{name:"The Caller",role:"Unknown number",portraits:{shadow:"assets/characters/caller/shadow.webp"}},guard:{name:"Jetty Security",role:"Guard",portraits:{blank:"assets/characters/guard/blank.webp"}}},ae={creed:{who:"caller",line:'"You smell like every landlord in Lekki."',access:0,note:"Neutral. The default Lekki choice."},oud:{who:"caller",line:'The guard straightens. "Corporate. Good."',access:1,note:"Reads as serious money."},sauvage:{who:"wife",line:"A wife on the main deck sneezes.",access:-1,note:"Too loud for a boat. Wives mark you."},baccarat:{who:"wife",line:'"Oh. He has taste."',access:1,note:"Main deck approves. Men are unmoved."},cocoa:{who:"caller",line:'He pauses. "Quiet money. I like that."',access:2,note:"Best access. Wives ignore you all night."}},se=[{id:"01",type:"fork",title:"The Sitting Room Pitch",bg:"sittingroom",speaker:"tunde",face:"anxious",line:"Fifty hectares, Chief. Epe. Off-market. We close Monday.",prompt:"The gold iPhone lights up. +234 803 000 0000.",options:[{text:"Let it ring. Tunde has your full attention.",reply:'Tunde smiles and adjusts his glasses. "Thank you, Chief. As I was saying..."',next:"01b",flags:{stayed:!0}},{text:"Raise one finger. Answer it.",reply:`Tunde freezes mid-sentence. A deep voice: "Brafino. Ikoyi jetty. Sunday. 4 PM. Don't be late."`,next:"02",flags:{answered:!0}}]},{id:"01b",type:"ending",title:"THE BOAT LEFT",bg:"sittingroom",body:"The pitch ran until 6 PM. The Epe land sold on Tuesday. The number never called again.",replay:{label:"Run it back",next:"01"}},{id:"02",type:"fork",title:"The Invitation",bg:"sittingroom",speaker:"tunde",face:"anxious",line:"...Chief? The Epe numbers?",prompt:"Sunday. 4 PM. Ikoyi.",options:[{text:`"Pack the iPad, Tunde. We're going to Ikoyi."`,reply:'Tunde beams, standing up fast. "Let me go change my outfit, Chief!"',next:"03",flags:{path:"loyalty"}},{text:'"Pause. My stomach is turning. I need to rest."',reply:`Tunde packs the iPad slowly. He doesn't look up. "Monday, Chief."`,next:"03",flags:{path:"greed"}}]},{id:"03",type:"loadout",title:"The Scent Profile",bg:"closet",speaker:null,prompt:"Five bottles. One jetty full of people who will notice.",confirmLabel:"Walk out",options:[{text:"Creed Aventus",vibe:"Loud and expected. Money, no mystery.",flags:{scent:"creed"},next:"04"},{text:"Tom Ford Oud Wood",vibe:"Heavy, dark, corporate. Built for handshakes.",flags:{scent:"oud"},next:"04"},{text:"Sauvage Elixir",vibe:"Way too aggressive for a boat. The wives will sneeze.",flags:{scent:"sauvage"},next:"04"},{text:"MFK Baccarat Rouge 540",vibe:"Sweet, trendy, high-end. The wives will approve.",flags:{scent:"baccarat"},next:"04"},{text:"Pure cocoa butter. No cologne.",vibe:'"I am too rich to smell like a department store."',flags:{scent:"cocoa"},next:"04"}]},{id:"04",type:"hotspot",title:"The Jetty Ticket",bg:"jetty",speaker:null,prompt:"Three men. One nod gets you on the boat.",retryLine:`The guard's hand lands on your chest. "Chief. Move."`,targets:[{id:"loudshirt",label:"The man in the tight, shiny shirt shouting at a deckhand.",box:{x:6,y:52,w:22,h:30},correct:!1,reply:"A loud spender, not a power broker. Security blocks the ramp.",access:-1,next:"04"},{id:"linen",label:"The older man in black linen, quietly sipping water near the stern.",box:{x:66,y:44,w:20,h:34},correct:!0,reply:"He catches your eye. One slow nod. He whispers to the guard. The rope drops.",access:1,next:"05",flags:{spotted:!0}},{id:"polo",label:"The man in the polo shirt spraying cash at the live band.",box:{x:38,y:56,w:22,h:26},correct:!1,reply:"A politician's nephew spending allowance. He doesn't know your name. Neither does security.",access:-1,next:"04"}]},{id:"05",type:"cutscene",title:"The Tease",bg:"deck",speaker:"caller",face:"shadow",line:"Welcome to the deep water, Chief. The wives think this is a party. The men upstairs know it's a clearing house. Watch your step.",onEnter:{scentPayoff:!0},fadeToBlack:!0,endCard:{kicker:"ACT II",title:"UP NEXT",subtitle:"THE MAIN DECK GATEKEEPERS"}}],p={meta:ee,characters:te,scentPayoffs:ae,scenes:se},j=10,ne=60,i=document.getElementById("stage"),m=p.meta,M=["01","02","03","04","05"],f={spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe89a"/><stop offset="42%" stop-color="#f5b544"/><stop offset="100%" stop-color="#e2603f"/></linearGradient></defs><path d="M11 2.4l1.95 5.25 5.25 1.95-5.25 1.95L11 16.8l-1.95-5.25L3.8 9.6l5.25-1.95z" fill="url(#sparkGrad)"/><path d="M17.9 14.3l.85 2.25 2.25.85-2.25.85-.85 2.25-.85-2.25-2.25-.85 2.25-.85z" fill="#ffd166"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.2"/><path d="M3.6 6.9l8.4 5.7 8.4-5.7"/></svg>',pad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8.4h8a4.4 4.4 0 0 1 4.3 5.2l-.6 2.9a2.5 2.5 0 0 1-4.3 1.2l-1-1.2H9.6l-1 1.2a2.5 2.5 0 0 1-4.3-1.2l-.6-2.9A4.4 4.4 0 0 1 8 8.4Z"/><path d="M8.2 11.6v2.4M7 12.8h2.4M15.8 12h.01M17.4 13.6h.01"/></svg>',chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>'},o={scene:null,flags:{},access:0,retries:0,seen:[]};let w=null,y=null,P=null,W=null;const n=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),v=e=>p.scenes.find(t=>t.id===e),oe=e=>Math.max(-2,Math.min(4,e));function I(e){o.access=oe(o.access+(e||0))}function A(e){e&&Object.assign(o.flags,e)}function _(e){return M.indexOf(e)}function b(e,t){const a=t||{};w=null,y=null,document.body.classList.remove("auth"),o.scene=e;const s=v(e);if(!s)return F(e);const r=_(e),g=Number((h()||{}).unlocked||1);if(!a.bypassLock&&r>-1&&r>=g)return re(e,r);p.meta.start!==e&&!o.seen.includes(e)&&o.seen.push(e),p.meta.start!==e&&E({chapters:o.seen.length,scene:e}),x(s)}function re(e,t){const a=h()||{},s=X[t]||0,r=Q(a),g=r>=s;i.innerHTML=`<div class="scene bg-deck endscene">
    <div class="vignette"></div>
    <section class="endcard">
      <p class="kicker">Chapter ${t+1}</p>
      <h2 class="upnext">Unlock Chapter ${t+1}</h2>
      <p class="end-sub">${s.toLocaleString("en-US")} coins. You have ${r.toLocaleString("en-US")}.</p>
      <button class="cont wide" data-unlock="${n(e)}" data-cost="${s}" ${g?"":"disabled"}>
        ${g?`Unlock for ${s.toLocaleString("en-US")} coins`:"Not enough coins yet"}
      </button>
      <a class="gate-back" href="lobby.html">Back to lobby</a>
    </section>
  </div>`}function ie(e){const t=M.indexOf(e.id),a=M.map((s,r)=>`<span class="dot${r===t?" on":""}${r<t?" done":""}"></span>`).join("");return`<header class="hud">
    <span class="chip">${n(m.title)}</span>
    <div class="dots" aria-hidden="true">${a}</div>
  </header>`}function D(e,t){const a=p.characters[e];if(!a)return"";const s=a.name.replace(/[^A-Za-z]/g,"").charAt(0)||"?";return`<div class="portrait char-${e}">
    <div class="bust"><span class="initial">${n(s)}</span></div>
    <div class="tag"><b>${n(a.name)}</b><span>${n(t||"")}</span></div>
  </div>`}function S(e,t,a=""){return`<div class="scene bg-${e.bg} ${a}">
    <div class="vignette"></div>
    ${ie(e)}
    ${t}
  </div>`}function x(e){clearTimeout(P);const a={fork:ce,loadout:le,hotspot:de,cutscene:ue,ending:pe}[e.type]||F;i.innerHTML=a(e),i.dataset.scene=e.id}function ce(e){const t=e.options.map((s,r)=>`<button class="opt" data-opt="${r}"><span>${n(s.text)}</span><i aria-hidden="true">›</i></button>`).join(""),a=w?`<div class="reply" role="status">
         <p>${n(w.text)}</p>
         <button class="cont" data-continue="${n(w.next)}">Continue</button>
       </div>`:`<div class="options">${t}</div>`;return S(e,`<section class="mid">${D(e.speaker,e.face)}</section>
     <section class="dialogue">
       <div class="speaker">${n(p.characters[e.speaker]?.name||"")}</div>
       <p class="line">“${n(e.line)}”</p>
       ${e.prompt?`<p class="prompt">${n(e.prompt)}</p>`:""}
       ${a}
     </section>`)}function le(e){const t=e.options.map((a,s)=>`<button class="scent scent-${a.flags.scent}${y===s?" sel":""}" data-scent="${s}">
        <span class="bottle" aria-hidden="true"></span>
        <span class="scent-text">
          <b>${n(a.text)}</b>
          <span>${n(a.vibe)}</span>
        </span>
      </button>`).join("");return S(e,`<section class="panel top">
       <h2 class="scene-title">${n(e.title)}</h2>
       <p class="prompt">${n(e.prompt)}</p>
     </section>
     <section class="loadout">${t}</section>
     <section class="bottom">
       <button class="cont wide" data-confirm ${y===null?"disabled":""}>${n(e.confirmLabel||"Continue")}</button>
     </section>`)}function de(e){const t=e.targets.map((a,s)=>`<button class="fig fig-${a.id}" data-target="${s}"
        style="left:${a.box.x}%;top:${a.box.y}%;width:${a.box.w}%;height:${a.box.h}%"
        aria-label="${n(a.label)}">
        <span class="fig-body" aria-hidden="true"></span>
        <span class="fig-label">${n(a.label)}</span>
      </button>`).join("");return S(e,`<section class="panel top">
       <h2 class="scene-title">${n(e.title)}</h2>
       <p class="prompt">${n(e.prompt)}</p>
     </section>
     <section class="jetty">${t}</section>
     <div class="toast-zone" aria-live="assertive"></div>`)}function ue(e){const t=e.onEnter?.scentPayoff&&o.flags.scent?p.scentPayoffs[o.flags.scent]:null,a=t?`<p class="aside">${n(t.line)}</p>`:"";return t&&I(t.access),S(e,`<section class="mid">${D(e.speaker,e.face)}</section>
     <section class="dialogue center">
       ${a}
       <p class="line">“${n(e.line)}”</p>
       <button class="cont wide" data-finish>Continue</button>
     </section>
     <div class="fade" hidden></div>`)}function pe(e){return S(e,`<section class="ending">
       <p class="kicker">${n(m.act)}</p>
       <h1 class="end-title">${n(e.title)}</h1>
       <p class="end-body">${n(e.body)}</p>
       <button class="cont wide" data-replay="${n(e.replay.next)}">${n(e.replay.label)}</button>
     </section>`)}function F(e){return`<div class="scene bg-lagoon"><div class="ending"><h1 class="end-title">MISSING SCENE</h1><p class="end-body">${n(e)}</p></div></div>`}const N="coastline.save.v1";function h(){try{return JSON.parse(localStorage.getItem(N)||"null")}catch{return null}}function E(e){const t={naira:0,gems:0,chapters:0,...h()||{},...e};try{localStorage.setItem(N,JSON.stringify(t))}catch{}return t}const he=e=>"₦"+Number(e||0).toLocaleString("en-NG");function K(){const e=h()||{naira:0,gems:0,chapters:0};return`<section class="auth-progress">
            <p class="auth-progress-title">${e.chapters>0?"We found progress on this phone":"Your progress shows here"}</p>
            <p class="auth-progress-stats">
              <span class="st">${he(e.naira)}</span>
              <span class="sep">&middot;</span>
              <span class="st">${e.gems} gems</span>
              <span class="sep">&middot;</span>
              <span class="st">${e.chapters} story chapters</span>
            </p>
            <p class="auth-progress-note">Create an account or sign in to keep it safe and use it on other devices.</p>
          </section>`}const Y={NG:"₦",US:"$",SDG:"SDG",INR:"₹",KRW:"₩",CA:"C$"},ge=[["NG","Nigeria"],["US","America"],["SDG","Sudan"],["INR","India"],["KRW","Korea"],["CA","Canada"]];let d=null,u=null,$=!1,G="";function T(){document.body.classList.add("auth");const e=!!(d&&u&&$),t=[["under13","Under 13"],["13-17","13 - 17"],["18+","18 or over"]].map(([s,r])=>`<button class="auth-btn light gate-age${d===s?" on":""}" data-age="${s}">${r}</button>`).join(""),a=ge.map(([s,r])=>`<button class="auth-btn ghost gate-region${u===s?" on":""}" data-region="${s}">
       <span class="rg">${s}</span>
       <span class="rn">${r}</span>
       <span class="rs">${Y[s]}</span>
     </button>`).join("");i.innerHTML=`<div class="scene auth-scene">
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
            <input type="checkbox" id="age-terms" ${$?"checked":""}>
            <span>I accept the Terms and Conditions and have read the Privacy Policy.</span>
          </label>

          <button class="auth-btn primary gate-continue" data-age-continue ${e?"":"disabled"}>Continue</button>
          <a href="#" class="gate-back" data-age-back>&larr; Back</a>
        </div>
      </section>
    </main>
  </div>`,i.querySelector("#age-terms")?.addEventListener("change",s=>{$=s.target.checked;const r=i.querySelector("[data-age-continue]");r&&(r.disabled=!(d&&u&&$))})}function fe(e){document.body.classList.add("auth");const t=e.name?`, ${n(e.name)}`:"";i.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${n(m.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome back${t}!</h1>
          <p class="auth-tag">The boat is still waiting. Pick up where you stopped.</p>
          ${K()}
          <button class="auth-btn primary" data-resume>
            <span class="ic" aria-hidden="true">${f.pad}</span>
            <span class="lbl">Enter the boat</span>
            <span class="chev" aria-hidden="true">${f.chev}</span>
          </button>
          <a href="#" class="gate-back" data-startover>Start over</a>
        </div>
      </section>
    </main>
  </div>`}function U(){document.body.classList.add("auth"),i.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card gate">
        <div class="auth-inner">
          <h1 class="auth-title gate-title">Not just yet</h1>
          <p class="auth-tag">Coastline Trips is for players 13 and over.</p>
          <p class="auth-progress-note">Ask a parent or guardian to play with you, or come back when you turn 13.</p>
          <a href="#" class="gate-back" data-under13-back>&larr; Back</a>
        </div>
      </section>
    </main>
  </div>`}function L(){const e=h();if(e&&e.scene&&e.chapters>0)return fe(e);const t=n(m.title);document.body.classList.add("auth"),i.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${n(m.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome to<br>${t}</h1>
          <p class="auth-tag">${n(m.tagline)}</p>

          ${K()}

          <button class="auth-btn primary" data-auth="create">
            <span class="ic" aria-hidden="true">${f.spark}</span>
            <span class="lbl">Create Account</span>
            <span class="chev" aria-hidden="true">${f.chev}</span>
          </button>
          <button class="auth-btn light" data-auth="signin">
            <span class="ic" aria-hidden="true">${f.mail}</span>
            <span class="lbl">Sign In</span>
            <span class="chev" aria-hidden="true">${f.chev}</span>
          </button>

          <div class="auth-or"><span>or play now</span></div>

          <label class="auth-label" for="guest-name">What should the crew call you?</label>
          <input class="auth-input" id="guest-name" maxlength="20" autocomplete="off"
                 placeholder="Your first name or nickname">

          <button class="auth-btn ghost" data-begin>
            <span class="ic" aria-hidden="true"><img class="ic-img" src="assets/icons/guest.png" alt=""></span>
            <span class="lbl">Continue as Guest</span>
            <span class="chev" aria-hidden="true">${f.chev}</span>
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
  </div>`,i.querySelector("#guest-name")?.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),i.querySelector("[data-begin]")?.click())})}i.addEventListener("click",e=>{const t=e.target.closest("[data-unlock]");if(t){const l=t.dataset.unlock,c=Number(t.dataset.cost),k=_(l);return J(c)?(E({unlocked:k+1}),b(l,{bypassLock:!0})):C("Not enough coins yet.","bad")}const a=e.target.closest("[data-opt]");if(a){const l=v(o.scene),c=l.options[Number(a.dataset.opt)];A(c.flags),c.access&&I(c.access),w={text:c.reply||"…",next:c.next},x(l);return}const s=e.target.closest("[data-continue]");if(s)return b(s.dataset.continue);const r=e.target.closest("[data-scent]");if(r)return y=Number(r.dataset.scent),x(v(o.scene));if(e.target.closest("[data-confirm]")&&y!==null){const c=v(o.scene).options[y];return A(c.flags),b(c.next)}const H=e.target.closest("[data-target]");if(H)return be(Number(H.dataset.target));if(e.target.closest("[data-finish]"))return ye();const O=e.target.closest("[data-replay]");if(O)return o.flags={},o.access=0,o.retries=0,o.seen=[],b(O.dataset.replay);const z=e.target.closest("[data-auth]");if(z){e.preventDefault();const l=z.dataset.auth;if(l==="create"||l==="signin"){V(()=>import("./auth-ui-D4Fgh4VC.js"),__vite__mapDeps([0,1,2,3,4])).then(c=>c.openAuth(l==="signin"?"signin":"create",{onSuccess:()=>{const k=h();k&&k.age&&k.region?location.href="lobby.html":T()}}));return}return C("That page isn't built yet.","bad")}if(e.target.closest("[data-begin]")){const l=i.querySelector("#guest-name"),c=l&&l.value.trim().slice(0,20);return c&&(o.flags.guest=c),G=c||"",T()}if(e.target.closest("[data-resume]")){location.href="lobby.html";return}if(e.target.closest("[data-startover]")){e.preventDefault();try{localStorage.removeItem(N)}catch{}return L()}const B=e.target.closest("[data-age]");if(B)return d=B.dataset.age,d==="under13"?U():T();if(e.target.closest("[data-under13-back]"))return e.preventDefault(),d=null,L();const R=e.target.closest("[data-region]");if(R)return u=R.dataset.region,T();if(e.target.closest("[data-age-back]"))return e.preventDefault(),L();if(e.target.closest("[data-age-continue]")){if(!(d&&u&&$))return;if(d==="under13")return U();o.flags.region=u,E({age:d,region:u,currency:Y[u],name:G}),location.href="lobby.html";return}});function be(e){const t=v(o.scene),a=t.targets[e],s=i.querySelector(`[data-target="${e}"]`);a.correct?(A(a.flags),I(a.access),s?.classList.add("hit"),q(j),C(`${a.reply} +${j} coins`,"good"),setTimeout(()=>b(a.next),1200)):me(t,a)}function me(e,t){const a=Z(h()||{}),s=document.createElement("div");s.className="freeze-veil",s.innerHTML=`<section class="freeze-bubble" role="dialog" aria-modal="true" aria-label="Wrong answer">
    <p class="freeze-title">Wrong one</p>
    <p class="freeze-text">${n(t.reply||"That is not it.")} Spend a freeze to hold this scene, or restart the mini-game and try again.</p>
    <div class="freeze-actions">
      <button class="tour-btn primary" type="button" data-freeze-use ${a>0?"":"disabled"}>Use a freeze (${a})</button>
      <button class="tour-btn" type="button" data-freeze-restart>Restart</button>
    </div>
  </section>`;const r=()=>s.remove();s.querySelector("[data-freeze-use]").addEventListener("click",()=>{a<1||(E({gems:a-1}),r(),C("Freeze used. One more try.","good"),x(e))}),s.querySelector("[data-freeze-restart]").addEventListener("click",()=>{o.retries=0,o.access=0,r(),C("Mini-game restarted.","bad"),x(e)}),s.addEventListener("click",g=>{g.target===s&&r()}),document.body.appendChild(s)}function C(e,t){const a=i.querySelector(".toast-zone");a&&(a.innerHTML=`<div class="toast ${t}">${n(e)}</div>`,clearTimeout(P),P=setTimeout(()=>a.innerHTML="",2600))}function ye(){const e=v(o.scene),t=i.querySelector(".fade");t&&(t.hidden=!1,t.classList.add("on"),clearTimeout(W),W=setTimeout(()=>{q(ne),i.innerHTML=`<div class="scene bg-deck endscene">
      <div class="vignette"></div>
      <section class="endcard">
        <p class="kicker">${n(e.endCard.kicker)}</p>
        <p class="end-sub">${n(e.endCard.title)}</p>
        <h2 class="upnext">${n(e.endCard.subtitle)}</h2>
        <button class="cont wide" data-replay="${n(m.start)}">Play again</button>
      </section>
    </div>`},900))}if(new URLSearchParams(location.search).has("play")){const e=h();e&&e.scene?(o.flags.region=o.flags.region||e.region,b(e.scene,{bypassLock:!0})):e&&e.age&&e.region?(o.flags.region=o.flags.region||e.region,b(p.meta.start)):T()}else L();
