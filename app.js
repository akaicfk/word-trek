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
 <section id="rdHome">${rdFeature()}</section>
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
function stopTalk(){stopFile();current=null;synth?.cancel();document.querySelectorAll('.play').forEach(b=>b.classList.remove('play'))}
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

// Recorded course audio. No imported text or personal recordings leave the browser.
const trackIndex={"GB0":[0,6188],"GB1":[6188,13912],"GB2":[13912,22212],"GB3":[22212,45296],"US0":[45296,50524],"US1":[50524,57096],"US2":[57096,64820],"US3":[64820,87328],"GB4":[87328,94092],"US4":[94092,101240],"GB5":[101240,109156],"US5":[109156,115920],"GB6":[115920,124220],"US6":[124220,131176],"GB7":[131176,152148],"US7":[152148,171776],"GB8":[171776,180268],"US8":[180268,186840],"GB9":[186840,197636],"US9":[197636,206896],"GB10":[206896,216540],"US10":[216540,225224],"GB11":[225224,242740],"US11":[242740,259488],"GB12":[259488,267212],"US12":[267212,273976],"GB13":[273976,281892],"US13":[281892,288848],"GB14":[288848,298300],"US14":[298300,306792],"GB15":[306792,325268],"US15":[325268,342784],"GB16":[342784,352236],"US16":[352236,360152],"GB17":[360152,368836],"US17":[368836,375792],"GB18":[375792,383708],"US18":[383708,390856],"GB19":[390856,407412],"US19":[407412,423008],"GB20":[423008,430732],"US20":[430732,438072],"GB21":[438072,448676],"US21":[448676,457936],"GB22":[457936,468348],"US22":[468348,476648],"GB23":[476648,496660],"US23":[496660,515520],"GB24":[515520,524012],"US24":[524012,531160],"GB25":[531160,540036],"US25":[540036,547760],"GB26":[547760,558172],"US26":[558172,566088],"GB27":[566088,587252],"US27":[587252,606112],"GB28":[606112,616524],"US28":[616524,625592],"GB29":[625592,634468],"US29":[634468,642000],"GB30":[642000,652796],"US30":[652796,661672],"GB31":[661672,682260],"US31":[682260,702080],"GB32":[702080,711532],"US32":[711532,719448],"GB33":[719448,726788],"US33":[726788,733744],"GB34":[733744,742236],"US34":[742236,749768],"GB35":[749768,767860],"US35":[767860,785376],"GB36":[785376,793484],"US36":[793484,799672],"GB37":[799672,809508],"US37":[809508,817232],"GB38":[817232,828412],"US38":[828412,838440],"GB39":[838440,856148],"US39":[856148,873472],"GB40":[873472,882156],"US40":[882156,890264],"GB41":[890264,900100],"US41":[900100,909552],"GB42":[909552,921116],"US42":[921116,929800],"GB43":[929800,951540],"US43":[951540,971744],"GB44":[971744,980044],"US44":[980044,987192],"GB45":[987192,997220],"US45":[997220,1005712],"GB46":[1005712,1014204],"US46":[1014204,1021544],"GB47":[1021544,1040788],"US47":[1040788,1059072],"GB48":[1059072,1068908],"US48":[1068908,1077208],"GB49":[1077208,1085700],"US49":[1085700,1093232],"GB50":[1093232,1104220],"US50":[1104220,1114248],"GB51":[1114248,1139444],"US51":[1139444,1162912],"GB52":[1162912,1170252],"US52":[1170252,1177784],"GB53":[1177784,1188004],"US53":[1188004,1197840],"GB54":[1197840,1206908],"US54":[1206908,1214440],"GB55":[1214440,1235796],"US55":[1235796,1256576],"GB56":[1256576,1265452],"US56":[1265452,1272792],"GB57":[1272792,1281284],"US57":[1281284,1289008],"GB58":[1289008,1298652],"US58":[1298652,1307144],"GB59":[1307144,1330036],"US59":[1330036,1351392],"GB60":[1351392,1359884],"US60":[1359884,1367224],"GB61":[1367224,1375908],"US61":[1375908,1383248],"GB62":[1383248,1391740],"US62":[1391740,1399656],"GB63":[1399656,1417172],"US63":[1417172,1433728],"GB64":[1433728,1443564],"US64":[1443564,1452056],"GB65":[1452056,1460740],"US65":[1460740,1468080],"GB66":[1468080,1477148],"US66":[1477148,1485256],"GB67":[1485256,1504116],"US67":[1504116,1522208],"GB68":[1522208,1531660],"US68":[1531660,1539384],"GB69":[1539384,1548452],"US69":[1548452,1555984],"GB70":[1555984,1566396],"US70":[1566396,1575464],"GB71":[1575464,1597396],"US71":[1597396,1618752],"GB72":[1618752,1628588],"US72":[1628588,1636504],"GB73":[1636504,1644612],"US73":[1644612,1651760],"GB74":[1651760,1660444],"US74":[1660444,1668168],"GB75":[1668168,1689140],"US75":[1689140,1708576],"GB76":[1708576,1716108],"US76":[1716108,1722680],"GB77":[1722680,1731172],"US77":[1731172,1738320],"GB78":[1738320,1747772],"US78":[1747772,1756456],"GB79":[1756456,1775508],"US79":[1775508,1794176],"GB80":[1794176,1803628],"US80":[1803628,1811544],"GB81":[1811544,1820996],"US81":[1820996,1829680],"GB82":[1829680,1842396],"US82":[1842396,1851272],"GB83":[1851272,1872628],"US83":[1872628,1891872],"GB84":[1891872,1899404],"US84":[1899404,1905976],"GB85":[1905976,1913316],"US85":[1913316,1919696],"GB86":[1919696,1927420],"US86":[1927420,1933608],"GB87":[1933608,1948628],"US87":[1948628,1962496],"GB88":[1962496,1971372],"US88":[1971372,1978904],"GB89":[1978904,1988548],"US89":[1988548,1997616],"GB90":[1997616,2007836],"US90":[2007836,2016328],"GB91":[2016328,2037108],"US91":[2037108,2057888],"GB92":[2057888,2067724],"US92":[2067724,2075640],"GB93":[2075640,2085284],"US93":[2085284,2094352],"GB94":[2094352,2101692],"US94":[2101692,2108648],"GB95":[2108648,2128084],"US95":[2128084,2147520],"GB96":[2147520,2156012],"US96":[2156012,2162584],"GB97":[2162584,2173380],"US97":[2173380,2182640],"GB98":[2182640,2191132],"US98":[2191132,2198856],"GB99":[2198856,2215988],"US99":[2215988,2232352],"GB100":[2232352,2239884],"US100":[2239884,2246840],"GB101":[2246840,2258404],"US101":[2258404,2268240],"GB102":[2268240,2277500],"US102":[2277500,2285416],"GB103":[2285416,2304084],"US103":[2304084,2322368],"GB104":[2322368,2330860],"US104":[2330860,2338392],"GB105":[2338392,2347076],"US105":[2347076,2354608],"GB106":[2354608,2362140],"US106":[2362140,2368712],"GB107":[2368712,2385652],"US107":[2385652,2402016],"GB108":[2402016,2410508],"US108":[2410508,2418232],"GB109":[2418232,2428068],"US109":[2428068,2437328],"GB110":[2437328,2446204],"US110":[2446204,2453736],"GB111":[2453736,2472980],"US111":[2472980,2491648],"GB112":[2491648,2501292],"US112":[2501292,2509592],"GB113":[2509592,2518468],"US113":[2518468,2526000],"GB114":[2526000,2537756],"US114":[2537756,2547592],"GB115":[2547592,2570676],"US115":[2570676,2592224],"GB116":[2592224,2602060],"US116":[2602060,2610168],"GB117":[2610168,2620580],"US117":[2620580,2629456],"GB118":[2629456,2639292],"US118":[2639292,2647784],"GB119":[2647784,2670868],"US119":[2670868,2693376],"GB120":[2693376,2702060],"US120":[2702060,2709592],"GB121":[2709592,2719428],"US121":[2719428,2727920],"GB122":[2727920,2738716],"US122":[2738716,2748168],"GB123":[2748168,2769332],"US123":[2769332,2789728],"GB124":[2789728,2798220],"US124":[2798220,2806328],"GB125":[2806328,2814820],"US125":[2814820,2822544],"GB126":[2822544,2831804],"US126":[2831804,2839720],"GB127":[2839720,2858772],"US127":[2858772,2876864],"GB128":[2876864,2887084],"US128":[2887084,2895576],"GB129":[2895576,2904836],"US129":[2904836,2913136],"GB130":[2913136,2922972],"US130":[2922972,2931464],"GB131":[2931464,2949172],"US131":[2949172,2966496],"GB132":[2966496,2975180],"US132":[2975180,2982520],"GB133":[2982520,2991012],"US133":[2991012,2998160],"GB134":[2998160,3007804],"US134":[3007804,3016488],"GB135":[3016488,3033620],"US135":[3033620,3049408],"GB136":[3049408,3056748],"US136":[3056748,3063128],"GB137":[3063128,3072004],"US137":[3072004,3079920],"GB138":[3079920,3087644],"US138":[3087644,3094600],"GB139":[3094600,3109428],"US139":[3109428,3124064],"GB140":[3124064,3133708],"US140":[3133708,3141240],"GB141":[3141240,3148964],"US141":[3148964,3155920],"GB142":[3155920,3165180],"US142":[3165180,3173480],"GB143":[3173480,3191188],"US143":[3191188,3208320],"GB144":[3208320,3218348],"US144":[3218348,3227608],"GB145":[3227608,3239172],"US145":[3239172,3249200],"GB146":[3249200,3256732],"US146":[3256732,3263304],"GB147":[3263304,3283316],"US147":[3283316,3302752],"GB148":[3302752,3309708],"US148":[3309708,3316856],"GB149":[3316856,3325156],"US149":[3325156,3332688],"GB150":[3332688,3342524],"US150":[3342524,3351976],"GB151":[3351976,3371028],"US151":[3371028,3389696],"GB152":[3389696,3397804],"US152":[3397804,3404952],"GB153":[3404952,3413828],"US153":[3413828,3421360],"GB154":[3421360,3429084],"US154":[3429084,3435656],"GB155":[3435656,3451252],"US155":[3451252,3465888],"GB156":[3465888,3473996],"US156":[3473996,3480952],"GB157":[3480952,3488484],"US157":[3488484,3495056],"GB158":[3495056,3504316],"US158":[3504316,3511848],"GB159":[3511848,3531284],"US159":[3531284,3549760],"GB160":[3549760,3558444],"US160":[3558444,3565976],"GB161":[3565976,3574468],"US161":[3574468,3581808],"GB162":[3581808,3591260],"US162":[3591260,3599176],"GB163":[3599176,3621300],"US163":[3621300,3643616],"GB164":[3643616,3653260],"US164":[3653260,3661944],"GB165":[3661944,3669860],"US165":[3669860,3676240],"GB166":[3676240,3684540],"US166":[3684540,3691496],"GB167":[3691496,3709204],"US167":[3709204,3726144],"GB168":[3726144,3734060],"US168":[3734060,3740632],"GB169":[3740632,3750468],"US169":[3750468,3759344],"GB170":[3759344,3768028],"US170":[3768028,3775944],"GB171":[3775944,3796148],"US171":[3796148,3815200],"GB172":[3815200,3824652],"US172":[3824652,3832376],"GB173":[3832376,3841252],"US173":[3841252,3848208],"GB174":[3848208,3856700],"US174":[3856700,3864232],"GB175":[3864232,3881940],"US175":[3881940,3898688],"GB176":[3898688,3907180],"US176":[3907180,3914520],"GB177":[3914520,3923204],"US177":[3923204,3929968],"GB178":[3929968,3941340],"US178":[3941340,3950408],"GB179":[3950408,3971380],"US179":[3971380,3990816],"GB180":[3990816,3999884],"US180":[3999884,4007800],"GB181":[4007800,4017060],"US181":[4017060,4025168],"GB182":[4025168,4033660],"US182":[4033660,4041000],"GB183":[4041000,4058132],"US183":[4058132,4074304],"GB184":[4074304,4083180],"US184":[4083180,4090904],"GB185":[4090904,4098244],"US185":[4098244,4105008],"GB186":[4105008,4114268],"US186":[4114268,4121992],"GB187":[4121992,4142004],"US187":[4142004,4161440],"GB188":[4161440,4169932],"US188":[4169932,4177080],"GB189":[4177080,4186340],"US189":[4186340,4194064],"GB190":[4194064,4202940],"US190":[4202940,4210472],"GB191":[4210472,4226452],"US191":[4226452,4241664],"GB192":[4241664,4250156],"US192":[4250156,4256728],"GB193":[4256728,4266564],"US193":[4266564,4274288],"GB194":[4274288,4284124],"US194":[4284124,4292232],"GB195":[4292232,4311092],"US195":[4311092,4328224],"GB196":[4328224,4335564],"US196":[4335564,4343096],"GB197":[4343096,4351012],"US197":[4351012,4357968],"GB198":[4357968,4366844],"US198":[4366844,4374184],"GB199":[4374184,4390740],"US199":[4390740,4407296],"GB200":[4407296,4418476],"US200":[4418476,4427352],"GB201":[4427352,4435076],"US201":[4435076,4441840],"GB202":[4441840,4452636],"US202":[4452636,4462088],"GB203":[4462088,4480372],"US203":[4480372,4497504],"GB204":[4497504,4507724],"US204":[4507724,4516216],"GB205":[4516216,4524132],"US205":[4524132,4530704],"GB206":[4530704,4539004],"US206":[4539004,4546344],"GB207":[4546344,4565396],"US207":[4565396,4581760],"GB208":[4581760,4590444],"US208":[4590444,4598360],"GB209":[4598360,4608004],"US209":[4608004,4615728],"GB210":[4615728,4625372],"US210":[4625372,4633480],"GB211":[4633480,4650420],"US211":[4650420,4665824],"GB212":[4665824,4674508],"US212":[4674508,4682040],"GB213":[4682040,4691492],"US213":[4691492,4699792],"GB214":[4699792,4707708],"US214":[4707708,4714280],"GB215":[4714280,4731028],"US215":[4731028,4747968],"GB216":[4747968,4756268],"US216":[4756268,4763032],"GB217":[4763032,4770564],"US217":[4770564,4776944],"GB218":[4776944,4785052],"US218":[4785052,4792200],"GB219":[4792200,4810676],"US219":[4810676,4828000],"GB220":[4828000,4835340],"US220":[4835340,4841720],"GB221":[4841720,4849636],"US221":[4849636,4856400],"GB222":[4856400,4865468],"US222":[4865468,4872616],"GB223":[4872616,4891668],"US223":[4891668,4908608],"GB224":[4908608,4917100],"US224":[4917100,4924056],"GB225":[4924056,4932548],"US225":[4932548,4940464],"GB226":[4940464,4951260],"US226":[4951260,4961288],"GB227":[4961288,4979764],"US227":[4979764,4998240],"GB228":[4998240,5007884],"US228":[5007884,5015800],"GB229":[5015800,5023524],"US229":[5023524,5030288],"GB230":[5030288,5039164],"US230":[5039164,5047464],"GB231":[5047464,5063060],"US231":[5063060,5078656],"GB232":[5078656,5087340],"US232":[5087340,5094680],"GB233":[5094680,5104132],"US233":[5104132,5112624],"GB234":[5112624,5122460],"US234":[5122460,5130760],"GB235":[5130760,5150388],"US235":[5150388,5168288],"GB236":[5168288,5175436],"US236":[5175436,5182008],"GB237":[5182008,5191268],"US237":[5191268,5199376],"GB238":[5199376,5208828],"US238":[5208828,5217704],"GB239":[5217704,5238292],"US239":[5238292,5257344],"GB240":[5257344,5266028],"US240":[5266028,5273368],"GB241":[5273368,5282244],"US241":[5282244,5289776],"GB242":[5289776,5298076],"US242":[5298076,5305416],"GB243":[5305416,5323892],"US243":[5323892,5340832],"GB244":[5340832,5348364],"US244":[5348364,5356088],"GB245":[5356088,5364964],"US245":[5364964,5372880],"GB246":[5372880,5382332],"US246":[5382332,5391208],"GB247":[5391208,5406804],"US247":[5406804,5422400],"GB248":[5422400,5430316],"US248":[5430316,5436504],"GB249":[5436504,5445956],"US249":[5445956,5453488],"GB250":[5453488,5461404],"US250":[5461404,5468552],"GB251":[5468552,5485108],"US251":[5485108,5499360],"GB252":[5499360,5507852],"US252":[5507852,5514808],"GB253":[5514808,5522724],"US253":[5522724,5529872],"GB254":[5529872,5539516],"US254":[5539516,5547240],"GB255":[5547240,5564564],"US255":[5564564,5580544],"GB256":[5580544,5589420],"US256":[5589420,5596760],"GB257":[5596760,5605636],"US257":[5605636,5613744],"GB258":[5613744,5622236],"US258":[5622236,5629384],"GB259":[5629384,5647476],"US259":[5647476,5666336],"GB260":[5666336,5673868],"US260":[5673868,5680632],"GB261":[5680632,5688932],"US261":[5688932,5696656],"GB262":[5696656,5705532],"US262":[5705532,5713064],"GB263":[5713064,5730580],"US263":[5730580,5746752],"GB264":[5746752,5754860],"US264":[5754860,5761432],"GB265":[5761432,5770500],"US265":[5770500,5778608],"GB266":[5778608,5788252],"US266":[5788252,5797128],"GB267":[5797128,5814068],"US267":[5814068,5829856],"GB268":[5829856,5838156],"US268":[5838156,5845112],"GB269":[5845112,5852644],"US269":[5852644,5859024],"GB270":[5859024,5868860],"US270":[5868860,5876968],"GB271":[5876968,5892756],"US271":[5892756,5907776],"GB272":[5907776,5917804],"US272":[5917804,5926872],"GB273":[5926872,5934788],"US273":[5934788,5941360],"GB274":[5941360,5950428],"US274":[5950428,5957384],"GB275":[5957384,5978356],"US275":[5978356,5997792],"GB276":[5997792,6007436],"US276":[6007436,6015544],"GB277":[6015544,6023268],"US277":[6023268,6030224],"GB278":[6030224,6040060],"US278":[6040060,6048552],"GB279":[6048552,6068372],"US279":[6068372,6087424],"GB280":[6087424,6094956],"US280":[6094956,6102296],"GB281":[6102296,6112324],"US281":[6112324,6120240],"GB282":[6120240,6129308],"US282":[6129308,6136456],"GB283":[6136456,6151668],"US283":[6151668,6166880],"GB284":[6166880,6175756],"US284":[6175756,6183480],"GB285":[6183480,6191972],"US285":[6191972,6198736],"GB286":[6198736,6206460],"US286":[6206460,6213992],"GB287":[6213992,6229012],"US287":[6229012,6244032],"GB288":[6244032,6251564],"US288":[6251564,6258328],"GB289":[6258328,6268740],"US289":[6268740,6277040],"GB290":[6277040,6286108],"US290":[6286108,6293832],"GB291":[6293832,6307508],"US291":[6307508,6321568],"GB292":[6321568,6329484],"US292":[6329484,6336824],"GB293":[6336824,6346084],"US293":[6346084,6353424],"GB294":[6353424,6361724],"US294":[6361724,6368488],"GB295":[6368488,6384660],"US295":[6384660,6398912],"GB296":[6398912,6408364],"US296":[6408364,6416280],"GB297":[6416280,6424580],"US297":[6424580,6432688],"GB298":[6432688,6440796],"US298":[6440796,6447176],"GB299":[6447176,6464500],"US299":[6464500,6479712],"GB300":[6479712,6487820],"US300":[6487820,6494776],"GB301":[6494776,6503460],"US301":[6503460,6510992],"GB302":[6510992,6521980],"US302":[6521980,6532200],"GB303":[6532200,6550676],"US303":[6550676,6568000],"GB304":[6568000,6577452],"US304":[6577452,6585752],"GB305":[6585752,6594052],"US305":[6594052,6601392],"GB306":[6601392,6610652],"US306":[6610652,6618760],"GB307":[6618760,6637428],"US307":[6637428,6656288],"GB308":[6656288,6665740],"US308":[6665740,6674232],"GB309":[6674232,6682916],"US309":[6682916,6690448],"GB310":[6690448,6698940],"US310":[6698940,6705512],"GB311":[6705512,6721876],"US311":[6721876,6738432],"GB312":[6738432,6746540],"US312":[6746540,6753688],"GB313":[6753688,6760452],"US313":[6760452,6767024],"GB314":[6767024,6777052],"US314":[6777052,6786888],"GB315":[6786888,6801332],"US315":[6801332,6816160],"GB316":[6816160,6824652],"US316":[6824652,6831992],"GB317":[6831992,6840292],"US317":[6840292,6847248],"GB318":[6847248,6855932],"US318":[6855932,6863848],"GB319":[6863848,6882708],"US319":[6882708,6900800],"GB320":[6900800,6911212],"US320":[6911212,6920664],"GB321":[6920664,6932036],"US321":[6932036,6940912],"GB322":[6940912,6952860],"US322":[6952860,6962696],"GB323":[6962696,6985972],"US323":[6985972,7008480],"GB324":[7008480,7015820],"US324":[7015820,7022392],"GB325":[7022392,7030500],"US325":[7030500,7037072],"GB326":[7037072,7046908],"US326":[7046908,7055784],"GB327":[7055784,7070420],"US327":[7070420,7085056],"GB328":[7085056,7092972],"US328":[7092972,7099544],"GB329":[7099544,7107460],"US329":[7107460,7114800],"GB330":[7114800,7124060],"US330":[7124060,7132552],"GB331":[7132552,7150836],"US331":[7150836,7170272],"GB332":[7170272,7181260],"US332":[7181260,7190712],"GB333":[7190712,7197668],"US333":[7197668,7204048],"GB334":[7204048,7212924],"US334":[7212924,7220072],"GB335":[7220072,7238548],"US335":[7238548,7255872],"GB336":[7255872,7263212],"US336":[7263212,7269592],"GB337":[7269592,7279620],"US337":[7279620,7287536],"GB338":[7287536,7298332],"US338":[7298332,7307400],"GB339":[7307400,7325876],"US339":[7325876,7343008],"GB340":[7343008,7350348],"US340":[7350348,7356728],"GB341":[7356728,7366564],"US341":[7366564,7374096],"GB342":[7374096,7384124],"US342":[7384124,7392808],"GB343":[7392808,7416468],"US343":[7416468,7438592],"GB344":[7438592,7448428],"US344":[7448428,7456344],"GB345":[7456344,7464644],"US345":[7464644,7471408],"GB346":[7471408,7479900],"US346":[7479900,7487432],"GB347":[7487432,7505908],"US347":[7505908,7524576],"GB348":[7524576,7532684],"US348":[7532684,7539256],"GB349":[7539256,7547364],"US349":[7547364,7553936],"GB350":[7553936,7564348],"US350":[7564348,7573608],"GB351":[7573608,7591508],"US351":[7591508,7608640],"GB352":[7608640,7616556],"US352":[7616556,7623512],"GB353":[7623512,7633156],"US353":[7633156,7641264],"GB354":[7641264,7650140],"US354":[7650140,7657672],"GB355":[7657672,7675764],"US355":[7675764,7693280],"GB356":[7693280,7701004],"US356":[7701004,7707576],"GB357":[7707576,7716644],"US357":[7716644,7724176],"GB358":[7724176,7734012],"US358":[7734012,7743080],"GB359":[7743080,7759636],"US359":[7759636,7776576],"GB360":[7776576,7784876],"US360":[7784876,7792216],"GB361":[7792216,7803588],"US361":[7803588,7813808],"GB362":[7813808,7820380],"US362":[7820380,7825800],"GB363":[7825800,7840244],"US363":[7840244,7853728],"GB364":[7853728,7861260],"US364":[7861260,7867448],"GB365":[7867448,7878628],"US365":[7878628,7888272],"GB366":[7888272,7895228],"US366":[7895228,7901224],"GB367":[7901224,7913748],"US367":[7913748,7926272],"GB368":[7926272,7933996],"US368":[7933996,7940760],"GB369":[7940760,7948676],"US369":[7948676,7955824],"GB370":[7955824,7964892],"US370":[7964892,7972808],"GB371":[7972808,7988404],"US371":[7988404,8003616],"GB372":[8003616,8011340],"US372":[8011340,8018104],"GB373":[8018104,8025828],"US373":[8025828,8032592],"GB374":[8032592,8042812],"US374":[8042812,8051496],"GB375":[8051496,8064596],"US375":[8064596,8078656],"GB376":[8078656,8087148],"US376":[8087148,8094488],"GB377":[8094488,8102596],"US377":[8102596,8109744],"GB378":[8109744,8117852],"US378":[8117852,8125576],"GB379":[8125576,8139060],"US379":[8139060,8153696],"GB380":[8153696,8162188],"US380":[8162188,8169336],"GB381":[8169336,8177252],"US381":[8177252,8184208],"GB382":[8184208,8192508],"US382":[8192508,8199848],"GB383":[8199848,8214484],"US383":[8214484,8229120],"GB384":[8229120,8238188],"US384":[8238188,8246104],"GB385":[8246104,8254788],"US385":[8254788,8262512],"GB386":[8262512,8270428],"US386":[8270428,8277576],"GB387":[8277576,8294132],"US387":[8294132,8310688],"GB388":[8310688,8317452],"US388":[8317452,8323832],"GB389":[8323832,8331556],"US389":[8331556,8337936],"GB390":[8337936,8345852],"US390":[8345852,8352424],"GB391":[8352424,8366100],"US391":[8366100,8379584],"GB392":[8379584,8388076],"US392":[8388076,8395416],"GB393":[8395416,8403140],"US393":[8403140,8410096],"GB394":[8410096,8420124],"US394":[8420124,8427656],"GB395":[8427656,8441908],"US395":[8441908,8455776],"GB396":[8455776,8464460],"US396":[8464460,8471992],"GB397":[8471992,8478948],"US397":[8478948,8485136],"GB398":[8485136,8493052],"US398":[8493052,8499624],"GB399":[8499624,8514260],"US399":[8514260,8528512]},packURL='./pronunciation-v21.bin'
let bank=null,playing=null,playURL=null,loadingPack=null
function stopFile(){
 if(playing){playing.onended=null;playing.onerror=null;playing.pause();playing=null}
 if(playURL)URL.revokeObjectURL(playURL)
 playURL=null
}
function packStatus(){
 let node=document.querySelector('#bankStatus');if(!node)return
 node.textContent=bank?'已加载 '+Object.keys(trackIndex).length+' 条 · '+(bank.size/1048576).toFixed(1)+' MB':loadingPack?'正在加载内置音频…':'音频未加载，点击重新载入'
}
function loadPack(){
 if(bank||loadingPack)return
 loadingPack=fetch(packURL).then(r=>{if(!r.ok)throw Error();return r.blob()}).then(b=>{if(b.size!==8528512)throw Error();bank=b}).catch(()=>{}).finally(()=>{loadingPack=null;packStatus()})
 packStatus()
}
function packSettings(){
 let div=document.createElement('div');div.className='card space';div.innerHTML='<h3>课程发音包</h3><button id="bankStatus" class="link wide" onclick="loadPack()"></button><div class="quick">'+btn('setAudioMode(false)','优先内置',s.systemOnly?'':'on')+btn('setAudioMode(true)','系统朗读',s.systemOnly?'on':'')+'</div><p class="advice">词卡、例句和听力共用录制音频。首次联网加载后可缓存。自建内容、未收录的句子和下方音色测试使用系统朗读。</p>'
 document.querySelector('#voices').before(div);packStatus()
}
function setAudioMode(on){s.systemOnly=on;save();settings()}
function say(i,ex=false,c=s.accent,b){
 let x=db[i],text=ex&&x.ex?x.ex:raw(x),id=ex&&x.ex?Math.floor(i/4)*4+3:i
 let range=trackIndex[c+id]
 if(!range||s.systemOnly||!bank){
 if(range&&!s.systemOnly&&!bank&&typeof fetch==='function'&&location.protocol!=='file:'){
   loadPack()
   if(!voices(c).length)return msg('正在加载课程音频包，请联网稍候再点试听')
 }
 return speak(text,c,b)
 }
 stopTalk()
 if(rec?.state==='recording')return msg('请先结束录音')
 document.querySelector('#record audio')?.pause()
 let a=playing=new Audio()
 playURL=URL.createObjectURL(bank.slice(range[0],range[1],'audio/mpeg'))
 a.src=playURL;a.playbackRate=+s.rate;a.preservesPitch=true
 b?.classList.add('play')
 a.onended=()=>{if(playing===a){stopFile();b?.classList.remove('play')}}
 let fail=()=>{if(playing!==a)return;stopFile();b?.classList.remove('play');speak(text,c,b)}
 a.onerror=fail;a.play().catch(fail)
}
if(location.protocol.startsWith('http'))loadPack()


