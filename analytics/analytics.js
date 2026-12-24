// What the live Starter Kit site tells IPN's Amplitude project. build-site.cjs joins this to Amplitude's own code and saves both as docs/analytics.js.
// The settings match www.indiapartnernetwork.org, so one visitor is recognised on both sites. Never send quiz answers, scores or what people type in the question box, and do not add Session Replay, which would record them.
(()=>{
const kit=document.currentScript.dataset.kit,about={...kit&&{kit},language:document.documentElement.lang};
const send=(name,more)=>amplitude.track(name,{...about,...more});
amplitude.init('1edc546ff718a2da05d95782eef984f5',{ // this key is public: it can add events but not read them
 autocapture:{sessions:true,attribution:true,pageViews:{trackHistoryChanges:'pathOnly'},formInteractions:false,fileDownloads:false,elementInteractions:false,frustrationInteractions:false,networkTracking:false,webVitals:false,pageUrlEnrichment:false},
 trackingOptions:{platform:true,language:true,ipAddress:true},cookieOptions:{secure:false,sameSite:'Lax',expiration:365},fetchRemoteConfig:false,enableDiagnostics:false});

// IPN's site sends this event for each of its pages, with a page_type, so the kits appear in the same reports.
send('[Amplitude] IPN Page Viewed',{page_type:kit?'starter_kit':'starter_kit_list','[Amplitude] Page Title':document.title,'[Amplitude] Page Path':location.pathname,'[Amplitude] Page Location':location.href,'[Amplitude] Page URL':location.origin+location.pathname,'[Amplitude] Page Domain':location.hostname,...document.referrer&&{referrer:document.referrer,referring_domain:new URL(document.referrer).hostname}});

// page.html reports what people do with tell(). Send what came before this file arrived, then the rest as it happens.
const early=window.kitEvents;window.kitEvents={push:([name,more])=>send(name,more)};early.forEach(window.kitEvents.push);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;
 if(a.id=='tool')send('Starter Kit App Opened',{app_url:a.href});
 else if(a.closest('#p-help')&&!a.closest('#ask'))send('Starter Kit Directory Opened',{link_type:a.matches('.directory')?'directory_button':a.closest('.orgs')?'organisation':'consultant'})});
addEventListener('pagehide',()=>{amplitude.setTransport('beacon');amplitude.flush()});
})();
