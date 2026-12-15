let activeRound=0,question,answered
function mix(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function initQuiz(){
 if(s.quiz?.version===8)return
 const old=s.quiz||{}
 const v=s.quiz={version:8,mode:0,total:old.total||0,hits:old.hits||0,streak:old.streak||0,log:{},recent:[],retry:[]}
 for(const w of Object.keys(old.retry||{})){
  const i=all.find(n=>lex[n][0]===w)
  if(i){v.log[i]={rank:0,due:v.total,miss:1};v.retry.push(i)}
 }
}
function known(ids,v){return ids.reduce((n,i)=>n+(v.log[i]?.rank>=2?1:0),0)}
function levelFor(v){
 if(known(decks[1],v)<240)return 1
 if(known(decks[2],v)<160)return 2
 return 3
}
function chooseWord(v){
 const level=v.mode||levelFor(v)
 const scope=v.mode?decks[v.mode]:decks[0].slice(0,[0,300,500,1000][level])
 const allowed=i=>scope.includes(i)&&!v.recent.includes(i)
 const retry=v.retry.find(i=>allowed(i)&&v.log[i].due<=v.total)
 if(retry)return retry
 const fresh=scope.filter(i=>!v.log[i])
 const review=scope.filter(i=>v.log[i]?.rank>0&&!v.recent.includes(i))
 let due=review.filter(i=>v.log[i].due<=v.total)
 if(fresh.length&&(!due.length||v.total%3===0))return fresh[Math.floor(Math.random()*fresh.length)]
 if(!due.length)due=review
 if(!due.length)due=scope.filter(allowed)
 return due.reduce((a,b)=>(v.log[a]?.due??0)<=(v.log[b]?.due??0)?a:b)
}
function vocabStart(){initQuiz();vocabAsk()}
function changeDeck(n){
 if(s.quiz.mode===n)return
 s.quiz.mode=n;delete s.quiz.current;vocabAsk()
}
function vocabAsk(){
 const v=s.quiz,w=v.current||chooseWord(v),r=v.log[w]?.rank||0
 v.current=w
 const [han,pin,meaning,lv,ctx]=lex[w]
 const reverse=r%2===1||(r>=6&&Math.random()<.5)
 const list=[w]
 const candidates=v.mode===4?decks[4]:decks[lv||1]
 for(const j of mix([...candidates])){
  if(list.every(k=>compatible(k,j)))list.push(j)
  if(list.length===3)break
 }
 const choices=mix(list),id=++activeRound
 question={w,choices,id,reverse};answered=false
 const scope=decks[v.mode],count=known(scope,v)
 const showPin=!reverse&&(r<2||!!ctx)
 show(`<div class="card quick"><div class=row><button onclick="home()">‹ 홈</button><strong>단어 퀴즈</strong><small id=run>${v.streak}연속 정답</small></div>
 <div class=modes>${labels.map((name,n)=>`<button aria-pressed="${v.mode===n}" onclick="changeDeck(${n})">${name}</button>`).join('')}</div>
 <div class=row><small>${lv?'HSK '+lv+'급':'레슨 표현'} · ${v.retry.includes(w)?'다시 도전':v.log[w]?'복습':'새 단어'}</small><small id=learn>양방향 정답 ${count} / ${scope.length}</small></div>
 <progress id=master value="${count}" max="${scope.length}"></progress>
 <div class="zh ${reverse?'korean':''}" lang="${reverse?'ko':'zh-CN'}">${reverse?meaning:han}</div>
 <div class=pin id=pron>${reverse?'중국어를 고르세요':showPin?pin:'뜻을 떠올려 보세요'}</div>
 <div class=example lang=zh-CN>${reverse?'':ctx}</div>
 <button class=listen onclick="listenWord(${id})" id=pronBtn ${reverse?'disabled':''}>${reverse?'정답 후 발음 듣기':'▷ '+(ctx?'예시':'발음')+' 듣기'}</button><div id=msg role=status></div>
 <div class=answers>${choices.map((x,i)=>`<button id=opt${i} lang="${reverse?'zh-CN':'ko'}" onclick="vocabCheck(${id},${i})">${lex[x][reverse?0:2]}</button>`).join('')}</div>
 <div id=hint aria-live=polite>${v.mode===0?'자동 · 양방향으로 80%를 맞히면 다음 급수도 출제해요':v.mode===4?'기존 레슨에서 배운 단어와 표현을 복습해요':'선택한 급수의 신규 어휘만 연습해요'}</div>
 <button class="go quiz-next" id="quizNext" onclick="nextWord(${id})" hidden>다음 →</button>
 <small id=stats>누적 ${v.total}문제 · 정답 ${v.hits}개</small></div>`)
}
function listenWord(id){
 if(question?.id!==id||question.reverse&&!answered)return
 const x=lex[question.w]
 say(x[4]||x[0],.88)

}
function vocabCheck(id,i){
 if(answered||id!==activeRound||!question)return
 answered=true
 const {w,choices,reverse}=question,v=s.quiz,ok=choices[i]===w
 const [han,pin,meaning,lv,ctx]=lex[w],entry=v.log[w]??={rank:0,miss:0}
 v.total++;delete v.current
 v.recent=[...v.recent,w].slice(-3)
 v.retry=v.retry.filter(x=>x!==w)
 if(ok){
  v.hits++;v.streak++;entry.rank=Math.min(6,entry.rank+1)
  entry.due=v.total+[0,6,22,60,150,360,800][entry.rank]
 }else{
  v.streak=0;entry.rank=0;entry.miss++;entry.due=v.total+3;v.retry.push(w)
 }
 choices.forEach((x,j)=>{let b=$('opt'+j);b.disabled=true
 if(x===w){b.className='right';b.textContent='✓ '+lex[x][reverse?0:2]}
 else if(i===j){b.className='miss';b.textContent='× '+lex[x][reverse?0:2]}})
 $('pron').textContent=(reverse?han+' · ':'')+pin
 $('pronBtn').disabled=false;$('pronBtn').textContent=ctx?'▷ 예시 듣기':'▷ 발음 듣기'
 $('hint').textContent=ok?'정답이에요!':han+' · '+meaning+'  ·  복습에 담았어요'
 $('run').textContent=v.streak+'연속 정답'
 $('stats').textContent='누적 '+v.total+'문제 · 정답 '+v.hits+'개'
 const n=known(decks[v.mode],v)
 $('learn').textContent='양방향 정답 '+n+' / '+decks[v.mode].length
 $('master').value=n
 const nextButton = $('quizNext')
 nextButton.hidden = false
 save()
 nextButton.focus({preventScroll:true})
}
function nextWord(id){
 if(question?.id!==id || !answered)return
 vocabAsk()
}
