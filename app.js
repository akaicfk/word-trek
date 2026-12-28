const $=s=>document.querySelector(s),app=$('#app'),nav=$('nav'),paths={
home:'M3 10 12 3l9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2Z',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15',
cup:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v4m-5 1h10',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0Z',
next:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',audio:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 4q7 8 0 16',
star:'M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
fire:'M13 2C13 9 4 9 5 16c1 8 15 8 15-2 0-3-1-5-3-7l-1 5Q17 6 13 2Z'}
const ic=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="${k=='fire'?'#ff942f':c=='gold'?'#ffbf36':'none'}" stroke="${k=='fire'||c=='gold'?'#ff9823':'currentColor'}" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9"><path d="${paths[k]}"/></svg>`
const logo=`<div class="logo flex"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="13" fill="#00aa91"/><circle cx="29" cy="11" r="4" fill="#ffe387"/><path fill="white" d="M4 29 16 9l6 11 4-5 10 14H23l-7-12-7 12Z"/></svg><div>WORD <span>TREK</span></div></div>`
function art(n){return `<svg viewBox="0 0 52 52"><defs><linearGradient id="g${n}" x2=".8" y2="1"><stop stop-color="${n?'#b2a6ff':'#52ebc4'}"/><stop offset="1" stop-color="${n?'#6852ea':'#00ac92'}"/></linearGradient></defs>${n?'<rect x="15" y="15" width="36" height="30" rx="11" fill="#cbc2ff"/><path d="M35 41l11 9-1-12" fill="#cbc2ff"/><path d="M12 4h19q11 0 11 11v9q0 10-11 10H19L7 43l1-10Q1 31 1 24v-9Q1 4 12 4" fill="url(#g1)"/><path stroke="white" stroke-width="4" stroke-linecap="round" d="M12 15h18M12 23h11"/>':'<g transform="rotate(-10 26 26)"><rect x="6" y="7" width="37" height="41" rx="7" fill="#00816f"/><rect x="9" y="32" width="34" height="13" rx="5" fill="#effffc"/><rect x="6" y="3" width="37" height="36" rx="6" fill="url(#g0)"/><path d="M13 4v35" stroke="#00786d" opacity=".35"/><path d="m21 28 6-15 6 15m-9-5h6" stroke="white" stroke-width="3.5" fill="none" stroke-linecap="round"/><path fill="#ffbb42" d="M29 40h8v11l-4-3-4 3Z"/></g>'}</svg>`}
let groups=[],db=[]
for(let line of lessons.split('\n')){
 let [e,z,w]=line.split('|')
 if(!w){groups.push([e,z]);continue}
 let g=groups.length-1
 for(let p of [...w.matchAll(/([a-zA-Z -]+)([\u4e00-\u9fff]+)/g)])db.push({id:db.length,g,e:p[1].trim(),z:p[2],ex:e,zh:z,t:0})
 db.push({id:db.length,g,e,z,t:1})
}
const key='wordTrek1',day=(n=0)=>{let d=new Date();d.setDate(d.getDate()-n);return d.toLocaleDateString('sv-SE')},fresh={done:[],days:{},stars:[],wrong:[],rate:1,total:0,hits:0}
let s=fresh,tab=0,queue=[],idx=0,back,quiz=[],answers=[],q=0,score=0,answered=false,timer
try{s=JSON.parse(localStorage.getItem(key))||fresh}catch{}
function msg(t){let a=$('#toast');a.textContent=t;a.hidden=false;clearTimeout(timer);timer=setTimeout(()=>a.hidden=true,2800)}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{msg('浏览器未允许存储，进度仅本次有效')}}
const btn=(act,html,c='')=>`<button class="${c}" onclick="${act}">${html}</button>`,bar=(a,b)=>`<div class="bar"><i style="width:${Math.min(100,a/b*100)}%"></i></div>`,sound=(id,ex=false)=>`<button class="audio" aria-label="播放英语发音" onclick="say(${id},${ex})">${ic('audio')}</button>`,star=i=>`<button class="round" aria-label="收藏" aria-pressed="${s.stars.includes(i)}" onclick="fav(${i},this)">${ic('star',s.stars.includes(i)?'gold':'')}</button>`
function fav(i,b){let a=s.stars;if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);b.outerHTML=star(i);save()}
function say(i,ex=false){try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(ex?db[i].ex:db[i].e);u.lang='en-US';u.rate=s.rate;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))msg('发音不可用，请检查系统英语语音包和网络')};speechSynthesis.speak(u)}catch{msg('此浏览器不支持朗读，请换用 Safari 或 Chrome')}}
function streak(){let n=0,i=s.days[day()]?0:1;while(s.days[day(i++)])n++;return n}
function render(html,full=false){app.innerHTML=html;nav.style.display=full?'none':'flex';nav.innerHTML=['首页','课程','挑战','我的'].map((v,i)=>btn('go('+i+')',ic(['home','book','cup','user'][i])+v,tab==i?'on':'')).join('');scrollTo(0,0)}
const head=(name,act)=>`<header>${btn(act,ic('back'),'round')}<h3>${name}</h3><div style="width:43px"></div></header>`,title=(a,b='')=>`<div class="row title"><h2>${a}</h2>${b}</div>`,today=()=>s.days[day()]||[],done=x=>s.done.includes(x.id),count=t=>today().filter(i=>db[i].t==t).length
function go(i=tab){tab=i;[home,course,challenge,profile][i]()}
function example(x){return `<div class="example">${x.ex.replace(new RegExp('\\b'+x.e+'\\b','i'),'<mark>$&</mark>')}<p class="muted">${x.zh}</p></div>`}
function home(){
 let a=Math.min(count(0),9)+Math.min(count(1),3),x=db.find(v=>!v.t&&!done(v))||db[0]
 render(`<header>${logo}<div class="flex">${btn('go(3)',ic('fire')+streak()+' 天','flame flex')}<button aria-label="我的" class="avatar" onclick="go(3)"></button></div></header>
 <div class="hero"><section><div class="tag">今日目标 · 15 分钟</div><h1>${a==12?'今日达标！':'每天进步一点'}</h1><small>已学习 <b>${a} / 12</b> 项</small>${bar(a,12)}${btn('daily()', (a==12?'加练一组':a?'继续学习':'开始学习')+ic('next'),'primary')}</section></div>
 ${title('今日任务',btn('go(1)','全部课程 '+ic('next'),'link'))}<div class="grid">${['单词学习','句式练习'].map((v,i)=>{let b=i?3:9,n=Math.min(b,count(i));return btn('daily('+i+')',art(i)+ic('next','go')+'<h3>'+v+'</h3><small>'+n+' / '+b+(i?' 句':' 词')+'</small>'+bar(n,b),'tile card')}).join('')}</div>
 ${title('今日推荐',btn('browse(-1)','查词 '+ic('next'),'link'))}<div class="card"><div class="row"><div><span class="pill">${groups[x.g][0]}</span><div class="word" style="margin:12px 0 4px">${x.e}</div>${x.z}</div><div class="flex">${star(x.id)}${sound(x.id)}</div></div>${example(x)}</div>${title('专项挑战')}${btn('go(2)',ic('cup')+'  5 题快测 '+ic('next'),'row card')}</div>`)
}
function course(){render(`<h1>课程</h1><p class="muted">10 个主题 · 300 个词汇与短语 · 100 个句式</p>${title('工作与生活',btn('browse(-1)','搜索全部 '+ic('next'),'link'))}<div class="stack">${groups.map(([name,en],g)=>{let n=db.filter(x=>x.g==g&&done(x)).length;return btn('browse('+g+')',`<div class="number">${String(g+1).padStart(2,'0')}</div><div class="grow">${name} <small>${en}</small>${bar(n,40)}</div><small>${n}/40</small>${ic('next')}`,'card flex')}).join('')}</div>`)}
let list=[],group,kind
function browse(g,t=-1){group=g;kind=t;render(head(g<0?['全部内容','我的收藏','错题本'][-g-1]:groups[g][0],'go()')+`<input placeholder="搜索英文或中文" oninput="filterList(this.value)"><div class="row">${['全部','单词','句式'].map((a,i)=>btn('browse('+g+','+(i-1)+')',a,t==i-1?'pill':'link')).join('')}${btn('study(list,returnList)','顺序学习','link')}</div><div class="stack space" id="list"></div>`);filterList('')}
let term='',pos=0
function returnList(){let v=term;browse(group,kind);$('input').value=v;filterList(v);scrollTo(0,pos)}
function filterList(v){term=v;list=db.filter(x=>(group==-1||group==x.g||group==-2&&s.stars.includes(x.id)||group==-3&&s.wrong.includes(x.id))&&(kind<0||kind==x.t)&&(x.e+x.z).toLowerCase().includes(v.trim().toLowerCase()));$('#list').innerHTML=list.map((x,i)=>`<div class="card flex">${btn('study(list,returnList,'+i+')',x.e+'<br><small>'+(done(x)?'✓ ':'')+x.z+'</small>','grow')}${sound(x.id)}</div>`).join('')||'<p class="center muted">暂无内容</p>'}
function daily(t){let a=[];for(let i of [0,1])if(t==null||t==i){let n=i?3:9,k=n-Math.min(count(i),n);if(k||t!=null||count(0)>=9&&count(1)>=3){let b=db.filter(x=>x.t==i);a.push(...b.filter(x=>!done(x)).concat(b.filter(done)).slice(0,k||n))}}study(a.sort((x,y)=>x.id-y.id),home)}
function study(a,cb,i=0){if(!a.length)return msg('还没有可学习的内容');pos=scrollY;queue=a;idx=i;back=cb;card()}
function card(){let x=queue[idx];render(head((x.t?'句式':'单词')+' · '+(idx+1)+' / '+queue.length,'back()')+bar(idx+1,queue.length)+`<div class="card big"><div class="row"><span class="pill">${groups[x.g][0]}</span>${star(x.id)}</div><div class="word">${x.e}</div>${sound(x.id)}<p>${x.z}</p>${x.t?'<div class="example">重点词汇</div>'+db.slice(x.id-3,x.id).map(y=>'<div class="row space"><b>'+y.e+'</b><small>'+y.z+'</small>'+sound(y.id)+'</div>').join(''):example(x)+'<div class="space">听例句 '+sound(x.id,true)+'</div>'}</div><div class="flex">${idx?btn('idx--;card()',ic('back'),'round'):''}${btn('advance()',idx==queue.length-1?'完成学习':'学完，下一张 '+ic('next'),'primary grow')}</div>`,true)}
function advance(){let x=queue[idx];if(!done(x))s.done.push(x.id);if(!today().includes(x.id))(s.days[day()]??=[]).push(x.id);save();if(++idx<queue.length)return card();render(head('学习完成','back()')+'<div class="card big"><div class="avatar" style="margin:auto;width:90px;height:90px"></div><h1>Nice work!</h1>今天已学 '+count(0)+' 个词汇和 '+count(1)+' 个句式</div>'+btn('startQuiz(queue)','马上测一测','primary wide')+btn('back()','返回','link wide space'),true)}

