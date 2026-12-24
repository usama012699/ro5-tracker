(function(){
'use strict';
const $=s=>document.querySelector(s);
const ls={get(k,d){try{return localStorage.getItem('ro5.'+k)??d}catch(e){return d}},set(k,v){try{localStorage.setItem('ro5.'+k,v)}catch(e){}},del(k){try{localStorage.removeItem('ro5.'+k)}catch(e){}}};
const CFG=window.RO5_CONFIG||{},FB=window.RO5_FB,LIVE=!!(CFG.firebase&&CFG.firebase.apiKey&&CFG.firebase.projectId);
const lang='en';   // every label also has Arabic text, T(english, arabic), if it is ever wanted back
const T=(en,ar)=>lang==='ar'?ar:en;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
// Icons: Lucide, ISC licence, lucide.dev
const IC={'layout-dashboard':'<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
'pencil-ruler':'<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" /> <path d="m8 6 2-2" /> <path d="m18 16 2-2" /> <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
'hard-hat':'<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" /> <path d="M14 6a6 6 0 0 1 6 6v3" /> <path d="M4 15v-3a6 6 0 0 1 6-6" /> <rect x="2" y="15" width="20" height="4" rx="1" />',
'calendar-days':'<path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" /> <path d="M8 13h.01" /> <path d="M12 13h.01" /> <path d="M16 13h.01" /> <path d="M8 17h.01" /> <path d="M12 17h.01" /> <path d="M16 17h.01" />',
'calendar':'<path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" />',
'folder-input':'<path d="M2 13h8" /> <path d="M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" /> <path d="m7 16 3-3-3-3" />',
'folder-kanban':'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2" /> <path d="M8 10v4" /> <path d="M12 10v2" /> <path d="M16 10v6" />',
'folder-plus':'<path d="M12 10v6" /> <path d="M9 13h6" /> <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />',
'clock':'<circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" />',
'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />',
'user':'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />',
'user-plus':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" />',
'activity':'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',
'wallet':'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
'settings':'<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />',
'search':'<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />',
'plus':'<path d="M5 12h14" /> <path d="M12 5v14" />',
'check':'<path d="M20 6 9 17l-5-5" />',
'chevron-left':'<path d="m15 18-6-6 6-6" />',
'chevron-right':'<path d="m9 18 6-6-6-6" />',
'log-in':'<path d="m10 17 5-5-5-5" /> <path d="M15 12H3" /> <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />',
'log-out':'<path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
'external-link':'<path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
'lock':'<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" />',
'languages':'<path d="m5 8 6 6" /> <path d="m4 14 6-6 2-3" /> <path d="M2 5h12" /> <path d="M7 2h1" /> <path d="m22 22-5-10-5 10" /> <path d="M14 18h6" />',
'x':'<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
'circle-alert':'<circle cx="12" cy="12" r="10" /> <line x1="12" x2="12" y1="8" y2="12" /> <line x1="12" x2="12.01" y1="16" y2="16" />',
'map-pin':'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
'list':'<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />',
'list-checks':'<path d="M13 5h8" /> <path d="M13 12h8" /> <path d="M13 19h8" /> <path d="m3 17 2 2 4-4" /> <path d="m3 7 2 2 4-4" />',
'columns-3':'<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M9 3v18" /> <path d="M15 3v18" />',
'arrow-down-left':'<path d="M17 7 7 17" /> <path d="M17 17H7V7" />',
'arrow-up-right':'<path d="M7 7h10v10" /> <path d="M7 17 17 7" />',
'file-text':'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
'image':'<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
'ruler':'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" /> <path d="m14.5 12.5 2-2" /> <path d="m11.5 9.5 2-2" /> <path d="m8.5 6.5 2-2" /> <path d="m17.5 15.5 2-2" />',
'scroll-text':'<path d="M15 12h-5" /> <path d="M15 8h-5" /> <path d="M19 17V5a2 2 0 0 0-2-2H4" /> <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />',
'bookmark':'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',
'pencil':'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
'menu':'<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const TRIAL=!!CFG.trial;
const COLS=['people','projects','tasks','logs','meetings','files','shifts'];
const S={};COLS.forEach(c=>S[c]=[]);S.money=[];   // money is kept apart: own account, own rules, never in the team backup

/* ---------- dates (local, YYYY-MM-DD) ---------- */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const shift=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const gap=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const fmt=(s,wk)=>s?new Intl.DateTimeFormat(lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'short',year:s.slice(0,4)===today().slice(0,4)?undefined:'numeric',weekday:wk?'long':undefined}).format(parse(s)):'';

/* ---------- vocabulary ---------- */
const ST={todo:()=>T('Not started','لم تبدأ'),doing:()=>T('In progress','جاري العمل'),review:()=>T('In review','مراجعة'),blocked:()=>T('Blocked','متوقفة'),done:()=>T('Done','تمت')};
const PST={open:()=>T('Open','مفتوح'),hold:()=>T('On hold','متوقف مؤقتًا'),closed:()=>T('Closed','مغلق')};
const DP={design:()=>T('Design','التصميم'),site:()=>T('Site','الموقع')};
const FT={drawings:()=>T('Drawings','رسومات'),survey:()=>T('Survey and measurements','رفع ومقاسات'),photos:()=>T('Photos','صور'),brief:()=>T('Brief and requirements','متطلبات العميل'),references:()=>T('References','مراجع'),papers:()=>T('Contracts and papers','عقود وأوراق'),other:()=>T('Other','أخرى')};
const FS={waiting:()=>T('Waiting for client','في انتظار العميل'),received:()=>T('Received','تم الاستلام')};

/* ---------- storage: Firestore when connected, this browser otherwise ---------- */
let auth,db,mauth,mdb,mstop=null,mopen=false,unsubs=[],loaded=new Set();
function initLive(){
  const a=FB.initializeApp(CFG.firebase);
  auth=FB.getAuth(a);
  db=FB.initializeFirestore(a,{localCache:FB.persistentLocalCache({tabManager:FB.persistentMultipleTabManager()})});
  const m=FB.initializeApp(CFG.firebase,'money');   // second sign-in, held in memory only
  mauth=FB.initializeAuth(m,{persistence:FB.inMemoryPersistence});
  mdb=FB.initializeFirestore(m,{localCache:FB.memoryLocalCache()});
  FB.onAuthStateChanged(mauth,u=>{if(mstop){mstop();mstop=null}S.money=[];mopen=false;merr='';
    if(u)mstop=FB.onSnapshot(FB.collection(mdb,'money'),q=>{S.money=q.docs.map(d=>({...d.data(),id:d.id}));mopen=true;render()},e=>{console.error(e);mopen=true;merr=e.code||'error';render()});render()});
}
function listen(){
  stop();
  COLS.forEach(c=>unsubs.push(FB.onSnapshot(FB.collection(db,c),q=>{
    S[c]=q.docs.map(d=>({...d.data(),id:d.id}));loaded.add(c);render();
  },e=>{console.error(e);loaded.add(c);dbError=e.code||'error';render()})));
}
let dbError='',merr='';
function stop(){if(mauth&&mauth.currentUser)FB.signOut(mauth);unsubs.forEach(f=>f());unsubs=[];loaded.clear();COLS.forEach(c=>S[c]=[]);dbError=''}
function loadLocal(){try{const d=JSON.parse(ls.get('data','{}'));[...COLS,'money'].forEach(c=>S[c]=Array.isArray(d[c])?d[c]:[])}catch(e){}COLS.forEach(c=>loaded.add(c))}
// ops: [col, id, object | null]   null deletes
function write(ops){
  ops.forEach(([c,id,o])=>{const i=S[c].findIndex(x=>x.id===id);
    if(!o){if(i>-1)S[c].splice(i,1)}else{const v={...(i>-1?S[c][i]:{}),...o,id};if(i>-1)S[c][i]=v;else S[c].push(v)}});
  if(LIVE){
    for(let k=0;k<ops.length;k+=400){const base=ops[0][0]==='money'?mdb:db,b=FB.writeBatch(base);
      ops.slice(k,k+400).forEach(([c,id,o])=>{const r=FB.doc(base,c,id);o?b.set(r,o,{merge:true}):b.delete(r)});
      b.commit().catch(e=>{console.error(e);toast(T('Not saved. The database refused the change.','لم يُحفظ. قاعدة البيانات رفضت التعديل.'))})}
  }else ls.set('data',JSON.stringify(S));
  render();
}

/* ---------- lookups ---------- */
const by=(c,id)=>S[c].find(x=>x.id===id);
const sortPeople=()=>[...S.people].sort((a,b)=>a.name.localeCompare(b.name));
const inDept=(p,d)=>p.dept===d||p.dept==='both';
const openT=t=>t.status!=='done';
const isLate=t=>openT(t)&&t.due&&t.due<today();
const active=t=>{const p=by('projects',t.projectId);return !p||(p.status||'open')==='open'};
const byDue=(a,b)=>(a.status==='done')-(b.status==='done')||(a.due||'9999').localeCompare(b.due||'9999')||(a.createdAt||0)-(b.createdAt||0);
const initials=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>[...w][0]||'').join('').toUpperCase();

/* ---------- pieces ---------- */
const TONE=['#03071E','#E85D04','#6A040F','#8A5A00','#3F4456','#A63F00'];
const tone=id=>TONE[[...String(id)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%TONE.length];
const av=(p,c='')=>`<span class="av ${c}" ${p?`style="background:${tone(p.id)}"`:''} title="${esc(p?p.name:T('Unassigned','بدون مسؤول'))}">${esc(p?initials(p.name):'?')}</span>`;
const avs=(ps,n=4)=>ps.length?`<span class="avs">${ps.slice(0,n).map(p=>av(p,'sm')).join('')}${ps.length>n?`<span class="av sm more">+${ps.length-n}</span>`:''}</span>`:'';
const tag=d=>`<span class="tag ${d}">${ic(d==='site'?'hard-hat':'pencil-ruler')}${DP[d]()}</span>`;
const pct=(d,t)=>t?Math.round(d/t*100):0;
const bar=(d,t)=>`<span class="pbar" role="img" aria-label="${T(`${d} of ${t} done`,`${d} من ${t} تمت`)}"><i style="width:${pct(d,t)}%"></i></span>`;
const tile=p=>`<img class="tile" src="${cover(p)}" alt="" loading="lazy">`;
function dueText(t){
  if(!t.due)return '';
  if(isLate(t)){const n=gap(t.due,today());return `<span class="due late">${ic('circle-alert')}${T(`${n} ${n===1?'day':'days'} late`,`متأخرة ${n} يوم`)}</span>`}
  if(openT(t)&&t.due===today())return `<span class="due now">${ic('calendar')}${T('Today','اليوم')}</span>`;
  return `<span class="due">${ic('calendar')}${fmt(t.due)}</span>`;
}
const tick=t=>`<button class="tick" data-act="tick" data-id="${t.id}" aria-pressed="${t.status==='done'}" aria-label="${T('Mark done','تمت')}: ${esc(t.title)}">${ic('check')}</button>`;
const stSel=t=>`<select class="st ${t.status}" data-chg="status" data-id="${t.id}" aria-label="${T('Status','الحالة')}: ${esc(t.title)}">${Object.keys(ST).map(k=>`<option value="${k}" ${k===t.status?'selected':''}>${ST[k]()}</option>`).join('')}</select>`;
const link=u=>/^https?:\/\//i.test(u||'')?u:'';
const place=m=>link(m.place)?`<a class="lnk" href="${esc(link(m.place))}" target="_blank" rel="noopener noreferrer">${ic('external-link')}${T('Join','دخول الاجتماع')}</a>`:m.place?`<span class="ico">${ic('map-pin')}<bdi>${esc(m.place)}</bdi></span>`:'';
const clock=t=>{if(!t)return T('No time set','بدون وقت');const[h,m]=t.split(':');return new Intl.DateTimeFormat(lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(2000,0,1,+h,+m))};
const byTime=(a,b)=>a.date.localeCompare(b.date)||(a.time||'').localeCompare(b.time||'');
const byFile=(a,b)=>(a.status==='received')-(b.status==='received')||(b.date||'').localeCompare(a.date||'');
const monthName=m=>new Intl.DateTimeFormat(lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{month:'long',year:'numeric'}).format(parse(m+'-01'));

const btn=(label,act,icon,cls='',data='')=>`<button class="btn ${cls}" data-act="${act}" ${data}>${icon?ic(icon):''}${label}</button>`;
let PT='';   // page title, shown in the top bar
const head=(title,sub,acts='')=>{PT=`<h1>${title}</h1>`;return sub||acts?`<div class="head"><p>${sub}</p><div class="acts">${acts}</div></div>`:''};
const crumb=(href,up,name)=>{PT=`<nav class="crumb"><a href="${href}">${up}</a>${ic('chevron-right','flip')}<b><bdi>${esc(name)}</bdi></b></nav>`;return ''};
/* project photo: the one they uploaded, or a studio photo */
const cover=p=>/^data:image\/jpeg;base64,[\w+/=]+$/.test(p.cover||'')?p.cover:`photo${[...String(p.id)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,3)%6+1}.jpg`;
const tabs=(key,cur,opts,label='')=>`<div class="seg" role="group" aria-label="${label}">${opts.map(([v,l,i])=>`<button data-act="set" data-key="${key}" data-val="${v}" aria-pressed="${v===cur}">${i?ic(i):''}${l}</button>`).join('')}</div>`;
const pick=(key,cur,opts,label)=>`<label class="pick"><span>${label}</span><select data-chg="u" data-key="${key}">${opts.map(([v,l])=>opt(v,l,cur)).join('')}</select></label>`;
const whoOpts=()=>[['',T('Everyone','الكل')],...sortPeople().map(p=>[p.id,esc(p.name)])];
const card=(title,body,o={})=>`<section class="card ${o.cls||''}">${title?`<header><h2>${title}${o.n!=null?`<small>${o.n}</small>`:''}</h2>${o.side||''}</header>`:''}${body}</section>`;
const quiet=t=>`<p class="quiet">${t}</p>`;
const empty=(icon,h,p,act,label,data='')=>`<div class="empty"><span class="hic">${ic(icon)}</span><h3>${h}</h3><p>${p}</p>${act?btn(label,act,'plus','pri',data):''}</div>`;
const kpi=(icon,label,val,sub,tn='')=>`<div class="kpi ${tn}"><span>${ic(icon)}${label}</span><b class="num">${val}</b>${sub?`<small>${sub}</small>`:''}</div>`;

/* a task as a line, as a table row and as a board card */
const tline=(t,o={})=>{const p=by('projects',t.projectId),w=by('people',t.personId);return `<div class="tl ${t.status==='done'?'isdone':''}" data-open="${t.id}">${tick(t)}<div class="tx"><button class="tname" data-act="task" data-id="${t.id}"><bdi>${esc(t.title)}</bdi></button>${p&&!o.noProject?`<div class="sub"><bdi>${esc(p.name)}</bdi></div>`:t.note&&o.noProject?`<div class="sub"><bdi>${esc(t.note)}</bdi></div>`:''}</div>${o.noDept?'':tag(t.dept)}${dueText(t)}${stSel(t)}${o.noPerson?'':av(w,'sm')}</div>`};
const tcard=(t,o={})=>{const p=by('projects',t.projectId),w=by('people',t.personId);return `<article class="tc ${t.status==='done'?'isdone':''}" draggable="true" data-drag="${t.id}" data-open="${t.id}">${p&&!o.noProject?`<span class="pj"><i style="background:${tone(p.id)}"></i><bdi>${esc(p.name)}</bdi></span>`:''}<button class="tname" data-act="task" data-id="${t.id}"><bdi>${esc(t.title)}</bdi></button>${t.note?`<p class="sub"><bdi>${esc(t.note)}</bdi></p>`:''}<footer>${o.status?stSel(t):''}${dueText(t)||(o.status?'':`<span class="due">${T('No date','بدون تاريخ')}</span>`)}${o.noPerson?'':av(w,'sm')}</footer></article>`};
function board(list,o={}){
  return `<div class="board">${Object.keys(ST).map(s=>{const l=list.filter(t=>t.status===s).sort(s==='done'?(a,b)=>(b.doneAt||0)-(a.doneAt||0):byDue),cap=s==='done'?8:200;
    return `<section class="lane ${s}" data-drop="${s}"><header><i></i><h3>${ST[s]()}</h3><small>${l.length}</small>${s==='done'?'':`<button class="ib" data-act="newtask" data-status="${s}" data-dept="${o.dept||''}" data-project="${o.project||''}" data-person="${o.person||''}" aria-label="${T('Add task','إضافة مهمة')}: ${ST[s]()}">${ic('plus')}</button>`}</header>${l.slice(0,cap).map(t=>tcard(t,o)).join('')}${l.length>cap?quiet(T(`and ${l.length-cap} more in List`,`و${l.length-cap} أخرى في القائمة`)):''}${l.length?'':`<p class="drop">${T('Drop a task here','اسحب مهمة هنا')}</p>`}</section>`}).join('')}</div>`;
}
function columns(people,tasks,o={}){
  const has=new Set(tasks.map(t=>t.personId)),ps=people.filter(p=>o.all||has.has(p.id)),orphans=tasks.filter(t=>!by('people',t.personId));
  const col=(p,l)=>{const n=l.filter(openT).length,late=l.filter(isLate).length;return `<section class="lane who"><header>${av(p)}<div><h3>${p?`<a href="#person-${p.id}"><bdi>${esc(p.name)}</bdi></a>`:T('Unassigned','بدون مسؤول')}</h3><span class="sub">${T(`${n} open`,`${n} مفتوحة`)}${late?`<b class="late">${T(`, ${late} late`,`، ${late} متأخرة`)}</b>`:''}</span></div><button class="ib" data-act="newtask" data-person="${p?p.id:''}" data-project="${o.project||''}" data-dept="${o.dept||''}" aria-label="${T('Add task for','إضافة مهمة لـ')} ${esc(p?p.name:'')}">${ic('plus')}</button></header>${l.length?[...l].sort(byDue).map(t=>tcard(t,{...o,noPerson:1,status:1})).join(''):`<p class="drop">${T('Nothing assigned','لا توجد مهام')}</p>`}</section>`};
  return `<div class="board ppl">${ps.map(p=>col(p,tasks.filter(t=>t.personId===p.id))).join('')}${orphans.length?col(null,orphans):''}</div>`;
}
const SEL=new Set();
const box=(on,act,data,label)=>`<button class="cb" role="checkbox" aria-checked="${on}" data-act="${act}" ${data} aria-label="${label}">${ic('check')}</button>`;
function taskList(list,o={}){
  if(!list.length)return quiet(o.none||T('No tasks here.','لا توجد مهام هنا.'));
  const on=list.filter(t=>SEL.has(t.id));
  return `<div class="tw"><table class="grid"><thead><tr><th class="c">${box(on.length===list.length,'selall',`data-ids="${list.map(t=>t.id).join(' ')}"`,T('Select all','تحديد الكل'))}</th><th>${T('Task','المهمة')}</th>${o.noProject?'':`<th>${T('Project','المشروع')}</th>`}${o.noDept?'':`<th>${T('Section','القطاع')}</th>`}${o.noPerson?'':`<th>${T('Assignee','المسؤول')}</th>`}<th>${T('Status','الحالة')}</th><th>${T('Due','التسليم')}</th></tr></thead><tbody>${list.map(t=>{const p=by('projects',t.projectId),w=by('people',t.personId),k=SEL.has(t.id);
    return `<tr data-open="${t.id}" class="${k?'on':''} ${t.status==='done'?'isdone':''}"><td class="c">${box(k,'sel',`data-id="${t.id}"`,T('Select ','تحديد ')+esc(t.title))}</td><td class="m"><button class="tname" data-act="task" data-id="${t.id}"><bdi>${esc(t.title)}</bdi></button>${t.note?`<div class="sub"><bdi>${esc(t.note)}</bdi></div>`:''}</td>${o.noProject?'':`<td>${p?`<a class="ico" href="#project-${p.id}-${t.dept}"><i class="sq" style="background:${tone(p.id)}"></i><bdi>${esc(p.name)}</bdi></a>`:''}</td>`}${o.noDept?'':`<td>${tag(t.dept)}</td>`}${o.noPerson?'':`<td>${w?`<span class="ico">${av(w,'xs')}<bdi>${esc(w.name)}</bdi></span>`:`<span class="sub">${T('Unassigned','بدون مسؤول')}</span>`}</td>`}<td>${stSel(t)}</td><td>${dueText(t)}</td></tr>`}).join('')}</tbody></table></div>`;
}
const bulk=()=>{const n=SEL.size;return n?`<div class="bulk" role="region" aria-label="${T('Selected tasks','المهام المحددة')}"><b>${T(`${n} selected`,`${n} محددة`)}</b><select data-chg="bulk" data-key="status" aria-label="${T('Set status','تغيير الحالة')}"><option value="">${T('Set status','تغيير الحالة')}</option>${Object.keys(ST).map(k=>`<option value="${k}">${ST[k]()}</option>`).join('')}</select><select data-chg="bulk" data-key="personId" aria-label="${T('Assign to','إسناد إلى')}"><option value="">${T('Assign to','إسناد إلى')}</option>${sortPeople().map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select><button class="btn sm danger" data-act="bulkdel" data-sure="${T(`Delete ${n} for good`,`تأكيد حذف ${n}`)}">${T('Delete','حذف')}</button><button class="ib" data-act="selnone" aria-label="${T('Clear selection','إلغاء التحديد')}">${ic('x')}</button></div>`:''};
const dtile=d=>`<span class="dt"><b>${parse(d).getDate()}</b><span>${new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-GB',{month:'short'}).format(parse(d))}</span></span>`;
function mline(m,o={}){const p=by('projects',m.projectId),w=(m.personIds||[]).map(i=>by('people',i)).filter(Boolean);
  return `<div class="ml" data-openm="${m.id}">${dtile(m.date)}<div class="tx"><button class="tname" data-act="meeting" data-id="${m.id}"><bdi>${esc(m.title)}</bdi></button><div class="sub row"><span class="ico">${ic('clock')}${clock(m.time)}</span>${o.full?place(m):''}${p&&!o.noProject?`<span class="ico">${ic('folder-kanban')}<bdi>${esc(p.name)}</bdi></span>`:''}</div>${o.full&&m.notes?`<p class="sub pre"><bdi>${esc(m.notes)}</bdi></p>`:''}</div>${avs(w,3)}</div>`}
const FI={drawings:'pencil-ruler',survey:'ruler',photos:'image',brief:'file-text',references:'bookmark',papers:'scroll-text',other:'file-text'};
function fline(f,o={}){const p=by('projects',f.projectId),got=f.status==='received',n=f.date?gap(f.date,today()):0;
  return `<div class="fl" data-openf="${f.id}"><span class="hic ${got?'ok':''}">${ic(FI[f.type]||'file-text')}</span><div class="tx"><button class="tname" data-act="file" data-id="${f.id}"><bdi>${esc(f.title)}</bdi></button><div class="sub">${(FT[f.type]||FT.other)()}${p&&o.project?`${T(', ','، ')}<bdi>${esc(p.name)}</bdi>`:''}${f.notes&&!o.short?`<br><bdi>${esc(f.notes)}</bdi>`:''}</div></div><span class="due ${!got&&n>7?'late':''}">${f.date?(got?T('Received ','استلام ')+fmt(f.date):n>0?T(`Asked ${n} ${n===1?'day':'days'} ago`,`مطلوب من ${n} يوم`):T('Asked today','مطلوب اليوم')):''}</span>${link(f.link)?`<a class="btn sm" href="${esc(link(f.link))}" target="_blank" rel="noopener noreferrer">${ic('external-link')}${T('Open','فتح')}</a>`:''}${got?(o.short?'':`<span class="chip done">${FS.received()}</span>`):btn(T('Received','تم الاستلام'),'got','check','sm',`data-id="${f.id}"`)}</div>`}

/* password screen: one field, nothing else */
const gate=(id,inp,first)=>`<div class="gate"><form id="${id}"><input type="password" id="${inp}" dir="ltr" autocomplete="${id==='lf'?'current-password':'off'}" placeholder="${first?T('Choose a password...','اختر باسورد...'):id==='mf'?T('Enter Money password...','باسورد الحسابات...'):T('Enter password...','الباسورد...')}" aria-label="${id==='mf'?T('Money password','باسورد الحسابات'):T('Password','الباسورد')}" required><button disabled>${T('Submit','دخول')}</button></form><p class="err" role="alert"></p>${first?`<p class="sub">${id==='mf'?T('Money has its own password. Choose one for this trial, 6 characters or more.','الحسابات لها باسورد خاص. اختر واحدًا للتجربة، 6 حروف أو أكثر.'):T('First time here: choose any password for this trial, 6 characters or more.','أول مرة: اختر أي باسورد للتجربة، 6 حروف أو أكثر.')}</p>`:''}</div>`;

/* ---------- pages ---------- */
const U={person:ls.get('person',''),fs:'',hp:'',month:'',mm:'',mp:'',cal:'',bp:'',bj:'',dview:ls.get('dview2','projects'),pview:ls.get('pview2','board'),range:'7'};
const addTask=(d='')=>btn(T('Add task','إضافة مهمة'),'newtask','plus','pri',d);
function pgHome(){
  if(U.person&&!by('people',U.person))U.person='';
  const now=today(),wk=shift(now,7),m=me(),hr=new Date().getHours();
  if(!S.people.length&&!S.tasks.length&&!S.projects.length)return head(T('Overview','نظرة عامة'),fmt(now,true),'','layout-dashboard')+empty('users',T('Start with your team','ابدأ بفريقك'),T('Add the people who work with you, then open a project and give each person their tasks.','أضف الأشخاص الذين يعملون معك، ثم افتح مشروعًا ووزّع المهام على كل شخص.'),'newperson',T('Add person','إضافة شخص'));
  const mine=S.tasks.filter(t=>openT(t)&&active(t)&&(!U.person||t.personId===U.person)).sort(byDue);
  const late=mine.filter(isLate),stuck=mine.filter(t=>t.status==='blocked'&&!isLate(t)),soon=mine.filter(t=>t.due>=now&&t.due<=wk&&t.status!=='blocked'),rest=mine.filter(t=>t.status==='doing'&&!late.includes(t)&&!soon.includes(t));
  const pj=S.projects.filter(p=>(p.status||'open')==='open').sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')),mt=S.meetings.filter(x=>x.date>=now&&(!U.person||(x.personIds||[]).includes(U.person))).sort(byTime),wait=S.files.filter(f=>f.status!=='received').sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const hi=hr<12?T('Good morning','صباح الخير'):hr<17?T('Good afternoon','مساء الخير'):T('Good evening','مساء الخير');
  head(T('Overview','نظرة عامة'),'');
  let h=`<section class="hero"><img src="hero.jpg" alt=""><div><h2>${hi}${m?`${T(', ','، ')}<bdi>${esc(m.name.split(' ')[0])}</bdi>`:''}</h2><p>${fmt(now,true)}</p></div>${pick('person',U.person,whoOpts(),T('Tasks for','مهام'))}</section>`;
  h+=`<div class="kpis">${kpi('list-checks',T('Open tasks','مهام مفتوحة'),mine.length,T(`${mine.filter(t=>t.status==='doing').length} in progress`,`${mine.filter(t=>t.status==='doing').length} جاري العمل`))}${kpi('circle-alert',T('Overdue','متأخرة'),late.length,late.length?T(`Oldest is ${gap(late[0].due,now)} days late`,`أقدمها متأخرة ${gap(late[0].due,now)} يوم`):T('Nothing late','لا يوجد تأخير'),late.length?'bad':'')}${kpi('calendar',T('Due in 7 days','تسليم خلال 7 أيام'),soon.length,T(`${soon.filter(t=>t.due===now).length} today`,`${soon.filter(t=>t.due===now).length} اليوم`))}${kpi('folder-kanban',T('Open projects','مشاريع مفتوحة'),pj.length,T(`${pj.filter(p=>p.design).length} design, ${pj.filter(p=>p.site).length} site`,`${pj.filter(p=>p.design).length} تصميم، ${pj.filter(p=>p.site).length} موقع`))}</div>`;
  const attn=[...late,...stuck],L=(l,n)=>`<div class="tls">${l.slice(0,n).map(t=>tline(t)).join('')}</div>`;
  h+=`<div class="two"><div class="stack">${attn.length?card(T('Needs attention','تحتاج انتباه'),L(attn,6),{n:attn.length}):''}${card(T('Coming up','القادم'),soon.length||rest.length?L([...soon,...rest],8):quiet(T('Nothing due in the next 7 days.','لا يوجد تسليم خلال 7 أيام.')),{n:soon.length+rest.length})}
  ${card(T('Projects','المشاريع'),pj.length?`<div class="pls">${pj.slice(0,6).map(p=>{const ts=S.tasks.filter(t=>t.projectId===p.id),d=ts.filter(t=>!openT(t)).length;return `<a class="pl" href="#project-${p.id}">${tile(p)}<div class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="sub"><bdi>${esc(p.client||'')}</bdi></span></div><div class="pg">${bar(d,ts.length)}<span class="num">${pct(d,ts.length)}%</span></div><span class="due">${p.due?ic('calendar')+fmt(p.due):''}</span></a>`}).join('')}</div>`:quiet(T('No open projects.','لا توجد مشاريع مفتوحة.')),{n:pj.length})}</div>
  <div class="stack">${card(T('Next meetings','الاجتماعات القادمة'),mt.length?mt.slice(0,4).map(x=>mline(x)).join(''):quiet(T('Nothing scheduled.','لا توجد اجتماعات.')),{side:`<a class="lnk" href="#meetings">${T('Calendar','التقويم')}</a>`})}
  ${card(T('At work now','في الشغل الآن'),S.people.length?sortPeople().map(p=>{const x=running(p.id),on=x&&Date.now()-x.in<=LONG;return `<a class="pr" href="#person-${p.id}">${av(p,'sm')}<bdi>${esc(p.name)}</bdi><span class="${on?'live':'sub'} num">${on?dur(len(x)):T('Not in','غير موجود')}</span></a>`}).join(''):quiet(T('No people yet.','لا يوجد أشخاص بعد.')),{side:`<a class="lnk" href="#hours">${T('Work hours','ساعات العمل')}</a>`})}
  ${card(T('Waiting for clients','في انتظار العملاء'),wait.length?wait.slice(0,4).map(f=>fline(f,{project:1,short:1})).join(''):quiet(T('Everything has arrived.','كل البيانات وصلت.')),{n:wait.length,cls:'narrow'})}</div></div>`;
  return h;
}
function pcard(p,d){
  const ts=S.tasks.filter(t=>t.projectId===p.id&&t.dept===d),o=ts.filter(openT),l=ts.filter(isLate).length,dn=ts.length-o.length,ps=[...new Set(o.map(t=>t.personId))].map(i=>by('people',i)).filter(Boolean),st=p.status||'open';
  return `<a class="pc" href="#project-${p.id}-${d}"><div class="cv"><img src="${cover(p)}" alt="" loading="lazy">${st!=='open'?`<span class="chip">${PST[st]()}</span>`:l?`<span class="chip blocked">${T(`${l} late`,`${l} متأخرة`)}</span>`:''}</div><div class="tx"><h3><bdi>${esc(p.name)}</bdi></h3><span class="sub"><bdi>${esc(p.client||T('No client','بدون عميل'))}</bdi></span></div><div class="pg">${bar(dn,ts.length)}<span class="num">${pct(dn,ts.length)}%</span></div><p class="sub">${ts.length?T(`${dn} of ${ts.length} tasks done`,`تمت ${dn} من ${ts.length} مهمة`):T('No tasks yet','لا توجد مهام بعد')}</p><footer>${avs(ps)||`<span class="sub">${T('No one assigned','بدون مسؤول')}</span>`}${p.due?`<span class="due ${p.due<today()&&st==='open'?'late':''}">${ic('calendar')}${fmt(p.due)}</span>`:''}</footer></a>`;
}
function pgDept(d){
  const st=p=>p.status||'open',pro=S.projects.filter(p=>p[d]).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')||a.name.localeCompare(b.name));
  if(U.bp&&!by('people',U.bp))U.bp='';if(U.bj&&!pro.some(p=>p.id===U.bj))U.bj='';
  const all=S.tasks.filter(t=>t.dept===d&&active(t)),ts=all.filter(t=>(!U.bp||t.personId===U.bp)&&(!U.bj||t.projectId===U.bj)),n=pro.filter(p=>st(p)==='open').length,o=all.filter(openT).length;
  let h=head(DP[d](),T(`${n} open ${n===1?'project':'projects'}, ${o} open ${o===1?'task':'tasks'}`,`${n} مشروع مفتوح، ${o} مهمة مفتوحة`),btn(T('Add project','إضافة مشروع'),'newproject','folder-plus','',`data-dept="${d}"`)+addTask(`data-dept="${d}"`),d==='site'?'hard-hat':'pencil-ruler');
  const v=U.dview;
  h+=`<div class="tools">${tabs('dview',v,[['projects',T('Projects','المشاريع'),'folder-kanban'],['board',T('Board','اللوحة'),'columns-3'],['people',T('By person','حسب الشخص'),'users'],['list',T('List','قائمة'),'list']],T('View','العرض'))}${v==='projects'?'':`<div class="filters">${pick('bj',U.bj,[['',T('All projects','كل المشاريع')],...pro.map(p=>[p.id,esc(p.name)])],T('Project','المشروع'))}${v==='people'?'':pick('bp',U.bp,whoOpts(),T('Person','الشخص'))}</div>`}</div>`;
  if(v==='board')return h+board(ts,{dept:d,person:U.bp,project:U.bj});
  if(v==='list')return h+card('',taskList(ts.sort(byDue),{noDept:1}));
  if(v==='people'){const l=all.filter(t=>openT(t)&&(!U.bj||t.projectId===U.bj)),ps=sortPeople().filter(p=>inDept(p,d));
    return h+(ps.length||l.length?columns(sortPeople().filter(p=>inDept(p,d)||l.some(t=>t.personId===p.id)),l,{all:1,dept:d,project:U.bj}):empty('users',T('No people in this section','لا يوجد أشخاص في هذا القطاع'),T('Add someone and choose this section for them.','أضف شخصًا واختر له هذا القطاع.'),'newperson',T('Add person','إضافة شخص'),`data-dept="${d}"`))}
  if(!pro.length)return h+empty('folder-kanban',d==='site'?T('No site projects yet','لا توجد مشاريع موقع بعد'):T('No design projects yet','لا توجد مشاريع تصميم بعد'),T('Add a project. If it has both design and site work, it appears in both sections with separate tasks.','أضف مشروعًا. لو فيه تصميم وموقع، يظهر في القطاعين ومهام كل قطاع منفصلة.'),'newproject',T('Add project','إضافة مشروع'),`data-dept="${d}"`);
  const grid=l=>`<div class="pcs">${l.map(p=>pcard(p,d)).join('')}</div>`,op=pro.filter(p=>st(p)==='open'),hd=pro.filter(p=>st(p)==='hold'),cl=pro.filter(p=>st(p)==='closed');
  h+=op.length?grid(op):quiet(T('No open projects.','لا توجد مشاريع مفتوحة.'));
  if(hd.length)h+=`<h2 class="sec">${PST.hold()}<small>${hd.length}</small></h2>${grid(hd)}`;
  if(cl.length)h+=`<details><summary>${T('Closed projects','المشاريع المغلقة')} (${cl.length})</summary>${grid(cl)}</details>`;
  return h;
}
function pgProject(id,d,tab='tasks'){
  const p=by('projects',id);if(!p)return head(T('Project not found','المشروع غير موجود'),T('It may have been deleted.','ربما تم حذفه.'));
  const ds=['design','site'].filter(k=>p[k]);if(!ds.includes(d))d=ds[0]||'design';
  const ts=S.tasks.filter(t=>t.projectId===id&&t.dept===d),dn=ts.filter(t=>!openT(t)).length,ps=[...new Set(ts.filter(openT).map(t=>t.personId))].map(i=>by('people',i)).filter(Boolean),fl=S.files.filter(f=>f.projectId===id).sort(byFile),ms=S.meetings.filter(m=>m.projectId===id).sort(byTime),st=p.status||'open';
  const add=tab==='data'?btn(T('Add client data','إضافة بيانات'),'newfile','plus','pri',`data-project="${id}"`):tab==='meetings'?btn(T('Add meeting','إضافة اجتماع'),'newmeeting','plus','pri',`data-project="${id}"`):addTask(`data-project="${id}" data-dept="${d}"`);
  let h=crumb('#'+d,DP[d](),p.name)+`<section class="card phead"><div class="band"><img src="${cover(p)}" alt=""></div><div class="ttl"><div><h1><bdi>${esc(p.name)}</bdi></h1><p><bdi>${esc(p.client||T('No client','بدون عميل'))}</bdi></p></div></div><dl><div><dt>${T('Status','الحالة')}</dt><dd><span class="chip ${st==='open'?'doing':''}">${PST[st]()}</span></dd></div><div><dt>${T('Delivery','التسليم')}</dt><dd class="${p.due&&p.due<today()&&st==='open'?'late':''}">${p.due?fmt(p.due):T('Not set','غير محدد')}</dd></div><div><dt>${T('Working on it','يعمل عليه')}</dt><dd>${avs(ps)||T('No one yet','لا أحد بعد')}</dd></div><div class="w"><dt>${DP[d]()}${T(' progress',' · الإنجاز')}</dt><dd class="pg">${bar(dn,ts.length)}<span class="num">${dn}/${ts.length}</span></dd></div></dl><div class="acts">${btn(T('Edit','تعديل'),'project','pencil','',`data-id="${id}"`)}${add}</div>${p.notes?`<p class="sub pre full"><bdi>${esc(p.notes)}</bdi></p>`:''}</section>`;
  const go=(href,on,l,n)=>`<a href="${href}" ${on?'aria-current="true"':''}>${l}${n!=null?`<small>${n}</small>`:''}</a>`;
  h+=`<div class="tools"><nav class="ut">${ds.map(k=>go(`#project-${id}-${k}`,tab==='tasks'&&k===d,T(`${DP[k]()} tasks`,`مهام ${DP[k]()}`),S.tasks.filter(t=>t.projectId===id&&t.dept===k&&openT(t)).length)).join('')}${go(`#project-${id}-${d}-data`,tab==='data',T('Client data','بيانات العميل'),fl.length)}${go(`#project-${id}-${d}-meetings`,tab==='meetings',T('Meetings','الاجتماعات'),ms.length)}</nav>${tab==='tasks'&&ts.length?tabs('pview',U.pview,[['board',T('Board','اللوحة'),'columns-3'],['people',T('By person','حسب الشخص'),'users'],['list',T('List','قائمة'),'list']],T('View','العرض')):''}</div>`;
  if(tab==='data')return h+(fl.length?card('',fl.map(f=>fline(f)).join('')):empty('folder-input',T('Nothing from the client yet','لا توجد بيانات من العميل بعد'),T('Record what arrived, with a link to the file, and what you are still waiting for.','سجّل ما وصل مع لينك الملف، وما زلت في انتظاره.'),'newfile',T('Add client data','إضافة بيانات'),`data-project="${id}"`));
  if(tab==='meetings')return h+(ms.length?card('',[...ms.filter(m=>m.date>=today()),...ms.filter(m=>m.date<today()).reverse()].map(m=>mline(m,{full:1,noProject:1})).join('')):empty('calendar-days',T('No meetings yet','لا توجد اجتماعات بعد'),T('Add the date and who is attending.','أضف الموعد والحضور.'),'newmeeting',T('Add meeting','إضافة اجتماع'),`data-project="${id}"`));
  if(!ts.length)return h+empty('list-checks',T('No tasks yet','لا توجد مهام بعد'),T('Add the first task and choose who is working on it.','أضف أول مهمة واختر من يعمل عليها.'),'newtask',T('Add task','إضافة مهمة'),`data-project="${id}" data-dept="${d}"`);
  const o={project:id,dept:d,noProject:1};
  return h+(U.pview==='list'?card('',taskList([...ts].sort(byDue),{noProject:1,noDept:1})):U.pview==='people'?columns(sortPeople(),ts,o):board(ts,o));
}
function pgMeetings(){
  const n=today(),mon=U.cal||n.slice(0,7),first=mon+'-01',start=shift(first,-((parse(first).getDay()+1)%7)),up=S.meetings.filter(m=>m.date>=n).sort(byTime),past=S.meetings.filter(m=>m.date<n).sort(byTime).reverse();
  const days=[...Array(42)].map((_,i)=>shift(start,i)),weeks=days[35].slice(0,7)===mon?42:35;
  let h=head(T('Meetings','الاجتماعات'),T(`${up.length} coming up`,`${up.length} قادمة`),btn(T('Add meeting','إضافة اجتماع'),'newmeeting','plus','pri'),'calendar-days');
  const cal=`<div class="cal">${days.slice(0,7).map(d=>`<span class="dow">${new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-GB',{weekday:'short'}).format(parse(d))}</span>`).join('')}${days.slice(0,weeks).map(d=>{const l=S.meetings.filter(m=>m.date===d).sort(byTime);return `<div class="day ${d.slice(0,7)!==mon?'off':''} ${d===n?'now':''}"><button class="dn" data-act="newmeeting" data-date="${d}" aria-label="${T('Add meeting on','إضافة اجتماع يوم')} ${fmt(d)}">${parse(d).getDate()}</button>${l.slice(0,3).map(m=>{const p=by('projects',m.projectId);return `<button class="ev" data-act="meeting" data-id="${m.id}" style="border-color:${p?tone(p.id):'#8b8e98'}" title="${esc(m.title)}"><b>${m.time?clock(m.time):''}</b> <bdi>${esc(m.title)}</bdi></button>`}).join('')}${l.length>3?`<span class="sub">+${l.length-3}</span>`:''}</div>`}).join('')}</div>`;
  return h+`<div class="two"><div class="stack">${card(monthName(mon),cal,{side:`<div class="acts">${mon!==n.slice(0,7)?btn(T('Today','اليوم'),'cal','','sm','data-n="0"'):''}<button class="ib" data-act="cal" data-n="-1" aria-label="${T('Previous month','الشهر السابق')}">${ic('chevron-left','flip')}</button><button class="ib" data-act="cal" data-n="1" aria-label="${T('Next month','الشهر التالي')}">${ic('chevron-right','flip')}</button></div>`})}</div><div class="stack">${card(T('Coming up','القادمة'),up.length?up.slice(0,10).map(m=>mline(m,{full:1})).join(''):quiet(T('Nothing scheduled. Pick a day to add a meeting.','لا توجد اجتماعات. اختر يومًا لإضافة اجتماع.')),{n:up.length})}${past.length?card(T('Past','السابقة'),past.slice(0,8).map(m=>mline(m,{full:1})).join(''),{n:past.length}):''}</div></div>`;
}
function pgData(){
  const w=S.files.filter(f=>f.status!=='received'),old=w.filter(f=>f.date&&gap(f.date,today())>7).length,l=S.files.filter(f=>!U.fs||f.status===U.fs);
  let h=head(T('Client data','بيانات العميل'),T('What clients sent, and what you are still waiting for.','ما أرسله العملاء، وما زلت في انتظاره.'),btn(T('Add client data','إضافة بيانات'),'newfile','plus','pri'),'folder-input');
  if(!S.files.length)return h+empty('folder-input',T('Nothing recorded yet','لا توجد بيانات بعد'),T('Record what each client sent, with a link to the file, and what you are still waiting for.','سجّل ما أرسله كل عميل مع لينك الملف، وما زلت في انتظاره.'),'newfile',T('Add client data','إضافة بيانات'));
  h+=`<div class="tools">${tabs('fs',U.fs,[['',`${T('All','الكل')} (${S.files.length})`],['waiting',`${T('Waiting','في الانتظار')} (${w.length})`],['received',`${FS.received()} (${S.files.length-w.length})`]],T('Status','الحالة'))}${old?`<span class="due late">${ic('circle-alert')}${T(`${old} waiting more than a week`,`${old} في الانتظار أكثر من أسبوع`)}</span>`:''}</div>`;
  const ps=S.projects.filter(p=>l.some(f=>f.projectId===p.id)).sort((a,b)=>a.name.localeCompare(b.name)),rest=l.filter(f=>!by('projects',f.projectId));
  return h+`<div class="stack">${ps.map(p=>card(`<a class="ico" href="#project-${p.id}--data">${tile(p)}<span><bdi>${esc(p.name)}</bdi><em><bdi>${esc(p.client||'')}</bdi></em></span></a>`,l.filter(f=>f.projectId===p.id).sort(byFile).map(f=>fline(f)).join(''),{side:`<button class="ib" data-act="newfile" data-project="${p.id}" aria-label="${T('Add client data','إضافة بيانات')}">${ic('plus')}</button>`})).join('')}${rest.length?card(T('No project','بدون مشروع'),rest.sort(byFile).map(f=>fline(f)).join('')):''}</div>${l.length?'':quiet(T('Nothing here.','لا يوجد شيء هنا.'))}`;
}
function pgTeam(){
  let h=head(T('Team','الفريق'),T(`${S.people.length} people`,`${S.people.length} أشخاص`),btn(T('Add person','إضافة شخص'),'newperson','user-plus','pri'),'users');
  if(!S.people.length)return h+empty('users',T('No people yet','لا يوجد أشخاص بعد'),T('Add someone to start giving out tasks. You can add more at any time.','أضف شخصًا لتبدأ توزيع المهام. يمكنك إضافة المزيد في أي وقت.'),'newperson',T('Add person','إضافة شخص'));
  const mon=today().slice(0,7);
  return h+`<div class="pcs">${sortPeople().map(p=>{const ac=S.tasks.filter(t=>t.personId===p.id&&active(t)),o=ac.filter(openT),l=ac.filter(isLate).length,now=o.filter(t=>t.status==='doing').sort(byDue),x=running(p.id),on=x&&Date.now()-x.in<=LONG;
    return `<a class="pc person" href="#person-${p.id}"><header>${av(p,'lg')}<div class="tx"><h3><bdi>${esc(p.name)}</bdi></h3><span class="sub"><bdi>${esc(p.role||'')}</bdi></span></div>${on?`<span class="live sm">${T('At work','في الشغل')}</span>`:''}</header><div class="tags">${['design','site'].filter(d=>inDept(p,d)).map(tag).join('')}</div><div class="now"><span class="sub">${T('Working on','يعمل على')}</span><b>${now.length?`<bdi>${esc(now[0].title)}</bdi>${now.length>1?` +${now.length-1}`:''}`:T('Nothing in progress','لا يوجد عمل جارٍ')}</b></div><footer class="stats"><div><b class="num">${o.length}</b><span>${T('open','مفتوحة')}</span></div><div class="${l?'late':''}"><b class="num">${l}</b><span>${T('late','متأخرة')}</span></div><div><b class="num">${Math.round(S.shifts.filter(z=>z.personId===p.id&&z.date.slice(0,7)===mon).reduce((a,z)=>a+len(z),0)/36e5)}</b><span>${T('hours this month','ساعة هذا الشهر')}</span></div></footer></a>`}).join('')}</div>`;
}
function pgPerson(id){
  const p=by('people',id);if(!p)return head(T('Person not found','الشخص غير موجود'),T('They may have been removed.','ربما تم حذفه.'));
  const all=S.tasks.filter(t=>t.personId===id&&active(t)).sort(byDue),o=all.filter(openT),dn=S.tasks.filter(t=>t.personId===id&&!openT(t)).sort((a,b)=>(b.doneOn||'').localeCompare(a.doneOn||'')),mon=today().slice(0,7),hrs=S.shifts.filter(z=>z.personId===id&&z.date.slice(0,7)===mon);
  let h=crumb('#team',T('Team','الفريق'),p.name)+`<section class="card phead who"><div class="ttl">${av(p,'lg')}<div><h1><bdi>${esc(p.name)}</bdi></h1><p><bdi>${esc(p.role||'')}</bdi></p></div></div><div class="tags">${['design','site'].filter(d=>inDept(p,d)).map(tag).join('')}</div><div class="acts">${btn(T('Edit','تعديل'),'person','pencil','',`data-id="${id}"`)}${addTask(`data-person="${id}"`)}</div></section>`;
  h+=`<div class="kpis">${kpi('list-checks',T('Open tasks','مهام مفتوحة'),o.length,'')}${kpi('circle-alert',T('Overdue','متأخرة'),o.filter(isLate).length,'',o.some(isLate)?'bad':'')}${kpi('check',T('Done','تمت'),dn.length,'')}${kpi('clock',T('Hours this month','ساعات الشهر'),dur(hrs.reduce((a,z)=>a+len(z),0)),'')}</div><div class="stack">`;
  ['design','site'].forEach(d=>{const l=o.filter(t=>t.dept===d);if(l.length||inDept(p,d))h+=card(DP[d](),taskList(l,{noPerson:1,noDept:1,none:T('No open tasks.','لا توجد مهام مفتوحة.')}),{n:l.length})});
  if(dn.length)h+=`<details><summary>${T('Done','تمت')} (${dn.length})</summary>${card('',taskList(dn,{noPerson:1}))}</details>`;
  return h+'</div>';
}
function pgProgress(){
  if(U.person&&!by('people',U.person))U.person='';
  const from=U.range==='all'?'':shift(today(),1-Number(U.range)),ok=(p,d)=>(!U.person||p===U.person)&&d&&d>=from;
  const items=[...S.logs.filter(l=>ok(l.personId,l.date)).map(l=>({...l,k:'log'})),...S.tasks.filter(t=>!openT(t)&&ok(t.personId,t.doneOn)).map(t=>({k:'done',id:t.id,personId:t.personId,date:t.doneOn,taskId:t.id,createdAt:t.doneAt||0}))];
  const days=[...new Set(items.map(i=>i.date))].sort().reverse(),done=items.filter(i=>i.k==='done');
  let h=head(T('Progress','الإنجاز'),T('What each person did, day by day.','ما أنجزه كل شخص، يومًا بيوم.'),S.people.length?btn(T('Log progress','تسجيل إنجاز'),'newlog','plus','pri'):'','activity');
  h+=`<div class="tools">${tabs('range',U.range,[['7',T('7 days','7 أيام')],['30',T('30 days','30 يوم')],['all',T('All time','كل الوقت')]],T('Period','الفترة'))}<div class="filters">${pick('person',U.person,whoOpts(),T('Person','الشخص'))}</div></div>`;
  const per=sortPeople().map(p=>[p,items.filter(i=>i.personId===p.id&&i.k==='done').length,items.filter(i=>i.personId===p.id&&i.k==='log').length]).filter(x=>!U.person||x[0].id===U.person),mx=Math.max(1,...per.map(x=>x[1]));
  return h+`<div class="two"><div class="stack">${days.length?days.map(d=>card(fmt(d,true),`<div class="feed">${items.filter(i=>i.date===d).sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).map(i=>{const w=by('people',i.personId),t=by('tasks',i.taskId),pr=t&&by('projects',t.projectId);
    return `<div class="fd">${av(w,'sm')}<div class="tx"><b><bdi>${esc(w?w.name:T('Unassigned','بدون مسؤول'))}</bdi></b> ${i.k==='done'?`${T('finished','أنهى')} <bdi>${esc(t.title)}</bdi>`:''}${i.k==='log'?`<p><bdi>${esc(i.text)}</bdi></p>`:''}<span class="sub"><bdi>${esc([i.k==='log'&&t?t.title:'',pr?pr.name:''].filter(Boolean).join(T(', ','، ')))}</bdi></span></div>${i.k==='log'?`<button class="ib" data-act="log" data-id="${i.id}" aria-label="${T('Edit update','تعديل التحديث')}">${ic('pencil')}</button>`:`<span class="chip done">${ST.done()}</span>`}</div>`}).join('')}</div>`)).join(''):empty('activity',T('Nothing logged in this period','لا يوجد إنجاز في هذه الفترة'),T('Finished tasks and logged updates appear here.','المهام المنتهية والتحديثات تظهر هنا.'),S.people.length?'newlog':'',T('Log progress','تسجيل إنجاز'))}</div>
  <div class="stack">${card(T('Tasks done by person','المهام المنتهية لكل شخص'),per.length?`<div class="hb">${per.map(([p,n,u])=>`<div><span><bdi>${esc(p.name)}</bdi></span><span class="trk"><i style="width:${n/mx*100}%"></i></span><b class="num">${n}</b></div>`).join('')}</div>`:quiet(T('No people yet.','لا يوجد أشخاص بعد.')),{n:done.length})}</div></div>`;
}
function pgHours(){
  const p=me(),x=p&&running(p.id),mon=U.month||today().slice(0,7),isM=mon===today().slice(0,7),far=x&&Date.now()-x.in>LONG;
  let h=head(T('Work hours','ساعات العمل'),T('Everyone checks in and out for themselves.','كل شخص يسجل حضوره وانصرافه بنفسه.'),S.people.length?btn(T('Add missed hours','إضافة ساعات منسية'),'newshift','plus'):'','clock');
  if(!S.people.length)return h+empty('users',T('No people yet','لا يوجد أشخاص بعد'),T('Add your team first, then each person can check in.','أضف الفريق أولًا، ثم يسجل كل شخص حضوره.'),'newperson',T('Add person','إضافة شخص'));
  h+=`<section class="punch ${x?'on':''}">${p?`${av(p,'lg')}<div class="tx"><h2><bdi>${esc(p.name)}</bdi></h2><p>${x?(far?T(`You did not check out after ${fmt(x.date)}, ${clock(hm(x.in))}.`,`لم تسجل الانصراف بعد حضور ${fmt(x.date)}، ${clock(hm(x.in))}.`):T(`Checked in at ${clock(hm(x.in))}`,`تم الحضور ${clock(hm(x.in))}`)):T('Not checked in yet','لم يتم تسجيل الحضور بعد')}</p></div>${x&&!far?`<b class="time num">${dur(len(x))}</b>`:''}<button class="btn big pri" data-act="punch">${ic(x?'log-out':'log-in')}${punchLabel(x)}</button><button class="plain" data-act="notme">${T('Not you?','مش انت؟')}</button>`:
    `<div class="tx"><h2>${T('Who are you?','انت مين؟')}</h2><p>${T('Choose once. This device remembers you.','اختر مرة واحدة، والجهاز هيفتكرك.')}</p></div><div class="acts">${sortPeople().map(q=>`<button class="btn" data-act="iam" data-id="${q.id}">${av(q,'xs')}<bdi>${esc(q.name)}</bdi></button>`).join('')}</div>`}</section>`;
  const inM=S.shifts.filter(z=>z.date.slice(0,7)===mon),last=new Date(+mon.slice(0,4),+mon.slice(5),0).getDate(),sum=a=>a.reduce((n,z)=>n+len(z),0);
  h+=card(monthName(mon),`<div class="hrs">${sortPeople().map(q=>{const l=inM.filter(z=>z.personId===q.id),o=running(q.id),lost=o&&Date.now()-o.in>LONG;
    return `<div class="hr"><button class="who" data-act="hperson" data-id="${q.id}">${av(q,'sm')}<span class="tx"><b><bdi>${esc(q.name)}</bdi></b><span class="${lost?'late':o?'live':'sub'}">${lost?T('Forgot to check out','نسي تسجيل الانصراف'):o?T('Since ','منذ ')+clock(hm(o.in)):T('Not in','غير موجود')}</span></span></button><div class="strip" role="img" aria-label="${T('Hours per day','الساعات في كل يوم')}">${[...Array(last)].map((_,i)=>{const d=mon+'-'+String(i+1).padStart(2,'0'),v=sum(l.filter(z=>z.date===d));return `<span class="${d===today()?'now':''}" title="${fmt(d)}: ${dur(v)}"><i style="height:${Math.min(100,v/36e5*10)}%"></i></span>`}).join('')}</div><div class="n"><b class="num">${new Set(l.map(z=>z.date)).size}</b><span>${T('days','أيام')}</span></div><div class="n"><b class="num">${dur(sum(l))}</b><span>${T('total','الإجمالي')}</span></div></div>`}).join('')}</div>`,{side:`<div class="acts"><button class="ib" data-act="month" data-n="-1" aria-label="${T('Previous month','الشهر السابق')}">${ic('chevron-left','flip')}</button>${isM?'':`<button class="ib" data-act="month" data-n="1" aria-label="${T('Next month','الشهر التالي')}">${ic('chevron-right','flip')}</button>`}</div>`});
  if(U.hp&&!by('people',U.hp))U.hp='';
  const rows=inM.filter(z=>!U.hp||z.personId===U.hp).sort((a,b)=>b.in-a.in);
  return h+card(T('Check-ins','سجل الحضور'),rows.length?`<div class="tw"><table class="grid"><thead><tr><th>${T('Person','الشخص')}</th><th>${T('Day','اليوم')}</th><th>Check in</th><th>Check out</th><th>${T('Hours','الساعات')}</th><th></th></tr></thead><tbody>${rows.map(z=>{const q=by('people',z.personId);return `<tr><td><span class="ico">${av(q,'xs')}<bdi>${esc(q?q.name:z.name)}</bdi></span></td><td>${fmt(z.date,true)}</td><td class="num">${clock(hm(z.in))}</td><td class="num">${z.out?clock(hm(z.out)):`<span class="chip doing">${T('Open','مفتوح')}</span>`}</td><td class="num"><b>${z.out||len(z)?dur(len(z)):''}</b>${z.edited?` <span class="chip">${T('Edited','معدّل')}</span>`:''}</td><td class="end"><button class="ib" data-act="shift" data-id="${z.id}" aria-label="${T('Edit hours','تعديل الساعات')}">${ic('pencil')}</button></td></tr>`}).join('')}</tbody></table></div>`:quiet(T('No check-ins this month.','لا يوجد حضور في هذا الشهر.')),{n:rows.length,side:pick('hp',U.hp,whoOpts(),T('Person','الشخص'))});
}
function pgMoney(){
  if(!mopen){head(T('Money','الحسابات'),'');const first=!LIVE&&!ls.get('mpw','');
    return gate('mf','mpw',first)}
  const all=U.mm==='all',mon=all?today().slice(0,7):(U.mm||today().slice(0,7)),isM=mon===today().slice(0,7);
  if(U.mp&&!by('projects',U.mp))U.mp='';
  const base=S.money.filter(x=>!U.mp||x.projectId===U.mp),l=base.filter(x=>all||x.date.slice(0,7)===mon).sort((a,b)=>b.date.localeCompare(a.date)||(b.createdAt||0)-(a.createdAt||0)),i=total(l,'in'),o=total(l,'out'),net=Math.round((i-o)*100)/100;
  let h=head(T('Money','الحسابات'),T('What came in and what was spent.','اللي دخل واللي اتصرف.'),btn(T('Lock','قفل'),'mlock','lock')+btn(T('Add money in','إضافة دخل'),'newin','arrow-down-left')+btn(T('Add expense','إضافة مصروف'),'newout','arrow-up-right','pri'),'wallet');
  if(merr)return `<div class="warn">${T('The database refused access to money. Check that the latest Firestore rules were published.','قاعدة البيانات رفضت فتح الحسابات. تأكد من نشر آخر نسخة من قواعد Firestore.')}</div>`+h;
  h+=`<div class="tools"><div class="mnav"><button class="ib" data-act="mm" data-n="-1" aria-label="${T('Previous month','الشهر السابق')}">${ic('chevron-left','flip')}</button><b>${all?T('All time','كل الوقت'):monthName(mon)}</b><button class="ib" data-act="mm" data-n="1" ${isM?'disabled':''} aria-label="${T('Next month','الشهر التالي')}">${ic('chevron-right','flip')}</button>${btn(all?T('This month','هذا الشهر'):T('All time','كل الوقت'),'mm','','sm',`data-v="${all?'':'all'}"`)}</div><div class="filters">${pick('mp',U.mp,[['',T('All projects','كل المشاريع')],...[...S.projects].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>[p.id,esc(p.name)])],T('Project','المشروع'))}</div></div>`;
  h+=`<div class="kpis three">${kpi('arrow-down-left',T('Came in','دخل'),egp(i),'','good')}${kpi('arrow-up-right',T('Spent','اتصرف'),egp(o),'')}${kpi('wallet',T('Left','الباقي'),egp(net),'',net<0?'bad':'')}</div>`;
  const ms=[...Array(6)].map((_,k)=>{const d=parse(mon+'-01');d.setMonth(d.getMonth()-5+k);return iso(d).slice(0,7)}),mv=ms.map(m=>{const q=base.filter(x=>x.date.slice(0,7)===m);return [m,total(q,'in'),total(q,'out')]}),mx=Math.max(1,...mv.flatMap(v=>[v[1],v[2]])),sh=n=>n?new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n):'';
  const chart=`<div class="mch">${mv.map(([m,a,b])=>`<div class="${m===mon&&!all?'sel':''}"><div class="bars"><span class="in" style="height:${a/mx*100}%" title="${T('In','دخل')}: ${egp(a)}"><em>${sh(a)}</em></span><span class="out" style="height:${b/mx*100}%" title="${T('Out','خرج')}: ${egp(b)}"><em>${sh(b)}</em></span></div><small>${new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-GB',{month:'short'}).format(parse(m+'-01'))}</small></div>`).join('')}</div>`;
  const key=x=>by('projects',x.projectId)?.name||x.projectName||'',g=[...new Set(l.map(key))].sort((a,b)=>!a-!b||a.localeCompare(b));
  h+=`<div class="two even">${card(T('Last six months, EGP','آخر ستة أشهر بالجنيه'),chart,{side:`<span class="lgd"><i class="in"></i>${T('In','دخل')}<i class="out"></i>${T('Out','خرج')}</span>`})}${card(T('By project','حسب المشروع'),g.length?`<div class="tw"><table class="grid"><thead><tr><th>${T('Project','المشروع')}</th><th class="end">${T('In','دخل')}</th><th class="end">${T('Out','خرج')}</th><th class="end">${T('Left','الباقي')}</th></tr></thead><tbody>${g.map(n=>{const q=l.filter(x=>key(x)===n),a=total(q,'in'),b=total(q,'out'),c=Math.round((a-b)*100)/100;return `<tr><td><b><bdi>${esc(n)||T('No project','بدون مشروع')}</bdi></b></td><td class="num end">${num(a)}</td><td class="num end">${num(b)}</td><td class="num end"><b class="${c<0?'late':''}">${num(c)}</b></td></tr>`}).join('')}</tbody></table></div>`:quiet(T('Nothing to compare yet.','لا توجد حركات بعد.')))}</div>`;
  return h+card(T('Entries','الحركات'),l.length?`<div class="tw"><table class="grid"><thead><tr><th>${T('Item','البيان')}</th><th>${T('Project','المشروع')}</th><th>${T('Category','البند')}</th><th>${T('Date','التاريخ')}</th><th class="end">${T('Amount','المبلغ')}</th></tr></thead><tbody>${l.map(x=>`<tr data-openx="${x.id}"><td><span class="ico"><span class="hic ${x.kind==='in'?'ok':''}">${ic(x.kind==='in'?'arrow-down-left':'arrow-up-right')}</span><span class="tx"><button class="tname" data-act="money" data-id="${x.id}"><bdi>${esc(x.title)}</bdi></button>${x.notes?`<span class="sub"><bdi>${esc(x.notes)}</bdi></span>`:''}</span></span></td><td><bdi>${esc(key(x))}</bdi></td><td>${(MC[x.category]||MC.other)()}</td><td>${fmt(x.date)}</td><td class="num end"><b class="${x.kind==='in'?'plusv':''}">${x.kind==='in'?'+':'−'} ${egp(x.amount)}</b></td></tr>`).join('')}</tbody></table></div>`:quiet(T('Nothing recorded for this selection.','لا توجد حركات في هذا الاختيار.')),{n:l.length});
}
const num=n=>'\u2066'+new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n)+'\u2069';

/* ---------- render ---------- */
let held=false,entered=false,lastRoute='';
const route=()=>(location.hash.replace(/^#/,'')||'home').split('-');
const put=(el,h)=>{if(el&&el._h!==h){el._h=h;el.innerHTML=h}};
function render(){
  if(!entered)return;
  const ae=document.activeElement,mn=$('#main');
  if(ae&&(ae.tagName==='SELECT'||ae.type==='password')&&mn.contains(ae)){held=true;return}
  held=false;
  const [r,a,b,c]=route(),pages={home:pgHome,design:()=>pgDept('design'),site:()=>pgDept('site'),project:()=>pgProject(a,b,c),team:pgTeam,person:()=>pgPerson(a),progress:pgProgress,prefs:pgSettings,meetings:pgMeetings,data:pgData,hours:pgHours,money:pgMoney};
  let top='';
  if(dbError)top=`<div class="warn">${dbError==='permission-denied'?T('The database refused access. Check that the Firestore rules were published and use the same email as config.js.','قاعدة البيانات رفضت الدخول. تأكد أن قواعد Firestore منشورة وبنفس الإيميل الموجود في config.js.'):T('Cannot reach the database: ','تعذر الوصول لقاعدة البيانات: ')+esc(dbError)}</div>`;
  const y=scrollY,open=[...mn.querySelectorAll('details')].map(d=>d.open),same=lastRoute===location.hash,bx=mn.querySelector('.board')?.scrollLeft||0;
  const fk=ae&&mn.contains(ae)&&ae.dataset.act?`[data-act="${ae.dataset.act}"]`+['id','key','val','n','person','status'].filter(k=>ae.dataset[k]).map(k=>`[data-${k}="${CSS.escape(ae.dataset[k])}"]`).join(''):'';
  if(!same)SEL.clear();for(const k of SEL)if(!by('tasks',k))SEL.delete(k);
  mn.innerHTML=top+(loaded.size<COLS.length?quiet(T('Loading…','جاري التحميل…')):(pages[r]||pgHome)())+bulk();
  put($('#pt'),PT);
  if(same){mn.querySelectorAll('details').forEach((d,i)=>d.open=!!open[i]);const bd=mn.querySelector('.board');if(bd)bd.scrollLeft=bx;scrollTo(0,y);if(fk)mn.querySelector(fk)?.focus({preventScroll:true})}
  else{scrollTo(0,0);document.body.classList.remove('nav')}
  lastRoute=location.hash;
  const cur=r==='project'?(b||(by('projects',a)?.design===false?'site':'design')):r==='person'?'team':pages[r]?r:'home';
  document.querySelectorAll('#rail a[data-r]').forEach(e=>{e.dataset.r===cur?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current');
    const s=e.querySelector('small'),k=e.dataset.r,n=k==='design'||k==='site'?S.tasks.filter(t=>openT(t)&&active(t)&&t.dept===k).length:k==='data'?S.files.filter(f=>f.status!=='received').length:k==='meetings'?S.meetings.filter(m=>m.date===today()).length:0;if(s)s.textContent=n||''});
  const pj=S.projects.filter(p=>(p.status||'open')==='open').sort((q,z)=>(q.due||'9').localeCompare(z.due||'9'));
  put($('#pjs'),pj.length?`<p>${T('Open projects','مشاريع مفتوحة')}</p>${pj.slice(0,5).map(p=>`<a href="#project-${p.id}" ${r==='project'&&a===p.id?'aria-current="true"':''}><i class="sq" style="background:${tone(p.id)}"></i><span><bdi>${esc(p.name)}</bdi></span><small>${S.tasks.filter(t=>t.projectId===p.id&&openT(t)).length||''}</small></a>`).join('')}`:'');
  const inn=sortPeople().filter(p=>{const z=running(p.id);return z&&Date.now()-z.in<=LONG});put($('#tat'),inn.length?`<a href="#hours" class="ico" title="${T('At work now','في الشغل الآن')}">${avs(inn,4)}<span class="sub">${T(`${inn.length} at work`,`${inn.length} في الشغل`)}</span></a>`:'');
  const m=me(),x=m&&running(m.id),on=x&&Date.now()-x.in<=LONG;
  put($('#tpunch'),m?`<button class="btn ${x?'':'in'}" data-act="punch">${ic(x?'log-out':'log-in')}<span>${punchLabel(x)}</span>${on?`<b class="num">${dur(len(x))}</b>`:''}</button>`:S.people.length?`<a class="btn" href="#hours">${ic('log-in')}<span>Check in</span></a>`:'');
  put($('#tme'),`<summary aria-label="${T('Who is using this device','مين بيستخدم الجهاز')}">${m?av(m):`<span class="av none">${ic('user')}</span>`}</summary><div class="pop"><p>${T('Who is using this device?','مين بيستخدم الجهاز؟')}</p>${sortPeople().map(p=>`<button data-act="iam" data-id="${p.id}">${av(p,'xs')}<bdi>${esc(p.name)}</bdi>${m&&m.id===p.id?ic('check'):''}</button>`).join('')||quiet(T('Add people in Team first.','أضف الأشخاص من صفحة الفريق أولًا.'))}</div>`);
  const smp=S.people.some(p=>p.sample)||S.tasks.some(p=>p.sample),any=S.people.length||S.projects.length;
  put($('#note'),LIVE?'':`<p>${TRIAL?T('Trial copy, saved in this browser only.','نسخة تجربة. ما تضيفه يبقى في هذا المتصفح.'):T('Not connected yet. Data stays on this device.','غير متصلة بعد. البيانات على هذا الجهاز.')}</p>${smp?`<button data-act="unsample">${T('Clear sample data','امسح البيانات التجريبية')}</button>`:any?'':`<button data-act="sample">${T('Add sample data','أضف بيانات تجريبية')}</button>`}`);
}
const GROUPS=[[()=>T('Work','الشغل'),[['home',()=>T('Overview','نظرة عامة'),'layout-dashboard'],['design',DP.design,'pencil-ruler'],['site',DP.site,'hard-hat']]],[()=>T('Clients','العملاء'),[['meetings',()=>T('Meetings','الاجتماعات'),'calendar-days'],['data',()=>T('Client data','بيانات العميل'),'folder-input']]],[()=>T('Studio','الاستوديو'),[['team',()=>T('Team','الفريق'),'users'],['hours',()=>T('Work hours','ساعات العمل'),'clock'],['progress',()=>T('Progress','الإنجاز'),'activity'],['money',()=>T('Money','الحسابات'),'wallet']]]];
function shell(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $('#rail').innerHTML=`<a class="ws" href="#home"><img src="icon.svg" alt=""><span><b>RO5</b><small>Architecture Studio</small></span></a><div class="search">${ic('search')}<input id="q" type="search" autocomplete="off" placeholder="${T('Search','بحث')}" aria-label="${T('Search tasks, projects and people','ابحث عن مهمة أو مشروع أو شخص')}"><kbd>Ctrl K</kbd><div class="pop" id="qr" hidden></div></div><nav>${GROUPS.map(([g,l])=>`<p>${g()}</p>${l.map(([k,n,i])=>`<a href="#${k}" data-r="${k}">${ic(i)}<span>${n()}</span>${k==='money'?ic('lock','lk'):'<small></small>'}</a>`).join('')}`).join('')}<div id="pjs"></div></nav><div class="foot"><div id="note"></div><a href="#prefs" data-r="prefs">${ic('settings')}<span>${T('Settings','الإعدادات')}</span></a></div>`;
  const add=[['newtask','list-checks',T('Task','مهمة')],['newproject','folder-plus',T('Project','مشروع')],['newmeeting','calendar-days',T('Meeting','اجتماع')],['newfile','folder-input',T('Client data','بيانات عميل')],['newperson','user-plus',T('Person','شخص')]];
  $('#top').innerHTML=`<button class="ib menu" data-act="nav" aria-label="${T('Menu','القائمة')}">${ic('menu')}</button><div id="pt"></div><div id="tat"></div><div id="tpunch"></div><details class="mn" id="tme"></details><details class="mn"><summary class="btn pri">${ic('plus')}<span>${T('New','جديد')}</span></summary><div class="pop">${add.map(([a,i,l])=>`<button data-act="${a}">${ic(i)}${l}</button>`).join('')}</div></details>`;
}
function find(q){
  const box=$('#qr');q=q.trim().toLowerCase();if(!q){box.hidden=true;return}
  const m=s=>String(s||'').toLowerCase().includes(q),r=[...S.projects.filter(p=>m(p.name)||m(p.client)).slice(0,4).map(p=>`<a href="#project-${p.id}">${tile(p)}<span class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="sub">${T('Project','مشروع')}</span></span></a>`),...S.people.filter(p=>m(p.name)||m(p.role)).slice(0,3).map(p=>`<a href="#person-${p.id}">${av(p,'sm')}<span class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="sub"><bdi>${esc(p.role||'')}</bdi></span></span></a>`),...S.tasks.filter(t=>m(t.title)||m(t.note)).slice(0,6).map(t=>`<button data-act="task" data-id="${t.id}">${ic('list-checks')}<span class="tx"><b><bdi>${esc(t.title)}</bdi></b><span class="sub"><bdi>${esc(by('projects',t.projectId)?.name||'')}</bdi></span></span></button>`)];
  box.innerHTML=r.join('')||quiet(T('No results.','لا توجد نتائج.'));box.hidden=false;
}
/* ---------- hours and money ---------- */
/* ---------- work hours ---------- */
const DAY=864e5,LONG=16*36e5;
const dur=ms=>{const m=Math.max(0,Math.floor(ms/6e4));return T(`${Math.floor(m/60)}h ${m%60}m`,`${Math.floor(m/60)} س ${m%60} د`)};
const hm=ms=>{const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const running=id=>S.shifts.filter(x=>x.personId===id&&!x.out).sort((a,b)=>b.in-a.in)[0];
const me=()=>by('people',ls.get('me',''));
const len=x=>x.out?x.out-x.in:(Date.now()-x.in>LONG?0:Date.now()-x.in);
function punch(){
  const p=me();if(!p)return;const x=running(p.id),n=Date.now();
  if(x&&n-x.in>LONG)return dShift(x);
  if(x){write([['shifts',x.id,{out:Math.max(n,x.in)}]]);toast(T('Checked out: ','تم تسجيل الانصراف: ')+dur(n-x.in))}
  else{write([['shifts',uid(),{personId:p.id,name:p.name,date:today(),in:n,out:0,edited:false}]]);toast(T('Checked in at ','تم تسجيل الحضور ')+clock(hm(n)))}
}
const punchLabel=x=>x?(Date.now()-x.in>LONG?T('Set check-out time','حدد وقت الانصراف'):'Check out'):'Check in';
function dShift(z){
  const v=z||{personId:U.hp||ls.get('me',''),date:today()};
  dialog(z?T('Edit hours','تعديل الساعات'):T('Add missed hours','إضافة ساعات منسية'),
  `<label>${T('Person','الشخص')}<select name="personId">${z&&!by('people',v.personId)?opt(v.personId,esc(v.name),v.personId):''}${sortPeople().map(q=>opt(q.id,esc(q.name),v.personId)).join('')}</select></label>
  <label>${T('Day','اليوم')}<input type="date" name="date" value="${esc(v.date)}"></label>
  <label>Check in<input type="time" name="a" value="${z?hm(z.in):''}"></label>
  <label>Check out<input type="time" name="b" value="${z&&z.out?hm(z.out):''}"></label>
  <p class="full" style="color:var(--mute)">${T('If check-out is earlier than check-in, it counts as the next day. Hours changed by hand are marked Edited.','لو الانصراف أبكر من الحضور يتحسب في اليوم التالي. الساعات المعدلة يدويًا تظهر عليها علامة معدّل.')}</p>`,
  f=>{if(!f.personId)return T('Choose a person.','اختر الشخص.');if(!f.date||!f.a)return T('Set the day and check-in time.','حدد اليوم ووقت الحضور.');if(!f.b&&!(z&&!z.out))return T('Set the check-out time.','حدد وقت الانصراف.');if(f.a===f.b)return T('Check-in and check-out are the same.','وقت الحضور والانصراف متساويان.');
    const at=t=>{const d=parse(f.date),[h,m]=t.split(':');d.setHours(+h,+m,0,0);return d},i=at(f.a),o=f.b?at(f.b):null;if(o&&o<i)o.setDate(o.getDate()+1);
    if(i>Date.now()||(o&&o>Date.now()+6e4))return T('That time has not happened yet.','هذا الوقت لم يأتِ بعد.');
    const s1=+i,e1=o?+o:Date.now();if(S.shifts.some(q=>q.personId===f.personId&&(!z||q.id!==z.id)&&s1<(q.out||q.in+len(q))-6e4&&e1>q.in+6e4))return T('These hours overlap another check-in for this person.','هذه الساعات متداخلة مع حضور آخر لنفس الشخص.');
    const q=by('people',f.personId);write([['shifts',z?z.id:uid(),{personId:f.personId,name:q?q.name:v.name||'',date:f.date,in:s1,out:o?+o:0,edited:true}]]);toast(T('Hours saved','تم حفظ الساعات'))},
  z&&(()=>{write([['shifts',z.id,null]]);toast(T('Hours deleted','تم حذف الساعات'))}),T('Delete these hours for good','تأكيد حذف الساعات نهائيًا'));
}
const MC={client:()=>T('Client payment','دفعة من عميل'),salary:()=>T('Salaries','مرتبات'),materials:()=>T('Materials','خامات'),contractor:()=>T('Contractors','مقاولين'),transport:()=>T('Transport','مواصلات ونقل'),tools:()=>T('Software and equipment','برامج ومعدات'),bills:()=>T('Rent and bills','إيجار وفواتير'),other:()=>T('Other','أخرى')};
const egp=n=>'\u2066'+new Intl.NumberFormat('en-US',{maximumFractionDigits:2,minimumFractionDigits:n%1?2:0}).format(n)+'\u2069'+T(' EGP',' ج.م');
const total=(l,k)=>Math.round(l.filter(x=>x.kind===k).reduce((a,x)=>a+x.amount*100,0))/100;
const toNum=t=>{const v=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[,٬\s]/g,'');return /^\d+(\.\d{1,2})?$/.test(v)?Number(v):NaN};
function dMoney(x,kind){
  const v=x||{kind,amount:'',date:today(),title:'',category:kind==='in'?'client':'materials',projectId:U.mp,notes:''};
  dialog(x?T('Edit entry','تعديل الحركة'):kind==='in'?T('Add money in','إضافة دخل'):T('Add expense','إضافة مصروف'),
  `<label class="full">${T('Item','البيان')}<input name="title" value="${esc(v.title)}" dir="auto" maxlength="200"></label>
  <label>${T('Amount in EGP','المبلغ بالجنيه')}<input name="amount" inputmode="decimal" dir="ltr" value="${esc(v.amount)}"></label>
  <label>${T('Date','التاريخ')}<input type="date" name="date" value="${esc(v.date)}"></label>
  <label>${T('Type','النوع')}<select name="kind">${opt('in',T('Money in','دخل'),v.kind)}${opt('out',T('Expense','مصروف'),v.kind)}</select></label>
  <label>${T('Category','البند')}<select name="category">${Object.keys(MC).map(k=>opt(k,MC[k](),v.category)).join('')}</select></label>
  <label class="full">${T('Project','المشروع')}<select name="projectId">${projOpts(v.projectId)}</select></label>
  <label class="full">${T('Notes','ملاحظات')}<textarea name="notes" dir="auto">${esc(v.notes)}</textarea></label>`,
  f=>{const a=toNum(f.amount);if(!f.title.trim())return T('Write what the money was for.','اكتب البيان.');if(!(a>0&&a<1e12))return T('Write the amount as a number, for example 2500.','اكتب المبلغ كرقم، مثلًا 2500.');if(!f.date)return T('Choose a date.','اختر التاريخ.');
    const pr=by('projects',f.projectId);write([['money',x?x.id:uid(),{kind:f.kind,amount:a,date:f.date,title:f.title.trim(),category:f.category,projectId:f.projectId,projectName:pr?pr.name:'',notes:f.notes.trim(),...(x?{}:{createdAt:Date.now()})}]]);toast(T('Entry saved','تم حفظ الحركة'))},
  x&&(()=>{write([['money',x.id,null]]);toast(T('Entry deleted','تم حذف الحركة'))}),T('Delete this entry for good','تأكيد حذف الحركة نهائيًا'));
}
// Without a database both passwords live in this browser, as salted hashes.
async function trialPass(p,key){
  const hash=async salt=>{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:150000},k,256))))};
  const old=ls.get(key,'');
  if(!old){if(p.length<6)throw{code:'short'};const salt=uid()+uid();ls.set(key,salt+'|'+await hash(salt))}
  else{const[salt,h]=old.split('|');if(await hash(salt)!==h)throw{code:'wrong-password'}}
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='mf')return;e.preventDefault();const i=$('#mpw'),b=e.target.querySelector('button'),er=e.target.closest('.gate').querySelector('.err');b.disabled=true;er.textContent='';
  try{if(!LIVE){await trialPass(i.value,'mpw');mopen=true}else await FB.signInWithEmailAndPassword(mauth,CFG.moneyEmail,i.value);i.blur();render()}catch(x){b.disabled=false;er.textContent=authMsg(x.code||'');i.select()}
});
setInterval(()=>{if(entered&&!$('#dlg').open)render()},30000);
function pgSettings(){
  const set=(t,p,b)=>`<section class="card set"><div><h2>${t}</h2><p class="sub">${p}</p></div><div class="acts">${b}</div></section>`;
  return head(T('Settings','الإعدادات'),'','','settings')+`<div class="stack thin">`+set(T('This device','هذا الجهاز'),T('Choose your name so check in and the overview are yours.','اختر اسمك ليكون الحضور والنظرة العامة خاصين بك.'),pick('me',ls.get('me',''),[['',T('No one','لا أحد')],...sortPeople().map(p=>[p.id,esc(p.name)])],T('Name','الاسم')))+
  (TRIAL?'':set(T('Backup','نسخة احتياطية'),T('Save everything except Money to a file, or bring a saved file back. Importing adds to what is here and replaces items that match.','احفظ كل البيانات ما عدا الحسابات في ملف، أو استرجع ملفًا محفوظًا. الاسترجاع يضيف على الموجود ويستبدل العناصر المتطابقة.'),btn(T('Save backup','حفظ نسخة'),'export')+btn(T('Import backup','استرجاع نسخة'),'import')+'<input type="file" id="imp" accept=".json" hidden>'))+
  set(T('Password','الباسورد'),!LIVE?T('One password opens the app and another opens Money. On this copy both belong to this browser only.','باسورد للتطبيق وباسورد للحسابات، في هذا المتصفح فقط.'):T('The team shares one password, and Money has its own. Change either in Firebase, under Authentication, Users.','الفريق له باسورد واحد، والحسابات لها باسورد خاص. لتغيير أي منهما: Firebase ثم Authentication ثم Users.'),btn(T('Lock this device','قفل هذا الجهاز'),'lock','lock'))+'</div>';
}

