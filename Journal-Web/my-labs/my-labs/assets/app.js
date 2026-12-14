
const $=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const root=document.getElementById('root');
const palette=['#3c873a','#dd0031','#64748b','#0ea5e9','#10a35a','#d97706','#7c3aed','#db2777'];
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
const shortName=t=>{const known=[[/introduction/i,'Introduction'],[/install/i,'Install'],[/working|architecture/i,'How it works'],[/features/i,'Features'],[/concepts/i,'Basics'],[/example/i,'Example']];const f=known.find(k=>k[0].test(t));return f?f[1]:t};
let diagramNo=0;

function home(){
  document.title=STUDENT.name+' - Lab Observations';
  const m=$('main','content');
  m.append($('div','hero','<h1>'+esc(STUDENT.name)+'</h1><div class="info"><div><b>Roll Number:</b> '+esc(STUDENT.roll)+'</div><div><b>Year of Study:</b> '+esc(STUDENT.year)+'</div></div>'));
  m.append($('h2','','My Lab Observations'));
  LABS.forEach(l=>{const b=$('button','lab-btn','<span class="date">'+esc(l.date)+'</span><span><b>'+esc(l.topic)+'</b><br><small>'+esc(l.subject)+'</small></span><span>Open →</span>');b.onclick=()=>location.href='labs/'+l.file;m.append(b)});
  root.replaceChildren(m);scrollTo(0,0);
}

function openLab(l){
  document.title=l.topic;
  const source=$('div','',marked.parse(l.md));
  const groups=[{title:'Overview',nodes:[]}];
  for(const n of [...source.children]){
    if(n.tagName==='HR')continue;
    if(n.tagName==='H2')groups.push({title:n.textContent.trim(),nodes:[]});else groups[groups.length-1].nodes.push(n);
  }
  const app=$('div','app'),nav=$('nav'),main=$('main','content');app.append(nav,main);
  const back=$('button','','← All labs');back.onclick=()=>location.href='../index.html';
  if(window.self===window.top)nav.append(back);
  nav.append($('small','','Sections'));
  const views=[],btns=[],tiles=$('div','tiles');let at=0,colour=0;
  const pager=$('div','pager'),prev=$('button','','← Previous'),next=$('button','','Next →');
  function show(i){at=i;views.forEach((v,k)=>v.classList.toggle('hide',k!==i));btns.forEach((b,k)=>b.classList.toggle('on',k===i));
    prev.disabled=i===0;next.disabled=i===views.length-1;scrollTo(0,0);btns[i].scrollIntoView({block:'nearest',inline:'nearest'})}
  groups.forEach((g,i)=>{
    const name=g.title.replace(/^\d+\.\s*/,'').replace(/^Study of /,'');
    const hasTabs=g.nodes.filter(n=>n.tagName==='H3').length>2;
    const c=hasTabs?palette[colour++%palette.length]:'';
    const b=$('button','',(c?'<span class="dot" style="--c:'+c+'"></span>':'')+esc(name));b.onclick=()=>show(i);nav.append(b);btns.push(b);
    const v=$('section','view');if(c)v.style.setProperty('--c',c);views.push(v);main.append(v);
    if(i===0){v.append($('div','hero','<h1>'+esc(l.topic)+'</h1><p>'+esc(l.subject)+' · '+esc(l.date)+'</p>'));
      if(g.nodes.length){const p=$('div','panel');p.append(...g.nodes);v.append(p)}v.append(tiles);return}
    v.append($('div','head',(c?'<i></i>':'')+'<h2>'+esc(name)+'</h2>'));
    const t=$('button','tile','<b>'+esc(name)+'</b>');t.style.setProperty('--c',c||'#4f46e5');t.onclick=()=>show(i);tiles.append(t);
    if(!hasTabs){const p=$('div','panel');p.append(...g.nodes);v.append(p);return}
    const tabs=$('div','tabs'),panes=[];v.append(tabs);let pane;
    g.nodes.forEach(n=>{
      if(n.tagName==='H3'){const k=panes.length;pane=$('div','panel pane'+(k?' hide':''));panes.push(pane);v.append(pane);
        n.textContent=n.textContent.replace(/^[\d.]+\s*/,'');
        const tb=$('button',k?'':'on',esc(shortName(n.textContent)));
        tb.onclick=()=>{panes.forEach((p,j)=>p.classList.toggle('hide',j!==k));[...tabs.children].forEach((x,j)=>x.classList.toggle('on',j===k))};tabs.append(tb)}
      if(pane)pane.append(n);else v.insertBefore(n,tabs);
    });
    panes.forEach(p=>{const h=p.querySelector('h3'),u=p.querySelector('ul');
      if(u&&h&&/concepts/i.test(h.textContent)&&[...u.children].every(li=>li.querySelector('strong')))u.classList.add('cards')});
  });
  prev.onclick=()=>show(at-1);next.onclick=()=>show(at+1);pager.append(prev,next);main.append(pager);
  const theme=$('button','','◐ Light / dark');theme.onclick=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'};
  nav.append($('small','','Display'),theme);
  main.querySelectorAll('table').forEach(t=>{const w=$('div','tw');t.replaceWith(w);w.append(t)});
  main.querySelectorAll('pre').forEach(pre=>{
    const code=pre.querySelector('code');
    if(code&&code.classList.contains('language-mermaid')){drawDiagram(pre,code.textContent);return}
    const w=$('div','code'),b=$('button','copy','Copy');pre.replaceWith(w);w.append(pre,b);
    b.onclick=()=>navigator.clipboard.writeText(pre.textContent).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1200)}).catch(()=>b.textContent='Select and copy')});
  root.replaceChildren(app);show(0);
}

function drawDiagram(pre,text){
  if(!window.mermaid)return;
  const fig=$('figure');pre.replaceWith(fig);fig.append(pre);
  mermaid.render('diagram'+(diagramNo++),text).then(r=>fig.innerHTML=r.svg).catch(()=>{});
}

if(window.mermaid)mermaid.initialize({startOnLoad:false});
const text=document.querySelector('script[type="text/markdown"]');
if(text){
  const file=decodeURIComponent(location.pathname.split('/').pop());
  const info=LABS.find(l=>l.file===file)||{date:'',subject:'',topic:file};
  openLab({...info,md:text.textContent.split('<\\/script>').join('</scr'+'ipt>')});
}else home();