function speed(){return '<div class="quick">'+[0.7,0.85,1,1.15].map(n=>btn('speedSet('+n+',this)',n+'×',+s.rate===n?'on':'')).join('')+'</div>'}
function speedSet(n,b){s.rate=n;save();b.parentNode.outerHTML=speed();msg('语速 '+n+'×')}
function settings(){
 render(head('发音设置','go(3)')+'<div class="card"><h3>英美对照试听</h3><p class="advice">The director asked for a glass of water.</p>'+voicePair("speak('The director asked for a glass of water.',ACC,this)")+speed()+'</div>'+title('系统英语音色',btn('settings()','刷新','link'))+'<div id="voices"></div><div class="card space"><b>没有找到音色？</b><p class="advice">iPhone 在「设置 → 辅助功能」的朗读或阅读与朗读选项里找到「声音 → 英语」，下载英国和美国语音，优先选增强版。Android 请在设置里搜索「文字转语音」，安装相应的英语语音数据。返回这里刷新。</p><p class="advice">仅使用标记为 en-GB 和 en-US 的系统语音。部分在线音色需要联网，朗读自建文本时系统可能使用云服务。</p></div>')
 showVoices();packSettings()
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
 render('<h1>我的</h1><div class="bento space"><div class="flex"><span class="avatar"></span><div class="grow"><h3>Lv. '+level()+' · 创意学习者</h3><small>连续 '+streak()+' 天 · '+s.coins+' 金币</small></div>'+btn('studio()','工作室 ›','pill')+'</div>'+bar(s.xp%40,40)+'</div>'+title('近七天学习量','<small>正确率 '+(s.total?Math.round(s.hits*100/s.total)+'%':'—')+'</small>')+'<div class="card"><div class="chart">'+a.map(k=>{let n=s.days[k]?.length||0;return '<div>'+n+'<i style="height:'+(4+80*n/max)+'px"></i>'+k.slice(5).replace('-','/')+'</div>'}).join('')+'</div><p class="advice">已学 '+s.done.length+' 项 · 累计答对 '+s.hits+' / '+s.total+' 题</p>'+btn(weak[1]?'reviewPage()':'daily()',weak[1]?'建议复习「'+weak[0]+'」 · '+weak[1]+' 个错题':'继续今天的学习','soft wide')+'</div><div class="actions">'+tile('settings()','发音设置','英音 · 美音 · 语速')+tile('custom()','自建词库',s.custom.length+' 项')+tile('browse(-2)','收藏夹',s.stars.length+' 项')+tile('browse(-3)','错题本',s.wrong.length+' 项')+tile('backup()','跨设备迁移','导出与恢复')+tile('studio()','成就与装饰','企鹅工作室')+'</div><p class="muted center">WORD TREK V2.5 · 进度保存在本机</p>')}
