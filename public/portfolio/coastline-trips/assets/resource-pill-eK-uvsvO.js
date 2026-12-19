import{c as l,C as u}from"./currency-coin-CjgP7isJ.js";import{c as g,g as m,r as d}from"./store-G77vWk3M.js";import{t as a}from"./base-DXUz2nl_.js";function y(e,s){if(!e)return;const r=s.region||"NG",t=(d(r).currency||"C").trim()||"C",o=u[r]||"COINS",i=g(s).toLocaleString("en-US"),c=(s.profile.stamps||[]).length,p=m(s);e.innerHTML=`<span class="resource-pill" role="group" aria-label="Resources">
    <span class="resource-segment">
      <span class="coin-icon" aria-hidden="true">${l(t,o)}</span>
      <span>${i}</span>
    </span>
    <span class="resource-divider" aria-hidden="true"></span>
    <button class="resource-segment" id="passportNav" type="button" aria-label="Open My Passport">
      <img class="passport-mini" src="${a("assets/bg/passport-ng.png")}" alt="" aria-hidden="true">
      <span>${c}</span>
    </button>
    <span class="resource-divider" aria-hidden="true"></span>
    <span class="resource-segment" aria-label="Freezes">
      <span class="gem-icon" aria-hidden="true"><img class="gem-img" src="${a("assets/ui/freeze-gem.png")}" width="26" height="26" alt=""></span>
      <span>${p}</span>
    </span>
  </span>`;const n=e.querySelector("#passportNav");n&&n.addEventListener("click",()=>{location.href=a("passport.html")})}export{y as r};