function enter(){entered=true;$('#login').hidden=true;$('#app').hidden=false;shell();render()}
const authMsg=c=>c==='short'?T('Use at least 6 characters.','اكتب 6 حروف على الأقل.'):/wrong-password|invalid-credential|invalid-login|user-not-found/.test(c)?T('That password is not right.','الباسورد غير صحيح.'):/too-many/.test(c)?T('Too many tries. Wait a few minutes, then try again.','محاولات كثيرة. انتظر بضع دقائق ثم حاول مرة أخرى.'):/network/.test(c)?T('No connection. Check the internet and try again.','لا يوجد اتصال. تأكد من الإنترنت وحاول مرة أخرى.'):T('Could not sign in: ','تعذر الدخول: ')+c;
function showLogin(){
  entered=false;$('#app').hidden=true;$('#login').hidden=false;if($('#dlg').open)$('#dlg').close();
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  const first=!LIVE&&!ls.get('tpw','');
  $('#login').innerHTML=gate('lf','pw',first);$('#pw').focus();
  $('#lf').onsubmit=async e=>{e.preventDefault();const i=$('#pw'),b=$('#lf button'),er=$('#login .err');b.disabled=true;er.textContent='';
    try{if(LIVE)await FB.signInWithEmailAndPassword(auth,CFG.loginEmail,i.value);else{await trialPass(i.value,'tpw');enter()}}
    catch(x){b.disabled=false;er.textContent=authMsg(x.code||'');i.select()}};
}

