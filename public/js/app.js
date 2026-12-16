function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{$('foot').textContent='이 환경에서는 창을 닫으면 진도가 사라져요.'}$('count').textContent=s.wrong.length}
function show(html){if(!html.includes("card quick")){activeRound++;question=null;answered=true;}$('app').innerHTML=html;scrollTo(0,0);save()}
function home(){
let n=lessons.findIndex((_,i)=>!s.done.includes(i)),d=s.done.length
show(`<div class=hero><small>HSK 3급을 향한 첫걸음</small><h1>${n<0?'열두 단원 모두 완료!':'오늘도 가볍게,<br>중국어 한 잔 어때요?'}</h1><button class=go onclick="start(${Math.max(0,n)})">${n<0?'처음부터 다시 풀기':d?'이어서 학습하기':'첫 레슨 시작하기'}　→</button><div class=cup>•ᴗ•</div><div class=star>✦</div></div><button class=quicklink onclick="vocabStart()"><b lang=zh>词</b><span>단어 퀴즈<small>HSK 1~3급 1,000개 · 무제한</small></span>바로 풀기 →</button>${['01　중국어 입문','02　나를 소개하기','03　일상생활','04　생활 회화','05　문장 확장','06　기초 문법 보강','07　학교와 직장 생활','08　취미와 여가 생활','09　날씨와 계절','10　신체와 건강','11　여행과 교통','12　감정과 인간관계'].map((title,j)=>{
const count=lessons.slice(j*10,j*10+10).filter((_,k)=>s.done.includes(j*10+k)).length
return `<section><div class=row><strong>${title}</strong><small>${count} / 10 완료</small></div><progress value=${count} max=10></progress></section><div class=grid>${lessons.map(([t,b],i)=>Math.floor(i/10)!==j?'':`<button class="tile ${i===n?'active':''}" onclick="start(${i})"><b lang=zh>${b}</b><span><small>LESSON ${String(i+1).padStart(2,'0')} · ${lessons[i].length-4}문제</small>${t}</span>${s.done.includes(i)?'✓':'›'}</button>`).join('')}</div>`}).join('')}`)
}
function card(body){show(`<div class=card><div class=row><button onclick="home()">‹ 목록</button><small>${idx<0?'오답 복습':lessons[idx][0]}</small></div>${body}<div id=msg role=status></div></div>`)}
function audio(t){return `<button onclick="say('${t}',.9)">▷ 듣기</button><button onclick="say('${t}',.6)">느리게</button>`}
function say(t,r){let m=$('msg');function fail(){m.textContent='중국어 음성을 재생할 수 없어요. 기기의 중국어 음성 설정을 확인해 주세요.'}
try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=r;u.voice=speechSynthesis.getVoices().find(v=>/^zh[-_]CN/i.test(v.lang))||null;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()};speechSynthesis.speak(u)}catch{fail()}}
function start(i){idx=i;pos=score=0;let [t,b,p,a,...q]=lessons[i];qs=q;let [z,y]=a.split('|');card(`<div class=zh lang=zh>${z}</div><div class=pin>${y}</div>${audio(z)}<p>${p}</p><button class=go onclick="ask()">${qs.length}문제 풀기 →</button>`)}
function review(){idx=-1;pos=score=0;qs=[...s.wrong];if(qs.length)ask();else card('<h2>복습할 문제가 없어요</h2><p>틀린 문제는 여기에 모여요.</p><button onclick="home()">학습하러 가기</button>')}
function ask(){locked=false;chosen=[];let [q,a,...rest]=qs[pos].split('|'),build=q.startsWith('+');parts=build?a.split(' '):[a,...rest];mix(parts);if(build&&parts.join(' ')===a)parts.reverse()
card(`<progress value=${pos+1} max=${qs.length}></progress><small>${pos+1} / ${qs.length} · ${build?'순서대로 누르세요':'정답을 고르세요'}</small><h2>${q.replace(/^\+/,'')}</h2>${soundQuestion(qs[pos])}<div id=opts></div><div id=reply aria-live=polite></div>`);draw(build)}
function draw(build){$('opts').innerHTML=(build?`<div class=slot>${chosen.map((n,i)=>`<button onclick="pick(${i},true)">${parts[n]}</button>`).join('')}</div>`:'')+`<div class="${build?'':'answers'}">${parts.map((p,i)=>`<button ${chosen.includes(i)?'disabled':''} onclick="${build?'pick':'check'}(${i})">${p}</button>`).join('')}</div>`+(build?`<p><small>위의 단어를 누르면 취소돼요.</small></p><button class=go onclick="check()" ${chosen.length===parts.length?'':'disabled'}>확인</button>`:'')}
function pick(i,undo){if(locked)return;undo?chosen.splice(i,1):chosen.push(i);draw(true)}
function check(i){if(locked)return;locked=true;let q=qs[pos],a=q.split('|')[1],ok=(i===undefined?chosen.map(n=>parts[n]).join(' '):parts[i])===a || (a==='我 今年 二十五 岁' && chosen.map(n=>parts[n]).join(' ')==='今年 我 二十五 岁')
if(i===undefined&&a==='我 今年 九十 岁')ok=ok||chosen.map(n=>parts[n]).join(' ')==='今年 我 九十 岁';s.wrong=s.wrong.filter(x=>x!==q);if(ok)score++;else s.wrong.push(q);save()
document.querySelectorAll('#opts button').forEach(b=>b.disabled=true)
$('reply').innerHTML=`<div class="note ${ok?'':'bad'}"><b>${ok?'정답이에요!':'오답 복습에 담았어요'}</b><div>정답　${a.replaceAll(' ','')}</div>${feedback(q,a)}<br><button class=go onclick="next()">다음 →</button></div>`;$('reply').scrollIntoView({block:'nearest'})}
function next(){if(++pos<qs.length)return ask();if(idx>=0&&!s.done.includes(idx))s.done.push(idx);card(`<h1>한 잔 완료!</h1><p>${qs.length}문제 중 ${score}문제 정답</p>${s.wrong.length?'<button onclick="review()">오답 다시 풀기</button>':''}${idx>=0&&idx<lessons.length-1?'<button class=go onclick="start(idx+1)">다음 레슨 →</button>':'<button class=go onclick="home()">목록으로</button>'}`)}
$('foot').textContent='무제한 학습 · 이 브라우저에 진도 자동 저장';home()
