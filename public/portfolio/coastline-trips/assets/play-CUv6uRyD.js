import{l as C,c as S,g as w,i as L,r as N}from"./store-G77vWk3M.js";import{d as x}from"./chapters-CamhTkcK.js";const e=t=>document.getElementById(t),A=[{number:"01",label:"Waterfronts",status:"complete"},{number:"02",label:"Nightlife",status:"open"},{number:"03",label:"Malls",status:"locked"},{number:"04",label:"Local places",status:"locked"},{number:"05",label:"Beaches",status:"locked"}];let b=1,f=!0,E=0,g="C",m="NAIRA";const u=t=>String(t).replace(/[&<>"]/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[o]),G={NG:"NAIRA",US:"DOLLAR",KRW:"WON",INR:"RUPEE",CA:"CANADIAN",SDG:"POUND"},$="M38 67V33l27 34V33M31 46h41M31 54h41";function v(t,o,n=!1){const s=String(t||"C").trim()||"C",a=`currencyCoin${++E}`,r=d=>`url(#${a}-${d})`,l=String(o||"COINS").toUpperCase(),i=l.length>6?7.6:9,h=l.length>6?.6:1.4,c=s.length<=1?34:s.length===2?24:17,p=[39,49,59].map(d=>`<g><use href="#${a}-star" x="19.5" y="${d}" /><use href="#${a}-star" x="84.5" y="${d}" /></g>`).join(""),k=s==="₦"?`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="${$}" stroke="#69400e" stroke-width="8" transform="translate(-.6 1.4)" />
        <path d="${$}" stroke="${r("relief")}" stroke-width="6.4" />
      </g>`:`<g font-family="'DM Sans', 'Segoe UI', Arial, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">
        <text x="52" y="50" font-size="${c}" fill="#69400e" transform="translate(-.6 1.4)">${u(s)}</text>
        <text x="52" y="50" font-size="${c}" fill="${r("relief")}">${u(s)}</text>
      </g>`;return`<svg class="currency-coin${n?" small":""}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${a}-edge" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f4cf6d" />
        <stop offset=".32" stop-color="#9b691f" />
        <stop offset=".73" stop-color="#513007" />
        <stop offset="1" stop-color="#a87124" />
      </linearGradient>
      <linearGradient id="${a}-face" x2=".8" y2="1">
        <stop stop-color="#fff4bd" />
        <stop offset=".35" stop-color="#edc45b" />
        <stop offset=".68" stop-color="#b77a23" />
        <stop offset="1" stop-color="#f9d576" />
      </linearGradient>
      <linearGradient id="${a}-field" x1=".2" y1="0" x2=".72" y2="1">
        <stop stop-color="#ac6e20" />
        <stop offset=".58" stop-color="#dca546" />
        <stop offset="1" stop-color="#925713" />
      </linearGradient>
      <linearGradient id="${a}-relief" x1="0" y1="0" x2=".25" y2="1">
        <stop stop-color="#fff7ca" />
        <stop offset=".6" stop-color="#ffe494" />
        <stop offset="1" stop-color="#e6b245" />
      </linearGradient>
      <path id="${a}-star" d="m0-3.7 1 2.5 2.7.2-2.1 1.7.7 2.7L0 1.9l-2.3 1.5.7-2.7-2.1-1.7 2.7-.2Z" />
    </defs>
    <ellipse cx="44" cy="51" rx="37" ry="45" fill="${r("edge")}" />
    <ellipse cx="44" cy="51" rx="37.5" ry="45" fill="none" stroke="#d3993d" stroke-width="4" stroke-dasharray="1.8 2.5" />
    <ellipse cx="52" cy="49" rx="39" ry="45" fill="${r("face")}" stroke="#f6d778" stroke-width="1.4" />
    <ellipse cx="52" cy="49" rx="36" ry="42" fill="none" stroke="#885318" stroke-opacity=".68" />
    <ellipse cx="52" cy="49" rx="28" ry="30" fill="${r("field")}" stroke="#f7d47c" stroke-width="1.6" />
    <g fill="#693a0b" font-family="system-ui, sans-serif" font-size="${i}" font-weight="800" letter-spacing="${h}" text-anchor="middle">
      <text x="52" y="16">${u(l)}</text>
      <text x="52" y="89">${u(l)}</text>
    </g>
    <g fill="#ffe394" stroke="#83501a" stroke-width=".65">
      ${p}
    </g>
    ${k}
  </svg>`}const I='<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>',M=t=>`<svg class="${t?"up":""}" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>`;function y(){e("chapterList").innerHTML=A.map((t,o)=>{const n=b===o,s=t.status==="locked",a=t.status==="complete"?"Completed":t.status==="open"?"Available":"Locked",r=n&&!s?`
      <div class="chapter-detail">
        <div class="chapter-preview" aria-hidden="true">
          <div class="preview-shade"></div>
          <span class="preview-index">0${o+1}</span>
        </div>
        <div class="chapter-copy">
          <div class="chapter-tags">
            <span>Story chapter</span>
            <span>Passport stamp</span>
          </div>
          <p>Your chapter introduction and story description will appear here.</p>
          <div class="chapter-action-row">
            <div class="entry-cost">
              ${v(g,m,!0)}
              <span><small>Entry</small>100 coins</span>
            </div>
            <button class="play-button" type="button">
              <span>${t.status==="complete"?"Play again":"Start chapter"}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 6 8 6-8 6V6Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>`:"";return`<article class="chapter-card ${n?"selected":""} ${t.status}">
      <button class="chapter-summary" type="button" data-index="${o}" aria-expanded="${n}" ${s?"disabled":""}>
        <span class="chapter-number">${t.number}</span>
        <span class="chapter-title">
          <small>Chapter ${t.number}</small>
          <strong>${t.label}</strong>
        </span>
        <span class="status-label">${a}</span>
        <span class="chapter-toggle" aria-hidden="true">${s?I:M(n)}</span>
      </button>
      ${r}
    </article>`}).join("")}function B(){const t=C(),o=t.region||"NG",n=N(o),s=(x.regions[o]||x.regions.NG).chapters,r=new URLSearchParams(location.search).get("chapter");let l=s.findIndex(c=>c.id===r);l<0&&(l=0);const i=s[l]||s[0];if(!i)return;g=(n.currency||"C").trim()||"C",m=G[o]||"COINS",e("topCoinIcon").innerHTML=v(g,m),document.documentElement.style.setProperty("--lagos-bg",'url("/portfolio/coastline-trips/assets/lagos-chapters-bg.png")'),document.title=`Coastline Trips - ${i.stop}`,e("routeFlag").textContent=n.flag,e("routeMetaText").textContent=`${i.stop}, ${n.label}`,e("coinCount").textContent=S(t).toLocaleString("en-US"),e("passportCount").textContent=String((t.profile.stamps||[]).length),e("freezeCount").textContent=String(w(t)),e("profileBtn").textContent=L(t.name),e("journeyCity").textContent=i.stop,e("stageEyebrow").textContent=`${i.stop} route`,e("stampSub").textContent=`Four more across ${i.stop}`,y(),e("chapterList").addEventListener("click",c=>{const p=c.target.closest(".chapter-summary");!p||p.disabled||(b=Number(p.dataset.index),y())}),e("soundBtn").addEventListener("click",()=>{f=!f,e("soundBtn").setAttribute("aria-label",f?"Mute sound":"Turn sound on"),e("muteSlash").hidden=f}),e("passportNav").addEventListener("click",()=>{location.href="passport.html"}),e("profileBtn").addEventListener("click",()=>{location.href="passport.html"})}B();
