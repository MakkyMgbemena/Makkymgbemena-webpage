import{signUp as w,signIn as E,friendlyError as x}from"./auth-zNMqe-mZ.js";import"./firebase-iVAu7Ys6.js";import"./store-CEBF3G-u.js";let e=null,u=null;function A(y,v){if(e)return;const d=v||{};let a=y==="signin"?"signin":"create";e=document.createElement("div"),e.className="auth-veil",e.innerHTML=`
    <section class="auth-card" role="dialog" aria-modal="true" aria-label="Account">
      <button class="auth-close" type="button" data-close aria-label="Close">&times;</button>
      <div class="auth-tabs" role="tablist">
        <button class="auth-tab" type="button" data-tab="create" role="tab">Create account</button>
        <button class="auth-tab" type="button" data-tab="signin" role="tab">Sign in</button>
      </div>
      <form class="auth-form" novalidate>
        <label class="auth-field" data-name-field>
          <span>Display name</span>
          <input type="text" data-name maxlength="20" autocomplete="nickname" placeholder="First name or nickname">
        </label>
        <label class="auth-field">
          <span>Email</span>
          <input type="email" data-email autocomplete="email" placeholder="you@example.com">
        </label>
        <label class="auth-field">
          <span>Password</span>
          <input type="password" data-password autocomplete="current-password" placeholder="At least 8 characters">
        </label>
        <p class="auth-error" data-error role="alert"></p>
        <button class="auth-submit" type="submit" data-submit>Create account</button>
      </form>
      <p class="auth-note">Signing in claims the progress already on this device, or restores the passport saved to your account.</p>
    </section>`;const n=t=>e.querySelector(t),C=n("[data-name-field]"),p=n("[data-name]"),m=n("[data-email]"),b=n("[data-password]"),o=n("[data-error]"),l=n("[data-submit]"),f=Array.from(e.querySelectorAll("[data-tab]"));function h(){const t=a==="create";f.forEach(s=>{const r=s.dataset.tab===a;s.classList.toggle("is-on",r),s.setAttribute("aria-selected",r?"true":"false")}),C.hidden=!t,l.textContent=t?"Create account":"Sign in",b.autocomplete=t?"new-password":"current-password",o.textContent=""}function c(){e&&(e.remove(),e=null,document.removeEventListener("keydown",u),d.onClose&&d.onClose())}u=t=>{t.key==="Escape"&&c()},f.forEach(t=>{t.addEventListener("click",()=>{a=t.dataset.tab==="signin"?"signin":"create",h()})}),n("[data-close]").addEventListener("click",c),e.addEventListener("click",t=>{t.target===e&&c()}),n("form").addEventListener("submit",async t=>{t.preventDefault();const s=m.value.trim(),r=b.value,g=p.value.trim();if(o.textContent="",!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)){o.textContent="Enter a valid email address.";return}if(r.length<8){o.textContent="Password needs at least 8 characters.";return}if(a==="create"&&!g){o.textContent="Add a display name so the crew knows you.";return}l.disabled=!0,l.textContent=a==="create"?"Creating...":"Signing in...";try{a==="create"?await w(s,r,g):await E(s,r);const i=d.onSuccess;c(),i&&i()}catch(i){console.error("[auth]",i),o.textContent=x(i),l.disabled=!1,l.textContent=a==="create"?"Create account":"Sign in"}}),document.body.appendChild(e),document.addEventListener("keydown",u),h(),(a==="create"?p:m).focus()}export{A as openAuth};
