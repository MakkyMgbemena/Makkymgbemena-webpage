import{l as T,b as I,c as B,k as A,i as N,t as M,r as P}from"./base-CBSwAWVu.js";import{c as k,C as j}from"./currency-coin-DutGNsbD.js";import{d as S}from"./chapters-DH5vl8XN.js";const t=e=>document.getElementById(e);let n=[],r=0,m=!0,b="C",f="NAIRA";const R='<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>',H=e=>`<svg class="${e?"up":""}" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>`,O={complete:"Completed",open:"Available",resume:"Resume",locked:"Locked"};function L(){if(!n.length){t("chapterList").innerHTML='<p class="chapter-empty">No chapters are available for this city yet.</p>';return}t("chapterList").innerHTML=n.map((e,o)=>{const c=r===o,i=e.status==="locked",$=O[e.status]||"Locked",h=e.status==="complete"?"Play again":e.status==="resume"?"Resume":"Start chapter",l=c&&!i?`
      <div class="chapter-detail">
        <div class="chapter-preview" aria-hidden="true">
          <div class="preview-shade"></div>
          <span class="preview-index">${e.number}</span>
        </div>
        <div class="chapter-copy">
          <div class="chapter-tags">
            <span>Story chapter</span>
            <span>Passport stamp</span>
          </div>
          <p>Your chapter introduction and story description will appear here.</p>
          <div class="chapter-action-row">
            <div class="entry-cost">
              ${k(b,f,!0)}
              <span><small>Entry</small>100 coins</span>
            </div>
            <button class="play-button" type="button" data-index="${o}">
              <span>${h}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 6 8 6-8 6V6Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>`:"";return`<article class="chapter-card ${c?"selected":""} ${e.status}">
      <button class="chapter-summary" type="button" data-index="${o}" aria-expanded="${c}" ${i?"disabled":""}>
        <span class="chapter-number">${e.number}</span>
        <span class="chapter-title">
          <small>Chapter ${e.number}</small>
          <strong>${e.label}</strong>
        </span>
        <span class="status-label">${$}</span>
        <span class="chapter-toggle" aria-hidden="true">${i?R:H(c)}</span>
      </button>
      ${l}
    </article>`}).join("")}function U(){const e=T(),o=e.region||"NG",c=P(o),i=(S.regions[o]||S.regions.NG).chapters,h=new URLSearchParams(location.search).get("chapter");let l=i.findIndex(s=>s.id===h);l<0&&(l=0);const a=i[l]||i[0];if(!a)return;n=Array.isArray(a.localChapters)?a.localChapters.map(s=>({...s})):[];const g=I(e,o,a.id),v=new Set(g.completed),w=g.current&&g.current.chapterId;n.forEach((s,p)=>{if(v.has(s.id)){s.status="complete";return}const d=p===0||v.has(n[p-1].id);s.status=d?w===s.id?"resume":"open":"locked"}),r=n.findIndex(s=>s.status==="resume"),r<0&&(r=n.findIndex(s=>s.status==="open")),r<0&&(r=n.findIndex(s=>s.status==="complete")),r<0&&(r=0),b=(c.currency||"C").trim()||"C",f=j[o]||"COINS",t("topCoinIcon").innerHTML=k(b,f),document.documentElement.style.setProperty("--lagos-bg",'url("/portfolio/coastline-trips/assets/lagos-chapters-bg.png")'),document.title=`Coastline Trips - ${a.stop}`,t("routeFlag").textContent=c.flag,t("routeMetaText").textContent=`${a.stop}, ${c.label}`,t("coinCount").textContent=B(e).toLocaleString("en-US"),t("passportCount").textContent=String((e.profile.stamps||[]).length),t("freezeCount").textContent=String(A(e)),t("profileBtn").textContent=N(e.name),t("journeyCity").textContent=a.stop,t("stageEyebrow").textContent=`${a.stop} route`;const y=v.size;t("journeyProgress").textContent=`${y} / ${n.length}`,t("journeyProgressFill").style.width=n.length?`${y/n.length*100}%`:"0%";const C=(e.profile.stamps||[]).length;t("journeyStamp").textContent=String(C),t("journeyStampLabel").textContent=`${C} stamp${C===1?"":"s"} collected`;const x=Math.max(0,n.length-y);t("stampSub").textContent=x?`${x} more across ${a.stop}`:`All chapters complete across ${a.stop}`,L(),t("chapterList").addEventListener("click",s=>{const p=s.target.closest(".play-button");if(p){const u=n[Number(p.dataset.index)];if(!u||u.status==="locked")return;const E=u.route||`chapter.html?country=${o}&city=${a.id}&chapter=${u.id}`;location.href=M(E);return}const d=s.target.closest(".chapter-summary");!d||d.disabled||(r=Number(d.dataset.index),L())}),t("soundBtn").addEventListener("click",()=>{m=!m,t("soundBtn").setAttribute("aria-label",m?"Mute sound":"Turn sound on"),t("muteSlash").hidden=m}),t("passportNav").addEventListener("click",()=>{location.href="passport.html"}),t("profileBtn").addEventListener("click",()=>{location.href="passport.html"})}U();
