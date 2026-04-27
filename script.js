const GRADES=[
  {label:'Select grade',val:''},
  {label:'O — Outstanding',val:10},
  {label:'A+ — Excellent',val:9},
  {label:'A — Very Good',val:8},
  {label:'B+ — Good',val:7},
  {label:'B — Average',val:6},
  {label:'C — Satisfactory',val:5},
  {label:'U — Fail',val:0},
];

const SEMS=[
  {name:'Semester I',short:'SEM I',credits:22,
   theory:[
    {code:'HS3152',name:'Professional English – I'},
    {code:'MA3151',name:'Matrices and Calculus'},
    {code:'PH3151',name:'Engineering Physics'},
    {code:'CY3151',name:'Engineering Chemistry'},
    {code:'GE3151',name:'Problem Solving and Python Programming'},
    {code:'GE3152',name:'Heritage of Tamils'},
   ],
   labs:[
    {code:'GE3171',name:'Problem Solving and Python Programming Lab'},
    {code:'BS3171',name:'Physics and Chemistry Laboratory'},
    {code:'GE3172',name:'English Laboratory'},
   ]},
  {name:'Semester II',short:'SEM II',credits:26,
   theory:[
    {code:'HS3252',name:'Professional English – II'},
    {code:'MA3251',name:'Statistics and Numerical Methods'},
    {code:'PH3256',name:'Physics for Information Science'},
    {code:'BE3251',name:'Basic Electrical and Electronics Engineering'},
    {code:'GE3251',name:'Engineering Graphics'},
    {code:'AD3251',name:'Data Structures Design'},
    {code:'GE3252',name:'Tamils and Technology'},
   ],
   labs:[
    {code:'GE3271',name:'Engineering Practices Laboratory'},
    {code:'AD3271',name:'Data Structures Design Laboratory'},
    {code:'GE3272',name:'Communication Lab / Foreign Language'},
   ]},
  {name:'Semester III',short:'SEM III',credits:26,
   theory:[
    {code:'MA3354',name:'Discrete Mathematics'},
    {code:'CS3351',name:'Digital Principles and Computer Organization'},
    {code:'AD3391',name:'Database Design and Management'},
    {code:'AD3351',name:'Design and Analysis of Algorithms'},
    {code:'AD3301',name:'Data Exploration and Visualization'},
    {code:'AL3391',name:'Artificial Intelligence'},
   ],
   labs:[
    {code:'AD3381',name:'Database Design and Management Lab'},
    {code:'AD3311',name:'Artificial Intelligence Laboratory'},
    {code:'GE3361',name:'Professional Development'},
   ]},
  {name:'Semester IV',short:'SEM IV',credits:26,
   theory:[
    {code:'MA3391',name:'Probability and Statistics'},
    {code:'AL3452',name:'Operating Systems'},
    {code:'AL3451',name:'Machine Learning'},
    {code:'AD3491',name:'Fundamentals of Data Science and Analytics'},
    {code:'CS3591',name:'Computer Networks'},
    {code:'GE3451',name:'Environmental Sciences and Sustainability'},
    {code:'NM1075',name:'Naan Mudhalvan – I' },
   ],
   labs:[
    {code:'AD3411',name:'Data Science and Analytics Laboratory'},
    {code:'AD3461',name:'Machine Learning Laboratory'},
   ]},
  {name:'Semester V',short:'SEM V',credits:24,
   theory:[
    {code:'AD3501',name:'Deep Learning'},
    {code:'CW3551',name:'Data and Information Security'},
    {code:'CS3551',name:'Distributed Computing'},
    {code:'CCS334',name:'Big Data Analytics'},
    {code:'PE001',name:'Ethical Hacking'},
    {code:'PE002',name:'Cryptocurrency and Blockchain Technologies'},
    {code:'NM1116',name:'Naan Mudhalvan – II' },
   ],
   labs:[
    {code:'AD3511',name:'Deep Learning Laboratory'},
    {code:'AD3512',name:'Summer Internship'},
   ]},
  {name:'Semester VI',short:'SEM VI',credits:18,
   theory:[
    {code:'CS3691',name:'Embedded Systems and IoT'},
    {code:'OBT351',name:'Food Nutrition and Health'},
    {code:'CCS354',name:'Network Security'},
    {code:'CCS347',name:'Digital Marketing'},
    {code:'CCS372',name:'Virtualization'},
    {code:'NM1022',name:'Naan Mudhalvan – III' },
   ],
   labs:[]},
  {name:'Semester VII',short:'SEM VII',credits:13,
   theory:[
    {code:'GE3791',name:'Human Values and Ethics'},
    {code:'GE3751',name:'Principles of Management'},
    {code:'CBM348',name:'Foundation Skills in Integrated Product Development'},
    {code:'AI3021',name:'IT in Agricultural System'},
    {code:'SB8067',name:'Naan Mudhalvan – IV' },
   ],
   labs:[]},
  {name:'Semester VIII',short:'SEM VIII',credits:10,
   theory:[],
   labs:[{code:'AD3811',name:'Project Work / Internship'}]},
];