/* ---------- dialogs ---------- */
let onSave=null,onDel=null;
const opt=(v,l,c)=>`<option value="${esc(v)}" ${v===c?'selected':''}>${l}</option>`;
function dialog(title,body,save,del,delText){
  onSave=save;onDel=del;
  $('#dlg').innerHTML=`<form novalidate><header><h2>${title}</h2><button type="button" class="ib" data-act="close" aria-label="${T('Close','إغلاق')}">${ic('x')}</button></header><div class="body">${body}<p class="ferr" role="alert" hidden></p></div><footer>${del?`<button type="button" class="btn danger" data-act="del" data-sure="${esc(delText)}">${T('Delete','حذف')}</button>`:''}<button type="button" class="btn end" data-act="close">${T('Cancel','إلغاء')}</button><button class="btn pri" id="save">${T('Save','حفظ')}</button></footer></form>`;
  $('#dlg').showModal();$('#dlg').querySelector('input,select,textarea').focus();
  $('#dlg form').onsubmit=e=>{e.preventDefault();const er=onSave(Object.fromEntries(new FormData(e.target)));if(er){const p=$('#dlg .ferr');p.textContent=er;p.hidden=false}else $('#dlg').close()};
}
function dTask(t,pre={}){
  const pr=by('projects',pre.projectId),one=pr&&(!pr.design?'site':!pr.site?'design':'');
  const who=by('people',pre.personId),wd=who&&who.dept!=='both'?who.dept:'';
  const v=t||{title:'',dept:pre.dept||one||wd||'design',status:pre.status||'todo',due:'',note:'',projectId:pre.projectId||'',personId:pre.personId||''};
  const ps=S.projects.filter(p=>(p.status||'open')!=='closed'||p.id===v.projectId).sort((a,b)=>a.name.localeCompare(b.name));
  dialog(t?T('Edit task','تعديل المهمة'):T('Add task','إضافة مهمة'),
  `<label class="full">${T('Task','المهمة')}<input name="title" value="${esc(v.title)}" dir="auto" maxlength="200"></label>
  <label>${T('Project','المشروع')}<select name="projectId">${opt('',T('No project','بدون مشروع'),v.projectId)}${ps.map(p=>opt(p.id,esc(p.name),v.projectId)).join('')}</select></label>
  <label>${T('Section','القطاع')}<select name="dept">${Object.keys(DP).map(k=>opt(k,DP[k](),v.dept)).join('')}</select></label>
  <label>${T('Person','المسؤول')}<select name="personId">${opt('',T('Unassigned','بدون مسؤول'),v.personId)}${sortPeople().map(p=>opt(p.id,esc(p.name),v.personId)).join('')}</select></label>
  <label>${T('Status','الحالة')}<select name="status">${Object.keys(ST).map(k=>opt(k,ST[k](),v.status)).join('')}</select></label>
  <label>${T('Due','التسليم')}<input type="date" name="due" value="${esc(v.due)}"></label>
  <label class="full">${T('Latest update','آخر تحديث')}<textarea name="note" dir="auto">${esc(v.note)}</textarea></label>`,
  f=>{f.title=f.title.trim();f.note=f.note.trim();if(!f.title)return T('Write the task name.','اكتب اسم المهمة.');
    const id=t?t.id:uid(),ops=[],p=by('projects',f.projectId);
    if(p&&!p[f.dept])ops.push(['projects',p.id,{[f.dept]:true}]);
    ops.push(['tasks',id,{...f,...doneBits(f.status,t),...(t?{}:{createdAt:Date.now()})}]);
    if(f.note&&(!t||f.note!==(t.note||'')))ops.push(['logs',uid(),{personId:f.personId,taskId:id,date:today(),text:f.note,createdAt:Date.now()}]);
    write(ops);toast(T('Task saved','تم حفظ المهمة'))},
  t&&(()=>{write([['tasks',t.id,null]]);toast(T('Task deleted','تم حذف المهمة'))}),T('Delete this task for good','تأكيد حذف المهمة نهائيًا'));
}
const doneBits=(st,t)=>st==='done'?(t&&t.status==='done'?{}:{doneOn:today(),doneAt:Date.now()}):{doneOn:'',doneAt:0};
function dProject(p,d){
  const v=p||{name:'',client:'',due:'',status:'open',notes:'',design:d!=='site',site:d==='site'},n=p?S.tasks.filter(t=>t.projectId===p.id).length:0;
  dialog(p?T('Edit project','تعديل المشروع'):T('Add project','إضافة مشروع'),
  `<label class="full">${T('Project name','اسم المشروع')}<input name="name" value="${esc(v.name)}" dir="auto" maxlength="120"></label>
  <label>${T('Client','العميل')}<input name="client" value="${esc(v.client)}" dir="auto" maxlength="120"></label>
  <label>${T('Delivery','التسليم')}<input type="date" name="due" value="${esc(v.due)}"></label>
  <fieldset><legend>${T('Sections','القطاعات')}</legend><div class="checks"><label><input type="checkbox" name="design" ${v.design?'checked':''}>${DP.design()}</label><label><input type="checkbox" name="site" ${v.site?'checked':''}>${DP.site()}</label></div></fieldset>
  <label>${T('Status','الحالة')}<select name="status">${Object.keys(PST).map(k=>opt(k,PST[k](),v.status||'open')).join('')}</select></label>
  <div class="full cvf"><img id="cvp" src="${cover(p||{id:'new'})}" alt=""><label class="btn">${ic('image')}${T('Upload project photo','ارفع صورة المشروع')}<input type="file" id="cvi" accept="image/*"></label><input type="hidden" name="cover" value="${esc(v.cover||'')}"></div>
  <label class="full">${T('Notes','ملاحظات')}<textarea name="notes" dir="auto">${esc(v.notes)}</textarea></label>`,
  f=>{f.name=f.name.trim();f.client=f.client.trim();f.design=!!f.design;f.site=!!f.site;if(!f.name)return T('Write the project name.','اكتب اسم المشروع.');if(!f.design&&!f.site)return T('Choose at least one section.','اختر قطاعًا واحدًا على الأقل.');
    for(const k of ['design','site'])if(p&&!f[k]&&S.tasks.some(t=>t.projectId===p.id&&t.dept===k))return T(`This project still has ${DP[k]()} tasks. Move or delete them first.`,`المشروع لسه فيه مهام في قطاع ${DP[k]()}. انقلها أو احذفها أولًا.`);
    write([['projects',p?p.id:uid(),{...f,...(p?{}:{createdAt:Date.now()})}]]);toast(T('Project saved','تم حفظ المشروع'))},
  p&&(()=>{const b=p.design?'design':'site';write([['projects',p.id,null],...S.tasks.filter(t=>t.projectId===p.id).map(t=>['tasks',t.id,null]),...['meetings','files'].flatMap(c=>S[c].filter(x=>x.projectId===p.id).map(x=>[c,x.id,{projectId:''}]))]);location.hash='#'+b;toast(T('Project deleted','تم حذف المشروع'))}),T(`Delete project and its ${n} tasks`,`تأكيد حذف المشروع و${n} مهمة`));
}
function dPerson(p,d){
  const v=p||{name:'',role:'',dept:d||'design'};
  dialog(p?T('Edit person','تعديل البيانات'):T('Add person','إضافة شخص'),
  `<label class="full">${T('Name','الاسم')}<input name="name" value="${esc(v.name)}" dir="auto" maxlength="80"></label>
  <label>${T('Role','الوظيفة')}<input name="role" value="${esc(v.role)}" dir="auto" maxlength="80"></label>
  <label>${T('Section','القطاع')}<select name="dept">${opt('design',DP.design(),v.dept)}${opt('site',DP.site(),v.dept)}${opt('both',T('Design and Site','التصميم والموقع'),v.dept)}</select></label>`,
  f=>{f.name=f.name.trim();f.role=f.role.trim();if(!f.name)return T('Write the name.','اكتب الاسم.');write([['people',p?p.id:uid(),f]]);toast(T('Person saved','تم الحفظ'))},
  p&&(()=>{write([['people',p.id,null],...S.tasks.filter(t=>t.personId===p.id).map(t=>['tasks',t.id,{personId:''}]),...S.meetings.filter(m=>(m.personIds||[]).includes(p.id)).map(m=>['meetings',m.id,{personIds:m.personIds.filter(i=>i!==p.id)}])]);location.hash='#team';toast(T('Person removed','تم الحذف'))}),T('Remove person, keep tasks unassigned','تأكيد الحذف، والمهام تبقى بدون مسؤول'));
}
const projOpts=c=>opt('',T('No project','بدون مشروع'),c)+S.projects.filter(p=>(p.status||'open')!=='closed'||p.id===c).sort((a,b)=>a.name.localeCompare(b.name)).map(p=>opt(p.id,esc(p.name),c)).join('');
function dMeeting(m,pr,dt){
  const v=m||{title:'',date:dt||today(),time:'',place:'',projectId:pr||'',personIds:[],notes:''};
  dialog(m?T('Edit meeting','تعديل الاجتماع'):T('Add meeting','إضافة اجتماع'),
  `<label class="full">${T('Meeting','الاجتماع')}<input name="title" value="${esc(v.title)}" dir="auto" maxlength="200"></label>
  <label>${T('Date','التاريخ')}<input type="date" name="date" value="${esc(v.date)}"></label>
  <label>${T('Time','الوقت')}<input type="time" name="time" value="${esc(v.time)}"></label>
  <label>${T('Project','المشروع')}<select name="projectId">${projOpts(v.projectId)}</select></label>
  <label>${T('Place or link','المكان أو اللينك')}<input name="place" value="${esc(v.place)}" dir="auto"></label>
  ${S.people.length?`<fieldset class="full"><legend>${T('Attending','الحضور')}</legend><div class="checks wrap">${sortPeople().map(p=>`<label><input type="checkbox" name="w_${p.id}" ${(v.personIds||[]).includes(p.id)?'checked':''}><bdi>${esc(p.name)}</bdi></label>`).join('')}</div></fieldset>`:''}
  <label class="full">${T('Notes and decisions','ملاحظات وقرارات')}<textarea name="notes" dir="auto">${esc(v.notes)}</textarea></label>`,
  f=>{const o={title:f.title.trim(),date:f.date,time:f.time,place:f.place.trim(),projectId:f.projectId,notes:f.notes.trim(),personIds:S.people.filter(p=>f['w_'+p.id]).map(p=>p.id)};
    if(!o.title)return T('Write what the meeting is about.','اكتب موضوع الاجتماع.');if(!o.date)return T('Choose a date.','اختر التاريخ.');write([['meetings',m?m.id:uid(),o]]);toast(T('Meeting saved','تم حفظ الاجتماع'))},
  m&&(()=>{write([['meetings',m.id,null]]);toast(T('Meeting deleted','تم حذف الاجتماع'))}),T('Delete this meeting for good','تأكيد حذف الاجتماع نهائيًا'));
}
function dFile(x,pr){
  const v=x||{title:'',type:'drawings',status:'received',date:today(),link:'',projectId:pr||'',notes:''};
  dialog(x?T('Edit client data','تعديل البيانات'):T('Add client data','إضافة بيانات'),
  `<label class="full">${T('Item','البيان')}<input name="title" value="${esc(v.title)}" dir="auto" maxlength="200"></label>
  <label>${T('Project','المشروع')}<select name="projectId">${projOpts(v.projectId)}</select></label>
  <label>${T('Type','النوع')}<select name="type">${Object.keys(FT).map(k=>opt(k,FT[k](),v.type)).join('')}</select></label>
  <label>${T('Status','الحالة')}<select name="status">${Object.keys(FS).map(k=>opt(k,FS[k](),v.status)).join('')}</select></label>
  <label>${T('Date received or asked for','تاريخ الاستلام أو الطلب')}<input type="date" name="date" value="${esc(v.date)}"></label>
  <label class="full">${T('Link to the file (Google Drive, OneDrive)','لينك الملف (Google Drive أو OneDrive)')}<input name="link" value="${esc(v.link)}" dir="ltr" placeholder="https://"></label>
  <label class="full">${T('Notes','ملاحظات')}<textarea name="notes" dir="auto">${esc(v.notes)}</textarea></label>`,
  f=>{f.title=f.title.trim();f.link=f.link.trim();f.notes=f.notes.trim();if(!f.title)return T('Write what the client sent.','اكتب ما أرسله العميل.');if(f.link&&!link(f.link))return T('The link must start with https://','اللينك لازم يبدأ بـ https://');write([['files',x?x.id:uid(),f]]);toast(T('Client data saved','تم حفظ البيانات'))},
  x&&(()=>{write([['files',x.id,null]]);toast(T('Client data deleted','تم حذف البيانات'))}),T('Delete this record for good','تأكيد حذف البيان نهائيًا'));
}
function dLog(l){
  const v=l||{personId:U.person,taskId:'',date:today(),text:''};
  dialog(l?T('Edit update','تعديل التحديث'):T('Log progress','تسجيل إنجاز'),
  `<label>${T('Person','الشخص')}<select name="personId">${sortPeople().map(p=>opt(p.id,esc(p.name),v.personId)).join('')}</select></label>
  <label>${T('Date','التاريخ')}<input type="date" name="date" value="${esc(v.date)}"></label>
  <label class="full">${T('Task','المهمة')}<select name="taskId">${opt('',T('No task','بدون مهمة'),v.taskId)}${S.tasks.filter(t=>openT(t)||t.id===v.taskId).map(t=>opt(t.id,esc(t.title),v.taskId)).join('')}</select></label>
  <label class="full">${T('What was done','ما الذي تم')}<textarea name="text" dir="auto">${esc(v.text)}</textarea></label>`,
  f=>{f.text=f.text.trim();if(!f.text)return T('Write what was done.','اكتب ما الذي تم.');if(!f.date)return T('Choose a date.','اختر التاريخ.');write([['logs',l?l.id:uid(),{...f,...(l?{}:{createdAt:Date.now()})}]]);toast(T('Progress logged','تم تسجيل الإنجاز'))},
  l&&(()=>{write([['logs',l.id,null]]);toast(T('Update deleted','تم حذف التحديث'))}),T('Delete this update for good','تأكيد حذف التحديث نهائيًا'));
}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)}

