/* Large illustrations: hanging clothes, bags, flags, suitcase, camera, dancer, scrapbook bits. Colours come from --c set per item in content.js */
(()=>{
const S='stroke="#8a2650" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"',M=`fill="var(--c)" ${S}`,W=`fill="#fff" ${S}`,N=`fill="none" ${S}`,p=(d,f)=>`<path d="${d}" ${f||M}/>`,o=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" ${f||W}/>`,T=s=>`<g transform="translate(0 15)">${s}</g>`;
const H=`<path d="M50 22c-3-8 6-12 8-5 1 5-7 5-8 10" ${N}/><path d="M50 26L10 44h80z" ${N}/>`;
const dress=x=>H+p('M38 46l-4 24 6 4-24 50h68L60 74l6-4-4-24-12 8z')+p('M38 70h24',N)+(x||'');
const A={
'\u{1F9E5}':H+p('M28 46l22 8 22-8 14 12-6 22-8-4v46H28V76l-8 4-6-22z')+p('M50 54L38 76l12 10 12-10z',W)+o(50,98,2.5)+o(50,110,2.5),
'\u{1F45A}':H+p('M30 46L14 58l8 18 10-6v50h36V70l10 6 8-18-16-12c-4 6-10 8-18 8s-14-2-18-8z'),
'\u{1FA70}':dress(),
'\u{1F9F3}':H+p('M26 46l24 8 24-8 14 12-6 22-6-3v46H26V77l-6 3-6-22z')+p('M26 92h48v8H26z',W)+p('M50 54L40 66l10 24 10-24z',W),
'\u{1F4F7}':H+p('M32 44C20 74 22 94 34 104',N)+p('M68 44c12 30 10 50-2 60',N)+p('M22 102h56v24H22z')+p('M36 102l3-7h22l3 7',W)+o(50,114,8)+o(50,114,3,'fill="var(--c)"'),
'\u{1F338}':dress([[50,58],[58,64],[54,72],[46,72],[42,64]].map(q=>o(q[0],q[1],5)).join('')+o(50,66,3,'fill="var(--c)"')),
'\u{1F6CD}':T(p('M14 36h72l-6 58H20z')+p('M34 36v-6a16 16 0 0132 0v6',N)+o(50,54,4)),
'\u{1FA9E}':T(`<ellipse cx="50" cy="38" rx="28" ry="32" ${W}/><ellipse cx="50" cy="38" rx="21" ry="25" ${M}/>`+p('M45 70h10v24a5 5 0 01-10 0z',W)+p('M38 28c-4 4-5 8-5 12',N)),
'\u{1F337}':T(p('M28 44h44v46H28z')+p('M42 32h16v12H42z',W)+p('M36 10h28v22H36z',W)+p('M36 58h28v20H36z',W)),
'\u{1F58C}':T(p('M72 6l14 14-40 46-16-16z',W)+p('M28 52l20 18c0 16-16 24-34 18 10-8 4-20 14-36z')),
'\u{1F484}':T(p('M32 46h36v46H32z')+p('M38 12h24l6 34H32z',W)+p('M42 64h16',N)),
'\u{1F460}':T(p('M10 28c5-4 12-2 14 5 3 11 13 19 30 24 16 4 32 3 38 11-5 7-22 5-40 0C32 63 12 52 8 38c-1-4 0-8 2-10z')+p('M10 42l-4 44h8l8-34z',W))};
window.art=e=>{e=String(e).replace(/\uFE0F/g,'');return A[e]?`<svg class="art-svg" viewBox="0 0 100 130" aria-hidden="true">${A[e]}</svg>`:null};
/* Georgian-dance-inspired silhouette: wide sleeves, veil, bell skirt */
window.DANCER=`<svg viewBox="0 0 300 330" aria-hidden="true"><g fill="#1b0a12"><circle cx="150" cy="44" r="16"/><path d="M136 34l14-20 14 20z"/><path d="M166 40c16 24 18 54 4 84l-24-18z"/><path d="M136 62h28l8 50h-44z"/><path d="M138 66L42 54 6 122l66-32 66-10z"/><path d="M162 66l96-12 36 68-66-32-66-10z"/><path d="M128 108h44c8 40 22 100 40 190H88c18-90 32-150 40-190z"/></g><path d="M88 298h124l8 18H80z" fill="#5a1531"/></svg>`;
const f=(bg,i)=>`<span class="flag" style="background:${bg}">${i||''}</span>`,v=s=>`<svg viewBox="0 0 72 48">${s}</svg>`;
window.FLAG={'Turkey':f('#e30a17',v('<circle cx="28" cy="24" r="12" fill="#fff"/><circle cx="32" cy="24" r="9.6" fill="#e30a17"/><circle cx="46" cy="24" r="4" fill="#fff"/>')),
'Poland':f('linear-gradient(#fff 50%,#dc143c 50%)'),
'North Macedonia':f('radial-gradient(circle,#f8e92e 0 15%,#d20000 16% 21%,#0000 22%),repeating-conic-gradient(#f8e92e 0 8deg,#d20000 8deg 45deg)'),
'Bulgaria':f('linear-gradient(#fff 33.3%,#00966e 33.3% 66.6%,#d62612 66.6%)'),
'Romania':f('linear-gradient(90deg,#002b7f 33.3%,#fcd116 33.3% 66.6%,#ce1126 66.6%)'),
'Greece':f('repeating-linear-gradient(#0d5eaf 0 11.11%,#fff 11.11% 22.22%)',v('<rect width="27" height="26.7" fill="#0d5eaf"/><path d="M13.5 0v26.7M0 13.3h27" stroke="#fff" stroke-width="5.3"/>')),
'Ukraine':f('linear-gradient(#0057b7 50%,#ffd700 50%)'),
'Azerbaijan':f('linear-gradient(#00b5e2 33.3%,#ef3340 33.3% 66.6%,#509e2f 66.6%)',v('<circle cx="34" cy="24" r="6" fill="#fff"/><circle cx="36" cy="24" r="5" fill="#ef3340"/><circle cx="42" cy="24" r="2" fill="#fff"/>')),
'Armenia':f('linear-gradient(#d90012 33.3%,#0033a0 33.3% 66.6%,#f2a800 66.6%)')};
window.SUITCASE=`<svg viewBox="0 0 240 190" aria-hidden="true"><g stroke="#8a2650" stroke-width="3" stroke-linejoin="round"><rect x="20" y="96" width="200" height="78" rx="14" fill="#f4b6c9"/><path d="M70 96v78M170 96v78" fill="none"/><g class="lidg"><path d="M92 52v-14h56v14" fill="none" stroke-width="6"/><rect x="20" y="50" width="200" height="50" rx="14" fill="#e8a5b8"/><path d="M70 50v50M170 50v50" fill="none"/><rect x="108" y="86" width="24" height="16" rx="4" fill="#fff"/></g><circle cx="45" cy="178" r="7" fill="#fff"/><circle cx="195" cy="178" r="7" fill="#fff"/></g></svg>`;
window.CAMERA=`<svg viewBox="0 0 400 290" aria-hidden="true"><g stroke="#8a2650" stroke-width="3.5" stroke-linejoin="round"><path d="M40 100C20 50 70 20 110 56M360 100c20-50-30-80-70-44" fill="none" stroke-width="6"/><rect x="26" y="72" width="348" height="190" rx="26" fill="#f4b6c9"/><path d="M26 160h348v76a26 26 0 01-26 26H52a26 26 0 01-26-26z" fill="#e8a5b8"/><rect x="26" y="48" width="348" height="62" rx="18" fill="#fff"/><rect x="56" y="60" width="74" height="36" rx="6" fill="#e5d4f5"/><rect x="290" y="58" width="62" height="38" rx="6" fill="#fde4ec"/><circle cx="321" cy="77" r="12" fill="#fff" class="fl" stroke="none"/><g class="sh"><rect x="150" y="34" width="34" height="18" rx="6" fill="#c95f86"/></g><circle cx="200" cy="178" r="80" fill="#3a1226"/><circle cx="200" cy="178" r="66" fill="#fff"/><circle cx="200" cy="178" r="56" fill="#2a0a18"/><circle cx="200" cy="178" r="60" fill="none" stroke-dasharray="4 6" stroke-width="2"/><circle cx="200" cy="178" r="38" fill="#8a2650"/><circle cx="200" cy="178" r="20" fill="#1b0a12"/></g><ellipse class="glint" cx="182" cy="160" rx="14" ry="7" fill="#fff" opacity=".7" transform="rotate(-35 182 160)"/><circle cx="224" cy="196" r="4" fill="#fff" opacity=".6"/></svg><span>Press the shutter</span>`;
window.SCRAP=`<div class="scrap" aria-hidden="true"><div class="passport"><b>PASSPORT</b><i></i></div><div class="bpass"><b>BOARDING PASS</b><small>9 COUNTRIES \u00B7 ONE CURIOUS MIND</small><u></u></div><div class="pcard"><small>Greetings from my world</small><i></i></div><div class="stamp">VISITED</div><div class="stamp s2">\u2605 EXPLORER \u2605</div></div>`;
})();
