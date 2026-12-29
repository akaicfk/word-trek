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
const btn=(act,html,c='')=>`<button class="${c}" onclick="${act}">${html}</button>`,bar=(a,b)=>`<div class="bar"><i style="width:${Math.min(100,a/b*100)}%"></i></div>`,sound=(id,ex=false)=>dual(id,ex),star=i=>`<button class="round" aria-label="收藏" aria-pressed="${s.stars.includes(i)}" onclick="fav(${i},this)">${ic('star',s.stars.includes(i)?'gold':'')}</button>`
function fav(i,b){let a=s.stars;if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i);b.outerHTML=star(i);save()}
function streak(){let n=0,i=s.days[day()]?0:1;while(s.days[day(i++)])n++;return n}
function render(html,full=false){clean();app.innerHTML=html;nav.style.display=full?'none':'flex';nav.innerHTML=['首页','课程','挑战','我的'].map((v,i)=>btn('go('+i+')',ic(['home','book','cup','user'][i])+v,tab==i?'on':'')).join('');scrollTo(0,0)}
const head=(name,act)=>`<header>${btn(act,ic('back'),'round')}<h3>${name}</h3><div style="width:43px"></div></header>`,title=(a,b='')=>`<div class="row title"><h2>${a}</h2>${b}</div>`,today=()=>s.days[day()]||[],done=x=>s.done.includes(x.id),count=t=>today().filter(i=>db[i].t==t).length
function go(i=tab){tab=i;[home,course,challenge,profile][i]()}
function example(x){return `<div class="example">${x.ex.replace(new RegExp('\\b'+x.e+'\\b','i'),'<mark>$&</mark>')}<p class="muted">${x.zh}</p></div>`}
function home(){
 let a=Math.min(count(0),9)+Math.min(count(1),3),x=db.slice(0,400).find(v=>!v.t&&!done(v))||db[0]
 render(`<header>${logo}<div class="flex">${btn('go(3)',ic('fire')+streak()+' 天','flame flex')}<button aria-label="我的" class="avatar" onclick="go(3)"></button></div></header>
 <div class="hero"><section><div class="tag">今日目标 · 15 分钟</div><h1>${a==12?'今日达标！':'每天进步一点'}</h1><small>已学习 <b>${a} / 12</b> 项</small>${bar(a,12)}${btn('daily()', (a==12?'加练一组':a?'继续学习':'开始学习')+ic('next'),'primary')}</section></div>
 ${title('今日任务',btn('go(1)','全部课程 '+ic('next'),'link'))}<div class="grid">${['单词学习','句式练习'].map((v,i)=>{let b=i?3:9,n=Math.min(b,count(i));return btn('daily('+i+')',art(i)+ic('next','go')+'<h3>'+v+'</h3><small>'+n+' / '+b+(i?' 句':' 词')+'</small>'+bar(n,b),'tile card')}).join('')}</div>
 ${title('今日推荐',btn('browse(-1)','查词 '+ic('next'),'link'))}<div class="card"><div class="row"><div><span class="pill">${label(x)}</span><div class="word" style="margin:12px 0 4px">${x.e}</div>${x.z}</div>${star(x.id)}</div><div class="space">${dual(x.id)}</div>${example(x)}<div class="space">${dual(x.id,true)}</div></div>${shortcuts()}${title('专项挑战')}${btn('go(2)',ic('cup')+'  5 题快测 '+ic('next'),'row card')}</div>`)
}
function course(){render(`<h1>课程</h1><p class="muted">10 个主题 · 300 个词汇与短语 · 100 个句式</p>${title('工作与生活',btn('browse(-1)','搜索全部 '+ic('next'),'link'))}<div class="stack">${groups.map(([name,en],g)=>{let n=db.filter(x=>x.g==g&&done(x)).length;return btn('browse('+g+')',`<div class="number">${String(g+1).padStart(2,'0')}</div><div class="grow">${name} <small>${en}</small>${bar(n,40)}</div><small>${n}/40</small>${ic('next')}`,'card flex')}).join('')}</div>`)}
let list=[],group,kind
function browse(g,t=-1){group=g;kind=t;render(head(g<0?['全部内容','我的收藏','错题本'][-g-1]:groups[g]?.[0]||"自建词库",'go()')+`<input placeholder="搜索英文或中文" oninput="filterList(this.value)"><div class="row">${['全部','单词','句式'].map((a,i)=>btn('browse('+g+','+(i-1)+')',a,t==i-1?'pill':'link')).join('')}${btn('study(list,returnList)','顺序学习','link')}</div><div class="stack space" id="list"></div>`);filterList('')}
let term='',pos=0
function returnList(){let v=term;browse(group,kind);$('input').value=v;filterList(v);scrollTo(0,pos)}
function filterList(v){term=v;list=db.filter(x=>(group==-1||group==x.g||group==-2&&s.stars.includes(x.id)||group==-3&&s.wrong.includes(x.id))&&(kind<0||kind==x.t)&&(raw(x)+x.z).toLowerCase().includes(v.trim().toLowerCase()));$('#list').innerHTML=list.map((x,i)=>`<div class="card flex">${btn('study(list,returnList,'+i+')',x.e+'<br><small>'+(done(x)?'✓ ':'')+x.z+'</small>','grow')}${sound(x.id)}</div>`).join('')||'<p class="center muted">暂无内容</p>'}
function daily(t){let a=[];for(let i of [0,1])if(t==null||t==i){let n=i?3:9,k=n-Math.min(count(i),n);if(k||t!=null||count(0)>=9&&count(1)>=3){let b=db.filter(x=>x.t==i);a.push(...b.filter(x=>!done(x)).concat(b.filter(done).sort((x,y)=>Number(today().includes(x.id))-Number(today().includes(y.id)))).slice(0,k||n))}}study(a.sort((x,y)=>x.id-y.id),home)}
function study(a,cb,i=0){if(!a.length)return msg('还没有可学习的内容');pos=scrollY;queue=a;idx=i;back=cb;card()}
function advance(){let x=queue[idx];if(!done(x)){s.done.push(x.id);reward(3)}if(!s.due[x.id])s.due[x.id]=[0,Date.now()+86400000];if(!today().includes(x.id))(s.days[day()]??=[]).push(x.id);save();if(++idx<queue.length)return card();render(head('学习完成','back()')+'<div class="card big"><div class="avatar" style="margin:auto;width:90px;height:90px"></div><h1>Nice work!</h1>今天已学 '+count(0)+' 个词汇和 '+count(1)+' 个句式</div>'+btn('startQuiz(queue)','马上测一测','primary wide')+btn('back()','返回','link wide space'),true)}

