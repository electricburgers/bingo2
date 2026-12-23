"use strict";
/* Time formatting. Intl formatters are expensive to construct, and the call log
   formats one timestamp per row on every render — build it once and reuse. */
const _timeFmt = new Intl.DateTimeFormat([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
/* A timestamp from a file or storage can be any string — an invalid one must never throw (Intl.format does). */
function isValidISO(t){ return typeof t==='string' && Number.isFinite(Date.parse(t)); }
function isoOrNow(t){ return isValidISO(t) ? t : new Date().toISOString(); }
function fmtTime(iso){ const d=new Date(iso); return Number.isFinite(d.getTime()) ? _timeFmt.format(d) : ''; }
function stamp(){const d=new Date();const p=x=>String(x).padStart(2,'0');return `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;}
