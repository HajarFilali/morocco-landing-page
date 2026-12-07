const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {spawn}=require('node:child_process');
const pages=require('./pages.json');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function listen(handler){return new Promise((resolve,reject)=>{const server=http.createServer(handler);server.on('error',reject);server.listen(0,'127.0.0.1',()=>resolve(server));});}
(async()=>{
 for(const page of pages){
  const root=path.resolve(__dirname,page.folder);
  const server=await listen((req,res)=>{
   try{
    let name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(name.endsWith('/'))name+='index.html';
    const file=path.resolve(root,'.'+name);
    if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden');}
    fs.stat(file,(err,stat)=>{
     if(err||!stat.isFile()){res.writeHead(404);return res.end('Not found');}
     res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
     fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
    });
   }catch{res.writeHead(400);res.end('Bad request');}
  });
  page.url='http://127.0.0.1:'+server.address().port;
 }
 const dashboard=await listen((req,res)=>{
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Five Moroccan landing pages</title><style>body{font:17px/1.6 system-ui;margin:40px auto;padding:0 24px;max-width:900px;background:#f5f6f3;color:#172331}article{background:white;padding:24px;margin:18px 0;border:1px solid #d4dad4;border-radius:10px}h1{font-size:34px}h2{font-size:22px;margin:0 0 18px}a{display:inline-block;background:#172331;color:white;padding:10px 22px;border-radius:5px;margin-right:12px;text-decoration:none}p{color:#4e5b62}</style><h1>Five Moroccan landing pages</h1><p>Choose a page and language. All previews run locally on this computer.</p>${pages.map(p=>`<article><h2>${escape(p.name)}</h2><a target="_blank" rel="noopener" href="${p.url+p.french}">Français</a><a target="_blank" rel="noopener" lang="ar" href="${p.url+p.arabic}">العربية</a></article>`).join('')}</html>`);
 });
 const url='http://127.0.0.1:'+dashboard.address().port;
 console.log('Landing page preview: '+url+'\nKeep this console open. Press Ctrl+C to stop.');
 if(process.argv.includes('--open')){
  if(process.platform==='win32')spawn('explorer.exe',[url],{stdio:'ignore'}).unref();
  else console.log('Open the URL above in your browser.');
 }
})().catch(error=>{console.error(error.message);process.exitCode=1;});
