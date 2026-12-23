// Opens the front page in every language with everything outside it blocked, at five widths, and clicks through it. Run: node test-site.cjs   (needs Playwright)
// Good result: every line ends with "ok". Screenshots go to shots/.
const fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}process.chdir(__dirname);fs.mkdirSync('shots',{recursive:true});
const DOCS=process.argv[2]||'../docs',langs=Object.keys(require('./words.cjs').words);
const server=require('http').createServer((q,r)=>{let u=q.url.split('?')[0];if(u.endsWith('/'))u+='index.html';fs.readFile(DOCS+path.normalize(u),(e,d)=>{r.writeHead(e?404:200,{'content-type':u.endsWith('.html')?'text/html':u.endsWith('.ico')?'image/x-icon':'application/octet-stream'});r.end(d)})});
(async()=>{await new Promise(f=>server.listen(0,'127.0.0.1',f));const WEB=`http://127.0.0.1:${server.address().port}/`,b=await pw.chromium.launch();
await Promise.all(langs.flatMap(l=>[360,390,768,1000,1366].map(async w=>{const c=await b.newContext({viewport:{width:w,height:w<700?844:800}}),p=await c.newPage(),bad=[],no=(x,m)=>x||bad.push(m);
 p.on('pageerror',e=>bad.push(e.message));p.on('request',r=>{if(/^http/.test(r.url())&&!r.url().startsWith(WEB)&&!r.url().endsWith('/favicon.ico'))bad.push('NET '+r.url())});await c.route(u=>/^http/.test(u.href)&&!u.href.startsWith(WEB),r=>r.abort());
 const at=WEB+(l=='en'?'':l+'/'),wide=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);await p.goto(at);await p.evaluate(()=>document.fonts.ready);
 no(await wide()<=0,'wider than the screen');await p.screenshot({path:`shots/${l}-${w}.png`,fullPage:true});
 no((await p.request.get(WEB+'favicon.ico')).ok(),'no favicon');
 if(w<992){no(!await p.isVisible('.menu'),'menu starts open');await p.click('.burger');no(await p.isVisible('.menu')&&await p.isVisible('.join'),'menu does not open');no(await wide()<=0,'menu too wide');await p.screenshot({path:`shots/${l}-${w}-menu.png`});await p.click('.burger')}else no(await p.isVisible('.menu'),'no menu');
 await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));if(await p.evaluate(()=>scrollY>60)){await p.waitForSelector('.up:visible');await p.screenshot({path:`shots/${l}-${w}-end.png`});await p.click('.up');await p.waitForFunction(()=>scrollY==0)}
 await p.click('.lang summary');no(await p.isVisible('.panel'),'language panel does not open');no(await wide()<=0,'language panel too wide');await p.screenshot({path:`shots/${l}-${w}-lang.png`});
 const other=langs.find(x=>x!=l);await p.click(`.panel a[hreflang="${other}"]`);await p.waitForFunction(o=>document.documentElement.lang==o,other);await p.goto(at);
 for(const u of await p.$$eval('.card a',a=>a.map(x=>x.href)))no((await p.request.get(u)).ok(),'dead link '+u);
 const goes=await p.$eval('.card .btn',a=>a.href);await p.locator('.card .pic').first().scrollIntoViewIfNeeded();const box=await p.locator('.card .pic').first().boundingBox();await Promise.all([p.waitForNavigation(),p.mouse.click(box.x+20,box.y+20)]);await p.waitForLoadState();no(p.url().split('#')[0]==goes,'card does not open its kit');
 console.log(l,w,bad.length?bad.join('; '):'ok');await c.close()})));
await b.close();server.close()})()
