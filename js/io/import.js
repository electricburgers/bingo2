"use strict";
/* JSON import + validation */
/* ---------- Import validation ----------
   Loaded JSON comes from a file on disk, not a trusted source — never assume
   its shape. Reject anything that isn't a plausible bingo session before it
   touches app state (bad ball numbers, oversized arrays, wrong types). */
const MAX_IMPORT_ITEMS = 5000;
/* A real game has at most TOTAL balls and never repeats one — duplicates would push "balls left" negative. */
function isValidBallArray(a){
  return Array.isArray(a) && a.length<=TOTAL &&
    a.every(n=>Number.isInteger(n) && n>=1 && n<=TOTAL) && new Set(a).size===a.length;
}
const cleanStr = (s,fallback)=> typeof s==='string' ? s.slice(0,120) : fallback;
function sanitizeWinners(arr){
  if(!Array.isArray(arr)) return [];
  return arr.slice(0,MAX_IMPORT_ITEMS)
    .filter(w=>w && typeof w==='object')
    .map(w=>({
      name: cleanStr(w.name,''),
      pattern: cleanStr(w.pattern,'Unknown'),
      ts: isoOrNow(w.ts),
      callCount: Number.isInteger(w.callCount) && w.callCount>=0 && w.callCount<=TOTAL ? w.callCount : 0,
      lastBall: Number.isInteger(w.lastBall) && w.lastBall>=1 && w.lastBall<=TOTAL ? w.lastBall : null,
    }));
}
function sanitizeTimes(arr,len){
  if(!Array.isArray(arr)) return [];
  return arr.slice(0,len).map(isoOrNow);
}
function sanitizeStrings(arr,len,fallback){
  if(!Array.isArray(arr)) return [];
  return arr.slice(0,len).map(s=>cleanStr(s,fallback));
}
function sanitizeHistory(arr){
  if(!Array.isArray(arr)) return [];
  return arr.slice(0,MAX_IMPORT_ITEMS)
    .filter(h=>h && typeof h==='object' && isValidBallArray(h.order))
    .map(h=>{
      const winnerRecs=sanitizeWinners(h.winnerRecs); // once, not twice
      return {
        ended: isoOrNow(h.ended),
        calls: h.order.length,
        winners: winnerRecs.length,
        pattern: cleanStr(h.pattern,'Unknown'),
        order: h.order.slice(),
        times: sanitizeTimes(h.times, h.order.length),
        patterns: sanitizeStrings(h.patterns, h.order.length, cleanStr(h.pattern,'Unknown')),
        winnerRecs,
      };
    });
}
function loadJSON(file){
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const data=JSON.parse(reader.result);
      const cur=(data&&data.current)||data;
      if(!cur||!isValidBallArray(cur.calledOrder)){ toast('Not a recognized bingo file.'); return; }
      confirmModal('Load this file?','This replaces the current board and call log with the saved data. Winners load too.',()=>{
        S.called=cur.calledOrder.slice();
        S.callTimes=sanitizeTimes(cur.callTimes, S.called.length);
        S.callPatterns=sanitizeStrings(cur.callPatterns, S.called.length, currentPatternDef().name);
        S.winners=sanitizeWinners(cur.winners);
        if(data.games){ S.history=sanitizeHistory(data.games); }
        save(); fullRender(); toast('Session loaded.');
      });
    }catch(e){ toast('Could not read that file.'); }
  };
  reader.readAsText(file);
}
