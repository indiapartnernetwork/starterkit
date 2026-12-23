// Draws the picture that WhatsApp and other apps show when someone shares the front page. Run: node build-site.cjs, this, then build-site.cjs again   (needs Playwright)
const path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}process.chdir(__dirname);
(async()=>{const b=await pw.chromium.launch();
for(const l of Object.keys(require('./words.cjs').words)){const p=await b.newPage({viewport:{width:1200,height:630}});await p.route(/^http/,r=>r.abort());
 await p.goto('file://'+path.resolve('../docs',l=='en'?'':l,'index.html'));
 await p.evaluate(async()=>{const q=s=>document.querySelector(s),logo=q('.home img').src,h=q('h1').textContent,lead=q('.lead').textContent,points=[...document.querySelectorAll('.helps li')].map(e=>`<li>${e.querySelector('svg').outerHTML}<b>${e.querySelector('b').textContent}</b></li>`).join('');
  document.head.append(...document.querySelectorAll('body style')); // the fonts
  document.body.innerHTML=`<div id="pv"><img src="${logo}"><div class="mid"><h1>${h}</h1><p>${lead}</p><ul>${points}</ul></div></div>`;await document.fonts.ready});
 await p.addStyleTag({content:'#pv{position:fixed;inset:0;display:grid;grid-template-rows:170px 1fr;background:#fff;justify-items:center;align-items:center}#pv img{height:140px}.mid{background:#104782;color:#fff;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.mid h1{font-size:88px;margin:0 0 10px}.mid p{font-size:34px;line-height:1.4;margin:0 0 44px}.mid ul{display:flex;gap:52px}.mid li{display:flex;align-items:center;gap:14px;font-size:32px;color:#f8dc81}.mid b{font-weight:500}.mid svg{width:42px;height:42px;fill:none;stroke:#f8dc81;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'});
 await p.waitForTimeout(300);await p.screenshot({path:l=='en'?'assets/preview.png':`assets/preview-${l}.png`});await p.close()}
await b.close()})()
