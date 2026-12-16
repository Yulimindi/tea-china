function soundQuestion(q){
 const pair = pairedListening.get(q)
 if (pair) {
  const transcript = listening.get(q).replace(/([男女]：)/g, '<br>$1').replace(/^<br>/, '')
  return `<small class="clip-part">같은 음원 · ${pair} / 2</small>` +
    audio(listening.get(q)) +
    '<details class="script"><summary>원문 보기</summary><div lang="zh-CN">' + transcript + '</div></details>'
 }

 const z=listening.get(q)
 return z?audio(z)+'<details class="script"><summary>원문 보기 · 소리가 안 들릴 때</summary><div lang="zh-CN">'+z+'</div></details>':prompts.has(q)?audio(prompts.get(q)):''
}
function feedback(q,a){
 const writing=writingItems.get(q)
 const sentence=writing?(writing.free?a:writing.prompt.replace('□',a)):listening.get(q)|| (prompts.has(q) && /^[一-龥，。？！]+$/.test(a)?a:q.startsWith('+')?a.replaceAll(' ',''):/^[一-龥]+[。？]$/.test(a)?a:q.split('|')[0].match(/[一-龥，]+[。？！]/g)?.join(''))
 const pin=dailyPins.get(q) || (a==='二 十 五'?'èrshíwǔ':q.startsWith('+')?a.split(' ').map(w=>readings[w]).join(' '):'')
 return (writing&&!writing.free?'<div lang=zh-CN>'+sentence+'</div>':'')+'<p>'+ (explanations.get(q)||'')+'</p>'+(pin?'<div class=pin>'+pin+'</div>':'')+(sentence?audio(sentence):'')
}
const $=id=>document.getElementById(id),key='cupZhV1'
let s={done:[],wrong:[]},idx,qs,pos,score,parts,chosen,locked
try{s=JSON.parse(localStorage.getItem(key))||s}catch{}

// Carry over the last chapter saved by the previous project version.
if (!Number.isInteger(s.selectedUnit) && Number.isInteger(s.chapter)) {
  s.selectedUnit = s.chapter
}