/* ---------- actions ---------- */
// Photos are shrunk before saving so they fit in the database.
async function shrink(f){const b=await createImageBitmap(f),k=Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.72)}
const setStatus=(id,s)=>{const t=by('tasks',id);if(t)write([['tasks',id,{status:s,...doneBits(s,t)}]])};
const ACT={
  tick:e=>{const t=by('tasks',e.id);if(t)setStatus(e.id,t.status==='done'?'doing':'done')},
  task:e=>{const t=by('tasks',e.id);t&&dTask(t)},
  newtask:e=>dTask(null,{personId:e.person,projectId:e.project,dept:e.dept,status:e.status}),
  project:e=>dProject(by('projects',e.id)),newproject:e=>dProject(null,e.dept),
  person:e=>dPerson(by('people',e.id)),newperson:e=>dPerson(null,e.dept),
  log:e=>dLog(by('logs',e.id)),newlog:()=>dLog(),
  meeting:e=>{const m=by('meetings',e.id);m&&dMeeting(m)},newmeeting:e=>dMeeting(null,e.project,e.date),
  file:e=>{const f=by('files',e.id);f&&dFile(f)},newfile:e=>dFile(null,e.project),
  got:e=>{write([['files',e.id,{status:'received',date:today()}]]);toast(T('Marked received','تم تسجيل الاستلام'))},
  money:e=>{const x=by('money',e.id);x&&dMoney(x)},newin:()=>dMoney(null,'in'),newout:()=>dMoney(null,'out'),mlock:()=>{if(LIVE)FB.signOut(mauth);else{mopen=false;render()}},
  mm:e=>{if(e.n){const d=parse((U.mm||today().slice(0,7))+'-01');d.setMonth(d.getMonth()+ +e.n);U.mm=iso(d).slice(0,7)}else U.mm=e.v;render()},
  sel:e=>{SEL.has(e.id)?SEL.delete(e.id):SEL.add(e.id);render()},selall:e=>{const l=e.ids.split(' '),all=l.every(i=>SEL.has(i));l.forEach(i=>all?SEL.delete(i):SEL.add(i));render()},selnone:()=>{SEL.clear();render()},
  bulkdel:(e,b)=>{if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent=e.sure;return}const l=[...SEL];SEL.clear();write(l.map(i=>['tasks',i,null]));toast(T(`${l.length} tasks deleted`,`تم حذف ${l.length} مهمة`))},
  punch,iam:e=>{ls.set('me',e.id);render()},notme:()=>{ls.del('me');render()},
  hperson:e=>{U.hp=e.id;render()},shift:e=>{const z=by('shifts',e.id);z&&dShift(z)},newshift:()=>dShift(),
  month:e=>{const d=parse((U.month||today().slice(0,7))+'-01');d.setMonth(d.getMonth()+ +e.n);U.month=iso(d).slice(0,7);render()},
  close:()=>$('#dlg').close(),
  del:(e,b)=>{if(b.classList.contains('sure')){$('#dlg').close();onDel()}else{b.classList.add('sure');b.textContent=e.sure}},
  set:e=>{U[e.key]=e.val;if(e.key==='dview'||e.key==='pview')ls.set(e.key+'2',e.val);render()},
  go:e=>{location.hash=e.href},
  cal:e=>{const n=+e.n,d=parse((U.cal||today().slice(0,7))+'-01');d.setMonth(d.getMonth()+n);U.cal=n?iso(d).slice(0,7):'';render()},
  nav:()=>document.body.classList.toggle('nav'),
  lock:()=>{if(LIVE)FB.signOut(auth);else{mopen=false;showLogin()}},
  export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries(COLS.map(c=>[c,S[c]])),null,1)],{type:'application/json'}));a.download='ro5-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},
  import:()=>$('#imp').click(),
  sample,unsample:()=>{write([...COLS,'money'].flatMap(c=>S[c].filter(x=>x.sample).map(x=>[c,x.id,null])))}
};
document.addEventListener('click',e=>{
  document.querySelectorAll('details.mn[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('.pop button'))d.open=false});
  if(!e.target.closest('.search')||e.target.closest('#qr a,#qr button')){const q=$('#qr');if(q&&!q.hidden){q.hidden=true;$('#q').value=''}}
  if(document.body.classList.contains('nav')&&!e.target.closest('#rail,[data-act=nav]'))document.body.classList.remove('nav');
  if(e.target===$('#dlg')){$('#dlg').close();return}
  const b=e.target.closest('[data-act]');if(b){ACT[b.dataset.act](b.dataset,b);return}
  if(e.target.closest('a,button,select,input,label'))return;
  const o=e.target.closest('[data-open],[data-openm],[data-openf],[data-openx]');if(!o)return;const d=o.dataset;
  if(d.open)ACT.task({id:d.open});else if(d.openm)ACT.meeting({id:d.openm});else if(d.openf)ACT.file({id:d.openf});else ACT.money({id:d.openx});
});
document.addEventListener('input',e=>{if(e.target.id==='q')find(e.target.value);const g=e.target.closest('.gate form');if(g)g.querySelector('button').disabled=!e.target.value});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&$('#q')&&!$('#dlg').open){e.preventDefault();$('#q').focus()}
  if(e.target.id==='q'){if(e.key==='Enter')$('#qr').querySelector('a,button')?.click();if(e.key==='Escape'){$('#qr').hidden=true;e.target.value=''}}
  else if(e.key==='Escape')document.querySelectorAll('details.mn[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()});
});
/* drag a card to another column to change its status */
let drag='';
const lane=e=>e.target.closest&&e.target.closest('[data-drop]'),unmark=()=>document.querySelectorAll('.lane.over').forEach(l=>l.classList.remove('over'));
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-drag]');if(c){drag=c.dataset.drag;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',drag);c.classList.add('drag')}});
document.addEventListener('dragover',e=>{const l=lane(e);if(l&&drag){e.preventDefault();if(!l.classList.contains('over')){unmark();l.classList.add('over')}}});
document.addEventListener('drop',e=>{const l=lane(e);if(l&&drag){e.preventDefault();const t=by('tasks',drag);if(t&&t.status!==l.dataset.drop){setStatus(drag,l.dataset.drop);toast(T('Moved to ','تم النقل إلى ')+ST[l.dataset.drop]())}}});
document.addEventListener('dragend',()=>{drag='';unmark();document.querySelectorAll('.drag').forEach(c=>c.classList.remove('drag'))});
document.addEventListener('change',e=>{
  const x=e.target;
  if(x.id==='cvi'&&x.files[0])shrink(x.files[0]).then(u=>{$('#cvp').src=u;$('#dlg [name=cover]').value=u}).catch(()=>toast(T('That photo could not be read. Use a JPG or PNG.','تعذر قراءة الصورة. استخدم JPG أو PNG.')));
  if(x.dataset.chg==='bulk'&&x.value){const k=x.dataset.key,v=x.value,ids=[...SEL];x.blur();SEL.clear();write(ids.map(id=>['tasks',id,k==='status'?{status:v,...doneBits(v,by('tasks',id))}:{personId:v}]));toast(T(`${ids.length} tasks updated`,`تم تعديل ${ids.length} مهمة`))}
  if(x.dataset.chg==='status'){const v=x.value,id=x.dataset.id;x.blur();setStatus(id,v)}
  if(x.dataset.chg==='u'){U[x.dataset.key]=x.value;if(x.dataset.key==='person'||x.dataset.key==='me')ls.set(x.dataset.key,x.value);x.blur();render()}
  if(x.id==='imp'&&x.files[0])x.files[0].text().then(s=>{let d;try{d=JSON.parse(s)}catch(_){}
    const ok=/^[\w-]{1,64}$/,ops=d?COLS.flatMap(c=>(Array.isArray(d[c])?d[c]:[]).filter(o=>o&&ok.test(o.id)).map(o=>{const v={...o};delete v.id;if(c==='tasks'){if(!ST[v.status])v.status='todo';if(!DP[v.dept])v.dept='design'}if(c==='shifts'&&!(v.date&&+v.in))return null;if(c==='meetings'&&(!v.date||!Array.isArray(v.personIds))){v.date=v.date||today();v.personIds=[]}return [c,o.id,v]}).filter(Boolean)):[];
    if(!ops.length)return toast(T('That file is not an RO5 backup.','هذا الملف ليس نسخة RO5.'));write(ops);toast(T('Backup imported','تم استرجاع النسخة'))});
});
document.addEventListener('focusout',()=>setTimeout(()=>held&&render(),0));
addEventListener('hashchange',()=>{if(document.activeElement&&/SELECT|INPUT/.test(document.activeElement.tagName))document.activeElement.blur();render()});

