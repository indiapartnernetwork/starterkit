// Films the Watch tab as an MP4. Run build.cjs first, then: node template/make-video.cjs theory-of-change en   (needs Playwright and ffmpeg)
const path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}const {chromium}=pw;const fs=require('fs');const TEMPLATE=__dirname,ID=process.argv[2];if(!ID||!fs.existsSync(path.join(__dirname,'../kits',ID,'kit.json')))throw Error('Name a kit: '+fs.readdirSync(path.join(__dirname,'../kits')).join(', '));process.chdir(path.join(__dirname,'../kits',ID));const l=process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+path.resolve('starter-kit.html')+'?lang='+l+'#learn');await p.click('#tab-watch');await p.evaluate(()=>document.fonts.ready);
await p.addStyleTag({content:`body>#app{display:none}#fr{position:fixed;inset:0;background:#fff;z-index:99;text-align:center}#fr svg{width:1520px;height:855px;border-radius:24px;margin:36px auto 0;display:block}#fr p{position:absolute;left:200px;right:200px;top:891px;height:189px;margin:0;display:flex;align-items:center;justify-content:center;font-size:42px;line-height:1.4;font-weight:500;text-wrap:balance}.r{transition:none!important}`});
await p.evaluate(()=>{const d=document.createElement('div');d.id='fr';document.body.append(d)});
const {t,d}=JSON.parse(fs.readFileSync(`assets/${l}-v.json`));const L=require(path.resolve('content.cjs'))[l].video.scenes;
const D=`frames-${l}`;fs.mkdirSync(D,{recursive:true});let n=0,list='';const N=12;
for(const sc of L)for(let j=0;j<sc.length;j++,n++){
 await p.evaluate(([s])=>{const e=document.querySelector('#vseek');e.value=s;e.dispatchEvent(new Event('input'));document.querySelector('#fr').innerHTML=document.querySelector('#scene').innerHTML+'<p></p>';document.querySelector('#fr p').textContent=document.querySelector('#cap').textContent},[t[n][0]+.05]);
 const start=Math.round(t[n][0]*25),end=Math.round((t[n+1]?t[n+1][0]:d+1)*25);
 for(let i=1;i<=N;i++){await p.evaluate(([j,o])=>document.querySelectorAll('#fr .r').forEach(r=>{const k=+r.dataset.k;r.style.opacity=k<j?1:k==j?o:0}),[j,i/N]);
  const f=`${n}-${i}.jpg`;await p.screenshot({path:D+'/'+f,type:'jpeg',quality:94});list+=`file '${f}'\nduration ${(i<N?1:end-start-N+1)/25}\n`;if(i==N)var last=f}}
fs.writeFileSync(D+'/l.txt',list+`file '${last}'\n`);await b.close();
require('child_process').execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',D+'/l.txt','-i',`assets/${l}-v.mp3`,'-r','25','-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-c:a','aac','-b:a','128k','-movflags','+faststart',`video-${l}.mp4`]);fs.rmSync(D,{recursive:true})})()