/* credit map */
const CR={
  'HS3152':3,'MA3151':4,'PH3151':3,'CY3151':3,'GE3151':3,'GE3152':1,
  'GE3171':2,'BS3171':2,'GE3172':1,
  'HS3252':2,'MA3251':4,'PH3256':3,'BE3251':3,'GE3251':4,'AD3251':3,'GE3252':1,
  'GE3271':2,'AD3271':2,'GE3272':2,
  'MA3354':4,'CS3351':4,'AD3391':3,'AD3351':4,'AD3301':4,'AL3391':3,
  'AD3381':1.5,'AD3311':1.5,'GE3361':1,
  'MA3391':4,'AL3452':4,'AL3451':3,'AD3491':3,'CS3591':4,'GE3451':2,'NM1075':2,
  'AD3411':2,'AD3461':2,
  'AD3501':3,'CW3551':3,'CS3551':3,'CCS334':3,'PE001':3,'PE002':3, 'NM1022':2,
  'AD3511':2,'AD3512':2,
  'CS3691':4,'OBT351':3,'CCS354':3,'CCS347':3,'CCS372':3,'NM1117':2,
  'GE3791':2,'ME001':3,'OE002':3,'OE003':3,'SB8067':2,
  'AD3811':10,
};

const state={};
SEMS.forEach((s,si)=>{
  [...s.theory,...s.labs].forEach(sub=>{state[`${si}_${sub.code}`]=''});
});

let current=0;

function gradeColor(gp){
  if(gp===10)return{bg:'rgba(96,208,160,0.15)',color:'#60d0a0',letter:'O'};
  if(gp>=9)return{bg:'rgba(96,208,160,0.1)',color:'#80d8b0',letter:'A+'};
  if(gp>=8)return{bg:'rgba(124,106,247,0.15)',color:'#a78bfa',letter:'A'};
  if(gp>=7)return{bg:'rgba(124,106,247,0.1)',color:'#c4b5fd',letter:'B+'};
  if(gp>=6)return{bg:'rgba(240,192,96,0.12)',color:'#f0c060',letter:'B'};
  if(gp>=5)return{bg:'rgba(240,192,96,0.08)',color:'#d4a044',letter:'C'};
  return{bg:'rgba(240,112,112,0.12)',color:'#f07070',letter:'U'};
}

function calcSem(si){
  let pts=0,crs=0,filled=0;
  const all=[...SEMS[si].theory,...SEMS[si].labs];
  all.forEach(sub=>{
    const gp=state[`${si}_${sub.code}`];
    const cr=CR[sub.code]||3;
    if(gp!==''){pts+=cr*Number(gp);crs+=cr;filled++;}
  });
  return{pts,crs,filled,total:all.length,sgpa:crs?pts/crs:null};
}

function calcOverall(){
  let pts=0,crs=0;
  SEMS.forEach((_,si)=>{const r=calcSem(si);pts+=r.pts;crs+=r.crs;});
  return crs?pts/crs:null;
}

function semStatus(si){
  const r=calcSem(si);
  if(r.filled===0)return'empty';
  if(r.filled===r.total)return'done';
  return'partial';
}

