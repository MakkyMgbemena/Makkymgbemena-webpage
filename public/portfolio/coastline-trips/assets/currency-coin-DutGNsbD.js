let $=0;const i=l=>String(l).replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),g={NG:"NAIRA",US:"DOLLAR",KRW:"WON",INR:"RUPEE",CA:"CANADIAN",SDG:"POUND"},f="M38 67V33l27 34V33M31 46h41M31 54h41";function h(l,n,c=!1){const e=String(l||"C").trim()||"C",t=`currencyCoin${++$}`,o=r=>`url(#${t}-${r})`,s=String(n||"COINS").toUpperCase(),p=s.length>6?7.6:9,d=s.length>6?.6:1.4,a=e.length<=1?34:e.length===2?24:17,x=[39,49,59].map(r=>`<g><use href="#${t}-star" x="19.5" y="${r}" /><use href="#${t}-star" x="84.5" y="${r}" /></g>`).join(""),y=e==="₦"?`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="${f}" stroke="#69400e" stroke-width="8" transform="translate(-.6 1.4)" />
        <path d="${f}" stroke="${o("relief")}" stroke-width="6.4" />
      </g>`:`<g font-family="'DM Sans', 'Segoe UI', Arial, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">
        <text x="52" y="50" font-size="${a}" fill="#69400e" transform="translate(-.6 1.4)">${i(e)}</text>
        <text x="52" y="50" font-size="${a}" fill="${o("relief")}">${i(e)}</text>
      </g>`;return`<svg class="currency-coin${c?" small":""}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${t}-edge" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f4cf6d" />
        <stop offset=".32" stop-color="#9b691f" />
        <stop offset=".73" stop-color="#513007" />
        <stop offset="1" stop-color="#a87124" />
      </linearGradient>
      <linearGradient id="${t}-face" x2=".8" y2="1">
        <stop stop-color="#fff4bd" />
        <stop offset=".35" stop-color="#edc45b" />
        <stop offset=".68" stop-color="#b77a23" />
        <stop offset="1" stop-color="#f9d576" />
      </linearGradient>
      <linearGradient id="${t}-field" x1=".2" y1="0" x2=".72" y2="1">
        <stop stop-color="#ac6e20" />
        <stop offset=".58" stop-color="#dca546" />
        <stop offset="1" stop-color="#925713" />
      </linearGradient>
      <linearGradient id="${t}-relief" x1="0" y1="0" x2=".25" y2="1">
        <stop stop-color="#fff7ca" />
        <stop offset=".6" stop-color="#ffe494" />
        <stop offset="1" stop-color="#e6b245" />
      </linearGradient>
      <path id="${t}-star" d="m0-3.7 1 2.5 2.7.2-2.1 1.7.7 2.7L0 1.9l-2.3 1.5.7-2.7-2.1-1.7 2.7-.2Z" />
    </defs>
    <ellipse cx="44" cy="51" rx="37" ry="45" fill="${o("edge")}" />
    <ellipse cx="44" cy="51" rx="37.5" ry="45" fill="none" stroke="#d3993d" stroke-width="4" stroke-dasharray="1.8 2.5" />
    <ellipse cx="52" cy="49" rx="39" ry="45" fill="${o("face")}" stroke="#f6d778" stroke-width="1.4" />
    <ellipse cx="52" cy="49" rx="36" ry="42" fill="none" stroke="#885318" stroke-opacity=".68" />
    <ellipse cx="52" cy="49" rx="28" ry="30" fill="${o("field")}" stroke="#f7d47c" stroke-width="1.6" />
    <g fill="#693a0b" font-family="system-ui, sans-serif" font-size="${p}" font-weight="800" letter-spacing="${d}" text-anchor="middle">
      <text x="52" y="16">${i(s)}</text>
      <text x="52" y="89">${i(s)}</text>
    </g>
    <g fill="#ffe394" stroke="#83501a" stroke-width=".65">
      ${x}
    </g>
    ${y}
  </svg>`}export{g as C,h as c};
