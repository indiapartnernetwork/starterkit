// Checks what the live site would send to Amplitude, without sending it. Run: node analytics/test.cjs   (needs Playwright)
// The browser believes it is on the live site, but gets the pages from docs/, and every event is caught here. Good result: every line says "ok".
const fs=require('fs'),path=require('path');let pw;try{pw=require('playwright')}catch(e){pw=require('/opt/node22/lib/node_modules/playwright')}process.chdir(path.join(__dirname,'..'));
const LIVE='https://starterkit.indiapartnernetwork.org/',kits=fs.readdirSync('kits').filter(k=>fs.existsSync(`docs/${k}/index.html`));
const type=f=>({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'})[path.extname(f)]||'application/octet-stream';
let failed=0;const report=(name,bad)=>{failed+=bad.length;console.log(name+': '+(bad.length?bad.join('; '):'ok'))};
(async()=>{const b=await pw.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const open=async({blocked,host=LIVE,width=1200}={})=>{const c=await b.newContext({viewport:{width,height:800}}),sent=[],other=[],bad=[];
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(!/^http/.test(u.protocol))return r.continue();
  if(u.origin+'/'==host){let f='docs'+u.pathname+(u.pathname.endsWith('/')?'index.html':'');if(blocked=='file'&&u.pathname=='/analytics.js')return r.abort();return fs.existsSync(f)?r.fulfill({contentType:type(f),body:fs.readFileSync(f)}):r.fulfill({status:404,body:''})}
  if(u.host=='api2.amplitude.com'){if(blocked)return r.abort();let raw=r.request().postDataBuffer();if(raw[0]==31&&raw[1]==139)raw=require('zlib').gunzipSync(raw);const d=JSON.parse(raw);sent.push(...d.events);return r.fulfill({json:{code:200}})}
  other.push(u.href);return r.fulfill({contentType:'text/html',body:'elsewhere'})});
 const p=await c.newPage();p.on('pageerror',e=>bad.push(e.message));return{c,p,sent,other,bad}};
const settle=async(p,sent)=>{for(let n=-1,i=0;i<20&&(n!=sent.length||!n);i++){n=sent.length;await p.waitForTimeout(1300)}};
const TYPED='Zzqxv wplkj';
const walk=async(p,T)=>{ // everything a visitor can do that is counted
 await p.click('a[href="#learn"].btn');await p.click('#tab-watch');if(await p.$('#vbig')){await p.click('#vbig');await p.waitForTimeout(400)}if(await p.$('#vplay')){await p.click('#vplay');await p.click('#vplay');await p.waitForTimeout(200);await p.click('#vplay')}
 await p.click('nav a[href="#assess"]');for(const q of T.assess.q){await p.click(`[data-o="${q[2]}"]`);await p.click('#nq')}
 if(T.apply){await p.click('nav a[href="#apply"]');if(await p.$('a#tool'))await p.click('a#tool')}
 await p.click('nav a[href="#help"]');if(T.help.people)await p.click('.cards a');await p.click('#tab-orgs');await p.click('.orgs a');await p.click('#pane-orgs .directory');
 if(T.help.ask){await p.click('#tab-ask');await p.fill('#ask input',TYPED);await p.press('#ask input','Enter');await p.click(`#ask [data-go="${T.help.people?'people':'orgs'}"]`)}};
await Promise.all(kits.flatMap(k=>{const all=require(path.resolve('kits',k,'content.cjs')),kit=require(path.resolve('kits',k,'kit.json'));return Object.entries(kit.languages).map(async([l,dir])=>{
 const {c,p,sent,other,bad}=await open(),T=all[l],no=(x,m)=>x||bad.push(m);await p.goto(LIVE+k+'/'+dir);await walk(p,T);await settle(p,sent);
 const ours=sent.filter(e=>/^Starter Kit|IPN Page/.test(e.event_type)),got=ours.map(e=>e.event_type.replace('Starter Kit ','')+[' '+(e.event_properties.section||e.event_properties.format||e.event_properties.link_type||e.event_properties.help_tab||'')].join('').trimEnd());
 const want=['[Amplitude] IPN Page Viewed','Section Opened learn','Format Opened watch',...T.video.film&&!T.video.film.id&&!T.video.scenes?[]:['Video Played'],'Section Opened assess','Quiz Finished',...T.apply?['Section Opened apply',...T.apply.url?['App Opened']:[]]:[],'Section Opened help',...T.help.people?['Directory Opened consultant','Help Tab Opened organisations']:[],'Directory Opened organisation','Directory Opened directory_button',...T.help.ask?['Help Tab Opened ask','Question Asked','Help Tab Opened '+(T.help.people?'people':'organisations')]:[]];
 no(ours.find(e=>e.event_properties.section=='help')?.event_properties.help_tab==(T.help.people?'people':'organisations'),'Get Help did not say which tab');no(!/zzqxv|wplkj/i.test(JSON.stringify(sent)),'typed question was sent');
 no(JSON.stringify(got)==JSON.stringify(want),'sent '+got.join(', '));
 no(ours.every(e=>e.event_properties.kit==k&&e.event_properties.language==l),'wrong kit or language');
 no(sent.filter(e=>e.event_type=='[Amplitude] Page Viewed').length==1,'page views: '+sent.filter(e=>e.event_type=='[Amplitude] Page Viewed').length);
 no(sent.some(e=>e.event_type=='session_start'),'no session');const said=JSON.stringify(sent);no(!T.assess.q.some(q=>[q[0],...q[1]].some(s=>!T.seo.title.includes(s)&&said.includes(JSON.stringify(s).slice(1,-1)))),'quiz text was sent');
 no(!sent.some(e=>/score|answer/i.test(JSON.stringify(e.event_properties))),'quiz result was sent');
 const jar=(await c.cookies()).filter(x=>x.name.startsWith('AMP_'));no(jar.length&&jar.every(x=>x.domain=='.indiapartnernetwork.org'),'cookies are not shared with IPN: '+jar.map(x=>x.name+x.domain));
 no(other.every(u=>/^https:\/\/([\w.-]+\.)?(indiapartnernetwork\.org|github\.io|lovable\.app|projecttech4dev\.org|linkedin\.com|youtube-nocookie\.com)\//.test(u)),'also asked for '+other);report(`${k} ${l}`,bad);await c.close()})}));
for(const l of ['','hi/']){const {c,p,sent,bad}=await open();await p.goto(LIVE+l);await settle(p,sent);const v=sent.find(e=>/IPN Page/.test(e.event_type));if(v?.event_properties.page_type!='starter_kit_list')bad.push('no page view');report('front page '+(l||'en'),bad);await c.close()}
// Blocked, offline, saved or on another address, the kit must behave the same and send nothing.
const T=require(path.resolve('kits',kits[0],'content.cjs')).en;
for(const [name,o] of [['file blocked',{blocked:'file'}],['Amplitude blocked',{blocked:'all'}],['other address',{host:'https://example.org/'}]]){const {c,p,sent,other,bad}=await open(o);await p.goto((o.host||LIVE)+kits[0]+'/');await walk(p,T);await p.waitForTimeout(1500);if(!await p.isVisible('#p-help'))bad.push('page did not work');if(sent.length)bad.push('sent events');report(name,bad);await c.close()}
{const {c,p,sent,other,bad}=await open();await p.goto('file://'+path.resolve(`docs/${kits[0]}/index.html`));await p.click('a[href="#learn"].btn');await p.waitForTimeout(1000);if(sent.length||other.length)bad.push('a saved copy used the network');report('saved copy',bad);await c.close()}
for(const k of kits){const f=`kits/${k}/starter-kit.html`;if(fs.existsSync(f))report('offline file '+k,/amplitude|analytics\.js/i.test(fs.readFileSync(f,'utf8'))?['has tracking code']:[])}
await b.close();process.exit(failed?1:0)})();
