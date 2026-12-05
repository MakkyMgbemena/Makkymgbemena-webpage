const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/auth-ui-BwWYLe_1.js","assets/auth-C8Id6bhQ.js","assets/store-a8oLrQq1.js","assets/auth-ui-CHlIQ-Za.css"])))=>i.map(i=>d[i]);
import{s as J,e as q,g as V,c as Z,C as Q}from"./store-a8oLrQq1.js";import{_ as X}from"./preload-helper-kuP4iW3b.js";const tt={title:"Coastline Trips",tagline:"Travel light. Land local.",act:"Act I",start:"01"},et={},at=[],st={},f={meta:tt,characters:et,scenes:at,scentPayoffs:st},R=10,nt=60,r=document.getElementById("stage"),g=f.meta,M=["01","02","03","04","05"],h={spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe89a"/><stop offset="42%" stop-color="#f5b544"/><stop offset="100%" stop-color="#e2603f"/></linearGradient></defs><path d="M11 2.4l1.95 5.25 5.25 1.95-5.25 1.95L11 16.8l-1.95-5.25L3.8 9.6l5.25-1.95z" fill="url(#sparkGrad)"/><path d="M17.9 14.3l.85 2.25 2.25.85-2.25.85-.85 2.25-.85-2.25-2.25-.85 2.25-.85z" fill="#ffd166"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.2"/><path d="M3.6 6.9l8.4 5.7 8.4-5.7"/></svg>',pad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8.4h8a4.4 4.4 0 0 1 4.3 5.2l-.6 2.9a2.5 2.5 0 0 1-4.3 1.2l-1-1.2H9.6l-1 1.2a2.5 2.5 0 0 1-4.3-1.2l-.6-2.9A4.4 4.4 0 0 1 8 8.4Z"/><path d="M8.2 11.6v2.4M7 12.8h2.4M15.8 12h.01M17.4 13.6h.01"/></svg>',chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>'},o={scene:null,flags:{},access:0,retries:0,seen:[]};let C=null,m=null,E=null,U=null;const n=t=>String(t).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),v=t=>f.scenes.find(e=>e.id===t),ct=t=>Math.max(-2,Math.min(4,t));function z(t){o.access=ct(o.access+(t||0))}function A(t){t&&Object.assign(o.flags,t)}function D(t){return M.indexOf(t)}function $(t,e){const a=e||{};C=null,m=null,document.body.classList.remove("auth"),o.scene=t;const s=v(t);if(!s)return Y(t);const c=D(t),p=Number((b()||{}).unlocked||1);if(!a.bypassLock&&c>-1&&c>=p)return ot(t,c);f.meta.start!==t&&!o.seen.includes(t)&&o.seen.push(t),f.meta.start!==t&&N({chapters:o.seen.length,scene:t}),S(s)}function ot(t,e){const a=b()||{},s=Q,c=Z(a),p=c>=s;r.innerHTML=`<div class="scene bg-deck endscene">
    <div class="vignette"></div>
    <section class="endcard">
      <p class="kicker">Chapter ${e+1}</p>
      <h2 class="upnext">Unlock Chapter ${e+1}</h2>
      <p class="end-sub">${s.toLocaleString("en-US")} coins. You have ${c.toLocaleString("en-US")}.</p>
      <button class="cont wide" data-unlock="${n(t)}" data-cost="${s}" ${p?"":"disabled"}>
        ${p?`Unlock for ${s.toLocaleString("en-US")} coins`:"Not enough coins yet"}
      </button>
      <a class="gate-back" href="lobby.html">Back to lobby</a>
    </section>
  </div>`}function rt(t){const e=M.indexOf(t.id),a=M.map((s,c)=>`<span class="dot${c===e?" on":""}${c<e?" done":""}"></span>`).join("");return`<header class="hud">
    <span class="chip">${n(g.title)}</span>
    <div class="dots" aria-hidden="true">${a}</div>
  </header>`}function W(t,e){const a=f.characters[t];if(!a)return"";const s=a.name.replace(/[^A-Za-z]/g,"").charAt(0)||"?";return`<div class="portrait char-${t}">
    <div class="bust"><span class="initial">${n(s)}</span></div>
    <div class="tag"><b>${n(a.name)}</b><span>${n(e||"")}</span></div>
  </div>`}function T(t,e,a=""){return`<div class="scene bg-${t.bg} ${a}">
    <div class="vignette"></div>
    ${rt(t)}
    ${e}
  </div>`}function S(t){clearTimeout(E);const a={fork:it,loadout:lt,hotspot:dt,cutscene:ut,ending:pt}[t.type]||Y;r.innerHTML=a(t),r.dataset.scene=t.id}function it(t){const e=t.options.map((s,c)=>`<button class="opt" data-opt="${c}"><span>${n(s.text)}</span><i aria-hidden="true">›</i></button>`).join(""),a=C?`<div class="reply" role="status">
         <p>${n(C.text)}</p>
         <button class="cont" data-continue="${n(C.next)}">Continue</button>
       </div>`:`<div class="options">${e}</div>`;return T(t,`<section class="mid">${W(t.speaker,t.face)}</section>
     <section class="dialogue">
       <div class="speaker">${n(f.characters[t.speaker]?.name||"")}</div>
       <p class="line">“${n(t.line)}”</p>
       ${t.prompt?`<p class="prompt">${n(t.prompt)}</p>`:""}
       ${a}
     </section>`)}function lt(t){const e=t.options.map((a,s)=>`<button class="scent scent-${a.flags.scent}${m===s?" sel":""}" data-scent="${s}">
        <span class="bottle" aria-hidden="true"></span>
        <span class="scent-text">
          <b>${n(a.text)}</b>
          <span>${n(a.vibe)}</span>
        </span>
      </button>`).join("");return T(t,`<section class="panel top">
       <h2 class="scene-title">${n(t.title)}</h2>
       <p class="prompt">${n(t.prompt)}</p>
     </section>
     <section class="loadout">${e}</section>
     <section class="bottom">
       <button class="cont wide" data-confirm ${m===null?"disabled":""}>${n(t.confirmLabel||"Continue")}</button>
     </section>`)}function dt(t){const e=t.targets.map((a,s)=>`<button class="fig fig-${a.id}" data-target="${s}"
        style="left:${a.box.x}%;top:${a.box.y}%;width:${a.box.w}%;height:${a.box.h}%"
        aria-label="${n(a.label)}">
        <span class="fig-body" aria-hidden="true"></span>
        <span class="fig-label">${n(a.label)}</span>
      </button>`).join("");return T(t,`<section class="panel top">
       <h2 class="scene-title">${n(t.title)}</h2>
       <p class="prompt">${n(t.prompt)}</p>
     </section>
     <section class="jetty">${e}</section>
     <div class="toast-zone" aria-live="assertive"></div>`)}function ut(t){const e=t.onEnter?.scentPayoff&&o.flags.scent?f.scentPayoffs[o.flags.scent]:null,a=e?`<p class="aside">${n(e.line)}</p>`:"";return e&&z(e.access),T(t,`<section class="mid">${W(t.speaker,t.face)}</section>
     <section class="dialogue center">
       ${a}
       <p class="line">“${n(t.line)}”</p>
       <button class="cont wide" data-finish>Continue</button>
     </section>
     <div class="fade" hidden></div>`)}function pt(t){return T(t,`<section class="ending">
       <p class="kicker">${n(g.act)}</p>
       <h1 class="end-title">${n(t.title)}</h1>
       <p class="end-body">${n(t.body)}</p>
       <button class="cont wide" data-replay="${n(t.replay.next)}">${n(t.replay.label)}</button>
     </section>`)}function Y(t){return`<div class="scene bg-lagoon"><div class="ending"><h1 class="end-title">MISSING SCENE</h1><p class="end-body">${n(t)}</p></div></div>`}const P="coastline.save.v1";function b(){try{return JSON.parse(localStorage.getItem(P)||"null")}catch{return null}}function N(t){const e={naira:0,gems:0,chapters:0,...b()||{},...t};try{localStorage.setItem(P,JSON.stringify(e))}catch{}return e}const ht=t=>"₦"+Number(t||0).toLocaleString("en-NG");function F(){const t=b()||{naira:0,gems:0,chapters:0};return`<section class="auth-progress">
            <p class="auth-progress-title">${t.chapters>0?"We found progress on this phone":"Your progress shows here"}</p>
            <p class="auth-progress-stats">
              <span class="st">${ht(t.naira)}</span>
              <span class="sep">&middot;</span>
              <span class="st">${t.gems} gems</span>
              <span class="sep">&middot;</span>
              <span class="st">${t.chapters} story chapters</span>
            </p>
            <p class="auth-progress-note">Create an account or sign in to keep it safe and use it on other devices.</p>
          </section>`}const K={NG:"₦",US:"$",SDG:"SDG",INR:"₹",KRW:"₩",CA:"C$"},gt=[["NG","Nigeria"],["US","America"],["SDG","Sudan"],["INR","India"],["KRW","Korea"],["CA","Canada"]];let d=null,u=null,k=!1,_="";function x(){document.body.classList.add("auth");const t=!!(d&&u&&k),e=[["under13","Under 13"],["13-17","13 - 17"],["18+","18 or over"]].map(([s,c])=>`<button class="auth-btn light gate-age${d===s?" on":""}" data-age="${s}">${c}</button>`).join(""),a=gt.map(([s,c])=>`<button class="auth-btn ghost gate-region${u===s?" on":""}" data-region="${s}">
       <span class="rg">${s}</span>
       <span class="rn">${c}</span>
       <span class="rs">${K[s]}</span>
     </button>`).join("");r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card gate">
        <div class="auth-inner">
          <h1 class="auth-title gate-title">Pick your age range</h1>
          <p class="auth-tag">A quick check before you join the crew!</p>

          <div class="gate-ages">${e}</div>

          <p class="auth-label">Where are you playing from?</p>
          <p class="gate-hint">Your game money shows in your currency.</p>
          <div class="gate-regions">${a}</div>

          <label class="gate-terms">
            <input type="checkbox" id="age-terms" ${k?"checked":""}>
            <span>I accept the Terms and Conditions and have read the Privacy Policy.</span>
          </label>

          <button class="auth-btn primary gate-continue" data-age-continue ${t?"":"disabled"}>Continue</button>
          <a href="#" class="gate-back" data-age-back>&larr; Back</a>
        </div>
      </section>
    </main>
  </div>`,r.querySelector("#age-terms")?.addEventListener("change",s=>{k=s.target.checked;const c=r.querySelector("[data-age-continue]");c&&(c.disabled=!(d&&u&&k))})}function ft(t){document.body.classList.add("auth");const e=t.name?`, ${n(t.name)}`:"";r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${n(g.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome back${e}!</h1>
          <p class="auth-tag">The boat is still waiting. Pick up where you stopped.</p>
          ${F()}
          <button class="auth-btn primary" data-resume>
            <span class="ic" aria-hidden="true">${h.pad}</span>
            <span class="lbl">Enter the boat</span>
            <span class="chev" aria-hidden="true">${h.chev}</span>
          </button>
          <a href="#" class="gate-back" data-startover>Start over</a>
        </div>
      </section>
    </main>
  </div>`}function B(){document.body.classList.add("auth"),r.innerHTML=`<div class="scene auth-scene">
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
  </div>`}function w(){const t=b();if(t&&t.scene&&t.chapters>0)return ft(t);const e=n(g.title);document.body.classList.add("auth"),r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="assets/bg/coastline-party.jpg" alt="" aria-hidden="true">
          <span class="auth-brand">${n(g.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome to<br>${e}</h1>
          <p class="auth-tag">${n(g.tagline)}</p>

          ${F()}

          <button class="auth-btn primary" data-auth="create">
            <span class="ic" aria-hidden="true">${h.spark}</span>
            <span class="lbl">Create Account</span>
            <span class="chev" aria-hidden="true">${h.chev}</span>
          </button>
          <button class="auth-btn light" data-auth="signin">
            <span class="ic" aria-hidden="true">${h.mail}</span>
            <span class="lbl">Sign In</span>
            <span class="chev" aria-hidden="true">${h.chev}</span>
          </button>

          <div class="auth-or"><span>or play now</span></div>

          <label class="auth-label" for="guest-name">What should the crew call you?</label>
          <input class="auth-input" id="guest-name" maxlength="20" autocomplete="off"
                 placeholder="Your first name or nickname">

          <button class="auth-btn ghost" data-begin>
            <span class="ic" aria-hidden="true"><img class="ic-img" src="assets/icons/guest.png" alt=""></span>
            <span class="lbl">Continue as Guest</span>
            <span class="chev" aria-hidden="true">${h.chev}</span>
          </button>

          <p class="auth-legal">By playing ${e}, as a guest or with an account, you agree to our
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
  </div>`,r.querySelector("#guest-name")?.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),r.querySelector("[data-begin]")?.click())})}r.addEventListener("click",t=>{const e=t.target.closest("[data-unlock]");if(e){const l=e.dataset.unlock,i=Number(e.dataset.cost),y=D(l);return J(i)?(N({unlocked:y+1}),$(l,{bypassLock:!0})):L("Not enough coins yet.","bad")}const a=t.target.closest("[data-opt]");if(a){const l=v(o.scene),i=l.options[Number(a.dataset.opt)];A(i.flags),i.access&&z(i.access),C={text:i.reply||"…",next:i.next},S(l);return}const s=t.target.closest("[data-continue]");if(s)return $(s.dataset.continue);const c=t.target.closest("[data-scent]");if(c)return m=Number(c.dataset.scent),S(v(o.scene));if(t.target.closest("[data-confirm]")&&m!==null){const i=v(o.scene).options[m];return A(i.flags),$(i.next)}const I=t.target.closest("[data-target]");if(I)return bt(Number(I.dataset.target));if(t.target.closest("[data-finish]"))return vt();const O=t.target.closest("[data-replay]");if(O)return o.flags={},o.access=0,o.retries=0,o.seen=[],$(O.dataset.replay);const j=t.target.closest("[data-auth]");if(j){t.preventDefault();const l=j.dataset.auth;if(l==="create"||l==="signin"){X(()=>import("./auth-ui-BwWYLe_1.js"),__vite__mapDeps([0,1,2,3])).then(i=>i.openAuth(l==="signin"?"signin":"create",{onSuccess:()=>{const y=b();y&&y.age&&y.region?location.href="lobby.html":x()}}));return}return L("That page isn't built yet.","bad")}if(t.target.closest("[data-begin]")){const l=r.querySelector("#guest-name"),i=l&&l.value.trim().slice(0,20);return i&&(o.flags.guest=i),_=i||"",x()}if(t.target.closest("[data-resume]")){location.href="lobby.html";return}if(t.target.closest("[data-startover]")){t.preventDefault();try{localStorage.removeItem(P)}catch{}return w()}const G=t.target.closest("[data-age]");if(G)return d=G.dataset.age,d==="under13"?B():x();if(t.target.closest("[data-under13-back]"))return t.preventDefault(),d=null,w();const H=t.target.closest("[data-region]");if(H)return u=H.dataset.region,x();if(t.target.closest("[data-age-back]"))return t.preventDefault(),w();if(t.target.closest("[data-age-continue]")){if(!(d&&u&&k))return;if(d==="under13")return B();o.flags.region=u,N({age:d,region:u,currency:K[u],name:_}),location.href="lobby.html";return}});function bt(t){const e=v(o.scene),a=e.targets[t],s=r.querySelector(`[data-target="${t}"]`);a.correct?(A(a.flags),z(a.access),s?.classList.add("hit"),q(R),L(`${a.reply} +${R} coins`,"good"),setTimeout(()=>$(a.next),1200)):mt(e,a)}function mt(t,e){const a=V(b()||{}),s=document.createElement("div");s.className="freeze-veil",s.innerHTML=`<section class="freeze-bubble" role="dialog" aria-modal="true" aria-label="Wrong answer">
    <p class="freeze-title">Wrong one</p>
    <p class="freeze-text">${n(e.reply||"That is not it.")} Spend a freeze to hold this scene, or restart the mini-game and try again.</p>
    <div class="freeze-actions">
      <button class="tour-btn primary" type="button" data-freeze-use ${a>0?"":"disabled"}>Use a freeze (${a})</button>
      <button class="tour-btn" type="button" data-freeze-restart>Restart</button>
    </div>
  </section>`;const c=()=>s.remove();s.querySelector("[data-freeze-use]").addEventListener("click",()=>{a<1||(N({gems:a-1}),c(),L("Freeze used. One more try.","good"),S(t))}),s.querySelector("[data-freeze-restart]").addEventListener("click",()=>{o.retries=0,o.access=0,c(),L("Mini-game restarted.","bad"),S(t)}),s.addEventListener("click",p=>{p.target===s&&c()}),document.body.appendChild(s)}function L(t,e){const a=r.querySelector(".toast-zone");a&&(a.innerHTML=`<div class="toast ${e}">${n(t)}</div>`,clearTimeout(E),E=setTimeout(()=>a.innerHTML="",2600))}function vt(){const t=v(o.scene),e=r.querySelector(".fade");e&&(e.hidden=!1,e.classList.add("on"),clearTimeout(U),U=setTimeout(()=>{q(nt),r.innerHTML=`<div class="scene bg-deck endscene">
      <div class="vignette"></div>
      <section class="endcard">
        <p class="kicker">${n(t.endCard.kicker)}</p>
        <p class="end-sub">${n(t.endCard.title)}</p>
        <h2 class="upnext">${n(t.endCard.subtitle)}</h2>
        <button class="cont wide" data-replay="${n(g.start)}">Play again</button>
      </section>
    </div>`},900))}new URLSearchParams(location.search).has("play")?location.replace("chapters.html"):w();
