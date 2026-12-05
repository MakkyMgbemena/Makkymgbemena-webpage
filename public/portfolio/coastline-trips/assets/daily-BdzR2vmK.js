import{x as p,t as r,f as g,l as k,D as x}from"./store-a8oLrQq1.js";let e=null,i=null;function d(){e&&(e.remove(),e=null,document.removeEventListener("keydown",y))}function y(l){l.key==="Escape"&&d()}function h(l){if(e)return;i=l||null,e=document.createElement("div"),e.className="daily-veil",e.innerHTML=`
    <section class="daily-card" role="dialog" aria-modal="true" aria-label="Daily rewards">
      <button class="daily-close" type="button" data-close aria-label="Close">&times;</button>
      <h2 class="daily-title">Daily Culture Rewards</h2>
      <p class="daily-sub" data-sub></p>
      <div class="daily-grid" data-grid></div>
      <div class="daily-actions">
        <span class="daily-hint">One reward a day. Miss a day and the board starts over.</span>
        <button class="acct-btn primary" type="button" data-claim></button>
      </div>
    </section>`;const m=e.querySelector("[data-grid]"),u=e.querySelector("[data-sub]"),o=e.querySelector("[data-claim]");function n(){const a=g(k()),t=a.claimedToday?a.lastIndex+1:a.index+1;u.textContent=a.claimedToday?`Day ${t} collected. Come back tomorrow for day ${a.index%7+1}.`:`Day ${t} of 7 is ready to collect.`,m.innerHTML=x.map((s,c)=>{const b=c<a.index,v=!a.claimedToday&&c===a.index,f=["daily-bubble",b?"is-done":"",v?"is-today":"",s.chest?"is-chest":""].filter(Boolean).join(" "),$=s.gems?`<small>+${s.gems} freeze${s.gems>1?"s":""}</small>`:"";return`<div class="${f}">
        <b>${s.coins}</b>
        <small>coins</small>
        ${$}
        <small class="daily-day">day ${s.day}${s.chest?" · chest":""}</small>
      </div>`}).join(""),o.disabled=a.claimedToday,o.textContent=a.claimedToday?"Come back tomorrow":`Claim day ${a.index+1}`}o.addEventListener("click",()=>{const a=p();if(!a.ok){r("Today's reward is already collected.");return}const t=a.reward;r(`Day ${t.day}: +${t.coins} coins${t.gems?`, +${t.gems} freeze${t.gems>1?"s":""}`:""}`),n(),i&&i()}),e.querySelector("[data-close]").addEventListener("click",d),e.addEventListener("click",a=>{a.target===e&&d()}),document.body.appendChild(e),document.addEventListener("keydown",y),n()}export{h as openDailyBoard};