const shelf=[{"cat":"经典","name":"The Last Leaf","note":"O. Henry ·《最后一片叶子》改写","lines":[["In a small room above a quiet street in New York, two young artists shared a table, a stove, and a dream.","纽约一条安静街道旁的楼上小屋里，两位年轻画家共用一张桌子、一个炉子，也怀着同一个梦想。","两位画家在纽约街头各自摆了一张画桌。"],["Sue wanted to sell enough pictures to pay the rent, and Johnsy wanted to paint the sea in Italy.","苏想靠卖画付清房租，琼西则想去意大利画大海。"],["Then winter came, and Johnsy fell so ill that she could hardly lift her head from the pillow.","冬天到了，琼西病得几乎连头都抬不起来。"],["One afternoon, Sue heard her friend counting backward in a voice as soft as the sound of falling snow.","一天下午，苏听见朋友在倒数，声音轻得像雪落下来一样。","一天下午，苏听见朋友大声地从一数到一百。"],["Outside the window, an old vine climbed the brick wall of the house across the yard.","窗外，一株老藤爬上了院子对面那栋房子的砖墙。"],["Every time the wind shook a leaf loose, Johnsy whispered a smaller number.","风每吹落一片叶子，琼西就低声报出一个更小的数字。"],["She had decided that her life would end when the last leaf fell.","她认定，最后一片叶子落下时，自己的生命也将结束。"],["Downstairs lived an old painter who had spent forty years talking about the great picture he would paint one day.","楼下住着一位老画家，四十年来他总说自己终有一天会画出一幅杰作。","楼下的画家花了四十年才卖掉自己的第一幅画。"],["That night, rain beat against the glass, and Sue was afraid to open the curtains in the morning.","那晚雨水敲打着玻璃，第二天早上苏都不敢拉开窗帘。"],["But there, just above the ground, a single green leaf with yellow edges held on.","可就在离地不高的地方，一片边缘泛黄的绿叶依然牢牢挂着。"],["Johnsy watched it all day and finally asked for a bowl of soup and a mirror.","琼西盯着它看了一整天，终于开口要了一碗汤和一面镜子。"],["Days later, Sue told her why the leaf had never moved in the wind.","几天后，苏告诉她为什么那片叶子在风中纹丝不动。","几天前，琼西告诉苏叶子为何一直在摇动。"],["The old man had carried a ladder out into the storm and painted his masterpiece on the wall.","老人曾扛着梯子走进暴风雨，在墙上画下了他的杰作。"],["He died of pneumonia, but the girl upstairs was making plans to see the sea again.","老人死于肺炎，而楼上的姑娘又开始计划去看海了。"]]}],readKey='trekDaily22',rdDay=()=>new Date(Date.now()+28800000).toISOString().slice(0,10)
let rdStore={inbox:{},scores:{}},rd,rdQuiz,rdDate
try{let v=JSON.parse(localStorage.getItem(readKey));if(v?.inbox&&v?.scores)rdStore=v}catch{}
function rdSave(){try{localStorage.setItem(readKey,JSON.stringify(rdStore))}catch{msg('短篇进度仅本次有效')}}
function safeRead(t){return String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function parseRead(str){if(str.startsWith('['))return parseLong(str);
 let [date,cat,name,note,...body]=str.split('|').map(x=>x.trim())
 if(!/^\d{4}-\d\d-\d\d$/.test(date)||!['经典','科普','AI'].includes(cat)||!name||!note||body.length!==12||body.some(x=>!x||x.length>320)||name.length>85||note.length>120)throw Error()
 return {date,cat,name,note,lines:Array.from({length:4},(_,i)=>body.slice(i*3,i*3+3))}
}
const rdRemote=new Map(),rdBase='https://raw.githubusercontent.com/akaicfk/word-trek/main/',rdMonths=new Set()
let rdBusy=false,rdLast='',rdAttempt=0,rdStatus='正在同步',rdChanged=false
function rdStamp(){
 let el=document.getElementById('rdStamp')
 if(el)el.textContent=rdStatus
}
function rdImport(month,items){
 let valid=0
 for(let raw of items){
 try{
 let x=parseLong(JSON.stringify(raw))
 if(!rdEligible(x)||x.date.slice(0,7)!==month||rdCount(x)<200||rdCount(x)>400||!['经典','AI','科普'].includes(x.cat))continue
 valid++
 if(!rdRemote.has(x.date)){rdRemote.set(x.date,x);rdChanged=true}
 }catch{}
 }
 return valid
}
async function rdSync(force=false){
 if(rdBusy||!location.protocol.startsWith('http'))return
 let today=rdDay()
 if(!force&&rdLast===today&&Date.now()-rdAttempt<300000)return
 rdBusy=true;rdLast=today;rdAttempt=Date.now();rdStatus='正在同步';rdStamp()
 let cache=null,ok=true
 function redraw(){
 if(!rdChanged)return
 rdChanged=false
 if($('.hero')){let box=$('#rdHome');if(box)box.innerHTML=rdFeature()}
 else if($('.rdgrid'))rdCalendar(rdPickDate)
 }
 try{
 try{cache=await caches.open('trek-reading-v1')}catch{}
 let months=[]
 for(let d=new Date('2026-12-01T00:00:00Z');d.toISOString().slice(0,7)<=today.slice(0,7);d.setUTCMonth(d.getUTCMonth()+1))months.unshift(d.toISOString().slice(0,7))
 for(let m of months){
 let url=rdBase+'daily/'+m+'.json'
 if(!rdMonths.has(m)){
 try{let hit=await cache?.match(url);if(hit)rdImport(m,await hit.json())}catch{}
 rdMonths.add(m)
 }
 }
 redraw()
 for(let m of months){
 let end=new Date(m+'-01T00:00:00Z');end.setUTCMonth(end.getUTCMonth()+1);end.setUTCDate(0)
 let count=end.getUTCDate()-(m==='2026-12'?28:0)
 if(m!==months[0]&&[...rdRemote.keys()].filter(k=>k.startsWith(m)).length===count)continue
 try{
 let r=await fetch(rdBase+'daily/'+m+'.json',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(14000)})
 if(!r.ok)throw Error()
 let rows=await r.json()
 if(!Array.isArray(rows)||!rdImport(m,rows))throw Error()
 try{await cache?.put(rdBase+'daily/'+m+'.json',new Response(JSON.stringify(rows)))}catch{}
 redraw()
 }catch{ok=false}
 }
 }finally{
 rdBusy=false
 rdStatus=ok?(rdRemote.has(today)?'已同步 · '+today:'等待今日发布'):'同步暂未完成 · 显示已保存内容'
 rdStamp()
 }
}
function rdWake(){if(!document.hidden)rdSync()}
window.addEventListener('online',()=>rdSync(true))
window.addEventListener('pageshow',rdWake)
document.addEventListener?.('visibilitychange',rdWake)
if(location.protocol.startsWith('http'))setInterval(rdWake,60000)

