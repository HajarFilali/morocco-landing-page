import fs from 'node:fs/promises';
const targets = await (await fetch('http://127.0.0.1:9223/json')).json();
const ws = new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let serial=0;const pending=new Map();
ws.addEventListener('message', e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}});
const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))});
const evaluate=async(expression)=> (await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
await send('Page.enable');await send('Runtime.enable');
await send('Page.navigate',{url:'http://127.0.0.1:5174/'});
for(let i=0;i<50;i++){if(await evaluate(`!!document.querySelector('.atelier')`))break;await new Promise(r=>setTimeout(r,100));}
if(!await evaluate(`!!document.querySelector('.atelier')`))throw new Error('App failed to load: '+await evaluate('document.body.innerText'));
const results=[];
for(const width of [1440,1920,768,390,320]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:width<641});
 await evaluate(`document.querySelectorAll('img').forEach(i=>i.loading='eager');Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,5000))])`);
 results.push(await evaluate(`({width:${width},scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),overflow:[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>${width}+1).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.slice(0,50),right:e.getBoundingClientRect().right})).slice(0,12)})`));
 if([1440,390].includes(width)){await evaluate('window.scrollTo(0,0)');const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width,height:await evaluate('document.documentElement.scrollHeight'),scale:1}});await fs.writeFile(`output/preview-${width}.png`,Buffer.from(shot.data,'base64'));}
}
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await evaluate(`document.querySelector('.menu-toggle').click()`);
await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
results.push({menu:await evaluate(`!!document.querySelector('#mobile-menu')`)});
await evaluate(`document.querySelector('#mobile-menu a').click()`);
await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
results.push({menuClosed:await evaluate(`!document.querySelector('#mobile-menu')`)});
await evaluate(`document.querySelector('.language-picker select').value='ar';document.querySelector('.language-picker select').dispatchEvent(new Event('change',{bubbles:true}))`);
await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
results.push(await evaluate(`({lang:document.documentElement.lang,dir:document.documentElement.dir,scroll:document.documentElement.scrollWidth,client:innerWidth,heading:document.querySelector('h1').textContent})`));
await evaluate(`document.querySelector('.faq-list summary').click()`);
results.push({faq:await evaluate(`document.querySelector('.faq-list details').open`)});
await evaluate(`document.querySelector('.comparison-image input').focus()`);
await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
results.push({comparisonKeyboard:await evaluate(`document.querySelector('.comparison-image input').value`)});
await evaluate(`document.querySelector('.language-picker select').value='fr';document.querySelector('.language-picker select').dispatchEvent(new Event('change',{bubbles:true}))`);
await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
results.push({emptyFormInvalid:await evaluate(`!document.querySelector('form').checkValidity()`)});
await evaluate(`document.querySelector('[name=fullName]').value='Test Client';document.querySelector('[name=phone]').value='0612345678';document.querySelector('[name=city]').value='Rabat';document.querySelector('[name=address]').value='12 Rue de Test';document.querySelector('form').requestSubmit()`);
await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
results.push({formPrepared:await evaluate(`!!document.querySelector('.form-status')`)});
console.log(JSON.stringify(results,null,2));await fs.writeFile('output/verification.json',JSON.stringify(results,null,2));ws.close();
