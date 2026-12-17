const http = require('node:http');
const fs = require('node:fs');
const types = {png:'image/png',mp3:'audio/mpeg',woff2:'font/woff2',txt:'text/plain',webmanifest:'application/manifest+json',js:'text/javascript',html:'text/html',css:'text/css'};
http.createServer((req,res)=>{
  const path = req.url.split('?')[0];
  const file = path === '/' ? '/index.html' : path;
  if (!/^\/(?:manifest\.webmanifest|sw\.js|icons\/tea-(?:180|192|512)\.png|audio\/[0-9]{4}\.mp3|fonts\/(?:PyeojinGothic-(?:Regular|Bold)\.woff2|OFL\.txt)|index\.html|(?:data|js|css)\/[a-z]+\.(?:js|css))$/.test(file)) return res.writeHead(404).end();
  fs.readFile('public'+file,(error,data)=>{
    if(error) return res.writeHead(404).end();
    res.setHeader('Content-Type',types[file.split('.').pop()]+'; charset=utf-8');
    // Safari can request a byte range before playing an MP3.
    if (file.endsWith('.mp3')) {
      res.setHeader('Accept-Ranges', 'bytes');
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
      if (range) {
        const start = Number(range[1]);
        const end = range[2] ? Math.min(Number(range[2]), data.length - 1) : data.length - 1;
        if (start > end) return res.writeHead(416, {'Content-Range': 'bytes */' + data.length}).end();
        res.writeHead(206, {'Content-Range': 'bytes ' + start + '-' + end + '/' + data.length});
        return res.end(data.subarray(start, end + 1));
      }
    }
    res.end(data);
  });
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
