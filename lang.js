// Gemeinsame Sprach-Hilfe für alle Seiten: Deutsch, Polnisch, Englisch
(function(){
  const SUP=['de','pl','en'];
  let l=null;
  try{const q=new URLSearchParams(location.search).get('lang');if(SUP.includes(q)){l=q;localStorage.setItem('lang',q)}}catch(e){}
  if(!l){try{l=localStorage.getItem('lang')}catch(e){}}
  if(!SUP.includes(l)){const n=(navigator.language||'en').slice(0,2).toLowerCase();l=SUP.includes(n)?n:'en'}
  const LOC={de:'de-DE',pl:'pl-PL',en:'en-GB'}[l];
  window.LANG=l;
  document.documentElement.lang=l;
  // Text aus {de,pl,en} holen; einfache Strings bleiben wie sie sind
  window.tr=o=>o==null?'':typeof o==='string'?o:(o[l]??o.de??'');
  // Zahl im Format der Sprache (Komma oder Punkt)
  window.nf=(x,d=1)=>Number(x).toLocaleString(LOC,{maximumFractionDigits:d});
  // feste Texte mit data-t / data-tp (Platzhalter) / data-ta (aria-label) füllen
  window.applyT=D=>{
    document.querySelectorAll('[data-t]').forEach(el=>{const v=D[el.dataset.t];if(v!=null)el.innerHTML=tr(v)});
    document.querySelectorAll('[data-tp]').forEach(el=>{const v=D[el.dataset.tp];if(v!=null)el.placeholder=tr(v)});
    document.querySelectorAll('[data-ta]').forEach(el=>{const v=D[el.dataset.ta];if(v!=null)el.setAttribute('aria-label',tr(v))});
    if(D.pageTitle)document.title=tr(D.pageTitle);
  };
  // Zufallszahlen mit Startwert: gleiches Rätsel-Nr. = gleiches Rätsel für alle
  window.rng=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  // Sprachumschalter DE | PL | EN
  window.langSwitch=host=>{
    if(!host)return;
    host.innerHTML=SUP.map(c=>`<button type="button" data-l="${c}" aria-pressed="${c===l}">${c.toUpperCase()}</button>`).join('');
    host.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b||b.dataset.l===l)return;
      try{localStorage.setItem('lang',b.dataset.l)}catch(err){}
      const u=new URL(location.href);u.searchParams.set('lang',b.dataset.l);location.href=u.toString();
    });
  };
})();
