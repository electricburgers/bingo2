"use strict";
/* App state + persistence */
/* ---------- Default state ---------- */
function defaultState(){
  return {
    pattern:'any_line',
    freeSpace:true,
    patternDim:true,
    called:[],
    callTimes:[],
    callPatterns:[], // play-style name active at the moment each ball was called
    calloutIdx:{}, // { ballNumber: variantIndex } — the banter line currently showing for each number
    calloutSeen:{}, // { ballNumber: [lines already shown this round] } — the shuffle bag behind the random banter
    winners:[],
    settings:{
      theme:'dark',
      letters:{...THEMES.dark.letters},
      vars:{}, fontScale:100, boardScale:0.75,
      ballSize:'medium', ballFontSize:'medium', // called-ball circle size and its letter/number size
      callouts:true,
      limitDraw:true,
      autoInterval:10,
      patCollapsed:false,
      packs:{classic:true,jersey:true,nerd:true,sports:true}, // which banter packs are on
    },
    customPatterns:[],
    customThemes:[],
    editorCells:[],
    session:{id:Date.now(), started:new Date().toISOString(), games:1},
    history:[], // archived games this "night"
  };
}

let S = load() || defaultState();

/* Storage can be hand-edited or corrupted: keep only a plausible shape, and fall back to defaults per field. */
function load(){
  try{
    const r=localStorage.getItem(STORAGE_KEY); if(!r) return null;
    const o=JSON.parse(r);
    if(!o || typeof o!=='object' || Array.isArray(o)) return null;
    const d=defaultState();
    for(const k of Object.keys(d)){
      const want=d[k];
      const ok = Array.isArray(want) ? Array.isArray(o[k])
        : (want && typeof want==='object') ? (o[k] && typeof o[k]==='object' && !Array.isArray(o[k]))
        : typeof o[k]===typeof want;
      if(!ok) o[k]=want;
    }
    o.called=o.called.filter((n,i,a)=>Number.isInteger(n) && n>=1 && n<=TOTAL && a.indexOf(n)===i);
    o.settings={...d.settings,...o.settings};
    o.settings.letters={...d.settings.letters,...(o.settings.letters&&typeof o.settings.letters==='object'?o.settings.letters:{})};
    return o;
  }catch(e){return null;}
}
let _saveTimer=null;
function flushSave(){
  if(_saveTimer){ clearTimeout(_saveTimer); _saveTimer=null; }
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); }catch(e){}
}
function save(){
  invalidateEligible(); // every state mutation saves, so this keeps the eligible-ball memo honest
  invalidatePatternCache();
  // Debounce rapid successive writes (e.g. multiple state changes in one tick)
  // into a single localStorage write to reduce main-thread/JSON-stringify overhead.
  if(_saveTimer) clearTimeout(_saveTimer);
  _saveTimer=setTimeout(flushSave, 120);
}
addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') flushSave(); });
addEventListener('pagehide', flushSave);
