const http=require('http'),fs=require('fs'),p=require('path');const R=p.join(__dirname,'..');
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.xml':'application/xml','.txt':'text/plain'};
http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u.endsWith('/')&&u.length>1)u=u.slice(0,-1);let f=p.join(R,u==='/'?'index.html':u);
 if(!fs.existsSync(f)||fs.statSync(f).isDirectory())f=f+'.html';
 if(!fs.existsSync(f)){r.statusCode=404;f=p.join(R,'404.html')}
 r.setHeader('Content-Type',T[p.extname(f)]||'application/octet-stream');r.setHeader('Cache-Control','no-store');fs.createReadStream(f).pipe(r)}).listen(8124);
