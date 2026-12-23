// Every word on the front page, one block per language, in the same shape. The menu and footer follow www.indiapartnernetwork.org: when they change there, change them here.
const IPN='https://www.indiapartnernetwork.org/';
const links={nav:[IPN,IPN+'donor-connects',IPN+'event-list',IPN+'wp/resources',IPN+'wp/directory',IPN+'assessment/assessment-list'],
 foot:[[IPN+'about-us',IPN+'membership-benefits','https://forms.clickup.com/3504296/f/3ay58-169384/93W220PIK0LMJHYB72'],
  ['https://blog.indiapartnernetwork.org/','https://drive.google.com/file/d/18sRcP2AkN1dGnFuPCuzWDkTtlMw81OY8/view','https://partnership.indiapartnernetwork.org/'],
  [IPN+'terms-condition',IPN+'privacy-policy','https://faq.indiapartnernetwork.org/']]};
const sattva=t=>`<a href="https://www.sattva.co.in/" target="_blank" rel="noopener">${t}</a>`;
const en={name:'English',english:'English',
 title:'IPN Starter Kits: free kits to help NGOs learn and apply a topic',
 desc:'Free kits that help your NGO learn a topic, test what you know, put it to use and find expert help. From India Partner Network, in English and Hindi.',
 share:'Free kits that help your NGO learn a topic, test what you know, put it to use and find expert help.',
 h:'Starter Kits',p:'Everything you need to get started on a topic, in one place.',each:'Each free Starter Kit helps your NGO:',
 helps:['<b>Learn</b> the basics with a short read and a video','<b>Check</b> what you know with a quick quiz','<b>Apply</b> it to your own work with a simple tool','<b>Get help</b> from experts, and find links to explore further'],
 open:'Open the kit',
 skip:'Skip to the kits',menu:'Menu',language:'Select Language',nav:['Home','Donor Connects','Events &amp; Campaigns','Resources','Directory','Assessments'],fresh:'New',login:'Login',signup:'Signup',up:'Go Up',
 about:[`India Partner Network is incubated by ${sattva('Sattva Consulting')}, a leading impact consulting firm working with foundations, corporations, and social enterprises across Asia and Africa.`,'IPN is housed under <b>ReadyNext IPN Foundation</b>, a Section 8 company created to carry this mission forward.'],
 foot:[['About Us','Membership Benefits','Help &amp; Support'],['Blog','IPN Report 2026','Partnership Catalogue'],['Terms &amp; Conditions','Privacy Policy','FAQs']]};
const hi={name:'हिन्दी',english:'Hindi',
 title:'IPN स्टार्टर किट: संस्थाओं के लिए विषय सीखने और अपनाने की मुफ़्त किट',
 desc:'मुफ़्त किट, जिनसे आपकी संस्था कोई विषय सीख सकती है, अपनी समझ परख सकती है, उसे काम में ला सकती है और विशेषज्ञों से मदद ले सकती है। India Partner Network की ओर से, हिन्दी और अंग्रेज़ी में।',
 share:'मुफ़्त किट, जिनसे आपकी संस्था कोई विषय सीख सकती है, अपनी समझ परख सकती है, उसे काम में ला सकती है और विशेषज्ञों से मदद ले सकती है।',
 h:'स्टार्टर किट',p:'किसी विषय पर शुरुआत करने के लिए ज़रूरी सब कुछ, एक ही जगह।',each:'हर मुफ़्त स्टार्टर किट आपकी संस्था की मदद करती है:',
 helps:['छोटे लेख और वीडियो से बुनियादी बातें <b>सीखें</b>','छोटी क्विज़ से अपनी समझ <b>परखें</b>','आसान टूल की मदद से इसे अपने काम में <b>अपनाएँ</b>','विशेषज्ञों से <b>मदद लें</b>, और आगे जानने के लिए लिंक पाएँ'],
 open:'किट खोलें',
 skip:'सीधे किट पर जाएँ',menu:'मेन्यू',language:'भाषा चुनें',nav:['होम','डोनर कनेक्ट्स','कार्यक्रम और अभियान','संसाधन','डायरेक्टरी','असेसमेंट'],fresh:'नया',login:'लॉगिन',signup:'साइन अप',up:'ऊपर जाएँ',
 about:[`India Partner Network को ${sattva('Sattva Consulting')} ने शुरू किया है। यह एक प्रमुख सामाजिक प्रभाव सलाहकार संस्था है, जो एशिया और अफ़्रीका में फ़ाउंडेशनों, कंपनियों और सामाजिक उद्यमों के साथ काम करती है।`,'IPN का संचालन <b>ReadyNext IPN Foundation</b> के तहत होता है। यह सेक्शन 8 कंपनी इसी मिशन को आगे बढ़ाने के लिए बनाई गई है।'],
 foot:[['हमारे बारे में','सदस्यता के लाभ','सहायता'],['ब्लॉग','IPN रिपोर्ट 2026','साझेदारी कैटलॉग'],['नियम और शर्तें','गोपनीयता नीति','सामान्य प्रश्न']]};
module.exports={IPN,links,words:{en,hi}};