function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quizMode(i){startQuiz(db.filter(x=>[done(x),true,x.t,s.wrong.includes(x.id)][i]))}
function startQuiz(a,listen=false){if(!listen)listeningType=null;if(!a.length)return msg('当前没有可练习的题目');tab=2;quiz=shuffle(a).slice(0,5);q=score=0;question()}
function question(){if(q==quiz.length)return render(head('挑战完成','go(2)')+'<div class="card big"><h1>'+score+' / '+q+' 正确</h1>'+(score==q?'Excellent! 全部答对了。':'答错的题已存入错题本。')+'</div>'+btn('go(2)','返回挑战','primary wide')+btn('go(0)','回到首页','link wide space'),true)
let x=quiz[q];answered=false;answers=shuffle([x,...shuffle(db.filter(y=>x.t==y.t&&x.z!=y.z&&y.id!==x.id)).slice(0,3)])
render(head('挑战 '+(q+1)+' / '+quiz.length,'go(2)')+bar(q,quiz.length)+'<div class="card big"><h2>'+(listeningType===null?x.e:'点击试听，选出中文释义')+'</h2>'+sound(x.id)+'</div><div class="stack">'+answers.map((v,i)=>btn('pick('+i+')',v.z,'card choice')).join('')+'</div><div id="result" class="space"></div>',true)}