function renderSidebar(){
  const sb=document.getElementById('sidebar');
  sb.innerHTML=`
    <div class="sidebar-section">
      <span class="sidebar-section-label">Semesters</span>
      ${SEMS.map((s,si)=>{
        const r=calcSem(si);
        const st=semStatus(si);
        const sgpaStr=r.sgpa!==null?r.sgpa.toFixed(2):'—';
        return`<button class="sem-btn${si===current?' active':''}" onclick="goTo(${si})">
          <div class="sem-btn-num">${si+1}</div>
          <div class="sem-btn-info">
            <div class="sem-btn-name">${s.short}</div>
            <div class="sem-btn-sgpa">${sgpaStr}</div>
          </div>
          ${st==='done'?'<div class="sem-done-dot"></div>':''}
        </button>`;
      }).join('')}
    </div>
    <div class="sidebar-divider"></div>
    <button class="results-btn${current===8?' active':''}" onclick="goTo(8)">
      <span class="results-icon">◈</span> Overall Results
    </button>`;
}

function renderPanel(){
  const main=document.getElementById('main');
  if(current===8){renderResults(main);return;}
  const si=current;
  const s=SEMS[si];
  const r=calcSem(si);
  const sgpaStr=r.sgpa!==null?r.sgpa.toFixed(2):'—';
  const all=[...s.theory,...s.labs];
  const pct=r.filled/r.total;

  let html=`<div class="panel active" id="panel-${si}">`;
  // progress strip
  html+=`<div class="progress-strip">`;
  SEMS.forEach((_,i)=>{
    const st=semStatus(i);
    html+=`<div class="progress-seg${i===si?' active':st==='done'?' done':''}"></div>`;
  });
  html+=`</div>`;

  html+=`<div class="panel-header">
    <div class="panel-header-row">
      <div>
        <h2>${s.name}</h2>
        <p>${all.length} subjects &nbsp;·&nbsp; ${r.filled} graded</p>
      </div>
      <div class="sgpa-chip" id="sgpa-chip-${si}">${sgpaStr}<span>Semester GPA</span></div>
    </div>
  </div>`;

  if(s.theory.length){
    html+=`<div class="section-tag">Theory</div>`;
    s.theory.forEach(sub=>{
      const key=`${si}_${sub.code}`;
      const gp=state[key];
      const isGraded=gp!=='';
      html+=`<div class="subject-row${isGraded?' graded':''}" id="row-${si}-${sub.code}">
        <div class="subj-left">
          <div class="subj-code">${sub.code}</div>
          <div class="subj-name">${sub.name}</div>
        </div>
        <select class="grade-select" onchange="setGrade(${si},'${sub.code}',this.value)">
          ${GRADES.map(g=>`<option value="${g.val}"${String(state[key])===String(g.val)&&g.val!==''?' selected':g.val===''&&!isGraded?' selected':''}>
            ${g.label}</option>`).join('')}
        </select>
      </div>`;
    });
  }
  if(s.labs.length){
    html+=`<div class="section-tag">Practicals</div>`;
    s.labs.forEach(sub=>{
      const key=`${si}_${sub.code}`;
      const gp=state[key];
      const isGraded=gp!=='';
      html+=`<div class="subject-row${isGraded?' graded':''}" id="row-${si}-${sub.code}">
        <div class="subj-left">
          <div class="subj-code">${sub.code}</div>
          <div class="subj-name">${sub.name}</div>
        </div>
        <select class="grade-select" onchange="setGrade(${si},'${sub.code}',this.value)">
          ${GRADES.map(g=>`<option value="${g.val}"${String(state[key])===String(g.val)&&g.val!==''?' selected':g.val===''&&!isGraded?' selected':''}>
            ${g.label}</option>`).join('')}
        </select>
      </div>`;
    });
  }

  html+=`<div class="nav-row">
    ${si>0?`<button class="btn btn-ghost" onclick="goTo(${si-1})">← ${SEMS[si-1].short}</button>`:'<div></div>'}
    ${si<7?`<button class="btn btn-primary" onclick="goTo(${si+1})">${SEMS[si+1].short} →</button>`
           :`<button class="btn btn-primary" onclick="goTo(8)">View Results →</button>`}
  </div>`;
  html+=`</div>`;
  main.innerHTML=html;
}