const rdFirst={...shelf[0],date:'2026-12-29'}
function rdEligible(x){
 return x.lines.length>4&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Number.isFinite(Date.parse(x.date))&&new Date(x.date).toISOString().slice(0,10)===x.date
}
function rdFind(date){
 if(!date||date>rdDay())return null
 if(rdRemote.has(date))return rdRemote.get(date);try{let x=parseRead(rdStore.inbox[date]);if(x.date===date&&rdEligible(x))return x}catch{}
 return date===rdFirst.date?rdFirst:null
}
function rdToday(){rdDate=rdDay();return rdFind(rdDate)}
function rdScore(x){return rdStore.scores[x.name+'|'+x.lines[0][0]]}
let rdPickDate='',rdMonth='',rdFromCalendar=false
function rdGo(date,from){
 let x=rdFind(date)
 if(!x){if(from)rdCalendar(date);else home();return}
 rdFromCalendar=from;readOpen(x)
}
function rdCard(x,from=false){
 let result=rdScore(x)
 return btn("rdGo('"+x.date+"',"+from+")",'<span class="rdtag">'+safeRead(x.cat)+' · '+x.date+'　'+rdCount(x)+' 词</span><strong>'+safeRead(x.name)+'</strong><span>'+safeRead(x.note)+(result?' · 已练习 '+safeRead(result):'')+'</span>'+ic('next'),'rdcard')
}
function rdInfo(){return `<div class="row" style="margin:7px 3px"><small id="rdStamp">${rdStatus}</small><button class="link" style="font-size:13px" onclick="rdSync(true)">同步文章</button></div>`}
function rdFeature(){
 let x=rdToday()
 return title('每日英文短篇',btn('rdCalendar()','阅读日历 '+ic('next'),'link'))+(x?rdCard(x):'<div class="card rdempty"><b>'+rdDate+' · 今日短篇待发布</b><p>联网后自动获取今日文章，往期内容可在阅读日历查看。</p></div>')+rdInfo()
}
function rdCalendar(date=rdDay()){
 let today=rdDay()
 if(date>today)date=today
 rdPickDate=date;rdMonth=date.slice(0,7)
 let start=new Date(rdMonth+'-01T00:00:00Z'),y=start.getUTCFullYear(),m=start.getUTCMonth()
 let count=new Date(Date.UTC(y,m+1,0)).getUTCDate(),html='<i style="grid-column:span '+((start.getUTCDay()+6)%7)+'"></i>'
 if(start.getUTCDay()===1)html=''
 for(let n=1;n<=count;n++){
 let d=rdMonth+'-'+String(n).padStart(2,'0'),x=rdFind(d)
 html+='<button class="'+(x?'has ':'')+(today===d?'now ':'')+(date===d?'picked':'')+'" aria-label="'+d+(x?' 有文章':'')+'" aria-pressed="'+(date===d)+'" '+(d>today?'disabled':'onclick="rdCalendar(\''+d+'\')"')+'>'+n+'</button>'
 }
 let x=rdFind(date),dates=[...new Set([rdFirst.date,...rdRemote.keys(),...Object.keys(rdStore.inbox)])].filter(d=>rdFind(d)).sort()
 let min=dates[0]?.slice(0,7)||today.slice(0,7)
 render(head('阅读日历','go(0)')+'<div class="card"><div class="row rdmonth"><button aria-label="上个月" onclick="rdShift(-1)" '+(rdMonth<=min?'disabled':'')+'>'+ic('back')+'</button><strong>'+y+' 年 '+(m+1)+' 月</strong><button aria-label="下个月" onclick="rdShift(1)" '+(rdMonth>=today.slice(0,7)?'disabled':'')+'>'+ic('next')+'</button></div><div class="rdgrid">'+Array.from('一二三四五六日',t=>'<small>'+t+'</small>').join('')+html+'</div><div class="row rdlegend"><small>● 有文章　·　北京时间</small>'+btn('rdCalendar()','回到今天','link')+'</div></div>'+title(date===today?'今天':date,btn("rdCalendar('"+(dates.at(-1)||today)+"')",'最近一期','link'))+(x?rdCard(x,true):'<div class="card rdempty"><b>这一天暂无文章</b><p>已发布的往期文章会自动同步，未发布的日期留空。</p></div>')+rdInfo())
}
function rdShift(step){
 let d=new Date(rdMonth+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+step)
 let m=d.toISOString().slice(0,7)
 let last=[rdFirst.date,...rdRemote.keys(),...Object.keys(rdStore.inbox)].filter(k=>k.startsWith(m+'-')&&rdFind(k)).sort().pop()
 rdCalendar(last||m+'-01')
}
function rdRefresh(){
 if(rdDay()!==rdDate&&document.querySelector('.hero'))home()
}
if(typeof window.setInterval==='function')window.setInterval(rdRefresh,30000)

