/* Art-directed visuals (CSS/SVG only): 3d, web, deck compositions + portrait */
window.Art=(function(){
  function rng(s){let a=s*9301+49297;return()=>{a=(a*9301+49297)%233280;return a/233280}}
  function svg(kind,seed,p){
    const r=rng(seed+1),id='g'+kind+seed+Math.floor(r()*1e4);
    const W=400,H=300;
    let o=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient>
<radialGradient id="${id}s" cx=".32" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="${p.a2}"/><stop offset="1" stop-color="${p.a1}"/></radialGradient>
<linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a2}"/><stop offset="1" stop-color="${p.a1}"/></linearGradient>
<filter id="${id}f"><feGaussianBlur stdDeviation="18"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#${id}b)"/>`;
    o+=`<circle cx="${80+r()*240}" cy="${60+r()*180}" r="90" fill="${p.a3}" opacity=".35" filter="url(#${id}f)"/>`;
    if(kind==='3d'){
      const v=seed%3;
      if(v===0){const cx=200,cy=150;o+=`<ellipse cx="${cx}" cy="262" rx="95" ry="14" fill="#000" opacity=".25" filter="url(#${id}f)"/><circle cx="${cx}" cy="${cy}" r="88" fill="url(#${id}s)"/><ellipse cx="${cx}" cy="${cy}" rx="140" ry="28" fill="none" stroke="${p.a3}" stroke-width="9" transform="rotate(-18 ${cx} ${cy})" opacity=".9"/>`}
      else if(v===1){o+=`<g transform="translate(200 150)"><polygon points="0,-90 78,-45 0,0 -78,-45" fill="${p.a2}"/><polygon points="-78,-45 0,0 0,90 -78,45" fill="${p.a1}"/><polygon points="78,-45 0,0 0,90 78,45" fill="${p.a3}"/><polygon points="0,-90 78,-45 0,0 -78,-45" fill="#fff" opacity=".25"/></g><circle cx="320" cy="70" r="26" fill="url(#${id}s)"/><circle cx="76" cy="226" r="18" fill="url(#${id}s)"/>`}
      else{o+=`<ellipse cx="200" cy="150" rx="120" ry="46" fill="none" stroke="url(#${id}a)" stroke-width="26" transform="rotate(-24 200 150)"/><ellipse cx="200" cy="150" rx="70" ry="26" fill="none" stroke="${p.a3}" stroke-width="12" transform="rotate(34 200 150)" opacity=".9"/><circle cx="200" cy="150" r="30" fill="url(#${id}s)"/>`}
    }else if(kind==='web'){
      o+=`<g transform="translate(40 46)"><rect width="320" height="210" rx="14" fill="#0b0b0f" opacity=".82" stroke="#fff" stroke-opacity=".25"/><circle cx="16" cy="16" r="4" fill="#ff5f57"/><circle cx="30" cy="16" r="4" fill="#febc2e"/><circle cx="44" cy="16" r="4" fill="#28c840"/><rect x="62" y="9" width="150" height="14" rx="7" fill="#fff" opacity=".12"/>
<rect x="16" y="40" width="190" height="${60+Math.floor(r()*30)}" rx="8" fill="url(#${id}a)"/><rect x="216" y="40" width="88" height="40" rx="8" fill="#fff" opacity=".12"/><rect x="216" y="88" width="88" height="40" rx="8" fill="#fff" opacity=".08"/>
<rect x="16" y="150" width="90" height="46" rx="8" fill="#fff" opacity=".1"/><rect x="116" y="150" width="90" height="46" rx="8" fill="#fff" opacity=".1"/><rect x="216" y="150" width="88" height="46" rx="8" fill="${p.a3}" opacity=".85"/></g>`
    }else{
      o+=`<g transform="translate(200 150)"><rect x="-150" y="-86" width="220" height="124" rx="10" fill="#fff" opacity=".16" transform="rotate(-8)"/><rect x="-120" y="-70" width="240" height="136" rx="12" fill="url(#${id}a)" transform="rotate(-2)"/><rect x="-96" y="-44" width="130" height="14" rx="7" fill="#fff"/><rect x="-96" y="-20" width="90" height="8" rx="4" fill="#fff" opacity=".7"/><rect x="-96" y="-6" width="110" height="8" rx="4" fill="#fff" opacity=".5"/><circle cx="72" cy="28" r="26" fill="#fff" opacity=".9"/><rect x="-90" y="34" width="${50+Math.floor(r()*50)}" height="16" rx="8" fill="${p.a3}"/></g>`
    }
    return o+'</svg>';
  }
  function portrait(p){
    return `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="portrait"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eab994"/><stop offset="1" stop-color="#a8704f"/></linearGradient><linearGradient id="sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sweater||'#f4f1ea'}"/><stop offset="1" stop-color="${p.sweater2||'#cfc8bb'}"/></linearGradient></defs>
<path d="M18 380c0-84 52-124 132-124s132 40 132 124z" fill="url(#sw)"/><path d="M110 252c10 22 30 30 40 30s30-8 40-30l-14-6c-6 14-18 20-26 20s-20-6-26-20z" fill="#000" opacity=".08"/>
<rect x="116" y="204" width="68" height="62" rx="28" fill="url(#sk)"/><ellipse cx="150" cy="138" rx="66" ry="82" fill="url(#sk)"/>
<path d="M82 120c-12-62 34-96 70-92 46 2 80 38 70 94-20-34-48-46-72-46s-52 14-68 44z" fill="#2b1810"/>
<g fill="#2b1810"><circle cx="94" cy="60" r="16"/><circle cx="120" cy="42" r="18"/><circle cx="152" cy="36" r="18"/><circle cx="184" cy="42" r="18"/><circle cx="208" cy="62" r="16"/><circle cx="78" cy="90" r="13"/><circle cx="224" cy="92" r="13"/></g>
<rect x="76" y="124" width="148" height="38" rx="19" fill="${p.goggle||'#f7f5ef'}"/><rect x="85" y="130" width="130" height="26" rx="13" fill="#161616"/><rect x="92" y="134" width="40" height="5" rx="2.5" fill="#fff" opacity=".35"/>
<path d="M126 190q24 14 48 0" stroke="#7a4a33" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
  }
  return {svg,portrait};
})();
