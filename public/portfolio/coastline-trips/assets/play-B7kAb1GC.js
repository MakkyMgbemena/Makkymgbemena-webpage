import{l as C,c as y,g as $,i as f,r as x}from"./store-G77vWk3M.js";import{d as h,c as g,C as L}from"./currency-coin-CjgP7isJ.js";const e=t=>document.getElementById(t),S=[{number:"01",label:"Waterfronts",status:"complete"},{number:"02",label:"Nightlife",status:"open"},{number:"03",label:"Malls",status:"locked"},{number:"04",label:"Local places",status:"locked"},{number:"05",label:"Beaches",status:"locked"}];let v=1,r=!0,d="C",u="NAIRA";const w='<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>',k=t=>`<svg class="${t?"up":""}" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>`;function b(){e("chapterList").innerHTML=S.map((t,a)=>{const s=v===a,n=t.status==="locked",m=t.status==="complete"?"Completed":t.status==="open"?"Available":"Locked",c=s&&!n?`
      <div class="chapter-detail">
        <div class="chapter-preview" aria-hidden="true">
          <div class="preview-shade"></div>
          <span class="preview-index">0${a+1}</span>
        </div>
        <div class="chapter-copy">
          <div class="chapter-tags">
            <span>Story chapter</span>
            <span>Passport stamp</span>
          </div>
          <p>Your chapter introduction and story description will appear here.</p>
          <div class="chapter-action-row">
            <div class="entry-cost">
              ${g(d,u,!0)}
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
      </div>`:"";return`<article class="chapter-card ${s?"selected":""} ${t.status}">
      <button class="chapter-summary" type="button" data-index="${a}" aria-expanded="${s}" ${n?"disabled":""}>
        <span class="chapter-number">${t.number}</span>
        <span class="chapter-title">
          <small>Chapter ${t.number}</small>
          <strong>${t.label}</strong>
        </span>
        <span class="status-label">${m}</span>
        <span class="chapter-toggle" aria-hidden="true">${n?w:k(s)}</span>
      </button>
      ${c}
    </article>`}).join("")}function B(){const t=C(),a=t.region||"NG",s=x(a),n=(h.regions[a]||h.regions.NG).chapters,c=new URLSearchParams(location.search).get("chapter");let l=n.findIndex(i=>i.id===c);l<0&&(l=0);const o=n[l]||n[0];if(!o)return;d=(s.currency||"C").trim()||"C",u=L[a]||"COINS",e("topCoinIcon").innerHTML=g(d,u),document.documentElement.style.setProperty("--lagos-bg",'url("/portfolio/coastline-trips/assets/lagos-chapters-bg.png")'),document.title=`Coastline Trips - ${o.stop}`,e("routeFlag").textContent=s.flag,e("routeMetaText").textContent=`${o.stop}, ${s.label}`,e("coinCount").textContent=y(t).toLocaleString("en-US"),e("passportCount").textContent=String((t.profile.stamps||[]).length),e("freezeCount").textContent=String($(t)),e("profileBtn").textContent=f(t.name),e("journeyCity").textContent=o.stop,e("stageEyebrow").textContent=`${o.stop} route`,e("stampSub").textContent=`Four more across ${o.stop}`,b(),e("chapterList").addEventListener("click",i=>{const p=i.target.closest(".chapter-summary");!p||p.disabled||(v=Number(p.dataset.index),b())}),e("soundBtn").addEventListener("click",()=>{r=!r,e("soundBtn").setAttribute("aria-label",r?"Mute sound":"Turn sound on"),e("muteSlash").hidden=r}),e("passportNav").addEventListener("click",()=>{location.href="passport.html"}),e("profileBtn").addEventListener("click",()=>{location.href="passport.html"})}B();
