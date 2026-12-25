// Joins a kit's own parts with the shared template into finished files. Run: node template/build.cjs theory-of-change   (needs only Node)
//   docs/<id>/     the kit's folder on the shared Starter Kit site: one self-contained page per language, plus preview images
//   kits/<id>/starter-kit.html  one file with every language, for the tests and the preview pictures only
const fs=require('fs'),path=require('path');const TEMPLATE=__dirname,ID=process.argv[2];if(!ID||!fs.existsSync(path.join(__dirname,'../kits',ID,'kit.json')))throw Error('Name a kit: '+fs.readdirSync(path.join(__dirname,'../kits')).join(', '));process.chdir(path.join(__dirname,'../kits',ID));
const read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64');
const kit=JSON.parse(read('kit.json')),all=require(path.resolve('content.cjs')),langs=Object.keys(kit.languages);
const inline=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const address=kit.site+kit.id+'/',folder=`../../docs/${kit.id}/`;
const url=l=>address+kit.languages[l];
const preview=l=>address+`preview-${l}.png`;
const home=Object.fromEntries(langs.map(l=>[l,kit.site+kit.languages[l]])); // the page that lists every kit
const isPlaceholder=s=>/^\[/.test(s);

const names=Object.fromEntries(langs.map(l=>[l,all[l].name]));
const times=Object.fromEntries(langs.map(l=>[l,{v:JSON.parse(read(`assets/${l}-v.json`))}]));
const own=f=>path.join(TEMPLATE,f);
const LOGO='data:image/png;base64,'+b64(own('assets/logo.png'));
const LOGOS=Object.fromEntries(langs.flatMap(l=>all[l].help.orgs[1].map(o=>o[0])).map(k=>[k,'data:image/png;base64,'+b64(`assets/org-${k}.png`)]));
const PICS=Object.fromEntries(langs.map(l=>[l,Object.fromEntries(fs.readdirSync('assets').filter(f=>f.startsWith(`summary-${l}-`)).map(f=>[f.slice(9+l.length,-5),'data:image/webp;base64,'+b64('assets/'+f)]))])); // the drawings in the Summary tab
const fonts=[['Merriweather','merriweather-latin-wght-normal','U+0000-00FF,U+2000-206F'],
 ['Rubik','rubik-latin-wght-normal','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'],
 ['Noto Sans Devanagari','noto-sans-devanagari-devanagari-wght-normal','U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF']]
 .map(([n,f,r])=>`@font-face{font-family:'${n}';font-weight:300 900;font-display:swap;src:url(data:font/woff2;base64,${b64(own(`assets/fonts/${f}.woff2`))}) format('woff2');unicode-range:${r}}`).join('\n');

const viewJs=read(own('view.js')),artJs=read('art.js'),template=read(own('page.html'));
const view=new Function(viewJs+'\n'+artJs+'\nreturn view')();

// content.cjs holds one "const xx = {...};" block per language. Each page carries only the blocks it needs.
const source=read('content.cjs').replace(/module\.exports=.*\s*$/,'');
const block=l=>{const i=source.search(new RegExp(`^const ${l} = \\{`,'m'));if(i<0)throw Error('No content for '+l);const rest=source.slice(i+1).search(/^const \w+ = \{/m);return source.slice(i,rest<0?undefined:i+1+rest).trim()};

function head(l,combined){
 const T=all[l],s=T.seo,t=esc(s.title),d=esc(s.desc);
 const org={'@type':'Organization',name:'India Partner Network',url:'https://www.indiapartnernetwork.org/'};
 const data={'@context':'https://schema.org','@type':['Article','LearningResource'],headline:s.title,description:s.desc,url:url(l),mainEntityOfPage:url(l),image:preview(l),
  inLanguage:l,dateModified:kit.updated,author:org,publisher:org,isAccessibleForFree:true,learningResourceType:'Guide',timeRequired:`PT${kit.minutes}M`,
  audience:{'@type':'Audience',audienceType:'NGOs'},about:{'@type':'Thing',name:T.topic,...kit.subject&&{sameAs:kit.subject}},...kit.citations&&{citation:kit.citations}};
 if(T.review.who&&!isPlaceholder(T.review.who))data.editor={'@type':'Person',name:T.review.who};
 return [`<title>${t}</title>`,`<meta name="description" content="${d}">`,`<link rel="canonical" href="${url(l)}">`,
  ...combined?[]:[...langs.map(k=>`<link rel="alternate" hreflang="${k}" href="${url(k)}">`),`<link rel="alternate" hreflang="x-default" href="${url(langs[0])}">`],
  `<meta property="og:type" content="article">`,`<meta property="og:site_name" content="India Partner Network">`,`<meta property="og:title" content="${t}">`,`<meta property="og:description" content="${d}">`,
  `<meta property="og:url" content="${url(l)}">`,`<meta property="og:locale" content="${l}_IN">`,`<meta property="og:image" content="${preview(l)}">`,`<meta property="og:image:width" content="1200">`,`<meta property="og:image:height" content="630">`,`<meta property="og:image:alt" content="${t}">`,
  `<meta name="twitter:card" content="summary_large_image">`,`<script type="application/ld+json">${inline(data)}</script>`].join('\n');
}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}

// main: the language written into the HTML. has: the languages the file carries. pages: where the language menu leads, or null to switch in place.
function make(out,main,has,pages){
 const T=all[main],shared={names,home,updated:kit.updated};
 const settings=[`const KIT=${inline(kit.id)},PAGES=${inline(pages)},LIVE=${kit.live};`];
 if(!pages)settings.push(`const NAMES=${inline(names)},HOME=${inline(home)},UPDATED=${inline(kit.updated)},LOGO=${inline(LOGO)},LOGOS=${inline(LOGOS)},PICS=${inline(PICS)};`);
 const parts={'/*LANG*/':main,'<!--HEAD-->':head(main,!pages),'<!--BODY-->':view(T,{...shared,lang:main,seconds:times[main].v.d,LOGO,LOGOS,PICS:PICS[main],pages,film:pages&&T.video.film?.id&&'data:image/webp;base64,'+b64(`assets/film-${main}.webp`)}),
  '/*TIMES*/':inline(Object.fromEntries(has.map(l=>[l,times[l]]))),'/*CONTENT*/':has.map(block).join('\n')+`\nconst T_ALL={${has.join()}};`,'/*SETTINGS*/':settings.join('\n'),
  '/*VIEW*/':viewJs,'/*ART*/':artJs,'/*FONTS*/':fonts,'<!--ANALYTICS-->':pages?read('../../analytics/loader.html').trim().replace('{{KIT}}',kit.id):'','<!--AUDIO-->':has.filter(l=>!pages||!all[l].video.film?.id).map(l=>`<script type="text/plain" id="m-${l}-v">${b64(`assets/${l}-v.mp3`)}</script>`).join('\n')};
 let h=template;for(const k in parts){if(h.split(k).length!=2)throw Error(k+' should appear once in page.html');h=h.replace(k,()=>parts[k])}
 fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,h);
 console.log(out,(Buffer.byteLength(h)/1e6).toFixed(2)+' MB');
}

