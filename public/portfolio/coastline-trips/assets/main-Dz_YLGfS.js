const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/auth-ui-69WkUF0p.js","assets/auth-aLk3-10S.js","assets/store-G77vWk3M.js","assets/auth-ui-CHlIQ-Za.css"])))=>i.map(i=>d[i]);
import{s as V,d as D,g as Z,c as Q,C as X}from"./store-G77vWk3M.js";import{_ as tt}from"./preload-helper-kuP4iW3b.js";import{t as g,f as et}from"./base-DXUz2nl_.js";const at={title:"Coastline Trips",tagline:"Travel light. Land local.",act:"Act I",start:"01"},st={},nt=[],ot={},b={meta:at,characters:st,scenes:nt,scentPayoffs:ot},U=10,ct=60,r=document.getElementById("stage"),f=b.meta,E=["01","02","03","04","05"],h={spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe89a"/><stop offset="42%" stop-color="#f5b544"/><stop offset="100%" stop-color="#e2603f"/></linearGradient></defs><path d="M11 2.4l1.95 5.25 5.25 1.95-5.25 1.95L11 16.8l-1.95-5.25L3.8 9.6l5.25-1.95z" fill="url(#sparkGrad)"/><path d="M17.9 14.3l.85 2.25 2.25.85-2.25.85-.85 2.25-.85-2.25-2.25-.85 2.25-.85z" fill="#ffd166"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.2"/><path d="M3.6 6.9l8.4 5.7 8.4-5.7"/></svg>',pad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8.4h8a4.4 4.4 0 0 1 4.3 5.2l-.6 2.9a2.5 2.5 0 0 1-4.3 1.2l-1-1.2H9.6l-1 1.2a2.5 2.5 0 0 1-4.3-1.2l-.6-2.9A4.4 4.4 0 0 1 8 8.4Z"/><path d="M8.2 11.6v2.4M7 12.8h2.4M15.8 12h.01M17.4 13.6h.01"/></svg>',chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5l6.5 6.5L9 18.5"/></svg>'},c={scene:null,flags:{},access:0,retries:0,seen:[]};let S=null,v=null,A=null,_=null;const n=t=>String(t).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),y=t=>b.scenes.find(e=>e.id===t),rt=t=>Math.max(-2,Math.min(4,t));function P(t){c.access=rt(c.access+(t||0))}function z(t){t&&Object.assign(c.flags,t)}function W(t){return E.indexOf(t)}function k(t,e){const a=e||{};S=null,v=null,document.body.classList.remove("auth"),c.scene=t;const s=y(t);if(!s)return F(t);const o=W(t),p=Number((m()||{}).unlocked||1);if(!a.bypassLock&&o>-1&&o>=p)return it(t,o);b.meta.start!==t&&!c.seen.includes(t)&&c.seen.push(t),b.meta.start!==t&&M({chapters:c.seen.length,scene:t}),L(s)}function it(t,e){const a=m()||{},s=X,o=Q(a),p=o>=s;r.innerHTML=`<div class="scene bg-deck endscene">
    <div class="vignette"></div>
    <section class="endcard">
      <p class="kicker">Chapter ${e+1}</p>
      <h2 class="upnext">Unlock Chapter ${e+1}</h2>
      <p class="end-sub">${s.toLocaleString("en-US")} coins. You have ${o.toLocaleString("en-US")}.</p>
      <button class="cont wide" data-unlock="${n(t)}" data-cost="${s}" ${p?"":"disabled"}>
        ${p?`Unlock for ${s.toLocaleString("en-US")} coins`:"Not enough coins yet"}
      </button>
      <a class="gate-back" href="lobby.html">Back to lobby</a>
    </section>
  </div>`}function lt(t){const e=E.indexOf(t.id),a=E.map((s,o)=>`<span class="dot${o===e?" on":""}${o<e?" done":""}"></span>`).join("");return`<header class="hud">
    <span class="chip">${n(f.title)}</span>
    <div class="dots" aria-hidden="true">${a}</div>
  </header>`}function Y(t,e){const a=b.characters[t];if(!a)return"";const s=a.name.replace(/[^A-Za-z]/g,"").charAt(0)||"?";return`<div class="portrait char-${t}">
    <div class="bust"><span class="initial">${n(s)}</span></div>
    <div class="tag"><b>${n(a.name)}</b><span>${n(e||"")}</span></div>
  </div>`}function x(t,e,a=""){return`<div class="scene bg-${t.bg} ${a}">
    <div class="vignette"></div>
    ${lt(t)}
    ${e}
  </div>`}function L(t){clearTimeout(A);const a={fork:dt,loadout:ut,hotspot:pt,cutscene:ht,ending:gt}[t.type]||F;r.innerHTML=a(t),r.dataset.scene=t.id}function dt(t){const e=t.options.map((s,o)=>`<button class="opt" data-opt="${o}"><span>${n(s.text)}</span><i aria-hidden="true">›</i></button>`).join(""),a=S?`<div class="reply" role="status">
         <p>${n(S.text)}</p>
         <button class="cont" data-continue="${n(S.next)}">Continue</button>
       </div>`:`<div class="options">${e}</div>`;return x(t,`<section class="mid">${Y(t.speaker,t.face)}</section>
     <section class="dialogue">
       <div class="speaker">${n(b.characters[t.speaker]?.name||"")}</div>
       <p class="line">“${n(t.line)}”</p>
       ${t.prompt?`<p class="prompt">${n(t.prompt)}</p>`:""}
       ${a}
     </section>`)}function ut(t){const e=t.options.map((a,s)=>`<button class="scent scent-${a.flags.scent}${v===s?" sel":""}" data-scent="${s}">
        <span class="bottle" aria-hidden="true"></span>
        <span class="scent-text">
          <b>${n(a.text)}</b>
          <span>${n(a.vibe)}</span>
        </span>
      </button>`).join("");return x(t,`<section class="panel top">
       <h2 class="scene-title">${n(t.title)}</h2>
       <p class="prompt">${n(t.prompt)}</p>
     </section>
     <section class="loadout">${e}</section>
     <section class="bottom">
       <button class="cont wide" data-confirm ${v===null?"disabled":""}>${n(t.confirmLabel||"Continue")}</button>
     </section>`)}function pt(t){const e=t.targets.map((a,s)=>`<button class="fig fig-${a.id}" data-target="${s}"
        style="left:${a.box.x}%;top:${a.box.y}%;width:${a.box.w}%;height:${a.box.h}%"
        aria-label="${n(a.label)}">
        <span class="fig-body" aria-hidden="true"></span>
        <span class="fig-label">${n(a.label)}</span>
      </button>`).join("");return x(t,`<section class="panel top">
       <h2 class="scene-title">${n(t.title)}</h2>
       <p class="prompt">${n(t.prompt)}</p>
     </section>
     <section class="jetty">${e}</section>
     <div class="toast-zone" aria-live="assertive"></div>`)}function ht(t){const e=t.onEnter?.scentPayoff&&c.flags.scent?b.scentPayoffs[c.flags.scent]:null,a=e?`<p class="aside">${n(e.line)}</p>`:"";return e&&P(e.access),x(t,`<section class="mid">${Y(t.speaker,t.face)}</section>
     <section class="dialogue center">
       ${a}
       <p class="line">“${n(t.line)}”</p>
       <button class="cont wide" data-finish>Continue</button>
     </section>
     <div class="fade" hidden></div>`)}function gt(t){return x(t,`<section class="ending">
       <p class="kicker">${n(f.act)}</p>
       <h1 class="end-title">${n(t.title)}</h1>
       <p class="end-body">${n(t.body)}</p>
       <button class="cont wide" data-replay="${n(t.replay.next)}">${n(t.replay.label)}</button>
     </section>`)}function F(t){return`<div class="scene bg-lagoon"><div class="ending"><h1 class="end-title">MISSING SCENE</h1><p class="end-body">${n(t)}</p></div></div>`}const I="coastline.save.v1";function m(){try{return JSON.parse(localStorage.getItem(I)||"null")}catch{return null}}function M(t){const e={naira:0,gems:0,chapters:0,...m()||{},...t};try{localStorage.setItem(I,JSON.stringify(e))}catch{}return e}const ft=t=>"₦"+Number(t||0).toLocaleString("en-NG");function K(){const t=m()||{naira:0,gems:0,chapters:0};return`<section class="auth-progress">
            <p class="auth-progress-title">${t.chapters>0?"We found progress on this phone":"Your progress shows here"}</p>
            <p class="auth-progress-stats">
              <span class="st">${ft(t.naira)}</span>
              <span class="sep">&middot;</span>
              <span class="st">${t.gems} gems</span>
              <span class="sep">&middot;</span>
              <span class="st">${t.chapters} story chapters</span>
            </p>
            <p class="auth-progress-note">Create an account or sign in to keep it safe and use it on other devices.</p>
          </section>`}const J={NG:"₦",US:"$",SDG:"SDG",INR:"₹",KRW:"₩",CA:"C$"},bt=[["NG","Nigeria"],["US","America"],["SDG","Sudan"],["INR","India"],["KRW","Korea"],["CA","Canada"]];let d=null,u=null,C=!1,B="";function w(){document.body.classList.add("auth");const t=!!(d&&u&&C),e=[["under13","Under 13"],["13-17","13 - 17"],["18+","18 or over"]].map(([s,o])=>`<button class="auth-btn light gate-age${d===s?" on":""}" data-age="${s}">${o}</button>`).join(""),a=bt.map(([s,o])=>`<button class="auth-btn ghost gate-region${u===s?" on":""}" data-region="${s}">
       <span class="rg">${s}</span>
       <span class="rn">${o}</span>
       <span class="rs">${J[s]}</span>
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
            <input type="checkbox" id="age-terms" ${C?"checked":""}>
            <span>I accept the Terms and Conditions and have read the Privacy Policy.</span>
          </label>

          <button class="auth-btn primary gate-continue" data-age-continue ${t?"":"disabled"}>Continue</button>
          <a href="#" class="gate-back" data-age-back>&larr; Back</a>
        </div>
      </section>
    </main>
  </div>`,r.querySelector("#age-terms")?.addEventListener("change",s=>{C=s.target.checked;const o=r.querySelector("[data-age-continue]");o&&(o.disabled=!(d&&u&&C))})}function mt(t){document.body.classList.add("auth");const e=t.name?`, ${n(t.name)}`:"";r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="${g("assets/bg/coastline-party.jpg")}" alt="" aria-hidden="true">
          <span class="auth-brand">${n(f.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome back${e}!</h1>
          <p class="auth-tag">The boat is still waiting. Pick up where you stopped.</p>
          ${K()}
          <button class="auth-btn primary" data-resume>
            <span class="ic" aria-hidden="true">${h.pad}</span>
            <span class="lbl">Enter the boat</span>
            <span class="chev" aria-hidden="true">${h.chev}</span>
          </button>
          <a href="#" class="gate-back" data-startover>Start over</a>
        </div>
      </section>
    </main>
  </div>`}function q(){document.body.classList.add("auth"),r.innerHTML=`<div class="scene auth-scene">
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
  </div>`}function N(){const t=m();if(t&&t.scene&&t.chapters>0)return mt(t);const e=n(f.title);document.body.classList.add("auth"),r.innerHTML=`<div class="scene auth-scene">
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-hero">
          <img src="${g("assets/bg/coastline-party.jpg")}" alt="" aria-hidden="true">
          <span class="auth-brand">${n(f.title).toUpperCase()}</span>
        </div>
        <div class="auth-body">
          <h1 class="auth-title">Welcome to<br>${e}</h1>
          <p class="auth-tag">${n(f.tagline)}</p>

          ${K()}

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
            <span class="ic" aria-hidden="true"><img class="ic-img" src="${g("assets/icons/guest.png")}" alt=""></span>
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
  </div>`,r.querySelector("#guest-name")?.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),r.querySelector("[data-begin]")?.click())})}r.addEventListener("click",t=>{const e=t.target.closest("[data-unlock]");if(e){const l=e.dataset.unlock,i=Number(e.dataset.cost),$=W(l);return V(i)?(M({unlocked:$+1}),k(l,{bypassLock:!0})):T("Not enough coins yet.","bad")}const a=t.target.closest("[data-opt]");if(a){const l=y(c.scene),i=l.options[Number(a.dataset.opt)];z(i.flags),i.access&&P(i.access),S={text:i.reply||"…",next:i.next},L(l);return}const s=t.target.closest("[data-continue]");if(s)return k(s.dataset.continue);const o=t.target.closest("[data-scent]");if(o)return v=Number(o.dataset.scent),L(y(c.scene));if(t.target.closest("[data-confirm]")&&v!==null){const i=y(c.scene).options[v];return z(i.flags),k(i.next)}const O=t.target.closest("[data-target]");if(O)return vt(Number(O.dataset.target));if(t.target.closest("[data-finish]"))return $t();const j=t.target.closest("[data-replay]");if(j)return c.flags={},c.access=0,c.retries=0,c.seen=[],k(j.dataset.replay);const G=t.target.closest("[data-auth]");if(G){t.preventDefault();const l=G.dataset.auth;if(l==="create"||l==="signin"){tt(()=>import("./auth-ui-69WkUF0p.js"),__vite__mapDeps([0,1,2,3])).then(i=>i.openAuth(l==="signin"?"signin":"create",{onSuccess:()=>{const $=m();$&&$.age&&$.region?location.href=g("lobby.html"):w()}}));return}return T("That page isn't built yet.","bad")}if(t.target.closest("[data-begin]")){const l=r.querySelector("#guest-name"),i=l&&l.value.trim().slice(0,20);return i&&(c.flags.guest=i),B=i||"",w()}if(t.target.closest("[data-resume]")){location.href=g("lobby.html");return}if(t.target.closest("[data-startover]")){t.preventDefault();try{localStorage.removeItem(I)}catch{}return N()}const H=t.target.closest("[data-age]");if(H)return d=H.dataset.age,d==="under13"?q():w();if(t.target.closest("[data-under13-back]"))return t.preventDefault(),d=null,N();const R=t.target.closest("[data-region]");if(R)return u=R.dataset.region,w();if(t.target.closest("[data-age-back]"))return t.preventDefault(),N();if(t.target.closest("[data-age-continue]")){if(!(d&&u&&C))return;if(d==="under13")return q();c.flags.region=u,M({age:d,region:u,currency:J[u],name:B}),location.href=g("lobby.html");return}});function vt(t){const e=y(c.scene),a=e.targets[t],s=r.querySelector(`[data-target="${t}"]`);a.correct?(z(a.flags),P(a.access),s?.classList.add("hit"),D(U),T(`${a.reply} +${U} coins`,"good"),setTimeout(()=>k(a.next),1200)):yt(e,a)}function yt(t,e){const a=Z(m()||{}),s=document.createElement("div");s.className="freeze-veil",s.innerHTML=`<section class="freeze-bubble" role="dialog" aria-modal="true" aria-label="Wrong answer">
    <p class="freeze-title">Wrong one</p>
    <p class="freeze-text">${n(e.reply||"That is not it.")} Spend a freeze to hold this scene, or restart the mini-game and try again.</p>
    <div class="freeze-actions">
      <button class="tour-btn primary" type="button" data-freeze-use ${a>0?"":"disabled"}>Use a freeze (${a})</button>
      <button class="tour-btn" type="button" data-freeze-restart>Restart</button>
    </div>
  </section>`;const o=()=>s.remove();s.querySelector("[data-freeze-use]").addEventListener("click",()=>{a<1||(M({gems:a-1}),o(),T("Freeze used. One more try.","good"),L(t))}),s.querySelector("[data-freeze-restart]").addEventListener("click",()=>{c.retries=0,c.access=0,o(),T("Mini-game restarted.","bad"),L(t)}),s.addEventListener("click",p=>{p.target===s&&o()}),document.body.appendChild(s)}function T(t,e){const a=r.querySelector(".toast-zone");a&&(a.innerHTML=`<div class="toast ${e}">${n(t)}</div>`,clearTimeout(A),A=setTimeout(()=>a.innerHTML="",2600))}function $t(){const t=y(c.scene),e=r.querySelector(".fade");e&&(e.hidden=!1,e.classList.add("on"),clearTimeout(_),_=setTimeout(()=>{D(ct),r.innerHTML=`<div class="scene bg-deck endscene">
      <div class="vignette"></div>
      <section class="endcard">
        <p class="kicker">${n(t.endCard.kicker)}</p>
        <p class="end-sub">${n(t.endCard.title)}</p>
        <h2 class="upnext">${n(t.endCard.subtitle)}</h2>
        <button class="cont wide" data-replay="${n(f.start)}">Play again</button>
      </section>
    </div>`},900))}new URLSearchParams(location.search).has("play")?location.replace(g("chapters.html")):N();et();
