// Draws the picture that WhatsApp and other apps show when someone shares the link. Run after build.cjs, then build again: node template/make-previews.cjs theory-of-change   (needs Playwright)
const fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}const TEMPLATE=__dirname,ID=process.argv[2];if(!ID||!fs.existsSync(path.join(__dirname,'../kits',ID,'kit.json')))throw Error('Name a kit: '+fs.readdirSync(path.join(__dirname,'../kits')).join(', '));process.chdir(path.join(__dirname,'../kits',ID));
(async()=>{const b=await pw.chromium.launch(),kit=JSON.parse(fs.readFileSync('kit.json'));
for(const l of Object.keys(kit.languages)){const p=await b.newPage({viewport:{width:1200,height:630}});
 await p.goto('file://'+path.resolve('starter-kit.html')+'?lang='+l);
 await p.evaluate(async l=>{const q=s=>document.querySelector(s),logo=q('header img').src,kit=q('.kit a').textContent,h=q('h1').textContent,art=[...document.querySelectorAll('.chain svg')].map(s=>s.outerHTML).join('');
  q('#app').innerHTML=`<div id="pv"><div class="top"><img src="${logo}"><b>${kit}</b></div><div class="mid"><h1>${h}</h1></div><div class="art">${art}</div></div>`;await document.fonts.ready},l);
 await p.addStyleTag({content:`#pv{position:fixed;inset:0;display:grid;grid-template-rows:140px 1fr 210px;background:#f5f7f3}.top{background:#fff;display:flex;align-items:center;justify-content:center;gap:32px}.top img{height:84px}.top b{color:#0d487f;font-size:42px;font-weight:500;border-left:2px solid #d7d7d7;padding-left:32px}.mid{background:#104782;display:grid;place-items:center;text-align:center}.mid h1{color:#fff;font-size:84px;line-height:1.3}.art{display:flex;justify-content:center;align-items:center;gap:64px}.art svg{width:200px;height:auto}`});
 await p.waitForTimeout(300);await p.screenshot({path:`assets/preview-${l}.png`});await p.close()}
await b.close()})()
