import{a as e,b as t,f as n,g as r,h as i,m as a,p as o,r as s,t as c,u as l,v as u,x as d,y as f}from"./music-jANn5CCd.js";import{i as p}from"./fx-Jyz1yGmQ.js";var m=`#7A1530`,h=`#C9A24E`,g=`#9C7A2E`,ee=`#FFF9EE`,_=(e,t,n=0,r=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${n}" y2="${r}">${t.map(([e,t,n=1])=>`<stop offset="${e}" stop-color="${t}" stop-opacity="${n}"/>`).join(``)}</linearGradient>`,v=(e,t,n=.5,r=.5,i=.5)=>`<radialGradient id="${e}" cx="${n}" cy="${r}" r="${i}">${t.map(([e,t,n=1])=>`<stop offset="${e}" stop-color="${t}" stop-opacity="${n}"/>`).join(``)}</radialGradient>`;function y(e,t,n,r,a=6){let o=i(r),s=`M0 ${e}`;for(let r=0;r<=a;r++){let i=r/a*t,c=e-n*(.3+o()*.7);s+=` Q${i-t/a/2} ${c-n*.3} ${i} ${c}`}return`${s} L${t} 2000 L0 2000 Z`}function b(e,t,o,s,c=[`#E7A5AE`,`#F6D2D2`,`#FFFFFF`,`#D9788A`]){let l=i(s),u=``;for(let r=0;r<14;r++)u+=n(e+(l()-.5)*120*o,t+(l()-.5)*70*o,(38+l()*30)*o,l()*360,l()>.5?`#7E9468`:`#5F7550`);for(let n=0;n<9;n++){let i=e+(l()-.5)*120*o,s=t+(l()-.5)*60*o,d=l();u+=d>.35?r(i,s,(14+l()*12)*o,c[n%c.length],`#B4596B`):a(i,s,(11+l()*5)*o,l()*90)}return u}function x(e,t,n=1,r=80){return`<g class="lantern" style="transform-origin:${e}px ${t-r}px">
    <line x1="${e}" y1="${t-r}" x2="${e}" y2="${t}" stroke="${g}" stroke-width="${1.6*n}"/>
    <circle cx="${e}" cy="${t+40*n}" r="${46*n}" fill="url(#lglow)"/>
    <path d="M${e-14*n} ${t} h${28*n} l${6*n} ${10*n} h${-40*n} Z" fill="${g}"/>
    <path d="M${e-18*n} ${t+10*n} h${36*n} l${-4*n} ${50*n} h${-28*n} Z" fill="#FFE3A3" stroke="${g}" stroke-width="${2*n}"/>
    <path d="M${e} ${t+10*n} v${50*n} M${e-9*n} ${t+10*n} l${2*n} ${50*n} M${e+9*n} ${t+10*n} l${-2*n} ${50*n}" stroke="${g}" stroke-width="${1.2*n}"/>
    <path d="M${e-16*n} ${t+60*n} h${32*n} l${-6*n} ${10*n} h${-20*n} Z" fill="${g}"/>
    <circle cx="${e}" cy="${t+78*n}" r="${3*n}" fill="${g}"/>
  </g>`}function te(){let e=`<defs>
    ${_(`csky`,[[0,`#F2D4C9`],[.42,`#F6C9A5`],[.62,`#FADDB4`],[1,`#F7E6CB`]])}
    ${v(`csun`,[[0,`#FFF6DA`,1],[.25,`#FFE7B3`,.75],[1,`#FFD8A0`,0]])}
    ${_(`clake`,[[0,`#F6D4B2`],[1,`#E9BFA2`]])}
    ${_(`cfloor`,[[0,`#F7EAD8`],[1,`#EBD6BC`]])}
    ${_(`cdrape`,[[0,`#FFFFFF`],[1,`#F3E4CF`]],1,0)}
    ${_(`cgold`,[[0,`#E8CB82`],[.5,h],[1,g]],1,0)}
    ${v(`lglow`,[[0,`#FFE3A3`,.7],[1,`#FFE3A3`,0]])}
    ${v(`fglow`,[[0,`#FFD27A`,.9],[.5,`#FFB24A`,.3],[1,`#FFB24A`,0]])}
  </defs>`;e+=`<rect width="900" height="1600" fill="url(#csky)"/>`,e+=`<g class="sun"><circle cx="640" cy="860" r="420" fill="url(#csun)"/><circle cx="640" cy="860" r="46" fill="#FFF3D1"/></g>`,e+=`<g class="clouds" opacity=".7">${[[150,380,160],[620,300,200],[420,520,140],[780,560,120]].map(([e,t,n])=>`<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${n*.16}" fill="#FFF4EA"/>`).join(``)}</g>`,e+=`<path d="${y(880,900,170,5)}" fill="#E6BBA9" opacity=".8"/><path d="${y(905,900,110,8,8)}" fill="#D7A596"/>`,e+=`<rect y="900" width="900" height="200" fill="url(#clake)"/>`,e+=`<rect x="610" y="902" width="60" height="190" fill="#FFF0CF" opacity=".55"/>`;let t=i(12);for(let n=0;n<40;n++)e+=`<rect x="${t()*900}" y="${910+t()*180}" width="${20+t()*70}" height="1.6" fill="#FFF7E6" opacity="${.3+t()*.5}"/>`;e+=`<rect y="1080" width="900" height="520" fill="url(#cfloor)"/>`,e+=`<rect y="1040" width="900" height="14" fill="#FBF3E6"/><rect y="1100" width="900" height="12" fill="#EFDFC6"/>`;for(let t=0;t<24;t++)e+=`<path d="M${10+t*38} 1054 q-8 12 0 23 q8 11 0 23 h14 q-8 -12 0 -23 q8 -11 0 -23 Z" fill="#F7ECDB"/>`;[[70,1040],[830,1040]].forEach(([t,n])=>e+=`<path d="M${t-34} ${n} h68 l-10 -50 h-48 Z" fill="#F3E4CE"/>${b(t,n-70,.9,t)}`);for(let t=0;t<14;t++)e+=`<path d="M450 1112 L${-450+t*130} 1600" stroke="#E9D7BC" stroke-width="1.4"/>`;for(let n=0;n<40;n++){let n=t()*900,r=1200+t()*380;e+=`<ellipse cx="${n}" cy="${r}" rx="7" ry="4" transform="rotate(${t()*180} ${n} ${r})" fill="${t()>.5?`#D9788A`:`#F0B3BC`}" opacity=".85"/>`}let n=(e,t,n,r)=>`<rect x="${e-r/2}" y="${t}" width="${r}" height="${n-t}" fill="url(#cgold)"/>${[0,1,2,3,4].map(i=>`<rect x="${e-r/2-3}" y="${t+30+i*((n-t-60)/4)}" width="${r+6}" height="6" fill="${g}"/>`).join(``)}`;e+=n(300,720,1180,16)+n(600,720,1180,16),e+=`<path d="M180 690 Q450 470 720 690 L720 720 Q450 520 180 720 Z" fill="url(#cgold)"/>`,e+=`<path d="M210 700 Q450 560 690 700" stroke="#FFF" stroke-width="2" fill="none" opacity=".6"/>`,e+=`<path d="M190 710 Q320 830 450 720 Q580 830 710 710 L710 740 Q580 870 450 755 Q320 870 190 740 Z" fill="url(#cdrape)" opacity=".95"/>`,[[200,-1],[700,1]].forEach(([t,n])=>e+=`<path d="M${t} 720 Q${t-n*60} 1000 ${t-n*20} 1330 L${t+n*36} 1330 Q${t+n*10} 1000 ${t+n*4} 720 Z" fill="url(#cdrape)" opacity=".96"/><ellipse cx="${t-n*22}" cy="1010" rx="18" ry="9" fill="${h}"/>`),e+=n(165,640,1340,26)+n(735,640,1340,26);for(let t=0;t<15;t++)e+=r(165+(t%2?10:-10),680+t*44,13,t%3?`#F2C4C9`:`#FFFFFF`,`#B4596B`)+r(735+(t%2?-10:10),680+t*44,13,t%3?`#F2C4C9`:`#FFFFFF`,`#B4596B`);for(let t=0;t<=22;t++){let n=t/22,r=150+n*600,i=690-Math.sin(n*Math.PI)*210;e+=b(r,i,.42,100+t)}for(let t=0;t<9;t++){let n=250+t*50,r=730+Math.sin(t/8*Math.PI)*50,i=90+t%3*40;e+=`<g class="strand" style="transform-origin:${n}px ${r}px;animation-delay:${-t*.4}s"><line x1="${n}" y1="${r}" x2="${n}" y2="${r+i}" stroke="${h}" stroke-width="1"/>${[...Array(Math.floor(i/16))].map((e,t)=>t%3==2?o(n,r+10+t*16,6):a(n,r+10+t*16,6,t*40)).join(``)}</g>`}return e+=`<rect x="290" y="1180" width="320" height="40" rx="10" fill="${ee}" stroke="${h}" stroke-width="2"/>`,e+=`<g class="groom">
    <path d="M300 1200 Q300 1130 340 1110 L400 1110 Q430 1130 430 1200 Z" fill="#F7EEDF" stroke="#E2D2B8"/>
    <path d="M345 1110 L360 1020 Q366 995 383 995 Q400 995 404 1020 L414 1110 Z" fill="#FBF4E8" stroke="#E2D2B8"/>
    ${[0,1,2,3].map(e=>`<circle cx="380" cy="${1030+e*20}" r="2.4" fill="${g}"/>`).join(``)}
    <path d="M362 1012 Q380 1060 400 1012" stroke="#D9788A" stroke-width="5" fill="none"/>
    <circle cx="382" cy="978" r="19" fill="#E1AE8C"/>
    <path d="M360 974 Q382 938 405 972 Q400 952 382 948 Q364 952 360 974 Z" fill="${m}"/>
    <path d="M398 960 Q414 948 412 930 Q404 948 394 954 Z" fill="${h}"/>
    <path d="M362 972 Q350 990 348 1030" stroke="${m}" stroke-width="5" fill="none"/>
  </g>`,e+=`<g class="bride">
    <path d="M440 1210 Q446 1120 490 1100 L540 1100 Q590 1120 610 1210 Z" fill="${m}"/>
    <path d="M440 1210 Q446 1170 470 1150 L580 1150 Q604 1170 610 1210 Z" fill="#8E2038"/>
    ${[...Array(9)].map((e,t)=>`<circle cx="${452+t*18}" cy="1203" r="2.6" fill="${h}"/>`).join(``)}
    <path d="M488 1100 L498 1020 Q504 996 518 996 Q532 996 538 1020 L546 1100 Z" fill="${m}"/>
    <circle cx="518" cy="980" r="17" fill="#E6B593"/>
    <path d="M492 990 Q518 942 546 990 Q566 1060 590 1160 Q560 1090 548 1030 Q534 978 492 990 Z" fill="#D9566C" opacity=".95"/>
    <path d="M492 990 Q518 942 546 990" stroke="${h}" stroke-width="3" fill="none"/>
    <path d="M492 990 Q480 1050 470 1120" stroke="#D9566C" stroke-width="8" fill="none" opacity=".9"/>
    <circle cx="518" cy="962" r="3" fill="${h}"/>
  </g>`,e+=`<g class="havan"><circle cx="450" cy="1250" r="90" fill="url(#fglow)"/><path d="M408 1260 h84 l-12 26 h-60 Z" fill="${g}"/><path class="fire" d="M430 1262 q20 -70 40 0 Z" fill="#FFB547"/><path class="fire" d="M440 1262 q10 -38 20 0 Z" fill="#FFF0C2"/></g>`,e+=l(260,1300,.9)+l(640,1300,.9)+l(330,1330,.8)+l(570,1330,.8),e+=b(80,1520,1.6,7)+b(830,1530,1.6,9)+b(450,1590,1.1,13),e+=x(90,170,1.2,160)+x(810,200,1.2,190),`<svg class="cover-art" viewBox="0 0 900 1600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a bride and groom seated under a floral mandap by a lake at sunset">${e}</svg>`}function S(e=70,t=g){return`<svg class="kalash" viewBox="0 0 100 100" width="${e}" height="${e}" aria-hidden="true">
    <g fill="none" stroke="${t}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M30 52 Q20 80 50 92 Q80 80 70 52 Z"/><path d="M36 52 h28 l-4 -8 h-20 Z"/>
      <path d="M50 44 C40 40 38 26 50 18 C62 26 60 40 50 44 Z"/>
      <path d="M40 44 Q26 36 22 24 Q34 28 42 40"/><path d="M60 44 Q74 36 78 24 Q66 28 58 40"/>
      <path d="M44 44 Q36 30 38 18"/><path d="M56 44 Q64 30 62 18"/>
      <path d="M36 66 Q50 72 64 66"/><circle cx="50" cy="78" r="4"/>
    </g></svg>`}function ne(e){let t=``,n=``;for(let n=0;n<40;n++){let r=n/40*Math.PI*2;t+=`<circle cx="${(150+Math.cos(r)*132).toFixed(1)}" cy="${(150+Math.sin(r)*132).toFixed(1)}" r="4.2" fill="url(#mg${e})" stroke="${g}" stroke-width=".6"/>`}for(let t=0;t<20;t++){let r=t/20*360;n+=`<path d="M150 6 C162 14 162 22 150 30 C138 22 138 14 150 6 Z" transform="rotate(${r} 150 150)" fill="url(#mg${e})" stroke="${g}" stroke-width=".8"/>`}let r=``;for(let e=0;e<8;e++){let t=e/8*Math.PI*2+.2;r+=`<circle cx="${(150+Math.cos(t)*118).toFixed(1)}" cy="${(150+Math.sin(t)*118).toFixed(1)}" r="5.5" fill="${e%2?`#FFFFFF`:m}" stroke="${h}" stroke-width="1.5"/>`}return`<svg class="medallion-ring" viewBox="0 0 300 300" aria-hidden="true"><defs>${_(`mg${e}`,[[0,`#F6E2A8`],[.45,h],[1,g]],1,1)}</defs>
    ${n}<circle cx="150" cy="150" r="124" fill="none" stroke="url(#mg${e})" stroke-width="14"/>${t}
    <circle cx="150" cy="150" r="110" fill="none" stroke="url(#mg${e})" stroke-width="6"/>${r}
    <circle cx="150" cy="150" r="104" fill="none" stroke="#FFF7E2" stroke-width="1.5" opacity=".8"/></svg>`}function C(e=!1){let t=`<defs>${v(`lglow`,[[0,`#FFE3A3`,.7],[1,`#FFE3A3`,0]])}</defs>`;t+=`<path d="M0 0 C40 40 30 90 70 120 S120 170 110 240" stroke="#5F7550" stroke-width="3" fill="none"/>`;for(let e=0;e<9;e++)t+=n(10+e*11,10+e*26,28,20+e*18,e%2?`#7E9468`:`#5F7550`);return t+=b(30,30,.55,3)+b(80,140,.45,5),t+=x(110,220,.8,30),`<svg class="hanging-vine ${e?`flip`:``}" viewBox="0 0 160 320" aria-hidden="true">${t}</svg>`}function w(){return`<svg class="roller" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden="true"><defs>${_(`rl`,[[0,`#F6DFA0`],[.35,h],[.6,`#7D5C1C`],[1,`#B8913F`]])}${_(`rk`,[[0,`#F2D58A`],[1,`#8A6420`]],1,1)}</defs>
    <rect x="30" y="14" width="540" height="36" rx="18" fill="url(#rl)"/>
    ${[80,160,300,440,520].map(e=>`<rect x="${e}" y="12" width="10" height="40" rx="3" fill="${m}" opacity=".85"/>`).join(``)}
    <ellipse cx="22" cy="32" rx="22" ry="26" fill="url(#rk)"/><ellipse cx="578" cy="32" rx="22" ry="26" fill="url(#rk)"/>
    <circle cx="22" cy="32" r="8" fill="${m}"/><circle cx="578" cy="32" r="8" fill="${m}"/></svg>`}function T(e=9,t=``){let n=`<defs>${v(`bulb`,[[0,`#FFF6C9`,1],[.3,`#FFE58A`,.8],[1,`#FFD45E`,0]])}</defs><path d="M-10 20 Q225 90 450 50 T910 30" stroke="#5B4A3A" stroke-width="1.6" fill="none"/>`;for(let t=0;t<e;t++){let r=(t+.5)/e,i=r*900,a=r<.5?20+Math.sin(r*2*Math.PI)*45+r*60:50-(r-.5)*40+Math.sin(r*2*Math.PI)*10;n+=`<g class="bulb" style="animation-delay:${(-t*.37).toFixed(2)}s"><circle cx="${i}" cy="${a+18}" r="26" fill="url(#bulb)"/><rect x="${i-3}" y="${a}" width="6" height="8" fill="#5B4A3A"/><ellipse cx="${i}" cy="${a+16}" rx="7" ry="9" fill="#FFF1B8"/></g>`}return`<svg class="string-lights ${t}" viewBox="0 0 900 110" preserveAspectRatio="none" aria-hidden="true">${n}</svg>`}function E(e=3,t=!1){let n=i(e),r=`M0 40`;for(let e=0;e<=1e3;e+=9)r+=` L${e} ${6+n()*22+(n()>.9?8:0)}`;r+=` L1000 40 Z`;let a=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 40' preserveAspectRatio='none'><path d='${r}' fill='black' ${t?`transform='translate(0 40) scale(1 -1)'`:``}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(a)}")`}d.registerPlugin(t);var D=(e,t=document)=>t.querySelector(e),O=(e,t=document)=>[...t.querySelectorAll(e)],k=matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=f.couple.groom,j=f.couple.bride,re=f.families.groom.members,M=f.families.bride.members,N=e=>e.filter(e=>e.branch===`parents`).sort((e,t)=>e.order-t.order).map(e=>e.name),[P,F]=N(re),[I,L]=N(M),R=[`haldi`,`mehendi`,`sangeet`,`wedding`].filter(e=>f.events[e]).map(e=>({key:e,...f.events[e]})).sort((e,t)=>new Date(e.start)-new Date(t.start)),z={mehendi:`mehendi-hands`,sangeet:`sangeet-stage`,haldi:`haldi-splash`,wedding:`mandap`},B=e=>new Date(e).toLocaleDateString(`en-IN`,{weekday:`short`,day:`numeric`,month:`short`,year:`numeric`,timeZone:`Asia/Kolkata`}),V=document.documentElement;V.style.setProperty(`--torn-top`,E(4)),V.style.setProperty(`--torn-bottom`,E(9,!0));var ie=()=>`
<section class="iv-cover" id="cover" aria-label="Cover">
  <div class="cover-media">${u.cover?.video?`<video src="${s(u.cover.video)}" poster="${s(u.cover.poster||``)}" autoplay muted loop playsinline preload="metadata"></video>`:u.cover?.src?e(u.cover.src,`mandap`,`Cover`,{eager:!0}):te()}</div>
  <div class="cover-veil"></div>
  <div class="cover-copy">
    ${S(54)}
    <p class="cover-kicker">The wedding invitation of</p>
    <h1 class="cover-names"><span>${s(A.fullName.split(` `).slice(0,1).join(` `))} ${s(A.fullName.split(` `).slice(-1)[0])}</span><em>&amp;</em><span>${s(j.firstName)} ${s(j.fullName.split(` `).slice(-1)[0])}</span></h1>
    <p class="cover-date">${s(B(f.weddingDate))} · ${s(f.city.split(`,`)[0])}</p>
  </div>
  <a class="cover-cue" href="#invite"><span>Scroll to feel the magic</span><i></i></a>
</section>`,ae=()=>`
<section class="iv-sec iv-blush" id="invite" aria-label="Invitation">
  <div class="scroll">
    <div class="scroll-roller top">${w()}</div>
    <div class="scroll-paper">
      <div class="scroll-inner">
        ${S(70)}
        <p class="sc-shloka">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</p>
        <p class="sc-dear" hidden>Dear <span class="guest-name"></span>,</p>
        <p class="sc-parents">${s(P)} &amp; ${s(F)}</p>
        <p class="sc-small">cordially request the honour of your presence<br>at the wedding celebration of their beloved son</p>
        <p class="sc-name">${s(A.fullName)}</p>
        <p class="sc-with">with</p>
        <p class="sc-name">${s(j.fullName)}</p>
        <p class="sc-small">daughter of</p>
        <p class="sc-parents">${s(I)} &amp; ${s(L)}</p>
        <div class="sc-rule"><span></span>✿<span></span></div>
        <p class="sc-date">${s(f.dateLong)}</p>
        <p class="sc-small">${s(f.events.wedding.venue)}, ${s(f.city)}</p>
        <p class="sc-tag">${s(f.meta.hashtag)}</p>
        <svg class="sc-lotus" viewBox="0 0 200 60" aria-hidden="true">${b(100,34,.6,21)}</svg>
      </div>
    </div>
    <div class="scroll-roller bottom">${w()}</div>
  </div>
</section>`,H=(t,n,r,i,a)=>`
  <figure class="couple-card">
    <div class="medallion">${e(a.src,a.art,t.fullName,{focus:a.focus,sizes:`200px`})}${ne(n)}</div>
    <figcaption>
      <span class="cc-role">The ${n===`g`?`Groom`:`Bride`}</span>
      <span class="cc-name">${s(t.firstName)} ${s(t.fullName.split(` `).slice(-1)[0])}</span>
      <span class="cc-parents">${n===`g`?`Son`:`Daughter`} of ${s(r)} &amp; ${s(i)}</span>
    </figcaption>
  </figure>`,oe=()=>`
<section class="iv-sec iv-blush iv-couple" id="couple" aria-labelledby="couple-title">
  ${C()}${C(!0)}
  <p class="script">Getting to know us</p>
  <h2 class="iv-title" id="couple-title">Meet The Couple</h2>
  <p class="iv-sub">Two hearts, one beautiful journey together.</p>
  <p class="iv-hashtag">${s(f.meta.hashtag)}</p>
  <div class="couple-grid">${H(A,`g`,P,F,u.groom)}${H(j,`b`,I,L,u.bride)}</div>
  <p class="couple-quote">“Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”</p>
</section>`,se=()=>{let e=new Date(f.weddingDate),t=e.toLocaleDateString(`en-IN`,{day:`2-digit`,timeZone:`Asia/Kolkata`}),n=e.toLocaleDateString(`en-IN`,{month:`long`,timeZone:`Asia/Kolkata`}),r=e.toLocaleDateString(`en-IN`,{year:`numeric`,timeZone:`Asia/Kolkata`}),i=e.toLocaleDateString(`en-IN`,{weekday:`long`,timeZone:`Asia/Kolkata`});return`
<section class="iv-sec iv-wine" id="date" aria-labelledby="date-title">
  <p class="script gold">A little surprise</p>
  <h2 class="iv-title light" id="date-title">Save The Date</h2>
  <p class="iv-sub light">Behind this seal lies the date our forever begins. Pull it down to discover our special day.</p>
  <div class="reveal-card">
    <div class="reveal-date" aria-live="polite">
      <p class="rd-week">${s(i)}</p>
      <div class="rd-row"><span class="rd-month">${s(n)}</span><span class="rd-day">${s(t)}</span><span class="rd-year">${s(r)}</span></div>
      <p class="rd-time">${s(f.events.wedding.time.split(`·`).pop().trim())}</p>
      <p class="rd-venue">${s(f.events.wedding.venue)}</p>
    </div>
    <div class="reveal-cover">
      <div class="rc-lines"></div>
      <button type="button" class="pull-seal" aria-label="Pull down to reveal the wedding date">
        <img src="/templates/royal-wedding/invite/seal-wine.webp" alt="" width="360" height="360" /><span>PULL</span>
      </button>
      <p class="rc-hint">Pull down to reveal <i aria-hidden="true">↓</i></p>
    </div>
  </div>
  <div class="iv-countdown" role="timer" aria-label="Countdown to the wedding">
    ${[`Days`,`Hours`,`Minutes`,`Seconds`].map(e=>`<div><b data-cd="${e.toLowerCase()}">00</b><span>${e}</span></div>`).join(``)}
  </div>
</section>`},ce=()=>`
<section class="iv-sec iv-blush iv-memories" id="memories" aria-labelledby="mem-title">
  <p class="script">Captured moments</p>
  <h2 class="iv-title" id="mem-title">Photo Memories</h2>
  <p class="iv-sub">Every smile, every laugh, every stolen glance — captured forever.</p>
  <div class="mem-stage">
    ${T(9)}
    <div class="polaroids" aria-live="polite">
      ${f.gallery.map((t,n)=>`<figure class="polaroid" data-i="${n}" style="--r:${[-4,3,-2,5,-3,2,-5,4,-1,3][n%10]}deg"><div class="pol-photo">${e(t.photo,t.art,t.caption,{sizes:`300px`})}</div><figcaption>${s(t.caption)}</figcaption></figure>`).join(``)}
    </div>
    ${T(9,`bottom`)}
  </div>
  <div class="mem-controls">
    <button type="button" class="iv-round mem-prev" aria-label="Previous photo">‹</button>
    <p class="mem-count"><b>01</b> / ${String(f.gallery.length).padStart(2,`0`)}</p>
    <button type="button" class="iv-round mem-next" aria-label="Next photo">›</button>
  </div>
</section>`,U=e=>{let t=new Date(e.start),n=new Date(t.getTime()+(e.hours||4)*36e5),r=e=>e.toISOString().replace(/[-:]/g,``).replace(/\.\d{3}/,``);return`https://calendar.google.com/calendar/render?${new URLSearchParams({action:`TEMPLATE`,text:`${e.name} · ${A.firstName} & ${j.firstName}`,dates:`${r(t)}/${r(n)}`,location:`${e.venue}, ${f.venue.address}`,details:`${e.text}\n\nDress code: ${e.dress}`})}`},W=`https://www.google.com/maps/dir/?api=1&destination=${f.venue.coords.lat},${f.venue.coords.lng}`,le=()=>`
<section class="iv-sec iv-blush iv-functions" id="events" aria-labelledby="ev-title">
  <p class="script">Join the celebrations</p>
  <h2 class="iv-title" id="ev-title">Wedding Functions</h2>
  <div class="book" data-page="0">
    <div class="book-cover" role="button" tabindex="0" aria-label="Open the wedding functions book">
      <div class="bc-frame">
        ${S(46,`#E7C77E`)}
        <p class="bc-title">Wedding Functions</p>
        <p class="bc-sub">We would love to see you at each one.</p>
        <ul class="bc-list">${R.map(e=>`<li><span>${s(e.name)}</span><span>${s(B(e.start))}</span></li>`).join(``)}</ul>
        <p class="bc-tap">Tap the cover to open</p>
      </div>
    </div>
    <div class="book-pages">
      ${R.map((t,n)=>`
      <article class="ev-page ${n?``:`is-on`}" data-i="${n}" aria-hidden="${n?`true`:`false`}">
        <div class="ev-art">${e(``,z[t.key]||`mandap`,t.name,{sizes:`400px`})}<span class="ev-no">${String(n+1).padStart(2,`0`)} / ${String(R.length).padStart(2,`0`)}</span></div>
        <div class="ev-body">
          <p class="ev-hindi">${s(t.hindi)}</p>
          <h3>${s(t.name)}</h3>
          <p class="ev-text">${s(t.text)}</p>
          <dl>
            <div><dt>Date</dt><dd>${s(t.date)}</dd></div>
            <div><dt>Time</dt><dd>${s(t.time)}</dd></div>
            <div><dt>Venue</dt><dd>${s(t.venue)}</dd></div>
            <div><dt>Dress</dt><dd>${s(t.dress)}</dd></div>
          </dl>
          <div class="ev-links"><a class="iv-btn ghost" target="_blank" rel="noopener" href="${W}">Get directions</a><a class="iv-btn ghost" target="_blank" rel="noopener" href="${U(t)}">Add to calendar</a></div>
        </div>
      </article>`).join(``)}
      <div class="ev-nav">
        <button type="button" class="iv-round ev-prev" aria-label="Previous function">‹</button>
        <button type="button" class="ev-close" aria-label="Close the book">Close</button>
        <button type="button" class="iv-round ev-next" aria-label="Next function">›</button>
      </div>
    </div>
  </div>
