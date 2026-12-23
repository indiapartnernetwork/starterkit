// Builds the shared parts of the Starter Kit site from whatever kits are in ../docs. Run: node build-site.cjs   (needs only Node)
// A kit is any folder in ../docs with an index.html that has a canonical link to a kit. Its card is read from its pages, so there is no list to keep up to date.
// The one thing to add for a new kit is its icon: icons/<folder name>.svg
//   index.html, hi/index.html   the front page, one per language in words.cjs      favicon.ico   the tab icon, which the kits use too
//   analytics.js   counts use on the live site: see ../analytics
//   sitemap.xml, robots.txt   for search engines      CNAME   the site's address, for GitHub Pages
const fs=require('fs'),path=require('path');process.chdir(__dirname);
const {IPN,links:LINKS,words:WORDS}=require('./words.cjs'),SVG=require('./footer-icons.json');
const HOST='starterkit.indiapartnernetwork.org',HOME=`https://${HOST}/`,SITE='../docs/';
const b64=f=>fs.readFileSync(f).toString('base64');
const one=(h,re,what,file)=>{const m=h.match(re);if(!m)throw Error(`${file}: no ${what}`);return m[1]};
const folder=l=>l=='en'?'':l+'/',preview=l=>l=='en'?'preview.png':`preview-${l}.png`;