// WORD TREK 2.0
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
s={...fresh,custom:[],due:{},accent:'GB',voice:{},coins:0,owned:[],xp:0,rounds:0,...s}
function hydrate(){db.length=400;for(const [a,b] of s.custom)db.push({id:db.length,g:10,t:+/\s/.test(a.trim())&&a.trim().split(/\s+/).length>=4?1:0,e:esc(a),z:esc(b)})}
hydrate()
const label=x=>groups[x.g]?.[0]||'自建词库',raw=x=>x.g===10?s.custom[x.id-400][0]:x.e
let style=document.createElement('style')
style.textContent=`
body{overflow-wrap:anywhere}.voice{display:inline-flex;gap:7px;align-items:center;max-width:100%;vertical-align:middle}
.voice button,.soft{background:#e3f7f2;color:#007760;font-size:14px;font-weight:700;border-radius:14px;padding:10px 13px;min-height:44px}
.voice button+button,.lilac{background:#eeebff;color:#5946bb}.voice button{white-space:nowrap}.voice svg{width:18px;height:18px;margin-right:5px}
.voice button.play,.play{background:#184458!important;color:white!important}.big .voice{margin:8px auto 15px}.card .voice{flex:none}
#list .card{flex-wrap:wrap}#list .grow{min-width:130px;text-align:left}.big .row{flex-wrap:wrap}.big .word{margin-top:12px}.big{padding:18px}.example{line-height:1.6}.quick{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.quick button{flex:1;font-size:13px;white-space:nowrap;padding:11px 8px;border-radius:13px;background:white;border:1px solid #e4eeef}.quick .on{background:#dcf7ef;border-color:#9edfcf}
.actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.actions .card{min-height:85px}.actions small,.card small{display:block;margin-top:4px}
textarea{border:1px solid #cbdce1;background:#fff;border-radius:15px;padding:13px;width:100%;font:16px/1.5 inherit;font-family:inherit;font-size:16px;color:inherit;min-height:114px;resize:vertical}select{width:100%;font-size:16px;border:1px solid #e1ecec;border-radius:12px;margin-top:8px}.advice{font-size:13px;color:#536979;margin:10px 0}.card p+p{margin-top:8px}
.bento{background:linear-gradient(115deg,#173448,#13655f);color:white;padding:18px;border-radius:20px}.bento small{color:#c9f6ed}.bento .bar{background:#ffffff36}.bento i{background:#6aedd3}.bento .number{color:#ffdb97}.bento .avatar{width:54px;height:54px}.bento .pill{background:#ffffff22;color:white}
.pairs button{min-height:80px;text-align:center;font-size:15px;padding:8px}.pairs button.sel{border:2px solid #00ae94;background:#e7fff7}.pairs button:disabled{color:#008369;background:#d7f7ee}
#board{min-height:100px}.chips button{margin:4px 3px;padding:10px;background:#fff;box-shadow:0 2px #cddadd;border:1px solid #dce6e9;border-radius:12px}.chips button:disabled{opacity:.28}
#record audio{width:100%;height:48px}.chart{display:flex;gap:6px;align-items:end;height:136px}.chart div{flex:1;text-align:center;font-size:12px}.chart i{display:block;margin:6px auto;width:65%;border-radius:7px;background:linear-gradient(#55d9b1,#00a58d)}
#toast{max-width:88%;line-height:1.5}.wide.link{min-height:44px}.highlight{background:#edfcf6}.room{position:relative;overflow:hidden;aspect-ratio:2/1;border-radius:18px;background:linear-gradient(#b9e8e1 74%,#e6b37b 74%);font-size:clamp(25px,8vw,54px)}.room span{position:absolute}.room .avatar{position:absolute;width:22%;height:44%;bottom:15%;left:40%;border-radius:30%}.room:after{content:'';position:absolute;bottom:10%;left:25%;width:54%;height:10%;background:#ad6637;border-top:8px solid #f5cf97;border-radius:7px}.room b{position:absolute;bottom:21%;left:29%;z-index:1}
@media(max-width:440px){.voice button{padding:9px 11px}.hero section{width:56%}.hero{padding:5%}.hero h1{font-size:clamp(21px,6vw,29px)}.hero .primary{padding:10px 12px}.big .row>.voice{margin:0}.card{padding:15px}}
`
document.head.append(style)
const synth=window.speechSynthesis
let current,rec,stream,bloburl,session,active=0
function voices(c){return (synth?.getVoices()||[]).filter(v=>v.lang.replace('_','-').toLowerCase()==='en-'+c.toLowerCase()).sort((a,b)=>rank(b)-rank(a))}
function rank(v){return (/premium|enhanced|natural|neural|优质|增强/i.test(v.name)?10:0)+(/samantha|daniel|serena|ava|google/i.test(v.name)?3:0)+Number(v.localService)}
function stopTalk(){current=null;synth?.cancel();document.querySelectorAll('.play').forEach(b=>b.classList.remove('play'))}
function speak(text,c,b){
 stopTalk()
 if(!synth||!window.SpeechSynthesisUtterance)return msg('当前浏览器不支持语音，请用系统浏览器打开')
 let all=voices(c),v=all.find(a=>a.name===s.voice[c])||all[0]
 if(!v)return msg('未检测到'+(c==='GB'?'英国':'美国')+'英语语音，请到「我的 → 发音设置」查看安装方法')
 if(rec?.state==='recording')return msg('请先结束录音')
 document.querySelector('#record audio')?.pause()
 let u=current=new SpeechSynthesisUtterance(text);u.lang='en-'+c;u.voice=v;u.rate=+s.rate
 b?.classList.add('play')
 u.onend=()=>{b?.classList.remove('play');if(current===u)current=null}
 u.onerror=e=>{if(current===u&&!['interrupted','canceled'].includes(e.error))msg('朗读失败，请尝试其他音色或检查网络');u.onend()}
 synth.speak(u)
}
function voicePair(code){return '<span class="voice">'+['GB','US'].map(c=>btn(code.replace('ACC',"'"+c+"'"),ic('audio')+(c==='GB'?'英音':'美音'))).join('')+'</span>'}
function dual(i,ex=false){return voicePair('say('+i+','+ex+',ACC,this)')}
function say(i,ex=false,c=s.accent,b){let x=db[i];speak(ex&&x.ex?x.ex:raw(x),c,b)}
function speed(){return '<div class="quick">'+[0.7,0.85,1,1.15].map(n=>btn('speedSet('+n+',this)',n+'×',+s.rate===n?'on':'')).join('')+'</div>'}
function speedSet(n,b){s.rate=n;save();b.parentNode.outerHTML=speed();msg('语速 '+n+'×')}
function settings(){
 render(head('发音设置','go(3)')+'<div class="card"><h3>英美对照试听</h3><p class="advice">The director asked for a glass of water.</p>'+voicePair("speak('The director asked for a glass of water.',ACC,this)")+speed()+'</div>'+title('系统英语音色',btn('settings()','刷新','link'))+'<div id="voices"></div><div class="card space"><b>没有找到音色？</b><p class="advice">iPhone 在「设置 → 辅助功能」的朗读或阅读与朗读选项里找到「声音 → 英语」，下载英国和美国语音，优先选增强版。Android 请在设置里搜索「文字转语音」，安装相应的英语语音数据。返回这里刷新。</p><p class="advice">仅使用标记为 en-GB 和 en-US 的系统语音。部分在线音色需要联网，朗读自建文本时系统可能使用云服务。</p></div>')
 showVoices()
}
function showVoices(){if(!$('#voices'))return;$('#voices').innerHTML=['GB','US'].map(c=>{let a=voices(c);return `<label class="card stack space">${c==='GB'?'英国英语 · en-GB':'美国英语 · en-US'}<select onchange="s.voice['${c}']=this.value;save()"><option value="">${a.length?'推荐 · '+esc(a[0].name):'未检测到，请安装后刷新'}</option>${a.map(v=>'<option value="'+esc(v.name)+'" '+(v.name==s.voice[c]?'selected':'')+'>'+esc(v.name)+(v.localService?' · 本地':' · 在线')+'</option>').join('')}</select></label>`}).join('')}
synth?.addEventListener?.('voiceschanged',showVoices);synth?.getVoices()
function clean(){active++;stopTalk();if(rec?.state==='recording')rec.stop();stream?.getTracks().forEach(t=>t.stop());if(bloburl)URL.revokeObjectURL(bloburl);bloburl=null}
window.addEventListener('pagehide',clean)
async function record(b){
 if(rec?.state==='recording'){rec.stop();return}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return msg('此浏览器不支持录音，请用 Safari 或 Chrome')
 let id=active;stopTalk();b.disabled=true
 try{
 let mic=await navigator.mediaDevices.getUserMedia({audio:true})
 if(id!==active){mic.getTracks().forEach(t=>t.stop());return}
 stream=mic;let chunks=[],r=rec=new MediaRecorder(mic);$('#record').innerHTML=''
 r.ondataavailable=e=>chunks.push(e.data)
 r.onstop=()=>{mic.getTracks().forEach(t=>t.stop());if(id!==active)return;b.textContent='重新跟读';if(bloburl)URL.revokeObjectURL(bloburl);bloburl=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));$('#record').innerHTML='<p class="advice">听听自己的发音，再与原音对比</p><audio controls src="'+bloburl+'"></audio>'}
 r.start();b.textContent='停止录音 · 最长 30 秒';setTimeout(()=>{if(r.state==='recording')r.stop()},30000)
 }catch{stream?.getTracks().forEach(t=>t.stop());msg('无法录音，请检查麦克风权限')}finally{b.disabled=false}
}
function card(){
 let x=queue[idx],focus=x.t&&x.g!==10?'<div class="example">重点词汇</div>'+db.slice(x.id-3,x.id).map(y=>'<div class="row space"><div><b>'+y.e+'</b><small>'+y.z+'</small></div>'+dual(y.id)+'</div>').join(''):x.ex?example(x)+'<div class="space">'+dual(x.id,true)+'</div>':''
 render(head((x.t?'句式':'单词')+' · '+(idx+1)+' / '+queue.length,'back()')+bar(idx+1,queue.length)+`<div class="card big"><div class="row"><span class="pill">${label(x)}</span>${star(x.id)}</div><div class="word">${x.e}</div><p style="margin-bottom:8px">${x.z}</p>${dual(x.id)}${speed()}${btn('record(this)','按下跟读 · 本机录音','soft wide')}<div id="record"></div>${focus}</div>`+'<div class="flex">'+(idx?btn('idx--;card()',ic('back'),'round'):'')+btn('advance()',idx==queue.length-1?'完成学习':'学完，下一张 '+ic('next'),'primary grow')+'</div>'+btn('againLater('+x.id+')','还不熟，加入复习','link wide space'),true)
}
function againLater(i){s.due[i]=[0,0];save();msg('已安排复习')}
function reward(n){s.xp+=n;s.coins+=n}
function schedule(i,ok){let level=ok?Math.min((s.due[i]?.[0]||0)+1,5):0;s.due[i]=[level,Date.now()+[0,1,3,7,14,30][level]*86400000]}
function due(){return db.filter(x=>s.wrong.includes(x.id)||s.due[x.id]?.[1]<=Date.now()||done(x)&&!s.due[x.id]).sort((a,b)=>Number(s.wrong.includes(b.id))-Number(s.wrong.includes(a.id))||(s.due[a.id]?.[1]||0)-(s.due[b.id]?.[1]||0))}
function result(x,ok){s.total++;if(ok){s.hits++;reward(2);s.wrong=s.wrong.filter(i=>i!==x.id)}else if(!s.wrong.includes(x.id))s.wrong.push(x.id);schedule(x.id,ok);save()}
function tile(action,a,b){return btn(action,a+'<small>'+b+'</small>','card')}
function shortcuts(){return '<div class="actions">'+tile('reviewPage()','复习清单',due().length+' 项待回顾')+tile('settings()','英美发音','音色与语速')+tile('lab()','提示词实验室','改写视频指令')+tile('dialogue()','职场口语','面试与提案')+'</div>'}
function reviewPage(){let a=due();render(head('间隔复习','go()')+'<div class="card"><h2>'+a.length+' 项待复习</h2><p class="advice">错题优先。连续答对后，间隔依次为 1、3、7、14、30 天。答错随时重练。</p>'+(a.length?btn('startQuiz(due().slice(0,5))','复习前 5 项','primary wide'):btn('daily()','学习新内容','primary wide'))+'</div><div class="stack space">'+a.map(x=>tile('study([db['+x.id+']],reviewPage)',x.e,x.z)).join('')+'</div>')}

