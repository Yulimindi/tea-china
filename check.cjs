const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('public/index.html','utf8');
const elements = {};
const ctx = vm.createContext({
  document: {getElementById: id => elements[id] ??= {}},
  localStorage: {getItem: () => null, setItem() {}},
  scrollTo() {}, clearInterval() {}, console
});
for (const [,file] of html.matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(fs.readFileSync('public/'+file,'utf8'),ctx,{filename:file});
}
if (!elements.app?.innerHTML || !fs.existsSync('public/css/style.css')) throw Error('Missing home');
console.log(vm.runInContext('[lessons.length,lex.length-1]',ctx));

const manifest = JSON.parse(fs.readFileSync('public/manifest.webmanifest','utf8'));
for (const icon of manifest.icons) fs.accessSync('public'+icon.src);
for (const path of ['public/js/install.js','public/sw.js']) new vm.Script(fs.readFileSync(path,'utf8'));

const counts = vm.runInContext('lessons.map(row => row.length - 4)',ctx);
const total = counts.reduce((sum,n) => sum+n,0);
const examSections = vm.runInContext('mockSections.map(section => section.length)',ctx);
if (counts.length !== 190 || counts.some(n => n <= 0) || examSections.join() !== '30,30,10') {
  throw Error('Unexpected curriculum: ' + counts.length + ' lessons, ' + examSections.join('/') + ' exam questions');
}
console.log('Verified ' + counts.length + ' lessons, ' + total + ' practice questions and 70 mock exam questions');
const pronunciationRequests = new Set();
ctx.collectPronunciation = text => {
  const normalized = text.normalize('NFKC').replace(/[男女][:：]/g, ' ').trim();
  if (normalized) pronunciationRequests.add(normalized);
  return '';
};
vm.runInContext(`
  const originalAudio = audio;
  audio = collectPronunciation;
  for (const row of lessons) {
    audio(row[3].split('|')[0]);
    for (const question of row.slice(4)) {
      soundQuestion(question);
      const answer = writingItems.get(question)?.answer ?? question.split('|')[1];
      feedback(question, answer);
    }
  }
  for (const word of lex.slice(1)) audio(word[4] || word[0]);
  for (const item of mockSections[0]) audio(item.passage);
  audio('女');
  audio = originalAudio;
`, ctx);
const clips = vm.runInContext('pronunciationClips', ctx);
for (const text of pronunciationRequests) {
  const id = clips.get(text);
  if (!/^\d{4}$/.test(id ?? '') || fs.statSync('public/audio/'+id+'.mp3').size < 200) {
    throw Error('Missing pronunciation: ' + text);
  }
}
console.log('Verified ' + pronunciationRequests.size + ' pronunciation clips');
