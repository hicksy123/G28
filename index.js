const SPLASH = '/g-project-splash.png';
const HEADER = '/g-project-header-exact.png';
const STORE_KEY = 'g_project_training_log_v19_autosave';

const DEFAULT_WORKOUTS = [
  { day:'Day 1', title:'Heavy Bench', subtitle:'Strength + chest', exercises:[
    {name:'Bench Press', graphic:'bench', target:'Warm-up 60kg × 8, then 5 × 5', defaultWeight:75, reps:5, sets:5, warmups:[{weight:60,reps:8}]},
    {name:'Incline Dumbbell Press', graphic:'incline', target:'3 × 8–10', defaultWeight:24, reps:8, sets:3},
    {name:'Dips', graphic:'dip', target:'3 × 8–12', defaultWeight:0, reps:8, sets:3},
    {name:'Machine Chest Fly', graphic:'fly', target:'3 × 10–12', defaultWeight:79, reps:10, sets:3},
    {name:'Weighted Sit-Ups', graphic:'situp', target:'3 × 12', defaultWeight:0, reps:12, sets:3}
  ]},
  { day:'Day 2', title:'Back + Arms', subtitle:'Pull strength + arms', exercises:[
    {name:'Chin-Ups', graphic:'pullup', target:'4 × 6–10', defaultWeight:0, reps:6, sets:4},
    {name:'Diverging Lat Pulldown', graphic:'pulldown', target:'3 × 8–10', defaultWeight:55, reps:8, sets:3},
    {name:'Diverging Seated Row', graphic:'row', target:'3 × 10', defaultWeight:50, reps:10, sets:3},
    {name:'Back Extension', graphic:'backextension', target:'3 × 12', defaultWeight:0, reps:12, sets:3},
    {name:'Barbell Curls', graphic:'curl', target:'3 × 8–10', defaultWeight:20, reps:8, sets:3},
    {name:'Barbell Tricep Extension', graphic:'pressdown', target:'3 × 10–12', defaultWeight:20, reps:10, sets:3},
    {name:'Hanging Knee Raises', graphic:'situp', target:'3 × 12', defaultWeight:0, reps:12, sets:3}
  ]},
  { day:'Day 3', title:'Light Bench + Shoulders', subtitle:'Volume + arms', exercises:[
    {name:'Bench Press (Light)', graphic:'bench', target:'Warm-up 60kg × 8, then 4 × 8', defaultWeight:70, reps:8, sets:4, warmups:[{weight:60,reps:8}]},
    {name:'Shoulder Dumbbell Press', graphic:'shoulder', target:'3 × 8–10', defaultWeight:18, reps:8, sets:3},
    {name:'Lateral Raises', graphic:'lateralraise', target:'3 × 12–15', defaultWeight:8, reps:12, sets:3},
    {name:'Machine Bicep Curl', graphic:'curl', target:'2 × 10–12 + 1 breakdown set 12–10–8', defaultWeight:25, reps:12, sets:3},
    {name:'Tricep Extension', graphic:'pressdown', target:'2 × 12–15 light', defaultWeight:20, reps:12, sets:2},
    {name:'Sit-Ups / Crunches', graphic:'situp', target:'3 × 15', defaultWeight:0, reps:15, sets:3}
  ]},
  { day:'Day 4', title:'Legs', subtitle:'Lower body + ski durability', exercises:[
    {name:'Squat or Leg Press', graphic:'squat', target:'4 × 6–10', defaultWeight:80, reps:8, sets:4},
    {name:'Romanian Deadlift', graphic:'deadlift', target:'3 × 8', defaultWeight:60, reps:8, sets:3},
    {name:'Leg Extension', graphic:'legextension', target:'3 × 12', defaultWeight:35, reps:12, sets:3},
    {name:'Seated Hamstring Curl', graphic:'legcurl', target:'3 × 10–12', defaultWeight:30, reps:10, sets:3},
    {name:'Calf Raises', graphic:'calf', target:'3 × 12–15', defaultWeight:40, reps:12, sets:3},
    {name:'Plank', graphic:'plank', target:'3 × 45–60 sec', defaultWeight:0, reps:45, sets:3}
  ]}
];

const DEFAULT_CARDIO = [
  {title:'Easy Run', target:'Easy 10 km'},
  {title:'Easy + Strides', target:'10 km + strides'},
  {title:'Tempo Run', target:'Tempo / threshold'},
  {title:'Long Run', target:'Long easy run'},
  {title:'SkiErg', target:'5 min warm-up + 5 × 3 min hard / 2 min easy + 5 min cooldown'}
];

const POPULAR_EXERCISES = [
  'Bench Press','Incline Bench Press','Dumbbell Bench Press','Incline Dumbbell Press','Chest Press Machine','Machine Chest Fly','Cable Fly','Push-Ups','Dips','Overhead Press',
  'Shoulder Dumbbell Press','Lateral Raises','Rear Delt Fly','Face Pulls','Chin-Ups','Pull-Ups','Diverging Lat Pulldown','Lat Pulldown','Diverging Seated Row','Seated Cable Row',
  'Single Arm Dumbbell Row','Barbell Row','Deadlift','Romanian Deadlift','Back Extension','Barbell Curls','Dumbbell Curls','Hammer Curls','Machine Bicep Curl','Tricep Extension',
  'Barbell Tricep Extension','Cable Pressdown','Skull Crushers','Squat','Front Squat','Leg Press','Lunges','Bulgarian Split Squat','Leg Extension','Seated Hamstring Curl',
  'Lying Hamstring Curl','Calf Raises','Hip Thrust','Glute Bridge','Weighted Sit-Ups','Sit-Ups / Crunches','Hanging Knee Raises','Plank','Russian Twists','Cable Woodchop'
];
const CARDIO_OPTIONS = ['Easy Run','Easy + Strides','Tempo Run','Long Run','Intervals','Hill Repeats','SkiErg','Rowing Machine','Bike','Roller Ski'];
function clone(obj){ return JSON.parse(JSON.stringify(obj)); }
let workouts = clone(DEFAULT_WORKOUTS);
let cardio = clone(DEFAULT_CARDIO);
let state = { view:'workout', day:0, detail:null, toast:'', timer:{show:false,duration:60,seconds:60,running:false}, weekViewStart:weekStartISO(), activeWeekStart:weekStartISO(), openWeekDays:{}, moreMode:'workout', store:loadStore(), data:null };
applyConfig();
state.data = getWeekData(state.activeWeekStart);
let timerId = null;