fs.rmSync(folder,{recursive:true,force:true});
for(const l of langs){
 const up=kit.languages[l]?'../':'./';
 make(folder+kit.languages[l]+'index.html',l,[l],Object.fromEntries(langs.map(k=>[k,up+kit.languages[k]])));
 if(fs.existsSync(`assets/preview-${l}.png`))fs.copyFileSync(`assets/preview-${l}.png`,folder+`preview-${l}.png`);else console.log(`Missing assets/preview-${l}.png. Run template/make-previews.cjs, then build again.`);
}
make('starter-kit.html',langs[0],langs,null);

// Wording that is the same in every kit. A kit that drifts from it does not build, so an old line cannot slip through.
const shared=JSON.parse(read(own('shared-words.json'))),drift=langs.flatMap(l=>Object.entries(shared[l]||{}).filter(([k,v])=>{const has=k.split('.').reduce((o,p)=>o?.[p],all[l]);return has!==undefined&&inline(has)!=inline(v)}).map(([k,v])=>`${l} ${k} should be ${inline(v)}`));
if(drift.length)throw Error('kits/'+kit.id+'/content.cjs differs from template/shared-words.json:\n- '+drift.join('\n- '));

const todo=[];for(const l of langs){if(all[l].video.film&&!all[l].video.film.id)todo.push(l+': YouTube id of the film');if(isPlaceholder(all[l].review.who))todo.push(l+': reviewer’s name');if(/\['quote','\[/.test(block(l)))todo.push(l+': expert quote');
 if(all[l].apply&&!all[l].apply.url)todo.push(l+': address of the app in the Apply tab')}
if(!kit.live)todo.push('kit.json: set "live" to true for the version you upload');
if(todo.length)console.log('\nNOT READY TO PUBLISH. Still to do:\n- '+todo.join('\n- '));
console.log('\nNow run site-source/build-site.cjs to update the list of kits and the sitemap.');
