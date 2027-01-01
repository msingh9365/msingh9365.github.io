{
const P='manish@portfolio:~$';
const D={
 whoami:[['name','Manish Singh'],['role','AI Software Engineer Intern, Intel'],['study','M.Tech CSE, IIT Ropar (2025 to 2027)'],['before','3+ years at Infosys'],['based','Bengaluru, India'],['looking for','AI and ML engineer roles, 2027']],
 about:'I build AI agents and the data pipelines behind them. At Intel I build MCP servers, including one that turns plain-English questions into SQL. Before that I spent three years at Infosys making Spark pipelines on Azure up to 30% faster.',
 exp:[['Jul 2025 to now','Intel','AI Software Engineer Intern'],['Aug 2021 to Oct 2024','Infosys','Specialist Programmer']],
 edu:[['M.Tech CSE','IIT Ropar','2025 to 2027'],['B.Tech ECE','Haldia Institute of Technology','2017 to 2021']],
 skills:[['ai','MCP, LangGraph, LangChain, RAG, Pinecone'],['ml','PyTorch, deep learning, computer vision, Transformers'],['lang','Python, C and C++, SQL, Scala'],['data','Spark, PySpark, Kafka, Azure HDInsight, Databricks, Delta Lake'],['ops','Docker, Azure DevOps, CI/CD, Git']],
 projects:[['research','Robust malware detection (M.Tech research)','thesis.html'],['youtube','YouTube trend and sentiment analysis','projects/youtube-trend-sentiment.html'],['cbir','Multi-paradigm image retrieval','projects/multi-paradigm-cbir.html'],['fraud','Real-time fraud detection','projects/credit-card-fraud-detection.html'],['campus','Campus Court','projects/campus-court.html'],['music','Music genre classification','projects/music-genre-classification.html']],
 links:{github:'https://github.com/msingh9365/',linkedin:'https://www.linkedin.com/in/msingh9365/',leetcode:'https://leetcode.com/u/msingh9365/',resume:'assets/resume.pdf',email:'mailto:msingh9365@gmail.com'}
};
const css=`.term-wrap{position:fixed;inset:0;z-index:20;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;padding:16px}
.term-wrap.on{display:flex}
.term{width:min(720px,100%);height:min(460px,80vh);background:#141414;color:#e8e8e6;border-radius:12px;border:1px solid #2c2c2c;display:flex;flex-direction:column;font:13.5px/1.6 "Geist Mono",ui-monospace,Menlo,monospace;overflow:hidden}
.term-bar{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-bottom:1px solid #2c2c2c;color:#9a9a96;font-size:12.5px}
.term-bar button{background:none;border:1px solid #3a3a3a;color:#cfcfcb;border-radius:6px;font:inherit;padding:2px 10px;cursor:pointer;min-height:28px}
.term-out{flex:1;overflow-y:auto;padding:12px 14px}
.term-out div{white-space:pre-wrap;word-break:break-word}
.term-out .d{color:#9a9a96}.term-out .e{color:#ff8a80}.term-out .p{color:#8fd19e}
.term-out a{color:#e8e8e6;text-decoration:underline;text-decoration-color:#666}
.term-in{display:flex;gap:8px;padding:10px 14px;border-top:1px solid #2c2c2c}
.term-in label{color:#8fd19e;flex:none}
.term-in input{flex:1;background:none;border:0;outline:0;color:#e8e8e6;font:inherit;font-size:16px}
@media(min-width:600px){.term-in input{font-size:13.5px}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const w=document.createElement('div');w.className='term-wrap';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','Terminal');
w.innerHTML='<div class="term"><div class="term-bar"><span>manish@portfolio: ~</span><button type="button" data-x>close</button></div><div class="term-out" role="log" aria-live="polite"></div><form class="term-in"><label for="term-cmd">'+P+'</label><input id="term-cmd" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"></form></div>';
document.body.append(w);
const out=w.querySelector('.term-out'),form=w.querySelector('form'),inp=w.querySelector('input');
const ln=(t,c)=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;out.append(d);return d};
const lnk=(label,href)=>{const d=document.createElement('div'),a=document.createElement('a');a.href=href;a.textContent=label;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}d.append(a);out.append(d)};
const pad=(s,n)=>(s+' '.repeat(n)).slice(0,Math.max(n,s.length+1));
const table=rows=>{const n=Math.max(...rows.map(r=>r[0].length))+2;rows.forEach(r=>ln(pad(r[0],n)+r.slice(1).join('  ·  ')))};
const R=document.documentElement,save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const cmds={
 help(){table([['whoami','who I am'],['about','a short bio'],['experience','where I have worked'],['education','degrees'],['skills','what I work with'],['ls projects','list projects'],['open <name>','open a project, or github, linkedin, leetcode, resume'],['contact','how to reach me'],['theme dark|light','switch light and dark'],['color <name>','graphite, teal, blue or orange'],['clear','clear the screen'],['exit','close the terminal']])},
 whoami(){table(D.whoami)},
 about(){ln(D.about)},
 experience(){table(D.exp)},
 education(){table(D.edu)},
 skills(){table(D.skills)},
 ls(a){if(!a||/^projects?\/?$/.test(a)){table(D.projects.map(p=>[p[0],p[1]]));ln('type open <name> to read one','d')}else ln('ls: '+a+': no such directory','e')},
 open(a){a=(a||'').toLowerCase();const p=D.projects.find(p=>p[0]===a||p[1].toLowerCase().includes(a));const l=D.links[a];if(!a){ln('usage: open <name>','e');return}if(p){ln('opening '+p[1]+' …','d');setTimeout(()=>window.open(p[2],'_blank','noopener'),350)}else if(l){ln('opening '+a+' …','d');lnk(l.replace('mailto:',''),l);if(/^https?:/.test(l))window.open(l,'_blank','noopener')}else ln('open: '+a+': not found. Try ls projects','e')},
 contact(){lnk('msingh9365@gmail.com','mailto:msingh9365@gmail.com');lnk('linkedin.com/in/msingh9365',D.links.linkedin);lnk('github.com/msingh9365',D.links.github);lnk('leetcode.com/u/msingh9365',D.links.leetcode)},
 resume(){cmds.open('resume')},
 theme(a){if(a!=='dark'&&a!=='light'){ln('usage: theme dark|light','e');return}R.dataset.theme=a;save('theme',a);ln('theme set to '+a,'d')},
 color(a){const A=['graphite','teal','blue','orange'];if(!A.includes(a)){ln('usage: color '+A.join('|'),'e');return}R.dataset.accent=a;save('accent',a);ln('colour set to '+a,'d')},
 clear(){out.textContent=''},
 exit(){close()},
 sudo(){ln('nice try. this incident will be reported.','d')},
 hire(){ln('great choice. run contact to get in touch.','p')}
};
cmds.colour=cmds.color;cmds.cv=cmds.resume;
const past=[];let pos=0,last=null;
const run=raw=>{const s=raw.trim();ln(P+' '+s,'p');if(!s)return;past.push(s);pos=past.length;const [c,...rest]=s.split(/\s+/);const f=cmds[c.toLowerCase()];if(f)f(rest.join(' ').toLowerCase());else ln(c+': command not found. Type help','e');out.scrollTop=out.scrollHeight};
form.addEventListener('submit',e=>{e.preventDefault();run(inp.value);inp.value=''});
inp.addEventListener('keydown',e=>{if(e.key==='ArrowUp'&&pos>0){pos--;inp.value=past[pos];e.preventDefault()}else if(e.key==='ArrowDown'){pos=Math.min(past.length,pos+1);inp.value=past[pos]||''}else if(e.key==='Tab'){e.preventDefault();const v=inp.value.toLowerCase();const opts=[...Object.keys(cmds),'ls projects',...D.projects.map(p=>'open '+p[0]),'open github','open linkedin','open leetcode','open resume'].filter(o=>o.startsWith(v));if(opts.length===1)inp.value=opts[0]+' ';else if(opts.length>1)ln(opts.join('   '),'d')}else if(e.key==='Escape')close()});
w.addEventListener('click',e=>{if(e.target===w||e.target.hasAttribute('data-x'))close()});
let opened=false;
function open(){last=document.activeElement;w.classList.add('on');if(!opened){opened=true;ln('welcome. type help and press enter.','d');cmds.whoami()}setTimeout(()=>inp.focus(),0)}
function close(){w.classList.remove('on');last&&last.focus&&last.focus()}
addEventListener('keydown',e=>{const t=document.activeElement.tagName;if((e.key==='`'||e.key==='~')&&!/INPUT|TEXTAREA/.test(t)&&!e.metaKey&&!e.ctrlKey){e.preventDefault();w.classList.contains('on')?close():open()}});
document.querySelectorAll('[data-term]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();open()}));
}
