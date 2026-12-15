const http = require('node:http');
const fs = require('node:fs');
const types = {png:'image/png',webmanifest:'application/manifest+json',js:'text/javascript',html:'text/html',css:'text/css'};
http.createServer((req,res)=>{
  const path = req.url.split('?')[0];
  const file = path === '/' ? '/index.html' : path;
  if (!/^\/(?:manifest\.webmanifest|sw\.js|icons\/tea-(?:180|192|512)\.png|index\.html|(?:data|js|css)\/[a-z]+\.(?:js|css))$/.test(file)) return res.writeHead(404).end();
  fs.readFile('public'+file,(error,data)=>{
    if(error) return res.writeHead(404).end();
    res.setHeader('Content-Type',types[file.split('.').pop()]+'; charset=utf-8');
    res.end(data);
  });
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