</section>`,ue=[[`+91`,`India`],[`+1`,`USA / Canada`],[`+44`,`UK`],[`+971`,`UAE`],[`+61`,`Australia`],[`+65`,`Singapore`],[`+966`,`Saudi Arabia`],[`+974`,`Qatar`],[`+49`,`Germany`],[`+977`,`Nepal`]],de=()=>`
<section class="iv-sec iv-wine iv-rsvp" id="rsvp" aria-labelledby="rsvp-title">
  <p class="script gold">Kindly respond</p>
  <h2 class="iv-title light" id="rsvp-title">Will You Be Joining Us?</h2>
  <p class="iv-sub light">${s(f.rsvp.deadline)}</p>
  <form class="rsvp-card" novalidate>
    <div class="rs-attend" role="radiogroup" aria-label="Will you attend?">
      <label><input type="radio" name="attending" value="yes" checked><span>With joy, we will be there</span></label>
      <label><input type="radio" name="attending" value="no"><span>With regret, we cannot</span></label>
    </div>
    <fieldset class="rs-events"><legend>Which celebration(s) will you join?</legend>
      <label class="rs-check"><input type="checkbox" value="all" class="rs-all" checked><span>All events</span></label>
      ${R.map(e=>`<label class="rs-check"><input type="checkbox" name="events" value="${s(e.name)}" checked><span>${s(e.name.replace(/^(Royal|The Royal) /,``))}</span></label>`).join(``)}
    </fieldset>
    <label class="rs-field"><span>Your name *</span><input name="name" autocomplete="name" placeholder="Full name" required></label>
    <div class="rs-field"><span id="rs-g">Number of guests *</span><div class="rs-stepper" role="group" aria-labelledby="rs-g"><button type="button" data-step="-1" aria-label="Fewer guests">−</button><output>1</output><button type="button" data-step="1" aria-label="More guests">+</button></div></div>
    <label class="rs-field"><span>Mobile number (optional)</span><span class="rs-phone"><select name="cc" aria-label="Country code">${ue.map(([e,t])=>`<option value="${e}">${e} ${t}</option>`).join(``)}</select><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="Enter mobile number"></span></label>
    <label class="rs-field"><span>A message for the couple (optional)</span><textarea name="message" rows="2" placeholder="Your blessings…"></textarea></label>
    <p class="rs-error" role="alert" hidden></p>
    <button class="iv-btn wine" type="submit">Send RSVP</button>
  </form>
  <div class="rsvp-done" hidden tabindex="-1">
    <div class="done-seal"><img src="/templates/royal-wedding/invite/seal-gold.webp" alt="" width="300" height="300"><span>✓</span></div>
    <h3>Thank you, <span class="done-name"></span>!</h3>
    <p class="done-msg"></p>
    <button type="button" class="iv-btn ghost light done-edit">Edit response</button>
  </div>
  <div class="map-card">
    <div class="map-frame" data-src="https://www.openstreetmap.org/export/embed.html?bbox=${f.venue.coords.lng-.03}%2C${f.venue.coords.lat-.018}%2C${f.venue.coords.lng+.03}%2C${f.venue.coords.lat+.018}&layer=mapnik&marker=${f.venue.coords.lat}%2C${f.venue.coords.lng}">
      <button type="button" class="map-load iv-btn ghost">Show the venue map</button>
    </div>
    <div class="map-foot"><p><b>${s(f.venue.name)}</b><br>${s(f.venue.address)}</p><a class="iv-btn wine" target="_blank" rel="noopener" href="${W}">Get directions</a></div>
  </div>
