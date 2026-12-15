const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('public/index.html','utf8');
const elements = {};
const ctx = vm.createContext({
  document: {getElementById: id => elements[id] ??= {}},
  localStorage: {getItem: () => null, setItem() {}},
  scrollTo() {}, console
});
for (const [,file] of html.matchAll(/<script src="([^"]+)"/g)) {
  vm.runInContext(fs.readFileSync('public/'+file,'utf8'),ctx,{filename:file});
}
if (!elements.app?.innerHTML || !fs.existsSync('public/css/style.css')) throw Error('Missing home');
console.log(vm.runInContext('[lessons.length,lex.length-1]',ctx));

const manifest = JSON.parse(fs.readFileSync('public/manifest.webmanifest','utf8'));
for (const icon of manifest.icons) fs.accessSync('public'+icon.src);
for (const path of ['public/js/install.js','public/sw.js']) new vm.Script(fs.readFileSync(path,'utf8'));
