const $ = s => document.querySelector(s);
const icon = (path, fill='none') => `<svg width="19" height="19" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
$('#random').insertAdjacentHTML('afterbegin', icon('M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-7q2-2 4-2h3m-3-3 3 3-3 3'));
$('#search').insertAdjacentHTML('afterbegin',icon('M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6'));
const block=(x,y,h,c)=>`<g transform="translate(${x} ${y})" stroke="#194834" stroke-width="1.6" stroke-linejoin="round"><path fill="#235d46" d="M0 0l42 21v${h}l-42-21z"/><path fill="#72ac80" d="M42 21L84 0v${h}L42 ${21+h}z"/><path fill="${c}" d="M0 0L42-21 84 0 42 21Z"/></g>`;
$('#art').innerHTML=`<defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#d1dacd"/></pattern></defs>
<rect width="390" height="200" fill="url(#dots)"/>
<path d="M21 154L239 49 372 114 196 199 132 168 86 190Z" fill="#e4ebdb"/>
${block(258,65,42,'#c9ee91')}${block(187,105,33,'#9cd59c')}${block(111,83,24,'#d4edb2')}${block(39,139,15,'#b1df96')}
<path d="M81 139L153 83 229 105 300 65" fill="none" stroke="#193e31" stroke-dasharray="5 5" stroke-width="2.2"/>
<g fill="#fffdf6" stroke="#183e30" stroke-width="2"><circle cx="81" cy="139" r="6"/><circle cx="153" cy="83" r="5"/><circle cx="229" cy="105" r="5"/><ellipse cx="300" cy="65" rx="7" ry="3"/><path d="M300 65V8"/><path fill="#ffa75e" d="M300 10q12-7 23 0t23 0v25q-12 7-23 0t-23 0Z"/></g>
<path fill="#f4a05b" stroke="#594e2e" d="M74 46q0 12 11 13-11 1-11 13-1-12-11-13 10-1 11-13M348 143q0 9 9 10-9 1-9 10-1-9-9-10 8-1 9-10"/></svg>`;
const sketches=[
'M3 12h17v20H3zM23 12h17v20H23zM43 12h17v20H43zM9 21l3-3v9M29 19q8-4 5 2l-5 6h6M49 18h6l-5 9',
'M17 22h7m-3-3 3 3-3 3m19-3h7m-3-3 3 3-3 3M17 22a7 7 0 1 1-14 0 7 7 0 1 1 14 0M39 22a7 7 0 1 1-14 0 7 7 0 1 1 14 0M61 22a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
'M6 34V24h8v10zM20 34V14h8v20zM34 34V19h8v15zM48 34V6h8v28z',
'M30 12L14 27m20-15 16 15M38 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M18 32a6 6 0 1 1-12 0 6 6 0 1 1 12 0M58 32a6 6 0 1 1-12 0 6 6 0 1 1 12 0',
'M13 8H6v28h7m38-28h7v28h-7M28 7q-6 0-6 7t-6 8q6 1 6 8t6 7M36 7q6 0 6 7t6 8q-6 1-6 8t-6 7',
'M3 13h56v18H3zM17 13v18m14 0V13m14 0v18M17 7h28v30H17z'];
const colors=['#bce7c6','#d5c6fc','#ffd09d','#bcdffd','#ffc6b8','#d9eda2'];
let bookmarks=new Set();
try{bookmarks=new Set(JSON.parse(localStorage.getItem('hf-saved')||'[]'))}catch{}
let topic='All', savedOnly=false;
const topics=['All',...new Set(problems.map(p=>p.topic))];
const search=$('input'), difficulty=$('select'), modal=$('dialog');
function render(){
  $('#practice').setAttribute('aria-pressed',!savedOnly);
  $('#saved').setAttribute('aria-pressed',savedOnly);
  $('#heading').textContent=savedOnly?'Saved problems':'Problem library';
  $('#topics').innerHTML=topics.map(t=>`<button aria-pressed="${topic===t}">${t}</button>`).join('');
  const query=search.value.trim().toLowerCase();
  const list=problems.filter(p=>(!savedOnly||bookmarks.has(p.key))&&(topic==='All'||topic===p.topic)&&(!difficulty.selectedIndex||p.difficulty===difficulty.value)&&
    [p.title,p.topic,p.question].join(' ').toLowerCase().includes(query));
  $('#count').textContent=list.length;
  $('#cards').innerHTML=list.map(p=>{
    const i=p.key==="stack"?2:({Arrays:0,"Linked lists":1,Stacks:4,Trees:3,Graphs:3,Strings:5,Design:0})[p.topic], saved=bookmarks.has(p.key);
    return `<div class="card" data-key="${p.key}"><div class="top"><svg width="64" height="44" viewBox="0 0 64 44" aria-hidden="true"><path d="${sketches[i]}" fill="${colors[i]}" fill-rule="evenodd" stroke="#233d33" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>
      <button class="save" aria-label="Save ${p.title}" aria-pressed="${saved}">${icon('M6 3h12v18l-6-4-6 4z',saved?'currentColor':'none')}</button></div>
      <button class="open">${p.title}</button><footer><span class="tag ${p.difficulty}">${p.difficulty}</span>${p.topic}${icon('M4 12h16m-6-6 6 6-6 6')}</footer></div>`;
  }).join('')||'<div class="empty"><p>'+(savedOnly&&!bookmarks.size?'Bookmark a problem to see it here.':'No problems match these filters.')+'</p><button onclick="reset(false)">Show all problems</button></div>';
}
function reset(saved){
  savedOnly=saved;topic='All';search.value='';difficulty.selectedIndex=0;render();
}
function show(html){
  $('article').innerHTML=html;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
function openProblem(p){
  show(`<span class="tag ${p.difficulty}">${p.difficulty}</span> &nbsp; ${p.topic}
    <h2>${p.title}</h2><p>${p.question}</p><code>${p.example}</code>
    ${p.hints.map((hint,i)=>`<details class="hint"><summary${i?' aria-disabled="true"':''}>Hint ${i+1} · ${['Nudge','Strategy','Edge case'][i]}${i?`<small>Open Hint ${i} first</small>`:''}</summary><p>${hint}</p></details>`).join('')}
    <details id="mistakes"><summary>Common mistakes</summary><p>Have an idea? See if it is one of these. They can hint at an approach, so think first.</p>
      ${p.mistakes.map(m=>`<details><summary>${m.idea}</summary><code>${m.example}</code><p>This idea gives <b>${m.gives}</b>. The correct answer is <b>${m.correct}</b>.</p><p>${m.ask}</p></details>`).join('')}</details>
    <button class="primary" id="next">Next problem →</button>`);
  $('#next').onclick=()=>shuffle(p);
  const summaries=[...document.querySelectorAll('.hint>summary')];
  summaries.forEach((summary,i)=>summary.onclick=e=>{
    if(summary.hasAttribute('aria-disabled'))return e.preventDefault();
    const next=summaries[i+1];
    if(!next?.hasAttribute('aria-disabled'))return;
    next.removeAttribute('aria-disabled');
    next.lastElementChild.remove();
  });
}
function shuffle(current){
  const pool=problems.filter(p=>p!==current);
  openProblem(pool[Math.floor(Math.random()*pool.length)]);
}
$('#cards').onclick=e=>{
  const card=e.target.closest('.card');
  if(!card)return;
  const k=card.dataset.key;
  if(e.target.closest('.save')){
    if(bookmarks.has(k)) bookmarks.delete(k);else bookmarks.add(k);
    try{localStorage.setItem('hf-saved',JSON.stringify([...bookmarks]))}catch{show('<p>Bookmarks will last until this page closes. Browser storage is unavailable.</p>')}
    render();
  }else openProblem(problems.find(p=>p.key===k));
};
$('#topics').onclick=e=>{if(e.target.matches('button')){topic=e.target.textContent;render();e.currentTarget.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})}};
$('#practice').onclick=()=>reset(false);
$('#saved').onclick=()=>reset(true);
$('#random').onclick=()=>shuffle();
$('#guide').onclick=()=>show('<h2>How it works</h2><p>Choose a problem and try the example first. Open a nudge for a starting point, a strategy for the approach, or an edge case to check your logic. Hints open in order. Common mistakes show a small example where a tempting idea fails.</p><p>These hints come from the HintForge catalog. Your saved problems stay in this browser.</p>');
$('#close').onclick=()=>modal.close();
search.oninput=difficulty.onchange=render;
render();
