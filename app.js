const PHONE='919944894566';
const services=[
 {icon:'📄',en:'Revenue Services',ta:'வருவாய்த் துறை சேவைகள்',descEn:'Income, Community, Nativity Certificate assistance',descTa:'வருமானம், சாதி, இருப்பிடச் சான்றிதழ் உதவி'},
 {icon:'🪪',en:'Aadhaar Services',ta:'ஆதார் சேவைகள்',descEn:'Aadhaar-related assistance and guidance',descTa:'ஆதார் தொடர்பான உதவி மற்றும் வழிகாட்டுதல்'},
 {icon:'💳',en:'PAN Card',ta:'பான் கார்டு',descEn:'New PAN application and correction assistance',descTa:'புதிய PAN விண்ணப்பம் மற்றும் திருத்த உதவி'},
 {icon:'🍚',en:'Ration Card',ta:'குடும்ப அட்டை',descEn:'Smart Card service assistance',descTa:'ஸ்மார்ட் குடும்ப அட்டை சேவை உதவி'},
 {icon:'🎓',en:'Education',ta:'கல்விச் சேவைகள்',descEn:'Scholarship and education application assistance',descTa:'உதவித்தொகை மற்றும் கல்வி விண்ணப்ப உதவி'},
 {icon:'💼',en:'Employment',ta:'வேலைவாய்ப்பு',descEn:'Job application and registration assistance',descTa:'வேலை விண்ணப்பம் மற்றும் பதிவு உதவி'},
 {icon:'🏛️',en:'Government Schemes',ta:'அரசுத் திட்டங்கள்',descEn:'Guidance for available scheme applications',descTa:'கிடைக்கும் அரசுத் திட்ட விண்ணப்ப வழிகாட்டுதல்'},
 {icon:'🖨️',en:'Other Services',ta:'இதர சேவைகள்',descEn:'Online forms, printing and Xerox',descTa:'ஆன்லைன் படிவங்கள், பிரிண்டிங் மற்றும் ஜெராக்ஸ்'}
];
let lang='ta';
function renderServices(){document.getElementById('serviceGrid').innerHTML=services.map(s=>`<article class="service-card"><div class="service-icon">${s.icon}</div><h3>${lang==='ta'?s.ta:s.en}</h3><p>${lang==='ta'?s.descTa:s.descEn}</p><button type="button" onclick="enquire('${s.en}')">${lang==='ta'?'விவரம் கேட்க →':'Enquire on WhatsApp →'}</button></article>`).join('')}
function enquire(service){const msg=lang==='ta'?`வணக்கம் CPS E-Sevai Maiyam. எனக்கு ${service} சேவை பற்றி விவரம் வேண்டும்.`:`Hello CPS E-Sevai Maiyam, I would like to enquire about ${service}.`;window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,'_blank','noopener')}
function setLanguage(next){lang=next;document.querySelectorAll('.lang').forEach(x=>x.classList.toggle('active',x.dataset.lang===lang));document.querySelectorAll('[data-en]').forEach(el=>el.textContent=lang==='ta'?el.dataset.ta:el.dataset.en);renderServices();document.documentElement.lang=lang==='ta'?'ta':'en'}
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
setLanguage('ta');document.getElementById('year').textContent=new Date().getFullYear();

// Supabase configuration: fill these after creating a free Supabase project.
// Public tracking only returns application status; admin actions require Supabase Auth.
const SUPABASE_URL='YOUR_SUPABASE_PROJECT_URL';
const SUPABASE_ANON_KEY='YOUR_SUPABASE_ANON_KEY';
let db=null;
if(window.supabase && SUPABASE_URL.startsWith('https://') && !SUPABASE_ANON_KEY.startsWith('YOUR_')) db=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
async function trackApplication(){
 const id=document.getElementById('applicationId').value.trim();
 const out=document.getElementById('trackResult');
 if(!id){out.innerHTML=`<span class="empty">${lang==='ta'?'விண்ணப்ப எண்ணை உள்ளிடவும்.':'Please enter your Application ID.'}</span>`;return}
 if(!db){out.innerHTML=`<span class="empty">${lang==='ta'?'Tracking database இன்னும் இணைக்கப்படவில்லை. மையத்தை WhatsApp-ல் தொடர்புகொள்ளவும்.':'Tracking is not connected yet. Please contact the centre on WhatsApp.'}</span>`;return}
 out.textContent=lang==='ta'?'தேடுகிறது...':'Searching...';
 const {data,error}=await db.rpc('track_application', {p_application_id:id});
 const row=Array.isArray(data)?data[0]:data;
 if(error||!row){out.innerHTML=`<span class="empty">${lang==='ta'?'இந்த விண்ணப்ப எண் கிடைக்கவில்லை. சரிபார்த்து மீண்டும் முயற்சிக்கவும்.':'Application ID not found. Please check and try again.'}</span>`;return}
 const statusMap={Submitted:lang==='ta'?'பெறப்பட்டது':'Submitted',Processing:lang==='ta'?'பரிசீலனையில் உள்ளது':'Processing',Completed:lang==='ta'?'முடிக்கப்பட்டது':'Completed',Rejected:lang==='ta'?'நிராகரிக்கப்பட்டது':'Rejected'};
 const status=statusMap[row.status]||row.status;
 out.innerHTML=`<div class="result-title">${lang==='ta'?'விண்ணப்ப எண்':'Application ID'}: ${escapeHtml(row.application_id)}</div><p><span class="status-pill">${escapeHtml(status)}</span></p><small class="muted">${lang==='ta'?'கடைசியாக புதுப்பிக்கப்பட்டது':'Last updated'}: ${new Date(row.updated_at).toLocaleString()}</small>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.getElementById('trackBtn').addEventListener('click',trackApplication);
document.getElementById('applicationId').addEventListener('keydown',e=>{if(e.key==='Enter')trackApplication()});