const rdLex={"a":"一个","about":"关于","above":"在上方","across":"横过","action":"动作","ad":"广告","added":"添加了","afraid":"害怕的","afternoon":"下午","again":"再次","against":"撞击；紧靠","all":"整个；全部","almost":"几乎","already":"已经","an":"一个","and":"和；并且","another":"另一个","anyway":"仍然","around":"周围；前后","artist":"美术师；画家","artists":"画家们","as":"如同；作为","ask":"询问","asked":"询问；要求","at":"在","back":"回去","backward":"倒着","ball":"小球","beat":"敲打","because":"因为","before":"在…之前","beginning":"开始","beside":"在旁边","blue":"蓝色","both":"两个都","bottom":"底部","bowl":"碗","break":"中断","brick":"砖","but":"但是","button":"按钮","call":"称为","came":"来了","camera":"摄像机","can":"可以","carried":"搬；扛","change":"变化","changed":"改变了","changes":"发生变化","character":"角色","checked":"检查了","choose":"选择","chose":"选择了","clearest":"最清晰的","climbed":"攀爬","clip":"片段","clips":"视频片段","closer":"更近的","completely":"完全地","continues":"继续","could":"能够","count":"数","counting":"数着","cup":"杯子","curtains":"窗帘","cut":"剪辑点","day":"天","days":"几天","decided":"决定了","described":"描述了","died":"去世","discover":"发现","do":"做","downstairs":"楼下","dream":"梦想","each":"每个","edges":"边缘","editor":"剪辑师","editors":"剪辑师们","end":"结束","enough":"足够的","even":"即使","every":"每个","everyone":"每个人","exactly":"恰好；准确地","eyes":"眼睛","failed":"未通过","falling":"落下的","feels":"感觉起来","fell":"落下","few":"几个","film":"影片","final":"最终的","finally":"终于","finger":"手指","fingers":"手指","finish":"完成","first":"第一；首先","follow":"跟随","for":"为了；持续","forty":"四十","frames":"画面帧","friend":"朋友","from":"从","front":"前方","game":"游戏","girl":"女孩","glass":"玻璃","going":"去往","great":"伟大的","green":"绿色的","ground":"地面","had":"曾经；有","half":"一半","halfway":"进行到一半","hand":"手","handle":"杯柄","hands":"双手","hardly":"几乎不","have":"有","he":"他","head":"头","heard":"听见了","held":"保持","her":"她的；她","his":"他的","house":"房子","if":"如果","ill":"生病的","image":"图像","imagine":"想象","in":"在…中","inches":"英寸","instant":"瞬间","instead":"代替；反而","into":"进入；变成","is":"是","it":"它","italy":"意大利","its":"它的","job":"任务","johnsy":"琼西","jump":"跳","just":"就；仅仅","keep":"保持","kept":"保留了","kitchen":"厨房","know":"知道","ladder":"梯子","landed":"落在","last":"最后的","lasted":"持续了","later":"后来","leaf":"叶子","left":"左边","let":"让","level":"关卡","life":"生命","lift":"抬起","light":"光","liked":"喜欢","line":"一行","little":"一点","lived":"居住","looked":"看起来","looking":"看；寻找","loose":"松脱的","made":"使得","main":"主要的","make":"制作","making":"制订；制作","man":"男人","masterpiece":"杰作","match":"匹配","may":"可能","met":"碰面","mirror":"镜子","missed":"错过了","model":"模型","monday":"星期一","morning":"早晨","move":"移动","moved":"移动了","movement":"动作","moves":"移动","much":"大幅；许多","near":"靠近","never":"从未","new":"新的","next":"下一个","night":"夜晚","now":"现在","number":"数字","of":"的","off":"关闭","old":"年老的；古老的","on":"在…上","once":"一次","one":"一；一个","only":"仅仅","open":"打开","opening":"开场的","original":"原始的","out":"出去","outside":"在外面","own":"自己的","paint":"画","painted":"画了","painter":"画家","pay":"支付","phone":"手机","picture":"画","pictures":"画作","pillow":"枕头","plans":"计划","play":"播放","played":"播放了","pneumonia":"肺炎","pointed":"指向","position":"位置","prompt":"提示词","puzzle":"益智；谜题","quiet":"安静的","rain":"雨","reaches":"伸手","real":"真实的","reason":"原因","record":"录制","red":"红色","reflections":"反光","release":"释放","rent":"房租","result":"结果","right":"右边；正好","room":"房间","same":"相同的","screen":"屏幕","sea":"大海","seconds":"秒","see":"看见","seems":"似乎","sell":"卖","shared":"共享","she":"她","shook":"摇动","short":"短的","shot":"镜头","should":"应该","show":"展示","simple":"简单的","single":"单个的","sitting":"坐着","size":"大小","small":"小的","smaller":"更小的","smooth":"流畅的","snow":"雪","so":"因此；如此","soft":"轻柔的","sound":"声音","soup":"汤","speed":"速度","spent":"花费了","starts":"开始","still":"仍然；静止的","storm":"暴风雨","stove":"炉子","street":"街道","sue":"苏","supposed":"预期的","switches":"切换","table":"桌子","talking":"谈论","tap":"点击","team":"团队","technique":"技巧","tell":"分辨；告诉","test":"测试","that":"那个；引导从句","the":"特指前后文中的事物","then":"然后","there":"那里","they":"他们","third":"第三个","this":"这","though":"虽然","three":"三","through":"穿过；贯穿","throughout":"自始至终","time":"时间；次","to":"到；用于动词前","told":"告诉了","touched":"碰到了","try":"尝试","tube":"管子","turn":"变成","twice":"两次","two":"两个","upstairs":"楼上","used":"使用了","version":"版本","versions":"多个版本","video":"视频","view":"视角","viewer":"观众","vine":"藤蔓","voice":"嗓音","wall":"墙","want":"想要","wanted":"想要","was":"是；过去状态","watch":"观看","watched":"注视着","watching":"观看","what":"什么","when":"当…时","where":"哪里","which":"哪个；引导定语从句","whispered":"低声说","who":"谁；指代前面的人","why":"为什么","wide":"宽阔的","wind":"风","window":"窗户","winter":"冬天","with":"带有；和","woman":"女士","would":"会","yard":"院子","years":"年","yellow":"黄色的","yet":"然而","york":"约克","you":"你","young":"年轻的","your":"你的","admired":"心仪","after":"在…之后","air":"空气","alice":"爱丽丝","along":"沿着","aloud":"出声地","angle":"角度","animate":"使动起来","are":"是","asks":"要求","attention":"注意力","away":"离开","beautifully":"漂亮地","behind":"在后面","being":"处于","believed":"相信","bend":"弯折","bends":"弯曲","better":"更好的","board":"棋盘","brief":"短暂的","buy":"买","by":"在旁边；由","chain":"链子","check":"检查","checking":"检查","clear":"晴朗的；清晰的","clearer":"更清晰的","colors":"颜色","combs":"发梳","comes":"出现","covers":"遮住","crow":"乌鸦","della":"德拉","describes":"描述","designer":"设计师","did":"助动词，表示过去","die":"死去","different":"不同的","direction":"方向","disappears":"消失","distance":"距离","distant":"远处的","drift":"缓慢移动","drink":"喝水","drop":"水滴","dropped":"投下","drops":"水滴","either":"任一边","enters":"进入","error":"错误","excited":"兴奋的","far":"远","farther":"更远","fences":"栅栏","fits":"适合","follows":"跟随","footage":"视频素材","found":"发现了","frame":"帧","generated":"生成的","generates":"生成","get":"到达","gives":"给","glance":"一瞥","go":"去","hair":"头发","handed":"递给","has":"有；已经","hear":"听","helps":"有助于","higher":"更高","hills":"山丘","home":"家","how":"如何","identical":"完全相同的","inside":"在里面","jim":"吉姆","joke":"笑点","judge":"判断","late":"迟到","lay":"躺着","learn":"得知","leaves":"叶子；离开","leaving":"离开","less":"更少","lighting":"灯光","long":"长的","look":"看","looks":"看起来","makes":"使得","matches":"符合","matter":"重要","meets":"接触","models":"模型","moment":"片刻","months":"月","moon":"月球","more":"更多","nearby":"附近的","neck":"脖子","no":"没有","not":"不","notice":"注意到","over":"覆盖；翻倒","package":"包裹","passes":"经过","past":"经过","pause":"停顿","perfect":"完美的","pick":"选择","pitcher":"水罐","plan":"计划","plays":"播放","pocket":"口袋","pulled":"拉出","put":"放置","quietly":"悄悄地","rabbit":"兔子","rainbow":"彩虹","raindrop":"雨滴","ran":"跑了","reach":"够到","reaching":"伸手","readings":"朗读版本","reflects":"反射","rings":"圆环","rose":"上升","rush":"飞速掠过","scenes":"场景","second":"第二个","seem":"似乎","send":"送出","sense":"意义","separating":"分开","shower":"阵雨","side":"旁边","sister":"姐姐","sketch":"草图","slowly":"缓慢地","sold":"卖掉","some":"一些","something":"某物","sounds":"听起来","speaker":"说话者","spin":"旋转","spins":"旋转","spot":"发现","stand":"站立","start":"开始","stay":"保持","stone":"石子","stones":"石子","straight":"直的","straw":"吸管","stretched":"伸长","sun":"太阳","sunlight":"阳光","surprised":"让…惊讶","take":"拿；拍摄","than":"比","them":"它们","thirsty":"口渴的","those":"那些","tile":"方块","tip":"倾倒","too":"也","took":"花费了","touches":"接触","train":"火车","travel":"行进","trying":"尝试","turned":"变成","unnoticed":"未被注意的","until":"直到","very":"非常","violet":"紫色的","water":"水","way":"方式","well":"好；也","were":"是；过去状态","whether":"是否","while":"而","white":"白色的","winner":"胜出者","without":"没有","wondering":"想知道","worrying":"担心"}
const rdTokens=t=>t.match(/[A-Za-z]+(?:['’][a-zA-Z]+)*/g)||[]
const rdCount=x=>x.lines.reduce((n,l)=>n+rdTokens(l[0]).length,0)
function rdGloss(x,i,t){
 let k=t.toLowerCase().replace(/['’]s$/,''),en=x.lines[i][0].toLowerCase()
 if(x.gloss&&Object.hasOwn(x.gloss,k))return x.gloss[k]
 for(let [p,z] of Object.entries({'new york':'纽约','fell so ill':'病得很重','held on':'坚持住；没有掉落','wide shot':'远景镜头','match on action':'动作匹配剪辑','even though':'即使','was supposed to':'按理应该','on its own':'靠它自己','half speed':'半速','as if':'仿佛','right hand':'右手','in front of':'在…前面','at first glance':'乍看之下','makes sense':'合乎情理','instead of':'代替；而没有','no matter how':'无论多么','his watch':'他的怀表','her watch':'她的怀表','the watch':'那块怀表','a watch':'一块怀表','as well as':'以及','tip the pitcher over':'把水罐打翻'})){
 if(en.includes(p)&&p.split(' ').includes(k))return p+' · '+z
 }
 return Object.hasOwn(rdLex,k)?rdLex[k]:db.find(a=>a.e.toLowerCase()===k)?.z||'暂未收录，请参考本句译文'
}
let rdActive=-1,rdEach=false,rdShowAll=false,rdWord=-1
function readOpen(x=rd){
 rd=x;rdEach=rdStore.mode==='each';rdActive=-1;rdWord=-1;rdShowAll=false
 render(head('每日英文短篇',rdFromCalendar?"rdCalendar('"+x.date+"')":'go(0)')+'<article class="card rdpage"><span class="rdtag">'+safeRead(x.cat)+' · '+x.date+'　/　'+rdCount(x)+' 词 · '+Math.ceil(rdCount(x)/80)+' 分钟</span><h1>'+safeRead(x.name)+'</h1><small>'+safeRead(x.note)+'</small><div id="rdBody"></div><small>短篇朗读使用设备英语语音</small></article><div class="stack space">'+btn('rdStart(false)','逐句选译 · 4 题','primary wide')+btn('rdStart(true)','多选挑战 · 选出正确译文','soft wide')+btn("rdCalendar('"+x.date+"')",'阅读日历','link')+'</div>')
 rdPaint()
}
function rdMode(each){rdEach=each;rdStore.mode=each?'each':'full';rdSave();rdActive=-1;rdWord=-1;rdShowAll=false;rdPaint()}
function rdSelect(i,j=-1){
 let prev=rdActive,old=document.getElementById('rdS'+i)?.getBoundingClientRect().top
 rdWord=(i===prev||rdShowAll)&&j!==rdWord?j:-1;rdActive=i;rdPaint()
 let b=document.getElementById('rdS'+i)
 if(b&&old!=null)window.scrollBy(0,b.getBoundingClientRect().top-old)
 let p=document.getElementById('rdFocus')
 if(p&&p.getBoundingClientRect().bottom>innerHeight-96)window.scrollBy(0,p.getBoundingClientRect().bottom-innerHeight+102)
}
function rdPaint(){
 let mode='<div class="modes">'+['全文阅读','逐句精读'].map((t,i)=>btn('rdMode('+!!i+')',t,rdEach===!!i?'active':'')).join('')+'</div><div class="row rdhelp"><small>点句看译文，再点单词查词义</small>'+btn('rdShowAll=!rdShowAll;rdActive=rdWord=-1;rdPaint()',rdShowAll?'收起全部':'全部翻译','link')+'</div>'
 let html=rd.lines.map(([en,z],i)=>{
 let open=i===rdActive||rdShowAll,words=rdTokens(en),n=0
 let text=en.split(/([A-Za-z]+(?:['’][a-zA-Z]+)*)/g).map((part,j)=>{
 if(!(j%2))return safeRead(part)
 let k=n++
 return btn('rdSelect('+i+','+k+')',safeRead(part),'rdw'+(i===rdActive&&k===rdWord?' picked':''))
 }).join('')
 let w=i===rdActive?words[rdWord]:null
 let audio=['GB','US'].map(c=>btn("speak(rd.lines["+i+"][0],'"+c+"',this)",ic('audio')+(c==='GB'?'英音':'美音'),'rda')).join('')
 let info=open?'<span class="rdcn" '+(i===rdActive?'id="rdFocus"':'')+' role="status">'+safeRead(z)+(w?'<span class="meaning"><b>'+safeRead(w)+'</b>　'+safeRead(rdGloss(rd,i,w))+' '+btn("speak(rdTokens(rd.lines["+i+"][0])["+rdWord+"],'US',this)",ic('audio'),'rda')+'</span>':'')+'<span class="row"><span>'+audio+'</span>'+btn('rdActive=rdWord=-1;rdShowAll=false;rdPaint()','收起','link')+'</span></span>':''
 return (rdEach?'<div class="single"><small>'+String(i+1).padStart(2,'0')+'</small> ':i%3===0?'<div class="para">':' ')+'<span id="rdS'+i+'" class="rdsen'+(open?' lit':'')+'">'+(open?text:btn('rdSelect('+i+')',safeRead(en),'rdplain'))+'</span>'+info+(rdEach?(!open?'<div>'+audio+'</div>':'')+'</div>':i%3===2||i===rd.lines.length-1?'</div>':'')
 }).join('')
 $('#rdBody').innerHTML=mode+'<div class="rdtext">'+html+'</div>'
}
function parseLong(raw){
 let [date,cat,name,note,lines,gloss]=JSON.parse(raw)
 if(![date,cat,name,note].every(v=>typeof v==='string'&&!v.includes('|'))||!Array.isArray(lines)||lines.length<4||lines.length>45||!lines.every(l=>Array.isArray(l)&&[2,3].includes(l.length)&&l.every(v=>typeof v==='string'&&v.length<=600&&v.trim()))||lines.filter(l=>l[2]).length<4||!gloss||typeof gloss!=='object'||!Object.values(gloss).every(v=>typeof v==='string'&&v.length<=100))throw Error()
 parseRead([date,cat,name,note,...Array(12).fill('a')].join('|'))
 return {date,cat,name,note,lines,gloss}
}

function rdStart(multi){
 let lines=shuffle(rd.lines.filter(l=>l[2])).slice(0,4);let right=shuffle([0,1,2,3]).slice(0,2)
 rdQuiz={lines,multi,right,n:0,hits:0,chosen:[],locked:false,items:lines.map(([e,z,w],i)=>multi?[e,right.includes(i)?z:w]:shuffle([z,w,lines[(i+1)%4][1]]))}
 rdDraw()
}
function rdDraw(){
 let {multi,n,items,chosen,locked,right,hits}=rdQuiz,m=multi,ok=i=>m?right.includes(i):items[n][i]===rdQuiz.lines[n][1]
 let options=m?items:items[n],end=m||n===3
 render(head(m?'多选挑战':'逐句选译','readOpen()')+'<div class="card rdpage"><span class="rdtag">'+(m?'选出两组正确的翻译':'第 '+(n+1)+' / 4 题 · 选择最准确的译文')+'</span><h2>'+safeRead(m?rd.name:rdQuiz.lines[n][0])+'</h2>'+options.map((v,i)=>{
 let pick=chosen.includes(i),yes=ok(i)
 return '<button class="rdopt '+(locked?(yes?'yes':pick?'bad':''):pick?'sel':'')+'" aria-pressed="'+pick+'" onclick="rdPick('+i+')" '+(locked?'disabled':'')+'><b>'+(locked?(yes?'✓ 正确':'✕ 错译'):pick?'●':'○')+'　'+'ABCD'[i]+'</b> '+(m?safeRead(v[0])+'<br>'+safeRead(v[1]):safeRead(v))+(locked&&m&&!yes?'<br><strong>正解 · '+safeRead(rdQuiz.lines[i][1])+'</strong>':'')+'</button>'
 }).join('')+(locked?'<p role="status">'+(m?'选对 '+hits+' / 2 组':ok(chosen[0])?'答对了！':'再读一次正确译文')+(end?' · 本次 '+hits+' / '+(m?2:4):'')+'</p>':'')+'</div><div class="stack space">'+(locked?(end?btn('readOpen()','回顾短篇','primary wide')+btn('rdStart('+m+')','再练一次','soft wide'):btn('rdQuiz.n++;rdQuiz.locked=false;rdQuiz.chosen=[];rdDraw()','下一句','primary wide')):btn('rdSubmit()','提交答案'+(m?' · '+chosen.length+'/2':''),'primary wide'))+'</div>')
}
function rdPick(i){
 let a=rdQuiz;if(a.locked)return
 if(!a.multi)a.chosen=[i]
 else if(a.chosen.includes(i))a.chosen=a.chosen.filter(x=>x!==i)
 else if(a.chosen.length===2)return msg('已选两组，点已选项可取消')
 else a.chosen.push(i)
 let y=scrollY;rdDraw();scrollTo(0,y)
}
function rdSubmit(){
 let a=rdQuiz;if(a.locked)return
 if(a.chosen.length!==(a.multi?2:1))return msg(a.multi?'请选择两组译文':'请选择一个译文')
 a.locked=true
 a.hits+=a.multi?a.chosen.filter(i=>a.right.includes(i)).length:Number(a.items[a.n][a.chosen[0]]===a.lines[a.n][1])
 if(a.multi||a.n===3){rdStore.scores[rd.name+'|'+rd.lines[0][0]]=a.hits+'/'+(a.multi?2:4);rdSave()}
 rdDraw()
}
async function readLink(){
 if(!location.hash?.startsWith('#read='))return
 try{
 let raw=decodeURIComponent(location.hash.slice(6))
 if(raw.startsWith('z.')){
 let bytes=Uint8Array.from(atob(raw.slice(2).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 let reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(),chunks=[],len=0
 while(true){let {value,done}=await reader.read();if(done)break;len+=value.length;if(len>100000){reader.cancel();throw Error()}chunks.push(value)}
 raw=await new Blob(chunks).text()
 }
 let x=parseRead(raw)
 if(!rdEligible(x)||x.date>rdDay()){home();msg('该短篇已下架或尚未到推送日期');return}
 rdStore.inbox[x.date]=raw;rdSave();rdFromCalendar=x.date!==rdDay();readOpen(x)
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }catch{msg('短篇链接不完整，请重新打开推送')}
}
window.addEventListener('hashchange',readLink)
window.addEventListener('pageshow',()=>{if(rdDay()!==rdDate&&document.querySelector('.hero'))home()})
document.addEventListener?.('visibilitychange',()=>{if(!document.hidden&&rdDay()!==rdDate&&document.querySelector('.hero'))home()})
let rdStyle=document.createElement('style')
rdStyle.textContent=`.rdgrid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px 2px;text-align:center;align-items:center}.rdgrid small{padding:9px 0}.rdgrid button,.rdmonth button{position:relative;height:42px;border-radius:13px;font-size:15px;font-variant-numeric:tabular-nums}.rdmonth button{width:42px;background:#f3f8f8}.rdmonth strong{font-size:18px}.rdmonth button:disabled,.rdgrid button:disabled{opacity:.25}.rdgrid button.has{background:#e4f7f1;color:#007763}.rdgrid button.has:after{content:"";position:absolute;bottom:4px;left:calc(50% - 2px);width:4px;height:4px;border-radius:50%;background:currentColor}.rdgrid .now{box-shadow:inset 0 0 0 1px #08a58d}.rdgrid button.picked{background:#008b76;color:white}.rdlegend{border-top:1px solid #e9f0ef;padding-top:13px;margin-top:14px}.rdlegend small{color:#007763}.rdempty p{margin:6px 0 0;color:#637e87;line-height:1.65}
.modes{display:flex;padding:4px;background:#eff5f5;border-radius:15px;margin:18px 0 10px}.modes button{flex:1;padding:9px;color:#657f87;border-radius:12px}.modes .active{background:white;box-shadow:0 2px 7px #143c4517;color:#007762}.rdhelp{margin:12px 0 14px;flex-wrap:wrap}.rdhelp .link{font-size:13px}.rdtext{font:20px/1.85 Georgia,serif}.para{margin:0 0 17px}.rdplain,.rdw{display:inline;font:inherit;text-align:left;vertical-align:baseline}.rdplain{display:contents}.rdsen{cursor:pointer}.rdw{color:#096857;border-radius:4px}.rdw.picked{background:#ffdf83;color:#533a0d}.rdsen.lit{background:#def6ee;box-decoration-break:clone;-webkit-box-decoration-break:clone}.rdcn{display:block;background:#eff9f6;color:#155c50;border-radius:13px;margin:9px 0 13px;padding:12px 14px 2px;font:16px/1.7 system-ui}.meaning{display:block;border-top:1px solid #c7e5dc;margin-top:10px;padding-top:7px;color:#193c4a}.meaning b{font: bold 21px Georgia}.meaning .rda{padding:3px}.single{padding:14px 0;border-top:1px solid #e1ebec}.single small{font: bold 12px system-ui;color:#008576}.rdcn .link{font-size:13px}

.rdcard{position:relative;text-align:left;width:100%;border-radius:21px;background:radial-gradient(circle at 100% 0,#fce6ac 0 32px,transparent 33px),radial-gradient(circle at 98% 8%,#ffffff13 0 63px,transparent 64px),linear-gradient(116deg,#124c53,#138477);color:#d1f9ed;padding:17px 45px 18px 19px;overflow-wrap:anywhere;font-size:13px;font-weight:500}
.rdcard svg{position:absolute;right:15px;top:52%}.rdcard strong{display:block;font: bold 23px/1.15 Georgia,serif;color:white;margin:7px 0}.rdtag{font-size:12px;font-weight:750;letter-spacing:1px;color:var(--g)}.rdcard .rdtag{color:#a6f2dd}
.rdpage{overflow-wrap:anywhere}.rdpage h1{font:bold 31px/1.1 Georgia,serif;margin:9px 0}.rdpage h2{margin:15px 0;font: bold 22px/1.35 Georgia,serif}
.rdline{border-top:1px solid #e2eded;padding:15px 0 7px}.rdline>button{font:20px/1.58 Georgia,serif;text-align:left;width:100%}.rdline span:not([hidden]){display:block;background:#edf9f6;color:#12675d;padding:10px 12px;border-radius:10px;font:15px/1.6 system-ui;margin-top:8px}.rda{color:var(--g);font-size:13px;padding:10px 18px 10px 0}.rda svg{width:17px;margin-right:4px}.rda.play{color:#d47721}
.rdopt{border:1.5px solid #dde8e9;border-radius:14px;width:100%;padding:13px;margin:5px 0;text-align:left;font-weight:500;line-height:1.6}.rdopt b{font-size:13px}.rdopt.sel{background:#eef3ff;border-color:#637fe3}.rdopt.yes{background:#e0faf0;color:#086454;border-color:#15af90}.rdopt.bad{background:#fff2ef;color:#a0352e}.rdopt:disabled{opacity:1}
`
document.head.append(rdStyle)

go(0);readLink();rdSync()
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})