function renderResults(main){
  const cgpa=calcOverall();
  const cgpaStr=cgpa!==null?cgpa.toFixed(2):'—';
  const gl=cgpa!==null?gradeColor(Math.round(cgpa)):{bg:'rgba(128,128,160,0.1)',color:'#8080a0',letter:'—'};

  let html=`<div class="panel active">`;
  html+=`<div class="panel-header"><h2>Overall Results</h2><p>Across all 8 semesters</p></div>`;
  html+=`<div class="results-hero">
    <div class="results-cgpa-num">${cgpaStr}</div>
    <div class="results-cgpa-lbl">CUMULATIVE GRADE POINT AVERAGE</div>
    <div class="grade-pill" style="background:${gl.bg};color:${gl.color}">Grade ${gl.letter}</div>
  </div>`;

  html+=`<div class="sem-grid">`;
  SEMS.forEach((s,si)=>{
    const r=calcSem(si);
    const sgpa=r.sgpa;
    const sgpaStr=sgpa!==null?sgpa.toFixed(2):'—';
    const pct=sgpa!==null?(sgpa/10)*100:0;
    const st=semStatus(si);
    html+=`<div class="sem-card" onclick="goTo(${si})">
      <div class="sem-card-header">
        <span class="sem-card-name">${s.short}</span>
        <div class="sem-card-status${st==='done'?' done':st==='partial'?' partial':''}"></div>
      </div>
      <div class="sem-card-gpa${sgpa===null?' empty':''}">${sgpaStr}</div>
      <div class="sem-card-bar"><div class="sem-card-bar-fill" style="width:${pct}%"></div></div>
    </div>`;
  });
  html+=`</div>`;

  // grade reference
  html+=`<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:16px 20px;margin-bottom:20px">
    <div style="font-size:10px;font-family:var(--font-mono);color:var(--muted);letter-spacing:0.1em;margin-bottom:12px">GRADE SCALE — ANNA UNIVERSITY</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${[{l:'O',g:10,c:'#60d0a0'},{l:'A+',g:9,c:'#80d8b0'},{l:'A',g:8,c:'#a78bfa'},{l:'B+',g:7,c:'#c4b5fd'},{l:'B',g:6,c:'#f0c060'},{l:'C',g:5,c:'#d4a044'},{l:'U',g:0,c:'#f07070'}].map(x=>
        `<div style="display:flex;align-items:center;gap:6px;padding:5px 12px;border-radius:20px;border:1px solid ${x.c}22;background:${x.c}11">
          <span style="font-family:var(--font-mono);font-size:12px;color:${x.c};font-weight:500">${x.l}</span>
          <span style="font-size:11px;color:var(--muted)">${x.g}</span>
        </div>`).join('')}
    </div>
  </div>`;

  html+=`<div class="nav-row"><button class="btn btn-ghost" onclick="goTo(7)">← Semester VIII</button><div></div></div>`;
  html+=`</div>`;
  main.innerHTML=html;
}

function setGrade(si,code,val){
  state[`${si}_${code}`]=val===''?'':Number(val);
  const row=document.getElementById(`row-${si}-${code}`);
  if(row){row.classList.toggle('graded',val!=='')}
  const r=calcSem(si);
  const chip=document.getElementById(`sgpa-chip-${si}`);
  if(chip)chip.childNodes[0].textContent=r.sgpa!==null?r.sgpa.toFixed(2):'—';
  updateHeader();
  renderSidebar();
}

function updateHeader(){
  const cgpa=calcOverall();
  document.getElementById('headerCGPA').textContent=cgpa!==null?cgpa.toFixed(2):'—';
}

function goTo(idx){
  current=idx;
  renderSidebar();
  renderPanel();
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ── THEME TOGGLE ── */
(function(){
  const saved=localStorage.getItem('cgpa-theme');
  const preferLight=window.matchMedia('(prefers-color-scheme: light)').matches;
  const usLight=saved?saved==='light':preferLight;
  if(usLight){document.body.classList.add('light-mode');}
  document.addEventListener('DOMContentLoaded',()=>{
    const icon=document.getElementById('theme-icon');
    if(icon)icon.textContent=usLight?'🌙':'☀️';
  });
})();

function toggleTheme(){
  const isLight=document.body.classList.toggle('light-mode');
  document.getElementById('theme-icon').textContent=isLight?'🌙':'☀️';
  localStorage.setItem('cgpa-theme',isLight?'light':'dark');
}

renderSidebar();
renderPanel();