const prompts=[
['保持原有构图不变','Keep the | unchanged.','original composition 原始构图','camera angle 镜头角度','gameplay 玩法'],
['遵循白模参考','Match the | of the graybox reference.','timing 动作节奏','layout 结构布局','camera movement 运镜'],
['只替换指定内容','Replace only the |.','image on the phone screen 手机画面','material of the rings 圆环材质','background behind the player 玩家身后的背景'],
['约束手部动作','Keep the hand |.','above the puzzle 在谜题上方','in the foreground 在前景','away from the text 远离文案'],
['调节镜头','Use a | to reveal the puzzle.','slow push-in 缓慢推镜','top-down shot 俯拍','smooth pan 平稳横摇'],
['指定解压材质','Give the rings a | finish.','polished jade 抛光玉石','frosted glass 磨砂玻璃','brushed metal 拉丝金属']]
let selected=[0,0,0,0,0,0],promptIndex=0
const makeLine=i=>prompts[i][1].replace('|',prompts[i][2+selected[i]].split(/ [\u4e00-\u9fff]/)[0])
function lab(i=promptIndex){promptIndex=i;let p=prompts[i];render(head('提示词实验室','go()')+'<div class="card"><small>VIDEO PROMPTS · '+(i+1)+' / 6</small><select onchange="lab(+this.value)">'+prompts.map((v,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+v[0]+'</option>').join('')+'</select><h2 class="space">'+makeLine(i)+'</h2><div class="space">'+voicePair('speak(makeLine(promptIndex),ACC,this)')+'</div><p class="advice">选择替换项，听听指令如何变化。</p><div class="stack">'+p.slice(2).map((t,j)=>btn('selected[promptIndex]='+j+';lab()',t,'card '+(selected[i]===j?'right':''))).join('')+'</div></div>'+title('练习与应用')+btn('addCustom(makeLine(promptIndex),prompts[promptIndex][0]+" · "+prompts[promptIndex][2+selected[promptIndex]].split(" ").pop())'.replaceAll('"',"'"),'加入自建词库','soft wide')+btn('study(db.filter(x=>x.g===1&&x.t),lab)','学习 10 条视频指令','link wide space'))}
function games(){return title('专项训练')+'<div class="actions">'+tile('pairs()','翻牌配对','词义连连看')+tile('puzzle()','句子拼图','重排英文单词')+tile('listening(0)','听音辨词','英美双音轨')+tile('listening(1)','听句选义','工作情景')+'</div>'}
let pack=[],left=-1,matched=[],busy=false,roundId=0
function pairs(){roundId++;matched=[];left=-1;busy=false;let a=shuffle(db.slice(0,400).filter(x=>!x.t)).slice(0,4);pack=shuffle([...a.map(x=>[x,0]),...a.map(x=>[x,1])]);render(head('翻牌配对','go(2)')+'<p class="advice">点击一张英文卡和对应的中文卡，配齐 4 组。</p><div class="grid pairs">'+pack.map(([x,t],i)=>btn('flip('+i+')',t?x.z:x.e,'card '+(t?'lilac':''))).join('')+'</div><div id="end" class="space"></div>')}
function flip(i){if(busy||matched.includes(i))return;let a=document.querySelectorAll('.pairs button');if(left===i){a[i].classList.remove('sel');left=-1;return}a[i].classList.add('sel');if(left<0){left=i;return}let j=left;left=-1;if(pack[i][0]===pack[j][0]){matched.push(i,j);a[i].disabled=a[j].disabled=true;result(pack[i][0],true);if(matched.length===8){s.rounds++;save();$('#end').innerHTML=btn('pairs()','配对成功 · 再来一轮','primary wide')}}else{busy=true;const r=roundId;setTimeout(()=>{if(r===roundId){busy=false;a[i].classList.remove('sel');a[j].classList.remove('sel')}},420)}}
let target,tiles=[],order=[],judged=false
function puzzle(){target=shuffle(db.slice(0,400).filter(x=>x.t))[0];tiles=shuffle(target.e.split(' '));order=[];judged=false;render(head('句子拼图','go(2)')+'<div class="card"><h3>'+target.z+'</h3><p class="advice">按顺序点选单词，点已选的词可撤回。</p><div class="chips" id="board"></div></div><div class="chips space" id="bank"></div><div id="result" class="space"></div>');drawTiles()}
function drawTiles(){if(judged)return;$('#board').innerHTML=order.map((n,i)=>btn('order.splice('+i+',1);drawTiles()',tiles[n])).join('');$('#bank').innerHTML=tiles.map((t,i)=>order.includes(i)?'<button disabled>'+t+'</button>':btn('order.push('+i+');drawTiles()',t)).join('');$('#result').innerHTML=order.length===tiles.length?btn('judge()','检查句子','primary wide'):''}
function judge(){if(judged)return;judged=true;let ok=order.map(i=>tiles[i]).join(' ')===target.e;result(target,ok);document.querySelectorAll('.chips button').forEach(b=>b.disabled=true);$('#result').innerHTML='<div class="card"><b>'+(ok?'完全正确！':'对照原句再读一遍')+'</b><p class="space">'+target.e+'</p><div class="space">'+dual(target.id)+'</div></div>'+btn('puzzle()','下一句','primary wide space')}
let listeningType=null
function listening(t){listeningType=t;startQuiz(db.slice(0,400).filter(x=>x.t===t),true)}
function challenge(){render('<h1>挑战</h1><p class="muted">每轮 5 题，答对 1 题获得 2 金币。</p>'+games()+title('快速测验')+'<div class="stack">'+['已学快测','全库随机','只练句式','错题重练'].map((v,i)=>btn('quizMode('+i+')',ic('cup')+'<span class="grow">'+v+'</span><small>'+[s.done.length,db.length,db.filter(x=>x.t).length,s.wrong.length][i]+' 项</small>'+ic('next'),'card flex')).join('')+'</div>'+title('答题记录')+'<div class="card row">累计答对 <b>'+s.hits+' / '+s.total+'</b>'+btn('browse(-3)','查看错题 '+ic('next'),'link')+'</div>')}
function pick(i){if(answered)return;answered=true;let x=quiz[q],ok=x===answers[i];if(ok)score++;result(x,ok);document.querySelectorAll('.choice').forEach((b,j)=>{b.disabled=true;b.className+=' '+(answers[j]==x?'right':j==i?'wrong':'')});$('#result').innerHTML='<div class="card">'+x.e+'<small>'+x.z+'</small></div>'+btn('q++;question()',(ok?'答对了！':'已记入错题本 · ')+(q+1==quiz.length?'查看结果':'下一题'),'primary wide space');$('#result').scrollIntoView({block:'nearest'})}
function addCustom(a,b){a=a.trim();b=b.trim();if(!a||!b||a.length>300||b.length>300)return false;if(db.some(x=>raw(x).toLowerCase()===a.toLowerCase())){msg('词库中已有这条内容');return false}s.custom.push([a,b]);hydrate();save();msg('已加入自建词库');return true}
function custom(){render(head('自建词库','go()')+'<div class="card"><b>批量导入</b><p class="advice">每行一组，英文与中文用 | 或制表符隔开。每项最多 300 字符，4 个英文词起归入句式。重复项自动跳过。</p><textarea id="paste" placeholder="storyboard | 分镜脚本&#10;Can we try another take? | 可以再拍一条吗？"></textarea>'+btn('readLines()','导入词库','primary wide space')+'</div>'+title('我的条目 · '+s.custom.length)+btn('browse(10)','浏览与学习','soft wide')+btn('backup()','导入或导出学习进度','link wide space'))}
function readLines(){let lines=$('#paste').value.trim().split(/\r?\n/),n=0;let bad=[];for(let l of lines){let a=l.split(/[|\t｜]/);if(a.length===2&&addCustom(...a))n++;else bad.push(l)}custom();$('#paste').value=bad.join('\n');msg('新增 '+n+' 项，跳过 '+bad.length+' 项')}
let furniture=[['绿植','🪴',10,7,26],['挂钟','🕰️',20,12,63],['绘画架','🎨',35,76,24],['奖杯','🏆',60,75,62],['笔记本电脑','💻',90,28,21]]
function level(){return Math.floor(s.xp/40)+1}
function studio(){render(head('企鹅工作室','go()')+'<div class="room"><div class="avatar"></div>'+s.owned.map(i=>'<span style="left:'+furniture[i][3]+'%;bottom:'+furniture[i][4]+'%">'+furniture[i][1]+'</span>').join('')+'</div>'+title('Lv. '+level()+' · '+['小书桌','创意工位','录音间','动画工作室','创意总部'][Math.min(4,Math.floor((level()-1)/3))],'<b>'+s.coins+' 金币</b>')+bar(s.xp%40,40)+'<p class="advice">首次学完一张卡 +3，答对一题 +2。每 40 经验升级。</p><div class="stack">'+furniture.map(([name,icon,cost],i)=>btn('buy('+i+')',icon+' '+name+'<span class="pill">'+(s.owned.includes(i)?'已摆放':cost+' 金币')+'</span>','card row')).join('')+'</div>'+title('成就')+['首张词卡','连续学习 3 天','累计答对 50 题','首次配对通关'].map((a,i)=>'<p class="advice">'+([s.done.length,streak()>=3,s.hits>=50,s.rounds][i]?'🏅 ':'○ ')+a+'</p>').join(''))}
function buy(i){if(s.owned.includes(i))return;let price=furniture[i][2];if(s.coins<price)return msg('还差 '+(price-s.coins)+' 金币');s.coins-=price;s.owned.push(i);save();studio()}

const scripts=[
[['Tell me about your creative process.','介绍你的创意流程。','I start with audience research and test three different hooks.'],['How do you measure success?','你如何衡量效果？','I compare conversion rates and check retention.'],['What did you learn from a failed test?','失败的测试教会了你什么？','I learned to show the gameplay in the first three seconds.']],
[['What is the hook for this ad?','广告开头如何吸引人？','A player almost solves the puzzle in one move.'],['Why would people keep watching?','观众为什么会继续看？','The last ring looks easy to move, but it gets stuck.'],['What would you change for the second version?','第二版会改什么？','I would replace the timer with a close-up of the ring.']],
[['What needs to change in this shot?','这段镜头要改哪里？','Please keep the camera still and soften the shadows.'],['Should I change the layout too?','布局也要改吗？','No, please preserve the original composition.'],['When do you need the preview?','什么时候需要预览？','Could you send it by noon tomorrow?']]]
let role=0,step=0
function dialogue(){render(head('职场口语','go()')+'<div class="stack">'+['海外岗位面试','广告创意提案','制作反馈'].map((n,i)=>tile('role='+i+';step=0;talk()',n,'3 轮 · 听问题，录回答，比较示例')).join('')+tile('aiChat()','AI 自由对话','需要浏览器内置英文模型')+'</div>')}
function talk(){let a=scripts[role][step];render(head('模拟对话 · '+(step+1)+' / 3','dialogue()')+'<div class="card stack"><h2>'+a[0]+'</h2><p>'+a[1]+'</p>'+voicePair('speak(scripts[role][step][0],ACC,this)')+'</div><textarea class="space" placeholder="试着用英文回答，或在下方录音"></textarea>'+btn('record(this)','录制回答','soft wide')+'<div id="record"></div><details class="card space"><summary>查看参考回答</summary><p class="space">'+a[2]+'</p><div class="space">'+voicePair('speak(scripts[role][step][2],ACC,this)')+'</div></details>'+btn(step===2?'dialogue()':'step++;talk()',step===2?'完成对话':'下一轮','primary wide space'))}
let aiAnswer=''
async function aiChat(){
 session?.destroy?.();session=null
 render(head('AI 自由对话','dialogue()')+'<div class="card stack"><h3>Creative director</h3><p>What would you like to work on today?</p><p id="aiInfo" class="advice">正在检查本机英文模型…</p></div><div id="thread" class="stack space"></div><div id="aiBox"></div>')
 let a=active
 try{if(!window.LanguageModel||await LanguageModel.availability({expectedOutputs:[{type:'text',languages:['en']}]})!=='available')throw Error()
 session=await LanguageModel.create({initialPrompts:[{role:'system',content:'Coach an English learner working in mobile game advertising. Play a creative director. Give one concise natural correction and ask one follow-up question in English. No markdown.'}],expectedOutputs:[{type:'text',languages:['en']}]})
 if(a!==active)return;$('#aiInfo').textContent='本机对话 · 回答后获取英文修改建议';$('#aiBox').innerHTML='<textarea id="reply" maxlength="700"></textarea>'+btn('sendAI(this)','发送','primary wide')
 }catch{if(a===active)$('#aiInfo').innerHTML='本设备未检测到可用的浏览器内置英语模型。可先练习三轮面试。'+btn('role=step=0;talk()','开始模拟面试','soft wide space')}
}
async function sendAI(b){let text=$('#reply').value.trim(),a=active;if(!text)return;b.disabled=true;b.textContent='思考中…';try{let reply=await session.prompt(text);if(a!==active)return;aiAnswer=reply;$('#thread').insertAdjacentHTML('beforeend','<div class="card highlight">'+esc(text)+'</div><div class="card">'+esc(reply)+'</div>');$('#reply').value='';$('#aiSound')?.remove();$('#thread').insertAdjacentHTML('beforeend','<div id="aiSound">'+voicePair('speak(aiAnswer,ACC,this)')+'</div>');b.scrollIntoView()}catch{msg('模型暂不可用，请重新进入对话')}finally{b.disabled=false;b.textContent='发送'}}
function backup(){render(head('跨设备迁移','go(3)')+'<div class="card stack"><h3>带上你的学习进度</h3><p>在旧设备导出文件，用隔空投送或个人云盘传给新设备。然后从新设备主屏幕打开 WORD TREK，选择该文件恢复。</p><small>文件含自建文本、学习记录、工作室和设置，不含录音。请妥善保管。此方式为手动迁移，不自动同步。</small>'+btn('downloadState()','导出进度文件','primary wide')+'<label class="space">恢复进度<input type="file" class="space" accept=".json,application/json" onchange="restoreFile(this.files[0])"></label><div id="restore"></div></div>')}
function downloadState(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({wordTrek:2,data:s})],{type:'application/json'}));a.download='WordTrek-'+day()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
let pending
function validate(r){
 let d=r.data,ok=n=>Number.isSafeInteger(n)&&n>=0,ids=v=>Array.isArray(v)&&v.every(i=>ok(i)&&i<400+d.custom.length),date=k=>/^\d{4}-\d\d-\d\d$/.test(k)
 if(r.wordTrek!==2||!Array.isArray(d.custom)||!d.custom.every(p=>Array.isArray(p)&&p.length===2&&p.every(t=>typeof t==='string'&&t.length<=300&&t.trim()))||![d.stars,d.wrong,d.done].every(ids)||!Object.entries(d.days).every(([k,v])=>date(k)&&ids(v))||!Object.entries(d.due).every(([k,v])=>ids([+k])&&Array.isArray(v)&&v.length===2&&v.every(ok)&&v[0]<=5)||![d.total,d.hits,d.rounds,d.xp,d.coins].every(ok)||d.hits>d.total||!Array.isArray(d.owned)||!d.owned.every(i=>ok(i)&&i<furniture.length)||![0.7,0.85,1,1.15].includes(d.rate))throw Error()
 return {done:d.done,days:d.days,stars:d.stars,wrong:d.wrong,rate:d.rate,total:d.total,hits:d.hits,custom:d.custom,due:d.due,coins:d.coins,xp:d.xp,rounds:d.rounds,owned:d.owned,accent:'GB',voice:{}}
}
async function restoreFile(f){pending=null;$('#restore').innerHTML='';if(!f)return;try{if(f.size>5000000)throw Error();pending=validate(JSON.parse(await f.text()));$('#restore').innerHTML='已学 '+pending.done.length+' 项 · 自建 '+pending.custom.length+' 项。恢复将替换此设备的进度，请先导出备份。'+btn('restoreConfirm()','确认替换本机进度','soft wide space')}catch{msg('文件无效或大于 5 MB，原进度未改动')}}
function restoreConfirm(){if(!pending)return;try{localStorage.setItem(key,JSON.stringify(pending))}catch{return msg('本机存储空间不足')}s=pending;pending=null;hydrate();go(3);msg('恢复完成')}
function profile(){let a=Array.from({length:7},(_,i)=>day(6-i)),max=Math.max(1,...a.map(k=>s.days[k]?.length||0)),weak=groups.map(([n],g)=>[n,db.filter(x=>x.g===g&&s.wrong.includes(x.id)).length]).sort((a,b)=>b[1]-a[1])[0]
 render('<h1>我的</h1><div class="bento space"><div class="flex"><span class="avatar"></span><div class="grow"><h3>Lv. '+level()+' · 创意学习者</h3><small>连续 '+streak()+' 天 · '+s.coins+' 金币</small></div>'+btn('studio()','工作室 ›','pill')+'</div>'+bar(s.xp%40,40)+'</div>'+title('近七天学习量','<small>正确率 '+(s.total?Math.round(s.hits*100/s.total)+'%':'—')+'</small>')+'<div class="card"><div class="chart">'+a.map(k=>{let n=s.days[k]?.length||0;return '<div>'+n+'<i style="height:'+(4+80*n/max)+'px"></i>'+k.slice(5).replace('-','/')+'</div>'}).join('')+'</div><p class="advice">已学 '+s.done.length+' 项 · 累计答对 '+s.hits+' / '+s.total+' 题</p>'+btn(weak[1]?'reviewPage()':'daily()',weak[1]?'建议复习「'+weak[0]+'」 · '+weak[1]+' 个错题':'继续今天的学习','soft wide')+'</div><div class="actions">'+tile('settings()','发音设置','英音 · 美音 · 语速')+tile('custom()','自建词库',s.custom.length+' 项')+tile('browse(-2)','收藏夹',s.stars.length+' 项')+tile('browse(-3)','错题本',s.wrong.length+' 项')+tile('backup()','跨设备迁移','导出与恢复')+tile('studio()','成就与装饰','企鹅工作室')+'</div><p class="muted center">WORD TREK V2.0 · 进度保存在本机</p>')}
go(0)
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})