function challenge(){render('<h1>挑战</h1><p class="muted">每轮最多 5 题，选出正确的中文释义。</p><div class="stack space">'+['已学快测','全库随机','只练句式','错题重练'].map((v,i)=>btn('quizMode('+i+')',ic('cup')+'<span class="grow">'+v+'</span><small>'+[s.done.length,400,100,s.wrong.length][i]+' 项</small>'+ic('next'),'card flex')).join('')+'</div>'+title('答题记录')+'<div class="card row">累计答对 <b>'+s.hits+' / '+s.total+'</b>'+btn('browse(-3)','查看错题 '+ic('next'),'link')+'</div>')}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quizMode(i){startQuiz(db.filter(x=>[done(x),true,x.t,s.wrong.includes(x.id)][i]))}
function startQuiz(a){if(!a.length)return msg('当前没有可练习的题目');tab=2;quiz=shuffle(a).slice(0,5);q=score=0;question()}
function question(){if(q==quiz.length)return render(head('挑战完成','go(2)')+'<div class="card big"><h1>'+score+' / '+q+' 正确</h1>'+(score==q?'Excellent! 全部答对了。':'答错的题已存入错题本。')+'</div>'+btn('go(2)','返回挑战','primary wide')+btn('go(0)','回到首页','link wide space'),true)
let x=quiz[q];answered=false;answers=shuffle([x,...shuffle(db.filter(y=>x.t==y.t&&x.z!=y.z)).slice(0,3)])
render(head('挑战 '+(q+1)+' / '+quiz.length,'go(2)')+bar(q,quiz.length)+'<div class="card big"><h2>'+x.e+'</h2>'+sound(x.id)+'</div><div class="stack">'+answers.map((v,i)=>btn('pick('+i+')',v.z,'card choice')).join('')+'</div><div id="result" class="space"></div>',true)}
function pick(i){if(answered)return;answered=true;let x=quiz[q],ok=x==answers[i];s.total++;if(ok){s.hits++;score++;s.wrong=s.wrong.filter(j=>j!=x.id)}else if(!s.wrong.includes(x.id))s.wrong.push(x.id);save()
document.querySelectorAll('.choice').forEach((b,j)=>{b.disabled=true;b.className+=' '+(answers[j]==x?'right':j==i?'wrong':'')});$('#result').innerHTML=btn('q++;question()',(ok?'答对了！':'已记入错题本 · ')+(q+1==quiz.length?'查看结果':'下一题'),'primary wide');$('#result').scrollIntoView({block:'nearest'})}
function profile(){render('<h1>我的</h1><div class="card big"><div class="avatar" style="width:85px;height:85px;margin:auto"></div><h2 class="space">WORD TREK</h2><p class="muted">连续学习 '+streak()+' 天 · 累计 '+Object.keys(s.days).length+' 天</p><div class="row space">'+['已学词汇','已学句式','答题正确率'].map((v,i)=>'<div class="grow"><div class="number">'+(i==2?s.total?Math.round(100*s.hits/s.total)+'%':'—':db.filter(x=>done(x)&&x.t==i).length)+'</div><small>'+v+'</small></div>').join('')+'</div></div><div class="stack">'+btn('browse(-2)','我的收藏 <small>'+s.stars.length+' 项</small>'+ic('next'),'card row')+btn('browse(-3)','错题本 <small>'+s.wrong.length+' 项</small>'+ic('next'),'card row')+'<label class="card row">英语语速<select onchange="s.rate=+this.value;save();say(0)">'+[0.7,0.85,1,1.15].map(n=>'<option '+(n==s.rate?'selected':'')+' value="'+n+'">'+n+' ×</option>').join('')+'</select></label></div><p class="muted center space">V1.0 · 进度保存在当前浏览器<br>清除网站数据会删除学习记录</p>')}
go(0)
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{})

