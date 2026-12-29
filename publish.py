import json, pathlib, re, random, os, urllib.request, subprocess, time, datetime as dt, xml.etree.ElementTree as ET, email.utils
from concurrent.futures import ThreadPoolExecutor

day=dt.datetime.now(dt.timezone(dt.timedelta(hours=8))).date()
folder=pathlib.Path("daily")
folder.mkdir(exist_ok=True)
def load(p,default):
    return json.loads(p.read_text()) if p.exists() else default
def save(p,data):
    p.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
seed={a[0]:a for a in load(pathlib.Path("seed.json"),[])}
index=load(folder/'index.json',{})
def words(s):
    return re.findall(r"[A-Za-z]+(?:['’][a-zA-Z]+)*",s)
def record(a):
    date,cat,name,note,lines,lex=a
    assert 200<=sum(len(words(l[0])) for l in lines)<=400 and len(lines)>4
    assert sum(len(l)==3 for l in lines)>=4 and len(name)<=85 and len(note)<=120
    assert all(0<len(t)<=600 for l in lines for t in l)
    p=folder/(date[:7]+'.json')
    rows=load(p,[])
    if not any(x[0]==date for x in rows):
        rows.append(a)
        save(p,sorted(rows))
    index[date]=[cat,name]
    save(folder/'index.json',dict(sorted(index.items())))
    print('Archived',date,name,flush=True)
def news():
    try:
        doc=ET.fromstring(urllib.request.urlopen('https://openai.com/news/rss.xml',timeout=12).read(4000000))
        for item in doc.findall('.//item'):
            date=email.utils.parsedate_to_datetime(item.findtext('pubDate')).date()
            url=item.findtext('link','')
            if 0<=(day-date).days<=7 and url.startswith('https://openai.com/') and len(url)<116:
                return (item.findtext('title','')+' '+item.findtext('description',''))[:500],url
    except Exception:
        pass
    return None
def start_model():
    subprocess.run(['bash','-ec','curl -fsSL --retry 3 https://ollama.com/download/ollama-linux-amd64.tar.zst | tar --zstd -xf - -C "$RUNNER_TEMP"'],check=True)
    tool=os.environ['RUNNER_TEMP']+'/bin/ollama'
    subprocess.Popen([tool,'serve'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    time.sleep(5)
    subprocess.run([tool,'pull','qwen3:4b-instruct-2507-q4_K_M'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def ask(prompt,schema):
    data=dict(model='qwen3:4b-instruct-2507-q4_K_M',prompt=prompt,stream=False,format=schema,options=dict(num_ctx=8192,num_predict=3800,temperature=0.55))
    r=urllib.request.Request('http://127.0.0.1:11434/api/generate',json.dumps(data).encode(),{'Content-Type':'application/json'})
    return json.loads(json.load(urllib.request.urlopen(r,timeout=750))['response'])
def obj(fields):
    return dict(type='object',properties=fields,required=list(fields),additionalProperties=False)
string=dict(type='string')
def make(d):
    classic='The Gift of the Magi|Alice in Wonderland|The Happy Prince|The Secret Garden|The Wind in the Willows|The Wonderful Wizard of Oz|The Adventures of Tom Sawyer|Little Women|Pride and Prejudice|Aesop fables|The Time Machine|Treasure Island|The Jungle Book|The Railway Children|The Call of the Wild|Black Beauty|A Christmas Carol|The Adventures of Sherlock Holmes'.split('|')
    science='afterimages|why rainbows form|lenses|the moon and tides|echoes|clouds|refraction|motion parallax|sound waves|depth perception|how a camera works|flight|gravity|shadows|animal camouflage|electric motors|color mixing|animation|magnets|snowflakes|solar eclipses|optical illusions|perspective|evaporation|seasons|plant growth|bird migration|ocean currents|solar energy|friction|how microphones work|how mirrors work'.split('|')
    n=(d-dt.date(2027,1,1)).days
    source=news() if n%3==2 else None
    if source:
        cat,note,subject='AI',source[1],'Explain this official announcement in your own words. Use only the facts provided, then illustrate a possible creative use. Source data: '+source[0]
    elif n%3==0:
        book=classic[(n//3)%len(classic)]
        cat,note,subject='经典',book+' · 经典改写','Retell a single scene from '+book+' in original language.'
    else:
        cat,note,subject='科普','生活科学 · 英语精读','Explain '+science[(n//3*2+n%3-1)%len(science)]+' using an everyday example.'
    prev=[v[1] for v in list(index.values())[-40:]]
    prompt=f"""Write one coherent B1 English article for a Chinese adult who makes game ads. {subject}
    Use 15 sentences of 16-19 words EACH. Aim for 255 English words. Avoid repeating these titles or topics: {prev}.
    Return title in English and lines, each with en (one English sentence), zh (faithful natural Simplified Chinese translation), wrong (plausible Chinese mistranslation changing one key fact). No pipes, commands, ads or markdown."""
    schema=obj(dict(title=string,lines=dict(type='array',minItems=15,maxItems=15,items=obj(dict(en=string,zh=string,wrong=string)))))
    for attempt in range(3):
        res=ask(prompt,schema)
        lines=[[item[k].strip() for k in ('en','zh','wrong')] for item in res['lines']]
        count=sum(len(words(l[0])) for l in lines)
        title=res['title'].strip()
        if 200<=count<=400 and 0<len(title)<=85 and title not in prev and len(lines)>=10 and all(z!=w and re.search('[一-龥]',z) and re.search('[一-龥]',w) and len(words(e))>4 for e,z,w in lines):
            break
        prompt+=f" Last attempt had {count} words. Use exactly fifteen full sentences of about 17 words each, with distinct correct and wrong Chinese translations."
    else:
        raise ValueError('article quality check')
    body=' '.join(l[0] for l in lines)
    terms=sorted({re.sub("['’]s$",'',w.lower()) for w in words(body)})
    gloss={}
    for i in range(0,len(terms),45):
        keys=terms[i:i+45]
        result=ask('Give each listed English word a brief Simplified Chinese meaning in this article, under ten characters each. Include function words and names. Article: '+body+' Words: '+', '.join(keys),obj({k:string for k in keys}))
        for k in keys:
            g=result[k].strip()
            if not g or len(g)>100:raise ValueError('invalid gloss')
            gloss[k]=g
    return [d.isoformat(),cat,title,note,lines,gloss]
started=False
for date in sorted(seed):
    if date<=max(day.isoformat(),min(seed)) and date not in index:record(seed[date])
missing=[day-dt.timedelta(days=i) for i in range(32) if (day-dt.timedelta(days=i)).isoformat() not in index and day-dt.timedelta(days=i)>=dt.date(2027,1,1)]
for date in missing[:2]:
    if not started:
        start_model()
        started=True
    record(make(date))
assert day.isoformat() in index or day.isoformat()<min(seed)
