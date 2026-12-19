const y={NG:{country:"Nigeria",chapters:[{id:"ng-lagos",stop:"Lagos",state:"Lagos",script:[],spots:["Nike Art Gallery","Lekki Conservation Centre","Badagry Heritage Museum","Victoria Island nightlife"]},{id:"ng-abuja",stop:"Abuja",state:"FCT",script:[],spots:["Aso Rock","Zuma Rock","National Mosque","Gurara Waterfalls"]},{id:"ng-ibadan",stop:"Ibadan",state:"Oyo",script:[],spots:["Agodi Gardens","Bower's Tower"]},{id:"ng-calabar",stop:"Calabar",state:"Cross River",script:[],spots:["Obudu Mountain Resort","Drill Ranch","Cross River National Park","Calabar Carnival"]},{id:"ng-benin",stop:"Benin City",state:"Edo",script:[],spots:["Royal Palace of the Oba of Benin","Igun Street Bronze Casters","Okomu National Park"]}]},US:{country:"United States",chapters:[{id:"us-newyork",stop:"New York",script:[]},{id:"us-losangeles",stop:"Los Angeles",script:[]},{id:"us-chicago",stop:"Chicago",script:[]},{id:"us-miami",stop:"Miami",script:[]},{id:"us-houston",stop:"Houston",script:[]}]},CA:{country:"Canada",chapters:[{id:"ca-toronto",stop:"Toronto",script:[]},{id:"ca-vancouver",stop:"Vancouver",script:[]},{id:"ca-montreal",stop:"Montreal",script:[]},{id:"ca-calgary",stop:"Calgary",script:[]},{id:"ca-ottawa",stop:"Ottawa",script:[]}]},KRW:{country:"Korea",chapters:[{id:"kr-seoul",stop:"Seoul",script:[]},{id:"kr-busan",stop:"Busan",script:[]},{id:"kr-incheon",stop:"Incheon",script:[]},{id:"kr-daegu",stop:"Daegu",script:[]},{id:"kr-jeju",stop:"Jeju",script:[]}]},INR:{country:"India",chapters:[{id:"in-mumbai",stop:"Mumbai",script:[]},{id:"in-delhi",stop:"Delhi",script:[]},{id:"in-bengaluru",stop:"Bengaluru",script:[]},{id:"in-kolkata",stop:"Kolkata",script:[]},{id:"in-jaipur",stop:"Jaipur",script:[]}]},SDG:{country:"Sudan",chapters:[{id:"sd-khartoum",stop:"Khartoum",script:[]},{id:"sd-omdurman",stop:"Omdurman",script:[]},{id:"sd-portSudan",stop:"Port Sudan",script:[]},{id:"sd-kassala",stop:"Kassala",script:[]},{id:"sd-nyala",stop:"Nyala",script:[]}]}},k={regions:y};let h=0;const a=i=>String(i).replace(/[&<>"]/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[n]),x={NG:"NAIRA",US:"DOLLAR",KRW:"WON",INR:"RUPEE",CA:"CANADIAN",SDG:"POUND"},l="M38 67V33l27 34V33M31 46h41M31 54h41";function m(i,n,p=!1){const s=String(i||"C").trim()||"C",t=`currencyCoin${++h}`,o=e=>`url(#${t}-${e})`,r=String(n||"COINS").toUpperCase(),d=r.length>6?7.6:9,f=r.length>6?.6:1.4,c=s.length<=1?34:s.length===2?24:17,u=[39,49,59].map(e=>`<g><use href="#${t}-star" x="19.5" y="${e}" /><use href="#${t}-star" x="84.5" y="${e}" /></g>`).join(""),g=s==="₦"?`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="${l}" stroke="#69400e" stroke-width="8" transform="translate(-.6 1.4)" />
        <path d="${l}" stroke="${o("relief")}" stroke-width="6.4" />
      </g>`:`<g font-family="'DM Sans', 'Segoe UI', Arial, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">
        <text x="52" y="50" font-size="${c}" fill="#69400e" transform="translate(-.6 1.4)">${a(s)}</text>
        <text x="52" y="50" font-size="${c}" fill="${o("relief")}">${a(s)}</text>
      </g>`;return`<svg class="currency-coin${p?" small":""}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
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
    <g fill="#693a0b" font-family="system-ui, sans-serif" font-size="${d}" font-weight="800" letter-spacing="${f}" text-anchor="middle">
      <text x="52" y="16">${a(r)}</text>
      <text x="52" y="89">${a(r)}</text>
    </g>
    <g fill="#ffe394" stroke="#83501a" stroke-width=".65">
      ${u}
    </g>
    ${g}
  </svg>`}export{x as C,m as c,k as d};