function sample(){
  const d=n=>shift(today(),n),ops=[],A=T;
  const P=(id,name,role,dept)=>ops.push(['people',id,{name,role,dept,sample:true}]),J=(id,name,client,design,site,due,status='open')=>ops.push(['projects',id,{name,client,design,site,due,status,notes:'',sample:true}]);
  let n=0;const K=(projectId,personId,dept,title,status,due,note='',dn=0)=>ops.push(['tasks','sk'+(++n),{projectId,personId,dept,title,status,due:d(due),note,createdAt:n,doneOn:status==='done'?d(dn):'',doneAt:status==='done'?+parse(d(dn))+n:0,sample:true}]);
  P('s1',A('Sara Adel','سارة عادل'),A('3D artist','مصممة 3D'),'design');P('s2',A('Omar Hany','عمر هاني'),A('Architect','مهندس معماري'),'design');P('s3',A('Youssef Samir','يوسف سمير'),A('Site engineer','مهندس موقع'),'site');P('s4',A('Mona Fathy','منى فتحي'),A('Project manager','مديرة مشاريع'),'both');P('s5',A('Karim Nabil','كريم نبيل'),A('Site supervisor','مشرف موقع'),'site');
  J('j1',A('Palm Villa','فيلا النخيل'),A('Hassan family','عائلة حسن'),true,true,d(24));J('j2',A('Zayed Dental Clinic','عيادة أسنان زايد'),A('Dr. Laila Mounir','د. ليلى منير'),true,true,d(11));J('j3',A('Nile Showroom','معرض النيل'),A('Nile Furniture','النيل للأثاث'),true,true,d(46));J('j4',A('October Office','مكتب أكتوبر'),A('Delta Tech','دلتا تك'),true,false,d(33));J('j5',A('Maadi Apartment','شقة المعادي'),A('Rania Aziz','رانيا عزيز'),true,true,d(60),'hold');
  K('j1','s1','design',A('Exterior renders, 4 views','رندر الواجهات، 4 لقطات'),'doing',0,A('Two views approved, working on the night shot','لقطتين اتوافق عليهم، وشغالة على اللقطة الليلية'));K('j1','s2','design',A('Ground floor plan','مسقط الدور الأرضي'),'done',-3,'',-3);K('j1','s2','design',A('Reception details','تفاصيل الريسبشن'),'review',2);K('j1','s4','design',A('Client approval of materials','اعتماد الخامات من العميل'),'blocked',-2,A('Waiting for the client','في انتظار رد العميل'));K('j1','s1','design',A('Pool area moodboard','مودبورد منطقة المسبح'),'todo',6);
  K('j1','s3','site',A('Check block work levels','مراجعة مناسيب المباني'),'doing',-1);K('j1','s3','site',A('Electrical first fix','تأسيس الكهرباء'),'todo',5);K('j1','s5','site',A('Order marble samples','طلب عينات الرخام'),'done',-1,'',-1);K('j1','s5','site',A('Plaster east wing','محارة الجناح الشرقي'),'doing',3);
  K('j2','s1','design',A('Waiting area model','موديل منطقة الانتظار'),'done',-4,'',-4);K('j2','s1','design',A('Lighting test','تجربة الإضاءة'),'todo',3);K('j2','s2','design',A('Furniture layout','توزيع الفرش'),'done',-1,'',-1);K('j2','s2','design',A('Plumbing drawings','رسومات السباكة'),'doing',1);K('j2','s5','site',A('Gypsum ceiling','أسقف جبس'),'review',2);K('j2','s3','site',A('Hand over treatment rooms','تسليم غرف الكشف'),'todo',9);
  K('j3','s4','design',A('Concept presentation','عرض الفكرة'),'doing',6);K('j3','s2','design',A('Facade options','بدائل الواجهة'),'review',4);K('j3','s3','site',A('Site measurements','رفع مقاسات الموقع'),'done',-2,'',-2);K('j3','s5','site',A('Demolition plan','خطة الإزالة'),'blocked',4,A('Permit not issued yet','التصريح لسه ما طلعش'));
  K('j4','s1','design',A('Meeting room renders','رندر غرفة الاجتماعات'),'todo',8);K('j4','s2','design',A('Space planning','توزيع المساحات'),'done',0,'',0);
  const G=(id,personId,taskId,k,text)=>ops.push(['logs',id,{personId,taskId,date:d(k),text,createdAt:1,sample:true}]);
  G('sl1','s1','sk1',-1,A('Sent the first two views for approval','بعتت أول لقطتين للاعتماد'));G('sl2','s3','sk6',0,A('Ground floor levels checked, first floor tomorrow','مناسيب الأرضي اتراجعت، والأول بكرة'));G('sl3','s5','sk9',-2,A('Two rooms finished','غرفتين خلصوا'));
  const M=(id,title,k,time,projectId,personIds,place)=>ops.push(['meetings',id,{title,date:d(k),time,projectId,personIds,place,notes:'',sample:true}]);
  M('m1',A('Exterior review with client','مراجعة الواجهات مع العميل'),0,'18:30','j1',['s1','s4'],A('Client office','مكتب العميل'));M('m2',A('Site walk with contractor','زيارة الموقع مع المقاول'),1,'10:00','j1',['s3','s4','s5'],A('Site','الموقع'));M('m3',A('Showroom concept','عرض فكرة المعرض'),3,'13:00','j3',['s4','s2'],A('RO5 studio','استوديو RO5'));M('m4',A('Clinic handover plan','خطة تسليم العيادة'),5,'11:30','j2',['s3','s5'],A('Site','الموقع'));M('m5',A('Kick-off meeting','اجتماع البداية'),-6,'12:00','j4',['s4','s2'],'');
  const F=(id,projectId,title,type,status,k)=>ops.push(['files',id,{projectId,title,type,status,date:d(k),link:'',notes:'',sample:true}]);
  F('f1','j1',A('Architectural plans, DWG','المساقط المعمارية DWG'),'drawings','received',-12);F('f2','j1',A('Electrical load sheet','كشف الأحمال الكهربائية'),'papers','waiting',-9);F('f3','j2',A('Existing clinic photos','صور العيادة الحالية'),'photos','received',-5);F('f4','j3',A('Brand guidelines','دليل الهوية'),'references','waiting',-2);F('f5','j3',A('Survey of the building','رفع المبنى'),'survey','received',-3);F('f6','j4',A('Signed contract','العقد الموقع'),'papers','received',-8);
  const Q=(id,kind,amount,k,title,category,projectId)=>ops.push(['money',id,{kind,amount,date:d(k),title,category,projectId,projectName:'',notes:'',createdAt:1,sample:true}]);
  Q('q1','in',50000,-10,A('Villa, second payment','الفيلا، الدفعة الثانية'),'client','j1');Q('q2','out',18500,-6,A('Marble deposit','مقدم الرخام'),'materials','j1');Q('q3','in',20000,-5,A('Clinic design payment','دفعة تصميم العيادة'),'client','j2');Q('q4','out',3200,-3,A('Render software','برنامج الرندر'),'tools','');Q('q5','out',1250,-1,A('Site transport','مواصلات الموقع'),'transport','j3');Q('q6','in',60000,-38,A('Villa, first payment','الفيلا، الدفعة الأولى'),'client','j1');Q('q7','out',34000,-35,A('Contractor, first stage','المقاول، المرحلة الأولى'),'contractor','j1');Q('q8','in',35000,-70,A('Office advance','مقدم المكتب'),'client','j4');Q('q9','out',21000,-66,A('Rent and bills','إيجار وفواتير'),'bills','');Q('q10','in',28000,-100,A('Showroom advance','مقدم المعرض'),'client','j3');Q('q11','out',16500,-97,A('Workstation','جهاز عمل'),'tools','');
  const nm={};ops.forEach(o=>{if(o[0]==='people')nm[o[1]]=o[2].name});let h=0;
  for(let k=1;k<=22;k++){const day=parse(d(-k)).getDay();if(day===5||day===6)continue;['s1','s2','s3','s4','s5'].forEach((p,i)=>{if((k*7+i*3)%11===0)return;const at=x=>{const z=parse(d(-k));z.setHours(Math.floor(x),Math.round(x%1*60));return +z},a=8.5+((k+i)%4)*.25,b=a+7.5+((k*3+i)%5)*.4;ops.push(['shifts','h'+(++h),{personId:p,name:nm[p],date:d(-k),in:at(a),out:at(b),edited:false,sample:true}])})}
  ['s3','s1'].forEach((p,i)=>{const a=Date.now()-(i?95:205)*6e4;if(iso(new Date(a))===today())ops.push(['shifts','hn'+i,{personId:p,name:nm[p],date:today(),in:a,out:0,edited:false,sample:true}])});
  write(ops);
}

/* ---------- start ---------- */
if(LIVE){initLive();FB.onAuthStateChanged(auth,u=>{if(u){listen();enter()}else{stop();showLogin()}})}else{
  loadLocal();const all=[...COLS,'money'].flatMap(c=>S[c]);
  if(TRIAL&&ls.get('seed','')!=='2'&&all.every(x=>x.sample)){[...COLS,'money'].forEach(c=>S[c]=[]);sample()}
  if(TRIAL)ls.set('seed','2');
  showLogin();
}
})();