const kits=fs.readdirSync(SITE).filter(d=>!WORDS[d]&&fs.existsSync(SITE+d+'/index.html')).map(d=>{const file=d+'/index.html',h=fs.readFileSync(SITE+file,'utf8');
 const home=one(h,/<link rel="canonical" href="([^"]+)"/,'canonical link',file);
 if(home!=HOME+d+'/')throw Error(`${file} says its address is ${home}, but its folder makes it ${HOME+d+'/'}`);
 const links=[...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m=>[m[1],m[2]]),names=Object.fromEntries([...h.matchAll(/<option value="(\w+)"[^>]*>([^<]+)</g)].map(m=>[m[1],m[2]]));
 if(!fs.existsSync(`icons/${d}.svg`))throw Error(`Draw an icon for this kit and save it as site-source/icons/${d}.svg`);
 // The card shows the kit's heading and the first sentence under it, in each of its languages.
 const pages=links.filter(([l])=>l!='x-default').map(([lang,url])=>{const f=url.replace(HOME,'')+'index.html',t=fs.readFileSync(SITE+f,'utf8');
  return {lang,url,name:names[lang],topic:one(t,/<h1>(.*?)<\/h1>/,'heading',f),says:one(t,/<h1>.*?<\/h1><p>(.*?[.।?!])(?:\s|<)/,'sentence under the heading',f)}});
 return {dir:d,links,pages,icon:fs.readFileSync(`icons/${d}.svg`,'utf8').trim(),updated:one(h,/"dateModified":"([^"]+)"/,'date',file)}});
if(!kits.length)throw Error('No kits found in '+SITE);
const latest=kits.map(k=>k.updated).sort().at(-1);

const langs=Object.keys(WORDS),alternates=[...langs.map(l=>[l,HOME+folder(l)]),['x-default',HOME]];
const ext='target="_blank" rel="noopener"';
const line=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const globe=line('<circle cx="12" cy="12" r="9"/><path d="M3 12H21M12 3C7 8 7 16 12 21C17 16 17 8 12 3"/>');
// One small icon for each line of "helps" in words.cjs, in the same order: learn, check, apply, get help.
const helpIcons=['<path d="M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6V20"/>','<circle cx="12" cy="12" r="9"/><path d="M8 12.500L11 15.500L16.500 9.500"/>','<path d="M4 20L5 15.500L16 4.500L19.500 8L8.500 19ZM13.500 7L17 10.500"/>','<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20Q2.500 14 9 14T15.500 20M15.500 4.700A3.500 3.500 0 0 1 15.500 11.300M18 14.500Q21.500 15.800 21.500 20"/>'].map(line);
const png=f=>`data:image/png;base64,${b64(`assets/${f}.png`)}`;

function header(T,lang,near){
 return `<div class="bar"><a class="home" href="${IPN}"><img src="${png('header-logo')}" width="110" height="49" alt="India Partner Network"></a>
<nav class="menu" id="menu" aria-label="India Partner Network">${T.nav.map((t,i)=>`<a href="${LINKS.nav[i]}">${t}${i==T.nav.length-1?`<span class="new">${T.fresh}</span>`:''}</a>`).join('')}</nav>
<details class="lang"><summary><span aria-hidden="true">🌐</span>${T.name}</summary><div class="panel"><b>${T.language}</b><div>${langs.map(l=>`<a href="${near(HOME+folder(l))}" lang="${l}" hreflang="${l}"${l==lang?' aria-current="page"':''}>${WORDS[l].name}<small lang="en">${WORDS[l].english}</small></a>`).join('')}</div></div></details>
<div class="join"><a href="${IPN}login">${T.login}</a><a href="${IPN}registration">${T.signup}</a></div>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="${T.menu}"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M4 7h22M4 15h22M4 23h22"/></svg><svg class="shut" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3L21 21M21 3L3 21"/></svg></button></div>`}

function footer(T){
 const mail='mailto:info@indiapartnernetwork.org',social=[['Facebook','facebook','https://www.facebook.com/IndiaPartnerNetwork/'],['LinkedIn','linkedin','https://www.linkedin.com/company/india-partner-network'],['Instagram','instagram','https://www.instagram.com/indiapartnernetwork/'],['X','x','https://twitter.com/IndiaPartnerNet'],['Email','mail',mail]];
 return `<button class="up" type="button" hidden>${SVG.up}<span>${T.up}</span></button>
<div class="grid"><a class="brand" href="${IPN}"><img src="${png('footer-logo')}" width="150" height="67" alt="India Partner Network, a Sattva initiative"></a>
<div class="about">${T.about.map(p=>`<p>${p}</p>`).join('')}</div>
${T.foot.map((c,i)=>`<ul class="l${i+1}">${c.map((t,j)=>`<li><a href="${LINKS.foot[i][j]}"${LINKS.foot[i][j].startsWith(IPN)&&i<2?'':' '+ext}>${t}</a></li>`).join('')}</ul>`).join('\n')}
<div class="contact"><a class="mail" href="${mail}">${SVG.at}info@indiapartnernetwork.org</a><ul class="social">${social.map(([n,k,u])=>`<li><a href="${u}" aria-label="${n}"${u==mail?'':' '+ext}>${SVG[k]}</a></li>`).join('')}</ul></div></div>
<div class="copy">©️ India Partner Network ${latest.slice(0,4)}</div>`}

// A kit that is not in this page's language yet still gets a card, in the kit's first language.
function card(k,T,lang,near){
 const p=k.pages.find(p=>p.lang==lang)||k.pages[0],l=p.lang==lang?'':` lang="${p.lang}"`;
 return `<li class="card"><div class="pic">${k.icon}</div><div class="text"><h2${l}>${p.topic}</h2><p${l}>${p.says}</p><ul class="facts"><li>${globe}${k.pages.map(q=>q==p?`<span lang="${q.lang}">${q.name}</span>`:`<a href="${near(q.url)}" lang="${q.lang}" hreflang="${q.lang}">${q.name}</a>`).join(' ')}</li></ul><a class="btn" href="${near(p.url)}" aria-label="${T.open}: ${p.topic}">${T.open}</a></div></li>`}

const fonts=[['Merriweather','merriweather-latin-wght-normal','U+0000-00FF,U+2000-206F'],['Rubik','rubik-latin-wght-normal','U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212'],['Noto Sans Devanagari','noto-sans-devanagari-devanagari-wght-normal','U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF']]
 .map(([n,f,r])=>`@font-face{font-family:'${n}';font-weight:300 900;font-display:swap;src:url(data:font/woff2;base64,${b64(`assets/fonts/${f}.woff2`)}) format('woff2');unicode-range:${r}}`).join('\n');
for(const lang of langs){const T=WORDS[lang],url=HOME+folder(lang);
 // Links within the site are relative, so the page also works on a test server.
 const near=u=>(lang=='en'?'':'../')+u.replace(HOME,'')||'./';
 const parts={'<!--ALTERNATES-->':alternates.map(([l,u])=>`<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n'),'<!--HEADER-->':header(T,lang,near),'<!--HELPS-->':T.helps.map((t,i)=>`<li>${helpIcons[i]}<span>${t}</span></li>`).join(''),'<!--KITS-->':kits.map(k=>card(k,T,lang,near)).join('\n'),'<!--FOOTER-->':footer(T),'/*FONTS*/':fonts,'<!--ANALYTICS-->':fs.readFileSync('../analytics/loader.html','utf8').trim().replace('{{KIT}}','')};
 let h=fs.readFileSync('home.html','utf8').replace(/\{\{(\w+)\}\}/g,(_,k)=>{const v={HOME,URL:url,LANG:lang,PREVIEW:preview(lang)}[k]||T[k.toLowerCase()];if(!v)throw Error(`words.cjs has no "${k.toLowerCase()}" in ${lang}`);return v});
 for(const k in parts){if(h.split(k).length!=2)throw Error(k+' should appear once in home.html');h=h.replace(k,()=>parts[k])}
 fs.mkdirSync(SITE+folder(lang),{recursive:true});fs.writeFileSync(SITE+folder(lang)+'index.html',h)}
// Amplitude's code and what we send it, in one file that every page on the live site shares.
fs.writeFileSync(SITE+'analytics.js',fs.readdirSync('../analytics').filter(f=>/^amplitude-.*\.min\.js$/.test(f)).concat('analytics.js').map(f=>`/* ${f} */\n`+fs.readFileSync('../analytics/'+f,'utf8').trim()).join('\n;\n')+'\n');
for(const f of [...langs.map(preview),'favicon.ico'])fs.copyFileSync('assets/'+f,SITE+f);

const entry=(loc,date,links=[])=>` <url>\n  <loc>${loc}</loc>\n  <lastmod>${date}</lastmod>\n${links.map(([l,u])=>`  <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>\n`).join('')} </url>`;
fs.writeFileSync(SITE+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...langs.map(l=>entry(HOME+folder(l),latest,alternates)),...kits.flatMap(k=>k.pages.map(p=>entry(p.url,k.updated,k.links)))].join('\n')}
</urlset>
`);
fs.writeFileSync(SITE+'robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${HOME}sitemap.xml\n`);
fs.writeFileSync(SITE+'CNAME',HOST+'\n');
console.log(kits.length+' kit(s): '+kits.map(k=>k.dir).join(', '));