</section>`,fe=()=>`
<section class="iv-sec iv-blush iv-close" id="thanks" aria-label="Thank you">
  <p class="close-quote">“Two souls, one heart, one beautiful journey.”</p>
  <div class="close-seal"><img src="/templates/royal-wedding/invite/seal-wine.webp" alt="" width="360" height="360"><span>${s(A.firstName[0])} &amp; ${s(j.firstName[0])}</span></div>
  <p class="close-names">${s(A.firstName)} &amp; ${s(j.firstName)}</p>
  <div class="sc-rule"><span></span>✿<span></span></div>
  <p class="close-thanks">“Thank you for being part of our celebration”</p>
  <p class="close-meta">${s(B(f.weddingDate))}<br>${s(f.venue.name)}, ${s(f.city.split(`,`)[0])}</p>
  <div class="close-share">
    <a class="iv-btn wine share-wa" target="_blank" rel="noopener">Share on WhatsApp</a>
    <button type="button" class="iv-btn ghost share-copy">Copy link</button>
  </div>
  <form class="invite-maker"><label for="im-name">Send a personal invitation</label><span class="im-row"><input id="im-name" placeholder="Guest name, e.g. Sharma family" maxlength="60"><button class="iv-btn wine" type="submit">Create link</button></span><span class="im-out" hidden><input readonly class="im-link" aria-label="Personal link"><a class="iv-btn ghost im-wa" target="_blank" rel="noopener">WhatsApp</a></span></form>
  <p class="close-foot">${s(A.fullName)} &amp; ${s(j.fullName)}</p>
