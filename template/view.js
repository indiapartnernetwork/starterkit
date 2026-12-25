// The page's HTML, for one language. The build writes it into each file; the combined file also uses it to switch language.
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const ico=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${{globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12H21M12 3C7 8 7 16 12 21C17 16 17 8 12 3"/>',read:'<path d="M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6V20"/>',watch:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9L15 12L10 15Z"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20C2.5 16 5.5 14 9 14C12.5 14 15.5 16 15.5 20M16 4.8A3.5 3.5 0 0 1 16 11.2M18 14.6C20.2 15.4 21.5 17.3 21.5 20"/>',orgs:'<path d="M4 21V4H14V21M14 9H20V21M2 21H22M8 8H10M8 12H10M8 16H10M17 13V13.01M17 17V17.01"/>',ask:'<path d="M4 4H20V16H12L7 20V16H4Z"/><path d="M9.8 8.2C10 6.2 14 6.3 14 8.4C14 9.8 12 9.8 12 11.2M12 13.3V13.31"/>',unfold:'<path d="M7 9L12 4L17 9M7 15L12 20L17 15"/>',fold:'<path d="M7 4L12 9L17 4M7 20L12 15L17 20"/>',summary:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9H9M12 9H17M7 15H9M12 15H17"/>',save:'<path d="M12 4V15M7 10.5L12 15.5L17 10.5M4 20H20"/>',more:'<path d="M10 14L20 4M14 4H20V10M18 14V20H4V6H10"/>'}[k]}</svg>`;
const mins=s=>Math.max(1,Math.round(s/60));
const ext='target="_blank" rel="noopener"';
// A kit with no "apply" (or any other part) in its content simply has no such tab.
const partsOf=T=>['overview','learn','assess','apply','help'].filter(k=>k=='overview'||T[k]);
// The button above the article that opens or closes every section. It says what a click will do next.
const foldLabel=(T,open)=>ico(open?'fold':'unfold')+T.learn.fold[+open];
// The question box in Get Help. Every answer is in the HTML, so the box needs no internet and works as a plain list without scripts. A language with no "ask" in its content has no box.
function askBox(T){
 const A=T.help.ask,more=r=>r=='apply'?T.apply?`<p>${A.try.replace('{app}',`<a href="#apply">${T.apply.name}</a>`)}</p>`:'':r?`<p><a href="#learn" data-ref="${r}">${A.more}${T.article.find(a=>a[0]==r)[1]}</a></p>`:'';
 return `<div class="card ask" id="ask"><p class="small">${A.p}</p><form><input type="text" aria-label="${A.label}" placeholder="${A.hint}" maxlength="200" autocomplete="off" enterkeyhint="search"><button class="btn">${A.go}</button></form>
<p class="said" role="status"></p><div class="hit" tabindex="-1"></div><p class="lbl">${A.every}</p><div class="qs">${A.q.map(([id,q,a,r])=>`<details data-q="${id}" name="ask"><summary>${q}</summary><p>${a}</p>${r.split(' ').map(more).join('')}</details>`).join('')}</div><button class="all" type="button"></button></div>`;
}
// The Summary tab in Learn: the topic in one picture, made of drawings and real text. It runs down the page on phones and across it on computers. "Save as picture" in page.html draws the same parts, so the two shapes are kept here.
const ARROW='M3 12H40M30 3L41 12L30 21',THREAD='M0 67C70 92 150 104 215 82C290 66 340 88 420 90C520 94 600 92 676 73';
function summary(T,pics){
 const s=T.learn.summary,after=s.after||'outputs',pic=(k,w,h)=>`<img class="s-${k}" src="${pics[k]}" width="${w}" height="${h}" alt="">`,arrow=`<svg class="to" viewBox="0 0 44 24" aria-hidden="true"><path d="${ARROW}"/></svg>`;
 return `<div class="card sum" id="sum"><div class="sum-h${T.topic.length>18?' long':''}">${pic('left',82,110)}<div><h3>${T.topic}</h3><svg viewBox="0 0 676 110" preserveAspectRatio="none" aria-hidden="true"><path d="${THREAD}"/></svg></div>${pic('right',105,110)}</div><p class="sum-q">${s.q}</p>
<ol>${s.steps.map(([k,t],i)=>`<li class="step-${k}${k==after?' wide':''}">${pic(k,324,214)}<div class="say"><h4>${T.kinds[k]}</h4><p>${t}</p></div>${i<s.steps.length-1?arrow:''}${k==after?`<div class="test">${pic('lens',110,88)}<b>${s.test[0]}</b><p>${s.test[1]}</p></div>`:''}</li>`).join('')}</ol><p class="end">${s.end}</p></div><button class="btn q" id="save" type="button">${ico('save')}${s.save}</button>`;
}
// The tabs in Get Help, in order. People and the question box are there only where the content has them.
const helpTabs=T=>[...T.help.people?[['people',T.help.people[0]]]:[],['orgs',T.help.orgs[0]],...T.help.ask?[['ask',T.help.ask.h]]:[]];
function view(T,o){
 const parts=partsOf(T),film=o.film&&T.video.film,tabs=helpTabs(T);
 const fill=s=>s.replace('{v}',mins(film?film.seconds:o.seconds)).replace('{n}',T.help.more.length);
 const next=k=>{const n=parts[parts.indexOf(k)+1];return n?`<p class="next"><a href="#${n}">${T.nextTab}${T.parts[n]} →</a></p>`:''};
 const hint=(i,d)=>`<span class="hint h${i}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${T.hint[i].replace('{n}',parts.length)}</span>`;
 const band=x=>`<div class="band"><div class="w"><p class="eye">${T.topic}</p><h2>${x.h}</h2><p>${x.p}</p></div></div>`;
 const directory=url=>`<a class="btn directory" href="${esc(url)}" ${ext}>${T.help.orgs[2]}</a>`; // people[2] and orgs[3] hold the link for each tab
 return `<a class="skip" href="#main">${T.skip}</a>
<header><div class="w"><a href="https://www.indiapartnernetwork.org/" ${ext}><img src="${o.LOGO}" width="125" height="48" alt="India Partner Network"></a><div class="kit"><a href="${o.home[o.lang]}" ${o.pages?'':ext}>${T.kit}</a><span class="what"><button type="button" aria-label="${T.about[0]}" aria-describedby="about"><span>?</span></button><span class="tip" id="about" role="tooltip">${T.about[1]}</span></span></div><label class="lang">${ico('globe')}<select id="lang" aria-label="${T.langLabel}">${Object.keys(o.names).map(k=>`<option value="${k}" lang="${k}" ${k==o.lang?'selected':''}>${o.names[k]}</option>`).join('')}</select></label>${o.pages?`<noscript>${Object.keys(o.names).filter(k=>k!=o.lang).map(k=>`<a href="${o.pages[k]}" lang="${k}" hreflang="${k}">${o.names[k]}</a>`).join(' ')}</noscript>`:''}</div><div class="w">${hint(1,'M12 4V20M6 14L12 20L18 14')}</div></header>
<nav aria-label="${T.title}"><div class="w">${parts.map(k=>`<a href="#${k}">${T.parts[k]}</a>`).join('')}${hint(0,'M20 12H4M10 6L4 12L10 18')}</div></nav>
<main id="main" tabindex="-1">
<section id="p-overview"><div class="band hero"><div class="w"><h1>${T.topic}</h1><p>${T.lede}</p><a class="btn on" href="#learn">${T.start}</a></div></div><div class="w body"><ol class="chain">${T.hero.map(([k,s],i)=>`<li>${svg(120,92,heroArt[i])}<div><b>${T.kinds[k]}</b><span>${s}</span></div></li>`).join('')}</ol><p class="small">${T.ex.note}</p></div></section>

<section id="p-learn">${band(T.learn)}<div class="w body">
<div class="tabs" role="tablist">${Object.keys(T.learn.tabs).map(k=>`<button role="tab" id="tab-${k}" aria-controls="pane-${k}" data-tab="${k}">${ico(k)}<b>${T.learn.tabs[k][0]}</b><span>${fill(T.learn.tabs[k][1])}</span></button>`).join('')}</div>
<div id="pane-read" role="tabpanel" aria-labelledby="tab-read"><div class="foldbar"><button class="fold" id="fold" type="button" aria-expanded="false">${foldLabel(T,false)}</button></div><article>${T.article.map(([id,h,b])=>`<details id="a-${id}"><summary><h3>${h}</h3></summary>`+b.map(([k,v,by])=>k=='p'?`<p>${v}</p>`:k=='quote'?`<blockquote><p>${v}</p><cite class="small">${by}</cite></blockquote>`:k=='table'?`<table><thead><tr>${v[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${v.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:`<${k}>${v.map(([a,c])=>`<li><b>${a}</b> ${c}</li>`).join('')}</${k}>`).join('')+'</details>').join('')}</article><p class="small src"><b>${T.sources[0]}.</b> ${T.sources[1]}</p><p class="small src">${T.review.who?`${T.review.by} ${T.review.who} · `:''}${T.review.updated} <time datetime="${o.updated}">${new Date(o.updated).toLocaleDateString(o.lang+'-IN',{month:'long',year:'numeric',timeZone:'UTC'})}</time></p></div>
<div id="pane-watch" role="tabpanel" aria-labelledby="tab-watch">${film?`<div class="stage"><img src="${o.film}" width="1280" height="720" alt=""><a class="big" id="vbig" href="https://www.youtube.com/watch?v=${film.id}" ${ext} aria-label="${T.video.play}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 1L18 10L3 19Z" fill="${C.ink}"/></svg></a></div><p class="cap words">${film.words}</p>`:`<div class="stage"><div id="scene"></div><button class="big" id="vbig" aria-label="${T.video.play}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 1L18 10L3 19Z" fill="${C.ink}"/></svg></button></div><p class="cap" id="cap">${T.video.scenes.flat().join(' ')}</p><div class="bar"><button class="btn" id="vplay">${T.video.btn[0]}</button><input type="range" id="vseek" min="0" max="${o.seconds}" step="0.1" value="0" aria-label="${T.video.seek}"><span id="vtime"></span></div>`}</div>
${T.learn.summary?`<div id="pane-summary" role="tabpanel" aria-labelledby="tab-summary">${summary(T,o.PICS)}</div>`:''}
<div id="pane-more" role="tabpanel" aria-labelledby="tab-more"><ul class="more">${T.help.more.map(m=>`<li><span>${T.help.types[m[0]]}</span><a href="${m[4]}" ${ext}>${m[1]}</a><span>${m[2]} · ${m[3]}</span></li>`).join('')}</ul></div>
${next('learn')}</div></section>

<section id="p-assess">${band(T.assess)}<div class="w body"><div id="quiz"><noscript><p class="nojs">${T.needsScript}</p></noscript><ol>${T.assess.q.map(([q,opts,c,why])=>`<li><p><b>${q}</b></p><ul>${opts.map(x=>`<li>${x}</li>`).join('')}</ul><p>${T.assess.right} <b>${opts[c]}.</b> ${why}</p></li>`).join('')}</ol></div>${next('assess')}</div></section>

${T.apply?`<section id="p-apply">${band(T.apply)}<div class="w body">
<div class="card tool"><div><h3>${T.apply.name}</h3><p class="small">${T.apply.by}</p><p>${T.apply.d}</p>${T.apply.factsH?`<p class="fh">${T.apply.factsH}</p>`:''}<ul>${T.apply.facts.map(f=>`<li>${f}</li>`).join('')}</ul>${T.apply.url?`<a class="btn" id="tool" href="${T.apply.url}" ${ext}>${T.apply.open}</a>${T.apply.login?`<p class="small">${T.apply.login}</p>`:''}`:`<span class="btn off" id="tool">${T.apply.open}</span><p class="small">${T.apply.soon}</p>`}</div><div class="shot">${svg(640,360,videoArt[3]({...T.kinds},T.video.art))}</div></div>${next('apply')}</div></section>`:''}

<section id="p-help">${band(T.help)}<div class="w body">
<div class="tabs ${tabs.length>2?'three':'two'}" role="tablist">${tabs.map(([k,h])=>`<button role="tab" id="tab-${k}" aria-controls="pane-${k}" data-help="${k}">${ico(k)}<b>${h}</b></button>`).join('')}</div>
${T.help.people?`<div id="pane-people" role="tabpanel" aria-labelledby="tab-people"><h3 class="grp">${T.help.people[0]}</h3><div class="cards">${T.help.people[1].map(p=>`<div class="card"><h4>${p[0]}</h4><p class="role">${p[1]}</p><p>${p[2]}</p><a class="btn q" href="${esc(p[3])}" ${ext}>${p[4]}</a></div>`).join('')}</div>${directory(T.help.people[2]||T.help.orgs[3])}</div>`:''}
<div id="pane-orgs" role="tabpanel" aria-labelledby="tab-orgs"><h3 class="grp">${T.help.orgs[0]}</h3><div class="orgs">${T.help.orgs[1].map(([k,n,d])=>`<a class="card" href="https://www.indiapartnernetwork.org/wp/directory/?hp_listing=${k}" ${ext}><span class="logo"><img src="${o.LOGOS[k]}" alt=""></span><b>${n}</b><span>${d}</span></a>`).join('')}</div>${directory(T.help.orgs[3])}</div>
${T.help.ask?`<div id="pane-ask" role="tabpanel" aria-labelledby="tab-ask"><h3 class="grp">${T.help.ask.h}</h3>${askBox(T)}</div>`:''}</div></section>
</main>`;
}