function localISO(d=new Date()){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function today(){ return localISO(new Date()); }
function weekStartISO(d=new Date()) { const x=new Date(d); const day=(x.getDay()+6)%7; x.setHours(12,0,0,0); x.setDate(x.getDate()-day); return localISO(x); }
function addDaysISO(iso,days){ const d=new Date(iso+'T12:00:00'); d.setDate(d.getDate()+days); return localISO(d); }
function weekDates(weekKey=weekStartISO()){ const start=new Date(weekKey+'T12:00:00'); return Array.from({length:7},(_,i)=>{const d=new Date(start); d.setDate(start.getDate()+i); return localISO(d);}); }
function normaliseStoredWeekKey(key){ const d=new Date(key+'T12:00:00'); return d.getDay()===0 ? addDaysISO(key,1) : weekStartISO(d); }
function fmtDate(s){ return new Date(s+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short', day:'numeric', month:'short'}); }
function fmtWeek(s){ const dates=weekDates(s); return `${fmtDate(dates[0])} – ${fmtDate(dates[6])}`; }
function uid(){ return (crypto?.randomUUID?.() || `id_${Date.now()}_${Math.random().toString(16).slice(2)}`); }
function emptyWeek(key=weekStartISO()){ return {weekKey:key, workouts:{}, cardio:{}}; }
function loadStore(){ try { const raw=JSON.parse(localStorage.getItem(STORE_KEY)||'{}'); const key=weekStartISO(); const config=raw.config||null; if(raw.weeks){ const weeks={}; Object.entries(raw.weeks).forEach(([wk,data])=>{ const nk=normaliseStoredWeekKey(wk); weeks[nk]={...(weeks[nk]||emptyWeek(nk)), ...(data||{}), weekKey:nk, workouts:{...((weeks[nk]||{}).workouts||{}), ...((data||{}).workouts||{})}, cardio:{...((weeks[nk]||{}).cardio||{}), ...((data||{}).cardio||{})}}; }); if(!weeks[key]) weeks[key]=emptyWeek(key); return {version:22,currentWeekKey:key,weeks,config}; } const nk=normaliseStoredWeekKey(raw.weekKey||key); const migrated=emptyWeek(nk); migrated.workouts=raw.workouts||{}; migrated.cardio=raw.cardio||{}; return {version:22,currentWeekKey:key,weeks:{[migrated.weekKey]:migrated},config}; } catch { const key=weekStartISO(); return {version:22,currentWeekKey:key,weeks:{[key]:emptyWeek(key)},config:null}; }}
function applyConfig(){
  if(state.store.config){
    workouts = clone(state.store.config.workouts||DEFAULT_WORKOUTS);
    cardio = clone(state.store.config.cardio||DEFAULT_CARDIO);
  }
  workouts = workouts.slice(0,7).map((w,i)=>({day:`Day ${i+1}`, title:w.title||`Day ${i+1}`, subtitle:w.subtitle||'', exercises:(w.exercises||[]).map(normaliseExercise)}));
  cardio = cardio.map(c=>({title:c.title||'Cardio', target:c.target||'Cardio session'}));
}
function persistConfig(){ state.store.config={workouts:clone(workouts), cardio:clone(cardio)}; save(); }
function normaliseExercise(ex){ return {name:ex.name||'Custom Exercise', graphic:ex.graphic||guessGraphic(ex.name||''), target:ex.target||`${ex.sets||3} × ${ex.reps||10}`, defaultWeight:Number(ex.defaultWeight)||0, reps:Number(ex.reps)||10, sets:Number(ex.sets)||3, ...(ex.warmups?{warmups:ex.warmups}: {})}; }
function guessGraphic(name=''){ const n=name.toLowerCase(); if(n.includes('bench')||n.includes('chest')) return 'bench'; if(n.includes('pull')||n.includes('chin')||n.includes('lat')) return 'pulldown'; if(n.includes('row')) return 'row'; if(n.includes('sit')||n.includes('crunch')||n.includes('knee')||n.includes('plank')) return n.includes('plank')?'plank':'situp'; if(n.includes('leg')||n.includes('hamstring')) return 'legextension'; if(n.includes('squat')) return 'squat'; if(n.includes('dead')) return 'deadlift'; return 'generic'; }
function getWeekData(key=weekStartISO()){ if(!state.store.weeks[key]) state.store.weeks[key]=emptyWeek(key); return state.store.weeks[key]; }
function activeWeekKey(){ return state.activeWeekStart || weekStartISO(); }
function setActiveWeek(key){ const current=weekStartISO(); const wk=key>current?current:key; state.activeWeekStart=wk; state.weekViewStart=wk; state.data=getWeekData(wk); }
function logDate(){ const wk=activeWeekKey(); return wk===weekStartISO() ? today() : addDaysISO(wk, Math.max(0, Math.min(6, Number(state.day)||0))); }
function refreshCurrentWeek(){ const key=weekStartISO(); if(!state.store.weeks[key]) state.store.weeks[key]=emptyWeek(key); state.store.currentWeekKey=key; if((state.weekViewStart||key)>key) state.weekViewStart=key; if((state.activeWeekStart||key)>key) state.activeWeekStart=key; state.data=getWeekData(activeWeekKey()); }
function save(){ refreshCurrentWeek(); const key=activeWeekKey(); state.data.weekKey=key; state.store.weeks[key]=state.data; localStorage.setItem(STORE_KEY, JSON.stringify(state.store)); }
function ensureRows(dayIndex=state.day){ refreshCurrentWeek(); if(!workouts[dayIndex]) state.day=0; dayIndex=Math.min(dayIndex, workouts.length-1); const key=String(dayIndex); if(!state.data.workouts[key]) state.data.workouts[key]={}; (workouts[dayIndex]?.exercises||[]).forEach(ex=>{ if(!state.data.workouts[key][ex.name]) state.data.workouts[key][ex.name]=makeRows(ex, dayIndex, activeWeekKey()); else syncRowsToExercisePlan(dayIndex, ex, state.data.workouts[key][ex.name], activeWeekKey()); }); state.store.weeks[activeWeekKey()]=state.data; return state.data.workouts[key]; }
function progressionStep(ex){
  const n=(ex.name||'').toLowerCase();
  if((Number(ex.defaultWeight)||0)<=0 && !n.includes('machine')) return 0;
  if(n.includes('bench')) return 2.5;
  if(n.includes('dumbbell')||n.includes('lateral')||n.includes('curl')) return 1;
  if(n.includes('leg press')||n.includes('hip thrust')||n.includes('squat')||n.includes('deadlift')) return 5;
  return 2.5;
}
function roundToStep(value, step){ if(!step) return Number(value)||0; return Math.max(0, Math.round((Number(value)||0)/step)*step); }
function previousExerciseRows(dayIndex, exName, beforeWeekKey){
  let wk=addDaysISO(beforeWeekKey,-7);
  for(let i=0;i<52;i++){
    const rows=state.store.weeks?.[wk]?.workouts?.[String(dayIndex)]?.[exName];
    if(Array.isArray(rows) && rows.length) return rows;
    wk=addDaysISO(wk,-7);
  }
  return null;
}
function suggestedWeightFromPrevious(ex, prevRows){
  const step=progressionStep(ex);
  const work=(prevRows||[]).filter(r=>r.type==='work');
  if(!work.length || !step) return Number(ex.defaultWeight)||0;
  const weighted=work.filter(r=>(Number(r.weight)||0)>0);
  const base=weighted.length ? Math.max(...weighted.map(r=>Number(r.weight)||0)) : (Number(ex.defaultWeight)||0);
  const target=work.reduce((a,r)=>a+(Number(r.targetReps)||Number(ex.reps)||0),0);
  const achieved=work.reduce((a,r)=>a+(r.done ? (Number(r.reps)||0) : 0),0);
  const doneCount=work.filter(r=>r.done).length;
  if(!target || !doneCount) return roundToStep(base, step);
  const ratio=achieved/target;
  if(ratio>=0.9 && doneCount>=Math.max(1,work.length-1)) return roundToStep(base+step, step);
  if(ratio<0.6 || doneCount<Math.ceil(work.length/2)) return roundToStep(base-step, step);
  return roundToStep(base, step);
}
function makeRows(ex, dayIndex=state.day, weekKey=activeWeekKey()){
  const rows=[]; const d=weekKey===weekStartISO()?today():addDaysISO(weekKey, Math.max(0, Math.min(6, Number(dayIndex)||0)));
  const prev=previousExerciseRows(dayIndex, ex.name, weekKey);
  const suggested=suggestedWeightFromPrevious(ex, prev);
  (ex.warmups||[]).forEach((w,i)=>rows.push({id:uid(), type:'warmup', label:i?`Warm-up ${i+1}`:'Warm-up', weight:w.weight, reps:w.reps, targetReps:w.reps, done:false, date:d}));
  for(let i=0;i<ex.sets;i++) rows.push({id:uid(), type:'work', label:`Set ${i+1}`, weight:suggested, reps:ex.reps, targetReps:ex.reps, done:false, date:d});
  return rows;
}
function relabelWorkSets(rows){ let n=1; rows.forEach(r=>{ if(r.type==='work') r.label=`Set ${n++}`; }); }
function syncRowsToExercisePlan(dayIndex, ex, rows, weekKey=activeWeekKey()){
  const target=Number(ex.sets)||0;
  let work=rows.filter(r=>r.type==='work');
  const d=weekKey===weekStartISO()?today():addDaysISO(weekKey, Math.max(0, Math.min(6, Number(dayIndex)||0)));
  while(work.length<target){
    const prev=previousExerciseRows(dayIndex, ex.name, weekKey);
    const last=[...work].reverse()[0];
    const suggested=prev ? suggestedWeightFromPrevious(ex, prev) : (last?.weight ?? ex.defaultWeight);
    rows.push({id:uid(), type:'work', label:`Set ${work.length+1}`, weight:suggested, reps:ex.reps, targetReps:ex.reps, done:false, date:d});
    work=rows.filter(r=>r.type==='work');
  }
  while(work.length>target){
    const remove=[...rows].map((r,i)=>({r,i})).reverse().find(x=>x.r.type==='work'&&!x.r.done) || [...rows].map((r,i)=>({r,i})).reverse().find(x=>x.r.type==='work');
    if(!remove) break;
    rows.splice(remove.i,1);
    work=rows.filter(r=>r.type==='work');
  }
  relabelWorkSets(rows);
}
function updateExerciseTarget(ex){
  const warm=(ex.warmups||[]).length ? `Warm-up ${(ex.warmups||[]).map(w=>`${w.weight}kg × ${w.reps}`).join(', ')}, then ` : '';
  ex.target=`${warm}${ex.sets} × ${ex.reps}`;
}
function applySetPlanToWeeks(dayIndex, exName, fromWeekKey){
  const ex=workouts[dayIndex]?.exercises.find(e=>e.name===exName);
  if(!ex) return;
  Object.keys(state.store.weeks||{}).sort().forEach(wk=>{
    if(wk<fromWeekKey) return;
    const rows=state.store.weeks[wk]?.workouts?.[String(dayIndex)]?.[exName];
    if(Array.isArray(rows)) syncRowsToExercisePlan(dayIndex, ex, rows, wk);
  });
}
function updateFutureSuggestionsFrom(dayIndex, exName, fromWeekKey){
  const ex=workouts[dayIndex]?.exercises.find(e=>e.name===exName);
  if(!ex) return;
  Object.keys(state.store.weeks||{}).sort().forEach(wk=>{
    if(wk<=fromWeekKey) return;
    const rows=state.store.weeks[wk]?.workouts?.[String(dayIndex)]?.[exName];
    if(!Array.isArray(rows)) return;
    syncRowsToExercisePlan(dayIndex, ex, rows, wk);
    const work=rows.filter(r=>r.type==='work');
    if(work.some(r=>r.done)) return;
    const suggested=suggestedWeightFromPrevious(ex, previousExerciseRows(dayIndex, ex.name, wk));
    work.forEach(r=>{ r.weight=suggested; r.reps=ex.reps; r.targetReps=ex.reps; });
  });
}
function changeExerciseSetCount(dayIndex, exName, count, fromWeekKey=activeWeekKey()){
  const ex=workouts[dayIndex]?.exercises.find(e=>e.name===exName);
  if(!ex) return;
  ex.sets=Math.max(1, Number(count)||1);
  updateExerciseTarget(ex);
  state.store.config={workouts:clone(workouts), cardio:clone(cardio)};
  applySetPlanToWeeks(dayIndex, exName, fromWeekKey);
  updateFutureSuggestionsFrom(dayIndex, exName, fromWeekKey);
  save();
}

function completeExercise(rows){ return rows && rows.length && rows.every(r=>r.type==='warmup' || r.done); }
function completeDay(dayIndex){ const rows=ensureRows(dayIndex); const exs=workouts[dayIndex]?.exercises||[]; return exs.length>0 && exs.every(ex=>completeExercise(rows[ex.name])); }
function dayStats(dayIndex=state.day){ const rows=Object.values(ensureRows(dayIndex)).flat().filter(r=>r.done); return {sets: rows.length, volume: rows.reduce((a,r)=>a+(Number(r.weight)||0)*(Number(r.reps)||0),0)}; }
function toast(msg){ state.toast=msg; render(); setTimeout(()=>{ state.toast=''; render(); }, 1400); }
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

function icon(type){
  const t='stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  if(type==='bench') return `<svg viewBox="0 0 220 120"><line ${t} x1="30" y1="86" x2="178" y2="86"/><circle ${t} cx="58" cy="61" r="16"/><path ${t} d="M72 65 C98 50 123 59 144 78"/><path ${t} class="moveArm" d="M90 62 L88 36 M134 70 L132 36"/><line ${t} class="moveBar" x1="52" y1="34" x2="172" y2="34"/></svg>`;
  if(type==='incline') return `<svg viewBox="0 0 220 120"><line ${t} x1="34" y1="96" x2="170" y2="54"/><circle ${t} cx="70" cy="69" r="13"/><path ${t} d="M82 72 L121 62"/><path ${t} class="moveArm" d="M103 61 L113 39 M132 59 L142 39"/><line ${t} class="moveBar" x1="82" y1="38" x2="178" y2="38"/></svg>`;
  if(type==='row') return `<svg viewBox="0 0 220 120"><circle ${t} cx="72" cy="35" r="12"/><path ${t} class="genericMove" d="M70 49 L54 80 L78 100"/><path ${t} class="moveArm" d="M62 65 L112 58"/><line ${t} x1="42" y1="108" x2="160" y2="108"/></svg>`;
  if(type==='pulldown'||type==='pullup') return `<svg viewBox="0 0 220 120"><line ${t} x1="52" y1="28" x2="170" y2="28"/><circle ${t} cx="110" cy="50" r="12"/><path ${t} d="M110 63 L110 94"/><path ${t} class="moveArm" d="M110 67 L80 31 M110 67 L140 31"/><path ${t} d="M110 94 L88 108 M110 94 L132 108"/></svg>`;
  if(type==='situp') return `<svg viewBox="0 0 220 120"><circle ${t} cx="64" cy="70" r="13"/><path ${t} class="sitTorso" d="M75 75 C98 62 113 62 134 80"/><path ${t} d="M132 80 L164 80 L185 100"/><line ${t} x1="40" y1="103" x2="190" y2="103"/></svg>`;
  if(type==='plank') return `<svg viewBox="0 0 220 120"><circle ${t} cx="65" cy="58" r="12"/><path ${t} d="M78 60 L142 68 L178 82"/><path ${t} d="M142 68 L154 100 M78 62 L52 95"/><line ${t} x1="36" y1="100" x2="190" y2="100"/></svg>`;
  if(type==='ski') return `<svg viewBox="0 0 220 120"><circle ${t} cx="76" cy="34" r="12"/><path ${t} class="skiBody" d="M78 48 L104 68 L88 96"/><path ${t} d="M102 68 L132 58"/><path ${t} d="M89 96 L64 108 M89 96 L126 106"/><line ${t} x1="50" y1="110" x2="150" y2="110"/><line ${t} x1="137" y1="42" x2="137" y2="112"/></svg>`;
  if(type==='legextension'||type==='legcurl') return `<svg viewBox="0 0 220 120"><circle ${t} cx="70" cy="34" r="12"/><path ${t} d="M70 47 L82 77"/><path ${t} class="moveLeg" d="M82 82 L138 82"/><circle ${t} class="moveLeg" cx="150" cy="82" r="9"/></svg>`;
  return `<svg viewBox="0 0 220 120"><circle ${t} cx="70" cy="28" r="13"/><path ${t} class="genericMove" d="M72 44 L82 75 L70 103"/><path ${t} d="M82 74 L116 62 M82 74 L124 88 M70 103 L48 108 M70 103 L100 110"/></svg>`;
}
function graphic(type){ return `<div class="graphic">${icon(type)}</div>`; }

function render(){
  if(document.body.dataset.ready!=='yes') return;
  const root=document.getElementById('root');
  root.innerHTML = `<div class="app"><header class="sticky"><div class="brand" aria-label="G-Project"><img src="${HEADER}" alt="G-Project" class="headerLogoExact"></div>${state.toast?`<span class="toast">${state.toast}</span>`:''}</header><main class="content">${viewHTML()}</main>${timerHTML()}${navHTML()}</div>`;
  bind();
}
function viewHTML(){ if(state.view==='workout') return workoutHTML(); if(state.view==='cardio') return cardioHTML(); if(state.view==='week') return weekHTML(); if(state.view==='progress') return progressHTML(); return moreHTML(); }
function workoutHTML(){
  const w=workouts[state.day]; const rows=ensureRows(); const stats=dayStats(); const done=completeDay(state.day);
  if(state.detail){ const ex=w.exercises.find(e=>e.name===state.detail); const exRows=rows[ex.name]||[]; const exDone=completeExercise(exRows); return `<section class="card exercise detail ${exDone?'complete':''}"><button class="backButton" data-action="back">‹ Back to exercises</button><div class="exerciseHead detailHead"><div>${graphic(ex.graphic)}</div><div><h2>${esc(ex.name)}</h2><p>${esc(ex.target)}</p></div>${exDone?'<span class="doneIcon">✓</span>':''}</div><div class="setGrid labels"><span>Set</span><span>Suggested</span><span>KG</span><span>Reps</span><span></span></div>${exRows.map(r=>`<div class="setGrid setRow ${r.done?'done':''}" data-ex="${esc(ex.name)}" data-id="${r.id}"><span>${esc(r.label)}</span><span>${r.weight} kg × ${r.targetReps}</span><input type="number" step="0.5" value="${r.weight}" data-field="weight"><input type="number" value="${r.reps}" data-field="reps"><button class="setTick" data-action="tick">✓</button></div>`).join('')}<div class="setTools"><button class="ghost" data-action="addset" data-ex="${esc(ex.name)}">＋ Add Set</button><button class="danger" data-action="removeset" data-ex="${esc(ex.name)}">− Remove Last Set</button></div></section>`; }
  return `<div class="chooser stickyChooser">${workouts.map((x,i)=>`<button data-action="day" data-day="${i}" class="${state.day===i?'active':''} ${completeDay(i)?'complete':''}"><b>${x.day}</b><span>${esc(x.title)}</span></button>`).join('')}</div><section class="hero ${done?'complete':''}"><div><small>${activeWeekKey()===weekStartISO()?'TODAY · '+fmtDate(today()):'VIEWING WEEK · '+fmtWeek(activeWeekKey())}</small><h1>${esc(w.title)}</h1><p>${esc(w.subtitle)}</p></div><div class="heroBadge">${done?'COMPLETED':`${stats.sets} sets`}</div></section>${w.exercises.map(ex=>{ const exDone=completeExercise(rows[ex.name]); return `<button class="exerciseSummary ${exDone?'complete':''}" data-action="detail" data-ex="${esc(ex.name)}">${graphic(ex.graphic)}<div><h2>${esc(ex.name)}</h2><p>${esc(ex.target)}</p></div><span>${exDone?'✓':'○'}</span></button>`; }).join('')}<p class="saveNote">Autosaves as soon as you tick or untick a set</p>`;
}
function cardioHTML(){ return cardio.map(c=>{ const item=state.data.cardio[c.title]||{}; const done=!!item.done; return `<section class="card runCard ${done?'complete':''}" data-cardio="${esc(c.title)}"><div class="runTop">${graphic('ski')}<div><h2>${esc(c.title)}</h2><p>${esc(c.target)}</p></div>${done?'<span class="doneIcon">✓</span>':''}</div><label>Distance<input placeholder="e.g. 10.25" value="${esc(item.distance||'')}" data-cardio-field="distance"><span>${c.title==='SkiErg'?'m/km':'km'}</span></label><label>Time<input placeholder="e.g. 52:18" value="${esc(item.time||'')}" data-cardio-field="time"><span>mm:ss</span></label><div class="runActions"><button class="primary" data-action="cardioToggle">${done?'✓ Completed':'Mark Complete'}</button>${done?'<button class="danger" data-action="cardioUndo">Mark as not done</button>':''}</div></section>`; }).join(''); }
function dayWeekSummary(weekData,d){
  const parts=[]; const details=[];
  Object.entries(weekData.workouts||{}).forEach(([idx,dayRows])=>{
    Object.entries(dayRows||{}).forEach(([exName,rows])=>{
      const done=(rows||[]).filter(r=>r.done&&r.date===d);
      if(done.length){
        const max=Math.max(...done.map(r=>Number(r.weight)||0));
        const maxText=max>0?` · max ${max}kg`:'';
        parts.push(`${exName} · ${done.length} sets${maxText}`);
        details.push(`<li><b>${esc(exName)}</b><span>${done.length} sets${maxText}</span></li>`);
      }
    });
  });
  Object.entries(weekData.cardio||{}).forEach(([title,item])=>{
    if(item.done && item.date===d){
      const extra=[item.distance?`${item.distance}${title==='SkiErg'?'m/km':'km'}`:'', item.time||''].filter(Boolean).join(' · ');
      parts.push(`${title}${extra?` · ${extra}`:''}`);
      details.push(`<li><b>${esc(title)}</b><span>${esc(extra||'completed')}</span></li>`);
    }
  });
  return {parts, details};
}
function chevronIcon(open=false){ return open ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>` : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`; }
function weekHTML(){
  const wk=state.weekViewStart||weekStartISO(); const current=weekStartISO(); const viewingCurrent=wk===current; const weekData=getWeekData(wk);
  return `<section class="card"><div class="weekHeader"><button class="weekNavBtn" data-action="weekPrev">‹</button><div><h2>Week View</h2><p class="muted">${fmtWeek(wk)}</p></div><button class="weekNavBtn ${viewingCurrent?'disabled':''}" data-action="weekNext" ${viewingCurrent?'disabled':''}>›</button></div>${weekDates(wk).map(d=>{ const summary=dayWeekSummary(weekData,d); const any=summary.parts.length; const open=!!state.openWeekDays[`${wk}_${d}`]; return `<div class="weekRowWrap ${any?'complete':''}"><div class="weekRow"><div><b>${fmtDate(d)}</b><p>${summary.parts.slice(0,2).join(', ')||'No log yet'}${summary.parts.length>2?'…':''}</p></div><div class="weekRight"><button class="weekDrop" data-action="toggleWeekDay" data-day="${d}" aria-label="Toggle day summary">${chevronIcon(open)}</button><span>${any?'✓':'○'}</span></div></div>${open?`<div class="weekDetails">${any?`<ul>${summary.details.join('')}</ul>`:'<p>No completed exercises or runs logged.</p>'}</div>`:''}</div>`; }).join('')}</section>`;
}
function benchProgress(){
  const points=[];
  Object.entries(state.store.weeks||{}).sort(([a],[b])=>a.localeCompare(b)).forEach(([wk,weekData])=>{
    let max=null;
    Object.values(weekData.workouts||{}).forEach(dayRows=>{
      Object.entries(dayRows||{}).forEach(([exName,rows])=>{
        const name=exName.toLowerCase();
        if((name==='bench press' || (name.includes('bench press') && !name.includes('light') && !name.includes('incline'))) && Array.isArray(rows)){
          rows.filter(r=>r.done).forEach(r=>{ const w=Number(r.weight)||0; if(w>0) max=max===null?w:Math.max(max,w); });
        }
      });
    });
    if(max!==null) points.push({week:wk, label:fmtDate(wk).replace(/^[A-Za-z]+ /,''), weight:max});
  });
  return points;
}
function benchChartHTML(){
  const points=benchProgress();
  if(!points.length) return `<div class="benchChart empty"><p>No flat bench records yet. Tick completed Bench Press sets and they’ll appear here.</p></div>`;
  const width=620, height=260, left=44, right=18, top=24, bottom=48;
  const vals=points.map(p=>p.weight); const min=Math.max(0, Math.floor((Math.min(...vals)-5)/5)*5); const max=Math.ceil((Math.max(...vals)+5)/5)*5 || 100;
  const span=Math.max(1,max-min); const plotW=width-left-right, plotH=height-top-bottom;
  const x=i=>left+(points.length===1?plotW/2:(i/(points.length-1))*plotW); const y=v=>top+plotH-((v-min)/span)*plotH;
  const path=points.map((p,i)=>`${i?'L':'M'} ${x(i).toFixed(1)} ${y(p.weight).toFixed(1)}`).join(' ');
  const yTicks=[min, Math.round((min+max)/2), max];
  return `<div class="benchChart"><div class="chartTitle"><h3>Flat Bench Progress</h3><span>Max completed weight per week</span></div><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Flat bench max weight by week">${yTicks.map(t=>`<g><line x1="${left}" y1="${y(t)}" x2="${width-right}" y2="${y(t)}"/><text x="${left-8}" y="${y(t)+4}" text-anchor="end">${t}kg</text></g>`).join('')}<path d="${path}" class="chartLine"/>${points.map((p,i)=>`<g><circle cx="${x(i)}" cy="${y(p.weight)}" r="5"/><text x="${x(i)}" y="${y(p.weight)-10}" text-anchor="middle">${p.weight}kg</text><text class="xLabel" x="${x(i)}" y="${height-18}" text-anchor="middle">${esc(p.label)}</text></g>`).join('')}</svg></div>`;
}
function progressHTML(){ const allRows=Object.values(state.data.workouts).flatMap(day=>Object.values(day).flat()); const doneRows=allRows.filter(r=>r.done); const vol=doneRows.reduce((a,r)=>a+(Number(r.weight)||0)*(Number(r.reps)||0),0); const cardioCount=Object.values(state.data.cardio).filter(c=>c.done).length; return `<section class="card"><h2>Progress</h2><div class="progressGrid"><div><small>Completed days</small><b>${workouts.filter((_,i)=>completeDay(i)).length}</b></div><div><small>Cardio</small><b>${cardioCount}</b></div><div><small>Total volume</small><b>${vol}kg</b></div><div><small>This week</small><b>${doneRows.length} sets</b></div></div>${benchChartHTML()}<button class="danger wide" data-action="clear">Clear saved logs</button></section>`; }
function exerciseOptionHTML(selected=''){ return `<option value="">Choose exercise…</option>${POPULAR_EXERCISES.map(x=>`<option value="${esc(x)}" ${x===selected?'selected':''}>${esc(x)}</option>`).join('')}`; }
function moreHTML(){
  if(state.moreMode==='cardio') return cardioConfigHTML();
  return workoutConfigHTML();
}
function workoutConfigHTML(){
  return `<section class="card configCard"><h2>More</h2><div class="segmented"><button class="active" data-action="moreMode" data-mode="workout">Workout</button><button data-action="moreMode" data-mode="cardio">Cardio</button></div><p class="muted configIntro">Edit the workout plan. This changes what appears in the Workout tab.</p>${workouts.map((day,di)=>`<div class="configDay"><div class="configDayHead"><div><b>${esc(day.day)} · ${esc(day.title)}</b><small>${day.exercises.length} exercises</small></div><button class="redX" data-action="removeDay" data-day="${di}" ${workouts.length<=1?'disabled':''}>×</button></div><label class="configLabel">Day title<input value="${esc(day.title)}" data-action="dayTitle" data-day="${di}"></label>${day.exercises.map((ex,ei)=>`<div class="configItem"><div><b>${esc(ex.name)}</b><small>${esc(ex.target)} · ${ex.defaultWeight}kg</small></div><button class="redX" data-action="removeExercise" data-day="${di}" data-ex-index="${ei}">×</button></div>`).join('')}<div class="addExercise"><select data-add-select="${di}">${exerciseOptionHTML()}</select><input placeholder="Or custom exercise" data-add-custom="${di}"><button class="primary" data-action="addExercise" data-day="${di}">＋ Add</button></div></div>`).join('')}<button class="ghost wide" data-action="addDay" ${workouts.length>=7?'disabled':''}>＋ Add Day</button></section>`;
}
function cardioConfigHTML(){
  return `<section class="card configCard"><h2>More</h2><div class="segmented"><button data-action="moreMode" data-mode="workout">Workout</button><button class="active" data-action="moreMode" data-mode="cardio">Cardio</button></div><p class="muted configIntro">Edit the cardio list. This changes what appears in the Cardio tab.</p>${cardio.map((c,i)=>`<div class="configItem"><div><b>${esc(c.title)}</b><small>${esc(c.target)}</small></div><button class="redX" data-action="removeCardio" data-cardio-index="${i}">×</button></div>`).join('')}<div class="addExercise"><select data-cardio-select>${CARDIO_OPTIONS.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}</select><input placeholder="Or custom cardio" data-cardio-custom><button class="primary" data-action="addCardio">＋ Add</button></div></section>`;
}

function timerHTML(){ const t=state.timer; const pct=Math.max(0,Math.min(100,(t.seconds/t.duration)*100)); const mm=String(Math.floor(t.seconds/60)).padStart(2,'0'), ss=String(t.seconds%60).padStart(2,'0'), dm=String(Math.floor(t.duration/60)).padStart(2,'0'), ds=String(t.duration%60).padStart(2,'0'); return `<div id="gproject-rest-timer" class="${t.show?'show':''}"><button type="button" class="gptimer-close" data-action="timerClose">×</button><div class="gptimer-top"><button type="button" class="gptimer-reset" data-action="timerReset">RESET TIMER</button><button type="button" class="gptimer-duration" data-action="timerDuration">${t.duration} SECONDS</button></div><div class="gptimer-dial" style="--pct:${pct}%"><div class="gptimer-inner"><strong>${mm}:${ss}</strong><em>/ ${dm}:${ds}</em></div></div></div>`; }
function navIcon(name){
  const common='width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const icons={
    workout:`<svg ${common}><path d="M3 12h3"/><path d="M18 12h3"/><path d="M6 8v8"/><path d="M18 8v8"/><path d="M9 6v12"/><path d="M15 6v12"/><path d="M9 12h6"/></svg>`,
    week:`<svg ${common}><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>`,
    cardio:`<svg ${common}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>`,
    progress:`<svg ${common}><path d="M4 19V5"/><path d="M4 19h17"/><path d="M8 16v-5"/><path d="M13 16V8"/><path d="M18 16v-9"/></svg>`,
    more:`<svg ${common}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>`
  };
  return icons[name]||'';
}
function navHTML(){ return `<nav class="bottom"><button class="${state.view==='workout'?'active':''}" data-view="workout">${navIcon('workout')}<span>Workout</span></button><button class="${state.view==='week'?'active':''}" data-view="week">${navIcon('week')}<span>Week</span></button><button class="${state.view==='cardio'?'active':''}" data-view="cardio">${navIcon('cardio')}<span>Cardio</span></button><button class="${state.view==='progress'?'active':''}" data-view="progress">${navIcon('progress')}<span>Progress</span></button><button class="${state.view==='more'?'active':''}" data-view="more">${navIcon('more')}<span>More</span></button></nav>`; }

function bind(){
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{state.view=b.dataset.view; state.detail=null; render();});
  document.querySelectorAll('[data-action="day"]').forEach(b=>b.onclick=()=>{state.day=Number(b.dataset.day); state.detail=null; ensureRows(); render();});
  document.querySelectorAll('[data-action="detail"]').forEach(b=>b.onclick=()=>{state.detail=b.dataset.ex; render();});
  const back=document.querySelector('[data-action="back"]'); if(back) back.onclick=()=>{state.detail=null; render();};
  document.querySelectorAll('.setRow input').forEach(inp=>inp.onchange=()=>{ const row=inp.closest('.setRow'); const rows=ensureRows()[row.dataset.ex]; const item=rows.find(r=>r.id===row.dataset.id); item[inp.dataset.field]=inp.value; item.date=logDate(); save(); updateFutureSuggestionsFrom(state.day, row.dataset.ex, activeWeekKey()); localStorage.setItem(STORE_KEY, JSON.stringify(state.store)); toast('Autosaved'); });
  document.querySelectorAll('[data-action="tick"]').forEach(btn=>btn.onclick=()=>{ const row=btn.closest('.setRow'); const rows=ensureRows()[row.dataset.ex]; const item=rows.find(r=>r.id===row.dataset.id); item.done=!item.done; item.date=logDate(); save(); updateFutureSuggestionsFrom(state.day, row.dataset.ex, activeWeekKey()); localStorage.setItem(STORE_KEY, JSON.stringify(state.store)); if(item.done) startTimer(); render(); });
  document.querySelectorAll('[data-action="addset"]').forEach(btn=>btn.onclick=()=>{ const ex=workouts[state.day].exercises.find(e=>e.name===btn.dataset.ex); const rows=ensureRows()[ex.name]; const last=[...rows].reverse().find(r=>r.type==='work')||{weight:ex.defaultWeight,reps:ex.reps}; rows.push({id:uid(),type:'work',label:`Set ${rows.filter(r=>r.type==='work').length+1}`,weight:last.weight,reps:last.reps,targetReps:ex.reps,done:false,date:logDate()}); relabelWorkSets(rows); changeExerciseSetCount(state.day, ex.name, rows.filter(r=>r.type==='work').length, activeWeekKey()); render(); });
  document.querySelectorAll('[data-action="removeset"]').forEach(btn=>btn.onclick=()=>{ const ex=workouts[state.day].exercises.find(e=>e.name===btn.dataset.ex); const rows=ensureRows()[ex.name]; const work=rows.filter(r=>r.type==='work'); if(work.length<=1) return toast('Keep at least 1 set'); const removable=[...rows].map((r,i)=>({r,i})).reverse().find(x=>x.r.type==='work'&&!x.r.done) || [...rows].map((r,i)=>({r,i})).reverse().find(x=>x.r.type==='work'); if(removable) rows.splice(removable.i,1); relabelWorkSets(rows); changeExerciseSetCount(state.day, ex.name, rows.filter(r=>r.type==='work').length, activeWeekKey()); render(); });
  document.querySelectorAll('[data-cardio-field]').forEach(inp=>inp.onchange=()=>{ const title=inp.closest('.runCard').dataset.cardio; const item=state.data.cardio[title]||{}; item[inp.dataset.cardioField]=inp.value; item.date=activeWeekKey()===weekStartISO()?today():activeWeekKey(); state.data.cardio[title]=item; save(); toast('Cardio autosaved'); });
  document.querySelectorAll('[data-action="cardioToggle"]').forEach(btn=>btn.onclick=()=>{ const title=btn.closest('.runCard').dataset.cardio; state.data.cardio[title]={...(state.data.cardio[title]||{}), done:true, date:activeWeekKey()===weekStartISO()?today():activeWeekKey()}; save(); render(); });
  document.querySelectorAll('[data-action="cardioUndo"]').forEach(btn=>btn.onclick=()=>{ const title=btn.closest('.runCard').dataset.cardio; state.data.cardio[title]={...(state.data.cardio[title]||{}), done:false, date:activeWeekKey()===weekStartISO()?today():activeWeekKey()}; save(); render(); });
  document.querySelectorAll('[data-action="toggleWeekDay"]').forEach(btn=>btn.onclick=()=>{ const key=`${state.weekViewStart}_${btn.dataset.day}`; state.openWeekDays[key]=!state.openWeekDays[key]; render(); });
  const prev=document.querySelector('[data-action="weekPrev"]'); if(prev) prev.onclick=()=>{ setActiveWeek(addDaysISO(state.weekViewStart||weekStartISO(),-7)); state.detail=null; render(); };
  const next=document.querySelector('[data-action="weekNext"]'); if(next) next.onclick=()=>{ const target=addDaysISO(state.weekViewStart||weekStartISO(),7); if(target<=weekStartISO()){ setActiveWeek(target); state.detail=null; render(); }};
  const clear=document.querySelector('[data-action="clear"]'); if(clear) clear.onclick=()=>{ if(confirm('Delete the selected week’s saved logs?')){ const key=activeWeekKey(); state.store.weeks[key]=emptyWeek(key); state.data=state.store.weeks[key]; save(); render(); }};
  document.querySelectorAll('[data-action="moreMode"]').forEach(btn=>btn.onclick=()=>{ state.moreMode=btn.dataset.mode; render(); });
  document.querySelectorAll('[data-action="dayTitle"]').forEach(inp=>inp.onchange=()=>{ const i=Number(inp.dataset.day); workouts[i].title=inp.value||`Day ${i+1}`; persistConfig(); render(); });
  document.querySelectorAll('[data-action="removeExercise"]').forEach(btn=>btn.onclick=()=>{ const di=Number(btn.dataset.day), ei=Number(btn.dataset.exIndex); workouts[di].exercises.splice(ei,1); persistConfig(); render(); });
  document.querySelectorAll('[data-action="addExercise"]').forEach(btn=>btn.onclick=()=>{ const di=Number(btn.dataset.day); const picked=document.querySelector(`[data-add-select="${di}"]`)?.value||''; const custom=document.querySelector(`[data-add-custom="${di}"]`)?.value.trim()||''; const name=custom||picked; if(!name) return; workouts[di].exercises.push(normaliseExercise({name, graphic:guessGraphic(name), target:'3 × 10', defaultWeight:0, reps:10, sets:3})); persistConfig(); render(); });
  document.querySelectorAll('[data-action="addDay"]').forEach(btn=>btn.onclick=()=>{ if(workouts.length>=7) return; const i=workouts.length; workouts.push({day:`Day ${i+1}`, title:`New Day`, subtitle:'Custom workout', exercises:[]}); persistConfig(); state.day=i; render(); });
  document.querySelectorAll('[data-action="removeDay"]').forEach(btn=>btn.onclick=()=>{ if(workouts.length<=1) return; workouts.splice(Number(btn.dataset.day),1); workouts.forEach((w,i)=>w.day=`Day ${i+1}`); state.day=Math.min(state.day,workouts.length-1); persistConfig(); render(); });
  document.querySelectorAll('[data-action="removeCardio"]').forEach(btn=>btn.onclick=()=>{ cardio.splice(Number(btn.dataset.cardioIndex),1); persistConfig(); render(); });
  document.querySelectorAll('[data-action="addCardio"]').forEach(btn=>btn.onclick=()=>{ const picked=document.querySelector('[data-cardio-select]')?.value||''; const custom=document.querySelector('[data-cardio-custom]')?.value.trim()||''; const title=custom||picked; if(!title) return; cardio.push({title, target:title}); persistConfig(); render(); });

  const tc=document.querySelector('[data-action="timerClose"]'); if(tc) tc.onclick=stopTimer;
  const tr=document.querySelector('[data-action="timerReset"]'); if(tr) tr.onclick=startTimer;
  const td=document.querySelector('[data-action="timerDuration"]'); if(td) td.onclick=()=>{ const d=[15,30,60,90,120]; state.timer.duration=d[(d.indexOf(state.timer.duration)+1)%d.length]; state.timer.seconds=state.timer.duration; render();};
}
function startTimer(){ clearInterval(timerId); state.timer.show=true; state.timer.seconds=state.timer.duration||60; state.timer.running=true; render(); timerId=setInterval(()=>{ state.timer.seconds=Math.max(0,state.timer.seconds-1); if(state.timer.seconds<=0) stopTimer(); else render(); },1000); }
function stopTimer(){ clearInterval(timerId); timerId=null; state.timer.show=false; state.timer.running=false; render(); }
function splash(){ const root=document.getElementById('root'); root.innerHTML=`<div class="splash"><img src="${SPLASH}" alt="G-Project"><div class="splashPulse"></div></div>`; setTimeout(()=>{ document.body.dataset.ready='yes'; ensureRows(); render(); }, 3000); }

splash();


// v23 iPhone fixed-width/zoom guard. Keeps original viewport meta but prevents accidental pinch/gesture zoom in the app shell.
(function preventAccidentalMobileZoom(){
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const stop = (event) => {
    if (event.cancelable) event.preventDefault();
  };
  document.addEventListener('gesturestart', stop, { passive: false });
  document.addEventListener('gesturechange', stop, { passive: false });
  document.addEventListener('gestureend', stop, { passive: false });
  document.addEventListener('touchmove', (event) => {
    if (event.touches && event.touches.length > 1 && event.cancelable) event.preventDefault();
  }, { passive: false });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300 && event.cancelable) event.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });
})();