</section>`;D(`#iv-root`).innerHTML=[ie(),ae(),oe(),se(),ce(),le(),de(),fe()].join(``);var G=(new URLSearchParams(location.search).get(`guest`)||new URLSearchParams(location.search).get(`to`)||``).trim().slice(0,60);G&&(O(`.guest-name`).forEach(e=>e.textContent=G),D(`.env-dear`).hidden=!1,D(`.sc-dear`).hidden=!1,document.title=`${G}, you're invited · ${document.title}`);var K=e=>{let t=D(`.iv-toast`);t.textContent=e,t.classList.add(`on`),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove(`on`),2600)},q=new c(f.music),J=D(`.iv-music`);J.addEventListener(`click`,()=>q.toggle()),q.on(e=>{J.classList.toggle(`on`,e.playing),J.setAttribute(`aria-pressed`,e.playing),J.setAttribute(`aria-label`,e.playing?`Pause music`:`Play music`)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&q.playing?(q._r=1,q.pause()):!document.hidden&&q._r&&(q._r=0,q.play())});var Y=D(`.iv-loader-pct span`),X={v:0},Z=[`/templates/royal-wedding/invite/envelope.webp`,`/templates/royal-wedding/invite/flap.webp`,`/templates/royal-wedding/invite/seal-wine.webp`].map(e=>new Promise(t=>{let n=new Image;n.onload=n.onerror=t,n.src=e})),pe=0;Z.forEach(e=>e.then(()=>d.to(X,{v:++pe/(Z.length+1)*100,duration:.4,onUpdate:()=>Y.textContent=Math.round(X.v)}))),Promise.all([...Z,document.fonts?.ready,new Promise(e=>setTimeout(e,700))]).then(()=>{d.to(X,{v:100,duration:.4,onUpdate:()=>Y.textContent=Math.round(X.v)}),setTimeout(()=>{d.to(`.iv-loader`,{opacity:0,duration:.7,onComplete:()=>D(`.iv-loader`).remove()}),d.from(`.env-stage`,{scale:1.06,opacity:0,duration:1.4,ease:`power3.out`}),d.from([`.env-seal`,`.env-tap`,`.env-text > *`],{y:20,opacity:0,stagger:.12,duration:1,delay:.5,ease:`power3.out`}),location.hash&&location.hash!==`#top`&&$(!1,!0)},400)});var Q=!1;function $(e=!0,t=!1){if(Q)return;Q=!0,e&&q.play();let n=()=>{D(`.iv-envelope`).remove(),document.body.classList.remove(`is-sealed`),me(),location.hash&&document.querySelector(location.hash)?.scrollIntoView()};if(t||k)return n();d.timeline({onComplete:n}).to(`.env-tap`,{opacity:0,duration:.3}).to(`.env-seal`,{scale:1.12,duration:.25,ease:`power2.out`},0).to(`.env-seal`,{y:-40,scale:.6,rotation:25,opacity:0,duration:.6,ease:`power2.in`},.25).to(`.env-flap`,{rotationX:178,duration:1.1,ease:`power2.inOut`},.45).to(`.env-light`,{opacity:1,scale:1,duration:1,ease:`power2.out`},.8).to(`.env-text`,{opacity:0,y:30,duration:.6},.6).to(`.env-light`,{scale:9,duration:1.1,ease:`power2.in`},1.6).to(`.iv-envelope`,{opacity:0,duration:.6},2.3)}D(`.env-seal`).addEventListener(`click`,()=>$(!0));function me(){k||p(D(`.iv-petals`),{count:innerWidth<500?22:34,colors:[`#D9788A`,`#E9A3AE`,`#F4C9CE`,`#B9384F`,`#FFFFFF`]});let e=d.timeline();if(e.from(`.cover-media`,{scale:1.18,duration:3.2,ease:`power2.out`}).from(`.cover-copy > *`,{y:30,opacity:0,stagger:.18,duration:1.2,ease:`power3.out`},.4).from(`.cover-cue`,{opacity:0,duration:1},1.4),k&&e.progress(1),k)return t.refresh();d.to(`.cover-media`,{yPercent:18,ease:`none`,scrollTrigger:{trigger:`.iv-cover`,start:`top top`,end:`bottom top`,scrub:!0}}),d.to(`.cover-copy`,{yPercent:-40,opacity:0,ease:`none`,scrollTrigger:{trigger:`.iv-cover`,start:`top top`,end:`70% top`,scrub:!0}}),d.fromTo(`.scroll-paper`,{clipPath:`inset(0 0 100% 0)`},{clipPath:`inset(0 0 0% 0)`,ease:`none`,scrollTrigger:{trigger:`.scroll`,start:`top 75%`,end:`bottom 85%`,scrub:.8}}),d.fromTo(`.scroll-roller.bottom`,{y:()=>-D(`.scroll-paper`).offsetHeight},{y:0,ease:`none`,scrollTrigger:{trigger:`.scroll`,start:`top 75%`,end:`bottom 85%`,scrub:.8,invalidateOnRefresh:!0}}),d.from(`.scroll-inner > *`,{opacity:0,y:16,stagger:.08,duration:.8,scrollTrigger:{trigger:`.scroll`,start:`top 55%`}}),d.from(`.couple-card`,{y:60,opacity:0,scale:.9,stagger:.2,duration:1.2,ease:`back.out(1.4)`,scrollTrigger:{trigger:`.couple-grid`,start:`top 80%`}}),d.from(`.hanging-vine`,{yPercent:-60,opacity:0,duration:1.4,ease:`bounce.out`,scrollTrigger:{trigger:`.iv-couple`,start:`top 70%`}}),O(`.medallion-ring`).forEach(e=>d.to(e,{rotation:30,ease:`none`,scrollTrigger:{trigger:e,start:`top bottom`,end:`bottom top`,scrub:!0}})),O(`.iv-title`).forEach(e=>d.from([e.previousElementSibling,e],{y:26,opacity:0,stagger:.12,duration:1,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 85%`}})),d.from(`.book`,{rotationX:25,y:50,opacity:0,transformPerspective:1e3,duration:1.2,scrollTrigger:{trigger:`.book`,start:`top 85%`}}),d.from(`.rsvp-card, .map-card`,{y:50,opacity:0,stagger:.15,duration:1,scrollTrigger:{trigger:`.rsvp-card`,start:`top 85%`}}),d.from(`.close-seal`,{scale:2.4,opacity:0,rotation:-30,duration:1.1,ease:`back.out(1.5)`,scrollTrigger:{trigger:`.close-seal`,start:`top 85%`}}),t.refresh()}(function(){let e=D(`.reveal-card`),t=D(`.reveal-cover`),n=D(`.pull-seal`),r=null,i=0,a=!1,o=()=>e.offsetHeight*.93,s=()=>{a||(a=!0,d.to(t,{y:o(),duration:.9,ease:`power3.inOut`}),d.to(n,{opacity:0,scale:.6,duration:.5,delay:.5}),d.fromTo(`.reveal-date > *`,{y:20,opacity:0},{y:0,opacity:1,stagger:.1,duration:.8,delay:.4}),e.classList.add(`is-open`))};n.addEventListener(`pointerdown`,e=>{a||(r=e.clientY,n.setPointerCapture(e.pointerId))}),n.addEventListener(`pointermove`,e=>{r!==null&&(i=Math.max(0,Math.min(o(),e.clientY-r)),d.set(t,{y:i}))}),n.addEventListener(`pointerup`,()=>{r!==null&&(r=null,i>40||i<6?s():d.to(t,{y:0,duration:.5,ease:`back.out(2)`}),i=0)}),n.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&(e.preventDefault(),s())})})(),(function(){let e=new Date(f.weddingDate).getTime(),t=Object.fromEntries(O(`[data-cd]`).map(e=>[e.dataset.cd,e])),n=()=>{let n=Math.max(0,e-Date.now()),r={days:Math.floor(n/864e5),hours:Math.floor(n/36e5)%24,minutes:Math.floor(n/6e4)%60,seconds:Math.floor(n/1e3)%60};for(let e in r){let n=String(r[e]).padStart(2,`0`);t[e].textContent!==n&&(t[e].textContent=n)}};n(),setInterval(n,1e3)})(),(function(){let e=O(`.polaroid`),n=D(`.mem-count b`),r=e.length,i=0,a=(t=1)=>{e.forEach((e,t)=>{let n=(t-i+r)%r;e.style.zIndex=r-n,e.setAttribute(`aria-hidden`,n!==0),d.to(e,{x:n===0?0:n*6,y:n*6,rotation:0,scale:1-Math.min(n,3)*.03,opacity:n>3?0:1,duration:.6,ease:`power3.out`})}),n.textContent=String(i+1).padStart(2,`0`)},o=t=>{let n=e[i];t>0?d.to(n,{x:420,rotation:18,opacity:0,duration:.45,ease:`power2.in`,onComplete:()=>{i=(i+1)%r,a()}}):(i=(i-1+r)%r,d.set(e[i],{x:-420,rotation:-18,opacity:0}),a())};a(),D(`.mem-next`).addEventListener(`click`,()=>o(1)),D(`.mem-prev`).addEventListener(`click`,()=>o(-1));let s=null,c=D(`.polaroids`);c.addEventListener(`pointerdown`,e=>s=e.clientX),c.addEventListener(`pointerup`,e=>{if(s===null)return;let t=e.clientX-s;s=null,o(Math.abs(t)>40?t<0?1:-1:1)});let l=null;t.create({trigger:`.iv-memories`,start:`top 60%`,end:`bottom 40%`,onToggle:e=>{clearInterval(l),e.isActive&&!k&&(l=setInterval(()=>o(1),3800))}}),c.addEventListener(`pointerenter`,()=>clearInterval(l))})(),(function(){let e=D(`.book`),n=O(`.ev-page`),r=n.length,i=0,a=()=>{e.classList.add(`is-open`),setTimeout(()=>t.refresh(),900),D(`.ev-next`).focus({preventScroll:!0})},o=()=>{e.classList.remove(`is-open`),setTimeout(()=>t.refresh(),900)},s=(e,t)=>{let a=n[i];i=(e+r)%r;let o=n[i];a.classList.remove(`is-on`),a.setAttribute(`aria-hidden`,`true`),o.classList.add(`is-on`),o.setAttribute(`aria-hidden`,`false`),d.fromTo(o,{rotationY:t>0?70:-70,opacity:0,transformOrigin:t>0?`left center`:`right center`,transformPerspective:1200},{rotationY:0,opacity:1,duration:.7,ease:`power3.out`})},c=D(`.book-cover`);c.addEventListener(`click`,a),c.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),a())}),D(`.ev-next`).addEventListener(`click`,()=>s(i+1,1)),D(`.ev-prev`).addEventListener(`click`,()=>s(i-1,-1)),D(`.ev-close`).addEventListener(`click`,o);let l=null,u=D(`.book-pages`);u.addEventListener(`pointerdown`,e=>{e.target.closest(`a,button`)||(l=e.clientX)}),u.addEventListener(`pointerup`,e=>{if(l===null)return;let t=e.clientX-l;l=null,Math.abs(t)>50&&s(i+(t<0?1:-1),t<0?1:-1)})})(),(function(){let e=D(`.rsvp-card`),n=D(`.rs-all`,e),r=O(`input[name=events]`,e),i=D(`output`,e),a=D(`.rs-error`,e),o=D(`.rsvp-done`),c=1;G&&!e.name.value&&(e.name.value=G),n.addEventListener(`change`,()=>r.forEach(e=>e.checked=n.checked)),r.forEach(e=>e.addEventListener(`change`,()=>n.checked=r.every(e=>e.checked))),O(`[data-step]`,e).forEach(e=>e.addEventListener(`click`,()=>{c=Math.max(1,Math.min(10,c+ +e.dataset.step)),i.textContent=c})),O(`input[name=attending]`,e).forEach(t=>t.addEventListener(`change`,()=>{let t=e.attending.value===`yes`;O(`.rs-events, .rs-stepper`,e).forEach(e=>{e.style.opacity=t?1:.45,e.inert=!t})})),e.addEventListener(`submit`,async n=>{n.preventDefault(),a.hidden=!0;let i=e.name.value.trim(),s=e.attending.value===`yes`,l=r.filter(e=>e.checked).map(e=>e.value);if(i.length<2){a.textContent=`Please enter your name.`,a.hidden=!1,e.name.focus();return}if(s&&!l.length){a.textContent=`Please choose at least one celebration.`,a.hidden=!1;return}let u={name:i,phone:e.phone.value.trim()?`${e.cc.value} ${e.phone.value.trim()}`:``,attending:s?`yes`:`no`,guests:s?c:0,events:s?l:[],diet:[],message:e.message.value.trim(),invitedAs:G,submittedAt:new Date().toISOString()},p=e.querySelector(`[type=submit]`);p.disabled=!0,p.textContent=`Sending…`;let m=!1;try{m=(await fetch(f.rsvp.endpoint||`/api/rsvp`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(u)})).ok}catch{}try{localStorage.setItem(`rsvp`,JSON.stringify(u))}catch{}p.disabled=!1,p.textContent=`Send RSVP`,D(`.done-name`,o).textContent=i.split(` `)[0],D(`.done-msg`,o).textContent=(s?`We can't wait to celebrate with you${c>1?` and your ${c-1} guest${c>2?`s`:``}`:``}!`:`You will be missed — thank you for your blessings.`)+(m?``:` (Saved on this device — we'll receive it once the site is online.)`),e.hidden=!0,o.hidden=!1,o.focus({preventScroll:!0}),d.from(`.done-seal`,{scale:2.5,rotation:-40,opacity:0,duration:.9,ease:`back.out(1.6)`}),t.refresh()}),D(`.done-edit`).addEventListener(`click`,()=>{o.hidden=!0,e.hidden=!1,t.refresh()});let l=D(`.map-frame`);D(`.map-load`,l).addEventListener(`click`,()=>{l.insertAdjacentHTML(`beforeend`,`<iframe src="${l.dataset.src}" title="Map of ${s(f.venue.name)}" loading="lazy"></iframe>`),D(`.map-load`,l).remove()})})(),(function(){let e=location.origin+location.pathname,t=`${G?`Dear ${G}, you`:`You`} are invited to the wedding of ${A.firstName} & ${j.firstName} — ${B(f.weddingDate)}, ${f.city.split(`,`)[0]} ✨`;D(`.share-wa`).href=`https://wa.me/?text=${encodeURIComponent(`${t}\n${location.href}`)}`,D(`.share-copy`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(location.href),K(`Link copied`)}catch{K(location.href)}});let n=D(`.invite-maker`),r=D(`.im-out`,n),i=D(`.im-link`,n);n.addEventListener(`submit`,t=>{t.preventDefault();let a=D(`#im-name`).value.trim();if(!a)return D(`#im-name`).focus();i.value=`${e}?guest=${encodeURIComponent(a)}`,D(`.im-wa`,n).href=`https://wa.me/?text=${encodeURIComponent(`Dear ${a}, you are invited to the wedding of ${A.firstName} & ${j.firstName} ✨\n${i.value}`)}`,r.hidden=!1,i.select()})})(),document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#"]`);if(!t)return;let n=document.querySelector(t.getAttribute(`href`));n&&(e.preventDefault(),n.scrollIntoView({behavior:k?`auto`:`smooth`}))});