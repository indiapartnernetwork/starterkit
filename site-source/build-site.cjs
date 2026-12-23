// Builds the shared parts of the Starter Kit site from whatever kits are in ../docs. Run: node build-site.cjs   (needs only Node)
// A kit is any folder in ../docs with an index.html. Everything here is read from those pages, so there is no list to keep up to date.
//   index.html   the list of kits      sitemap.xml, robots.txt   for search engines      CNAME   the site's address, for GitHub Pages
const fs=require('fs'),path=require('path');process.chdir(__dirname);
const HOST='starterkit.indiapartnernetwork.org',HOME=`https://${HOST}/`,SITE='../docs/';
const b64=f=>fs.readFileSync(f).toString('base64');
const one=(h,re,what,file)=>{const m=h.match(re);if(!m)throw Error(`${file}: no ${what}`);return m[1]};

const kits=fs.readdirSync(SITE).filter(d=>fs.existsSync(SITE+d+'/index.html')).map(d=>{const file=d+'/index.html',h=fs.readFileSync(SITE+file,'utf8');
 const home=one(h,/<link rel="canonical" href="([^"]+)"/,'canonical link',file);
 if(home!=HOME+d+'/')throw Error(`${file} says its address is ${home}, but its folder makes it ${HOME+d+'/'}`);
 return {dir:d,home,desc:one(h,/<meta name="description" content="([^"]+)"/,'description',file),topic:one(h,/<h1>(.*?)<\/h1>/,'heading',file),
  updated:one(h,/"dateModified":"([^"]+)"/,'date',file),
  names:Object.fromEntries([...h.matchAll(/<option value="(\w+)"[^>]*>([^<]+)</g)].map(m=>[m[1],m[2]])),
  links:[...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m=>[m[1],m[2]])}});
if(!kits.length)throw Error('No kits found in '+SITE);

const languages=k=>k.links.filter(([l])=>l!='x-default');
const near=u=>u.replace(HOME,'');
const cards=kits.map(k=>`<li class="card"><h2>${k.topic}</h2><p>${k.desc}</p><div class="row">${languages(k).map(([l,u])=>`<a class="btn" href="${near(u)}" lang="${l}" hreflang="${l}">${k.names[l]}</a>`).join('')}</div></li>`).join('\n');
const fonts=[['Merriweather','merriweather-latin-wght-normal','U+0000-00FF,U+2000-206F'],['Rubik','rubik-latin-wght-normal','U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2212'],['Noto Sans Devanagari','noto-sans-devanagari-devanagari-wght-normal','U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF']]
 .map(([n,f,r])=>`@font-face{font-family:'${n}';font-weight:300 900;font-display:swap;src:url(data:font/woff2;base64,${b64(`assets/fonts/${f}.woff2`)}) format('woff2');unicode-range:${r}}`).join('\n');
const parts={'<!--KITS-->':cards,'/*LOGO*/':b64('assets/logo.png'),'/*FONTS*/':fonts};
let h=fs.readFileSync('home.html','utf8').replaceAll('{{HOME}}',HOME);
for(const k in parts){if(h.split(k).length!=2)throw Error(k+' should appear once in home.html');h=h.replace(k,()=>parts[k])}
fs.writeFileSync(SITE+'index.html',h);
fs.copyFileSync('assets/preview.png',SITE+'preview.png');

const latest=kits.map(k=>k.updated).sort().at(-1);
const entry=(loc,date,links=[])=>` <url>\n  <loc>${loc}</loc>\n  <lastmod>${date}</lastmod>\n${links.map(([l,u])=>`  <xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>\n`).join('')} </url>`;
fs.writeFileSync(SITE+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[entry(HOME,latest),...kits.flatMap(k=>languages(k).map(([,u])=>entry(u,k.updated,k.links)))].join('\n')}
</urlset>
`);
fs.writeFileSync(SITE+'robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${HOME}sitemap.xml\n`);
fs.writeFileSync(SITE+'CNAME',HOST+'\n');
console.log(kits.length+' kit(s): '+kits.map(k=>k.dir).join(', '));
