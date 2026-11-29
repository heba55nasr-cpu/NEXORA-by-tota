(()=> {
const URL='https://rnsqlxytnduplhyknopm.supabase.co', KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJuc3FseHl0bmR1cGxoeWtub3BtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzczMTEsImV4cCI6MjExMTMxMzMxMX0.m7irR0nQx5e4Z2OxmcWYflJtkxUTraV_DeK6gyzJncc', ADMIN='heba55nasr@gmail.com', WALLET='01557701433';
const C={
 programming:{id:'c19de9d6-07b4-47a5-8804-6c5a6daabd97',price:150,name:'البرمجة'},
 art:{id:'f297d840-20bc-4ef0-883d-25cccc01c32c',price:150,name:'الجرافيك'},
 voice:{id:'f774ff31-3167-40f6-89de-d7d9a9b879cd',price:150,name:'التعليق الصوتي'},
 editing:{id:'499a6725-c905-41cc-8d96-3cb4819b951e',price:150,name:'المونتاج'},
 cyber:{id:'110faa17-a030-4aee-baeb-74aa0c08d692',price:200,name:'الأمن السيبراني'},
 english:{id:'74a805d5-4de3-4a7b-84af-7c09c6cfaf68',price:0,name:'الإنجليزي'},
 chinese:{id:'59870d44-479a-46f2-9f4d-6fd0d4efba75',price:0,name:'الصيني'},
 korean:{id:'c8c3286e-7d83-4101-8baa-7a07b5662b48',price:0,name:'الكوري'}
};
let db,user,profile,admin=false,adminPaymentChannel=null;
const $=s=>document.querySelector(s), esc=s=>String(s||'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const css=document.createElement('style');css.textContent='@keyframes nxIntro{0%{opacity:0;transform:scale(.85)}55%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}#nxgate,#nxpay,#nxadmin{position:fixed;inset:0;z-index:9999;background:#0b0716f7;overflow:auto;display:grid;place-items:center;padding:16px;color:#f1ecff}.nxpanel{background:#150f26;border:1px solid #453264;border-radius:20px;padding:22px;width:min(100%,900px);box-sizing:border-box}.nxfield{display:block;width:100%;box-sizing:border-box;background:#0b0716;color:white;border:1px solid #453264;border-radius:11px;padding:12px;margin:10px 0;font:inherit}.nxbtn{background:#211638;color:white;border:1px solid #57427d;border-radius:11px;padding:10px 14px;margin:4px;font:inherit;cursor:pointer}.nxprimary{background:#8b5cf6}.nxmuted{color:#b9afd5}.nxtable{width:100%;border-collapse:collapse}.nxtable td,.nxtable th{padding:9px;border-bottom:1px solid #453264;text-align:right}.nxbox{padding:12px;border-radius:12px;background:#211638;margin:10px 0}.nxprice{display:inline-block;border:1px solid #8b5cf6;border-radius:20px;padding:2px 8px;margin:6px;font-size:12px}.nx-admin-shell{width:min(100%,1180px);padding:clamp(14px,3vw,26px);max-height:calc(100dvh - 32px);overflow:auto}.nx-admin-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding-bottom:18px;border-bottom:1px solid #392951}.nx-admin-brand{font-size:13px;font-weight:900;letter-spacing:2px;color:#c7a9ff}.nx-admin-brand span{font-size:9px;color:#a99cbe;letter-spacing:1px;margin-right:5px}.nx-admin-head h1{font-size:25px;margin:8px 0 3px}.nx-admin-head p{margin:0;font-size:13px}.nx-admin-tools{display:flex;gap:5px;flex-wrap:wrap}.nx-admin-layout{display:grid;grid-template-columns:205px minmax(0,1fr);gap:18px;padding-top:18px}.nx-admin-nav{display:flex;flex-direction:column;gap:7px}.nx-admin-navbtn{display:flex;align-items:center;gap:10px;text-align:right;width:100%;border:1px solid transparent;border-radius:12px;padding:11px 13px;background:#1d1430;color:#e9e0fa;font:inherit;cursor:pointer;transition:.18s}.nx-admin-navbtn:hover,.nx-admin-navbtn.active{background:#34204f;border-color:#8b5cf6;color:#fff}.nx-admin-navbtn.active{box-shadow:inset -3px 0 #b99aff}.nx-admin-navbtn:first-letter{font-size:18px}.nx-admin-main{min-width:0;background:#100b1c;border:1px solid #342448;border-radius:16px;padding:16px;min-height:380px}.nx-admin-sectionbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-weight:800}.nx-admin-live{font-size:11px;color:#9fe3bd;background:#173326;padding:5px 9px;border-radius:20px}.nx-admin-loading{padding:35px;text-align:center;color:#c8b8e3}.nx-admin-error{background:#431d2b;border:1px solid #a64b65;color:#ffdce4;border-radius:12px;padding:14px}.nx-admin-welcome{padding:20px;border-radius:15px;background:linear-gradient(120deg,#2b1b45,#171027);border:1px solid #493466}.nx-admin-eyebrow{font-size:10px;letter-spacing:2px;color:#c3a4ff}.nx-admin-welcome h2{margin:9px 0;font-size:21px}.nx-admin-welcome p{margin:0;color:#c8bdd9;font-size:13px;line-height:1.8}.nx-admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 22px}.nx-admin-stat{background:#211638;border:1px solid #493466;border-radius:14px;padding:14px;text-align:right;color:#fff;cursor:pointer;display:flex;flex-direction:column;gap:7px;min-width:0}.nx-admin-stat:hover,.nx-admin-shortcut:hover{border-color:#a78bfa;transform:translateY(-1px)}.nx-admin-stat-icon{font-size:20px;color:#c3a4ff}.nx-admin-stat-label{font-size:12px;color:#c8bdd9}.nx-admin-stat strong{font-size:26px}.nx-admin-stat small{font-size:11px;color:#b99aff}.nx-admin-subtitle{margin:0 0 10px}.nx-admin-shortcuts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.nx-admin-shortcut{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#1b1329;color:#eee5ff;border:1px solid #44305f;border-radius:12px;padding:13px;text-align:right;font:inherit;cursor:pointer}.nx-admin-shortcut b{color:#b99aff}@media(max-width:720px){.nx-admin-layout{grid-template-columns:1fr}.nx-admin-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.nx-admin-navbtn{font-size:12px;padding:10px 8px}.nx-admin-main{padding:11px;min-height:320px}.nx-admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.nx-admin-head h1{font-size:21px}.nx-admin-tools .nxbtn{font-size:12px;padding:8px 10px}.nx-admin-shortcuts{grid-template-columns:1fr}.nx-admin-shell{max-height:calc(100dvh - 16px);padding:12px}}@media(max-width:390px){.nx-admin-nav{grid-template-columns:1fr 1fr}.nx-admin-stat{padding:10px}.nx-admin-stat strong{font-size:22px}}';document.head.appendChild(css);css.textContent+='\n.nx-account-avatar{width:38px;height:38px;min-width:38px;padding:0!important;margin:0 6px;border-radius:50%!important;display:inline-flex;align-items:center;justify-content:center;background:#211638!important;border:1px solid #9b7bd0!important;color:#f5edff!important;vertical-align:middle}.nx-account-avatar svg{width:21px;height:21px;display:block}.nx-account-avatar:focus-visible{outline:2px solid #c4a7ff;outline-offset:3px}';
css.textContent+='\\n.nx-ai-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}.nx-ai-mark{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:#34204f;color:#d8c3ff;font-size:25px;border:1px solid #7654a8}.nx-ai-head h2{margin:0 0 5px}.nx-ai-examples{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.nx-ai-examples .nxbtn{font-size:12px}.nx-ai-plan{background:#1b1329;border:1px solid #63478b;border-radius:14px;padding:15px;margin-top:12px}.nx-ai-plan-title{font-weight:800;color:#d9c5ff}.nx-ai-summary{background:#2b1d40;border-radius:10px;padding:10px;margin:10px 0}.nx-ai-plan details{margin:12px 0;color:#d6c9e8}.nx-ai-plan pre{white-space:pre-wrap;overflow-wrap:anywhere;direction:ltr;text-align:left;background:#100b1c;padding:10px;border-radius:9px;font-size:12px}.nx-ai-plan button{margin-top:8px}';
function layer(id,html){let e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;document.body.appendChild(e)}e.innerHTML=html;e.style.display='grid';return e}
function hide(id){let e=document.getElementById(id);if(e)e.style.display='none'}
function msg(id,s){let e=document.getElementById(id);if(e)e.innerHTML='<div class="nxbox">'+esc(s)+'</div>'}
async function start(){
 const splash=document.createElement('div');splash.style.cssText='position:fixed;inset:0;background:#0b0716;z-index:10000;display:grid;place-items:center;color:white;font-size:30px;letter-spacing:6px;font-weight:900;animation:nxIntro .9s ease both';splash.innerHTML='<div style="text-align:center"><img src="icon-192.png" style="width:88px;height:88px;border-radius:22px;display:block;margin:0 auto 12px">NEXORA<small style="display:block;font-size:12px;letter-spacing:3px">BY HEBA NASR</small></div>';document.body.appendChild(splash);setTimeout(()=>splash.remove(),900);
 await new Promise((ok,no)=>{if(window.supabase)return ok();let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
 db=window.supabase.createClient(URL,KEY);
 const {data}=await db.auth.getSession();user=data.session?.user||null;
 db.auth.onAuthStateChange((ev,s)=>{user=s?.user||null;setTimeout(refresh,0)});
 if(!user){const anon=await db.auth.signInAnonymously();if(anon.error){auth('تعذر بدء جلسة الطالب: '+anon.error.message+' — يجب تفعيل Anonymous Sign-Ins من إعدادات Supabase.');return}user=anon.data.user;}
 adminDoor();
 await refresh();
 if(new URLSearchParams(location.search).has('verify')) await showCertificateVerification();
 window.addEventListener('hashchange',()=>setTimeout(gate,100));
 function forceLessonCardNavigation(ev){
  try{
   const root=document.getElementById('app');if(!root)return;
   const path=typeof ev.composedPath==='function'?ev.composedPath():[];
   const nodes=path.filter(n=>n&&n.nodeType===1&&root.contains(n));
   const route=location.hash.match(/^#\/(?:c|course|courses)\/([^/?]+)/);
   const courseKey=route?.[1],lessons=window.__nxData?.lessons||[];
   if(!lessons.length||!nodes.length)return;
   const norm=v=>String(v||'').toLocaleLowerCase().replace(/[\s\u0640]+/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
   for(const node of nodes){
    const explicit=node.getAttribute?.('data-lesson-id')||node.getAttribute?.('data-id');
    if(explicit){const found=lessons.find(x=>(x.id===explicit||x.dbid===explicit)&&(!courseKey||x.c===courseKey));if(found){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();location.hash='#/l/'+found.id;return}}
    const href=node.getAttribute?.('href')||'';
    if(href.startsWith('#/l/')){const target=href.split(/[?#]/)[0];if(target&&target!==location.hash){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();location.hash=target}return}
   }
   const pool=lessons.filter(x=>!courseKey||x.c===courseKey);
   for(const node of nodes){
    const label=norm(node.innerText||node.textContent);if(!label||label.length>220)continue;
    const matches=pool.filter(x=>[x.ta,x.te].some(t=>{const title=norm(t);return title&&label.includes(title)}));
    if(matches.length===1){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();const target='#/l/'+matches[0].id;if(location.hash!==target)location.hash=target;else window.dispatchEvent(new Event('hashchange'));return}
   }
   if(!courseKey)for(const node of nodes){
    const label=norm(node.innerText||node.textContent);if(!label||label.length>220)continue;
    const matches=lessons.filter(x=>[x.ta,x.te].some(t=>{const title=norm(t);return title&&label.includes(title)}));
    if(matches.length===1){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();location.hash='#/l/'+matches[0].id;return}
   }
  }catch(e){console.warn('NEXORA lesson click:',e)}
 }
 window.addEventListener('click',forceLessonCardNavigation,true);
 document.addEventListener('click',syncLesson,true);
 document.addEventListener('click',openLessonFromCourse,true);
 document.addEventListener('click',playYoutubeInside,true);
 const addPrices=()=>document.querySelectorAll('#app a[href^="#/c/"]').forEach(a=>{if(a.querySelector('.nxprice'))return;let k=a.getAttribute('href').split('/').pop(),c=C[k];if(c){let b=document.createElement('span');b.className='nxprice';b.textContent=c.price?c.price+' جنيه':'مجاني';a.appendChild(b)}});const mo=new MutationObserver(()=>{addPrices();labelYoutubeLinks();renderLessonVideo()});mo.observe(document.getElementById('app'),{childList:true,subtree:true});addPrices();setTimeout(renderLessonVideo,250);window.addEventListener('hashchange',()=>setTimeout(renderLessonVideo,250));
}
async function showCertificateVerification(){const code=new URLSearchParams(location.search).get('verify')||'';const box=document.createElement('div');box.id='nx-cert-verify';box.style.cssText='position:fixed;inset:0;z-index:20000;background:#0b0716;display:grid;place-items:center;padding:18px;color:#fff;font-family:Arial,sans-serif;direction:rtl';box.innerHTML='<main style="width:min(100%,560px);padding:25px;border:1px solid #604584;border-radius:20px;background:#150f26;text-align:center"><div style="font-size:12px;letter-spacing:3px;color:#c7a9ff">NEXORA CERTIFICATE VERIFICATION</div><h1>التحقق من الشهادة</h1><p>رقم الشهادة: <b dir="ltr">'+esc(code)+'</b></p><div id="nx-cert-verify-result">جاري التحقق من قاعدة بيانات NEXORA…</div><a href="'+location.origin+location.pathname+'" style="display:inline-block;margin-top:20px;color:#c7a9ff">العودة إلى المنصة</a></main>';document.body.appendChild(box);const r=await db.rpc('verify_nexora_certificate',{p_cert_number:code});const c=Array.isArray(r.data)?r.data[0]:r.data;const target=box.querySelector('#nx-cert-verify-result');if(r.error||!c){target.innerHTML='<div style="padding:15px;border-radius:12px;background:#3a1d2a;color:#ffd0d9">لم يتم العثور على شهادة سارية بهذا الرقم. قد تكون الشهادة غير صحيحة أو ملغاة.</div>';return}target.innerHTML='<div style="padding:16px;border-radius:12px;background:#173326;color:#a8f0c6;font-weight:bold">✓ شهادة صحيحة وصادرة من منصة NEXORA</div><div style="margin-top:14px;line-height:2">اسم الطالب: <b>'+esc(c.student_name)+'</b><br>الكورس: <b>'+esc(c.course_title)+'</b><br>الدرجة: <b>'+Number(c.score_pct)+'%</b><br>تاريخ الإصدار: <b>'+new Date(c.issued_at).toLocaleDateString('ar-EG')+'</b><br>رقم الشهادة: <b dir="ltr">'+esc(c.cert_number)+'</b><br>الحالة: <b>سارية</b></div>'}
function adminDoor(){
 let b=document.getElementById('nx-secret-admin');
 if(!b){b=document.createElement('button');b.id='nx-secret-admin';b.type='button';b.title='';b.setAttribute('aria-label','');b.style.cssText='position:fixed;right:7px;bottom:7px;width:14px;height:14px;padding:0;border:0;border-radius:50%;background:#8b5cf6;opacity:.09;z-index:10002;cursor:pointer';document.body.appendChild(b)}
 b.onclick=async()=>{
  if(!db||b.disabled)return;
  const code=prompt('دخول إدارة NEXORA\\nاكتبي الرمز السري:');
  if(code===null)return;
  b.disabled=true;
  try{
   const {data,error}=await db.functions.invoke('nexora-admin-login',{body:{code}});
   if(error)throw error;
   if(!data?.ok)throw new Error(data?.error||'تعذر التحقق من الرمز.');
   admin=true;
   await refresh();
   if(admin)adminPanel('overview');
   else alert('تم التحقق لكن لم يتم تفعيل صلاحية الأدمن. حاولي تحديث الصفحة.');
  }catch(e){
   const message=e?.context?.error||e?.message||'حدث خطأ أثناء تسجيل الدخول.';
   alert('تعذر دخول الأدمن: '+message);
  }finally{b.disabled=false}
 };
}
function auth(msgText){
 adminDoor();
 layer('nxgate','<div class="nxpanel" style="max-width:500px;text-align:center"><div style="font-size:42px;margin-bottom:8px">✦</div><h1 style="margin:0">NEXORA</h1><p class="nxmuted">BY HEBA NASR</p><h2>أهلًا بيك في NEXORA</h2><p class="nxmuted">اكتب اسمك الثلاثي للبدء</p><div id="nxmsg">'+(msgText||'')+'</div></div>');
}
async function loadRemoteCatalog(){
 if(!db||!window.__nxData)return;
 const cr=await db.from('courses').select('id,slug,title,title_ar,title_en,price_egp,active');
 if(cr.data)cr.data.forEach(x=>{let k=x.slug;if(C[k]){C[k].price=x.price_egp;C[k].name=x.title_ar||x.title;C[k].active=x.active;let sc=window.__nxData.courses.find(y=>y.id===k);if(sc){if(x.title_ar)sc.ta=x.title_ar;if(x.title_en)sc.te=x.title_en}}});
 const ls=await db.from('lessons').select('id,course_id,title,title_ar,title_en,module_ar,module_en,sort_order,ready').order('sort_order');
 const vs=await db.from('lesson_videos').select('lesson_id,youtube_id,start_seconds');
 if(ls.data)cr.data?.forEach(course=>{let k=course.slug;if(!k)return;let local=window.__nxData.lessons.filter(x=>x.c===k).sort((a,b)=>a.o-b.o),remote=ls.data.filter(x=>x.course_id===course.id);remote.forEach((x,i)=>{let l=local[i];if(!l){l={id:'db-'+x.id,c:k,o:x.sort_order,ma:'',me:'',ta:'',te:'',ba:'',be:'',d:'',v:'',s:0};window.__nxData.lessons.push(l);local.push(l)}if(x.title_ar||x.title)l.ta=x.title_ar||x.title;if(x.title_en)l.te=x.title_en;if(x.module_ar)l.ma=x.module_ar;if(x.module_en)l.me=x.module_en;l.ready=x.ready;let v=vs.data?.find(z=>z.lesson_id===x.id);if(v){l.v=v.youtube_id;l.s=v.start_seconds||0}l.dbid=x.id})});
 const prog=await db.from('lesson_progress').select('lesson_id,completed,lessons(course_id,sort_order)').eq('user_id',user.id);if(prog.data&&window.__nxDone){prog.data.forEach(p=>{let course=cr.data?.find(x=>x.id===p.lessons?.course_id),local=window.__nxData.lessons.filter(x=>x.c===course?.slug).sort((a,b)=>a.o-b.o),l=local.find(x=>x.dbid===p.lesson_id)||local[(p.lessons?.sort_order||1)-1];if(l){if(p.completed)window.__nxDone.add(l.id);else window.__nxDone.delete(l.id)}});try{localStorage.setItem('nx_done',JSON.stringify([...window.__nxDone]))}catch{}}window.dispatchEvent(new Event('hashchange'))
 document.querySelectorAll('#app a[href^="#/c/"]').forEach(a=>{let k=a.getAttribute('href').split('/').pop(),p=a.querySelector('.nxprice');if(p&&C[k])p.textContent=C[k].price?C[k].price+' جنيه':'مجاني';if(C[k]?.active===false&&!admin)a.style.display='none'});
}
async function refresh(){
 if(!user){admin=false;auth('جاري تجهيز دخول الطالب…');return}
 adminDoor();
 let a=await db.rpc('is_admin');admin=!!a.data;
 let p=await db.from('profiles').select('*').eq('id',user.id).maybeSingle();profile=p.data;
 if(!profile){let ins=await db.from('profiles').insert({id:user.id,status:'active'}).select().single();profile=ins.data}
 if(!admin&&profile?.status!=='active'){let x=layer('nxgate','<div class="nxpanel"><h2>الحساب موقوف مؤقتًا</h2><p>تواصل مع إدارة NEXORA لمراجعة حالة حسابك.</p><button class="nxbtn" id="nx-suspended-logout">تسجيل الخروج</button></div>');$('#nx-suspended-logout').onclick=()=>db.auth.signOut();return}
 if(!admin&&!profile?.full_name){profileForm();return}
 await loadRemoteCatalog();
 hide('nxgate');document.getElementById('app').style.display='';
 watchDefaultLanguage();
 let b=document.getElementById('nx-account');if(!b){b=document.createElement('button');b.id='nx-account';b.type='button';b.className='nxbtn nx-account-avatar';b.title='حساب الطالب';b.setAttribute('aria-label','حساب الطالب');const roots=[document.querySelector('header'),document.querySelector('#app header'),document.querySelector('#app nav'),document.querySelector('#app .topbar'),document.querySelector('#app')].filter(Boolean);let langControl=null;for(const root of roots){langControl=[...root.querySelectorAll('button,select,[role=button],[aria-label],[title]')].find(x=>/(العربية|عربي|english|اللغة|language|^ar$|^en$)/i.test((x.innerText||x.textContent||'')+' '+(x.getAttribute('aria-label')||'')+' '+(x.title||'')));if(langControl)break}if(langControl)langControl.insertAdjacentElement('afterend',b);else{const h=document.querySelector('header')||document.querySelector('#app');h?.appendChild(b)}} 
 if(admin){b.style.display='none';b.onclick=null}else{b.style.display='inline-flex';b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="8.5" r="3.1"/><path d="M5.8 19a6.5 6.5 0 0 1 12.4 0"/></svg>';b.onclick=accountPanel}
 await gate();
}
function ensureDefaultLanguage(){
 try{
  if(localStorage.getItem('nx_language_chosen')==='1')return true;
  const norm=x=>(x||'').toString().trim().toLowerCase().replace(/\\s+/g,' ');
  const lang=norm(window.__nxLang?.());
  if(['ar','arabic','العربية'].includes(lang)){localStorage.setItem('nx_language_chosen','1');return true}
  const visible=x=>x&&x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden';
  const nodes=[...document.querySelectorAll('#app button,#app [role=button],#app [role=menuitem],#app a,header button,header [role=button],header [role=menuitem],header a,select')].filter(visible);
  const arabic=nodes.find(x=>/^(العربية|عربي|اللغة العربية|arabic|ar)$/i.test(norm(x.innerText||x.textContent||x.getAttribute('aria-label')||x.title||x.value)));
  if(arabic){arabic.click();if(arabic.tagName==='SELECT')arabic.value='ar';}
  else{
   const trigger=nodes.find(x=>/(language|اللغة|english|العربي|^en$|^ar$)/i.test((x.innerText||x.textContent||'')+' '+(x.getAttribute('aria-label')||'')+' '+(x.title||'')));
   if(trigger)trigger.click();
  }
  const option=[...document.querySelectorAll('body *')].filter(visible).find(x=>x.children.length===0&&/^(العربية|عربي|arabic)$/i.test(norm(x.textContent)));
  if(option){option.click();localStorage.setItem('nx_language_chosen','1');return true}
  if(['ar','arabic','العربية'].includes(norm(window.__nxLang?.()))){localStorage.setItem('nx_language_chosen','1');return true}
  return false;
 }catch(e){console.warn('NEXORA default language:',e);return false}
}
function watchDefaultLanguage(){let tries=0;const timer=setInterval(()=>{tries++;const done=ensureDefaultLanguage();if(done||tries>=40)clearInterval(timer)},300)}

function profileForm(){let e=layer('nxgate','<div class="nxpanel" style="max-width:500px"><h2>بيانات الطالب</h2><p>اكتب اسمك الثلاثي ليظهر على الشهادة.</p><form id="nxprofile"><input class="nxfield" id="nxname" placeholder="الاسم الثلاثي" required><button class="nxbtn nxprimary">حفظ</button></form><div id="nxpm"></div></div>');$('#nxprofile').onsubmit=async ev=>{ev.preventDefault();let name=$('#nxname').value.trim().replace(/\s+/g,' ');if(name.split(' ').length<3){msg('nxpm','اكتب الاسم الثلاثي كاملًا');return}let r=await db.from('profiles').upsert({id:user.id,full_name:name,status:'active'});if(r.error)msg('nxpm',r.error.message);else refresh()}}
async function access(k){if(admin||!C[k]||!C[k].price)return true;let r=await db.from('enrollments').select('course_id').eq('user_id',user.id).eq('course_id',C[k].id).maybeSingle();return !!r.data}
async function gate(){if(!user||admin)return;let m=location.hash.match(/^#\/(?:c|q)\/([^/?]+)/),lm=location.hash.match(/^#\/l\/([^/?]+)/),k=m?.[1];if(!k&&lm){let lesson=window.__nxData?.lessons.find(x=>x.id===lm[1]);k=lesson?.c}if(!k)return;let c=C[k];if(!c)return;if(c.active===false){layer('nxpay','<div class="nxpanel"><h2>هذا الكورس غير متاح حاليًا</h2><button class="nxbtn" onclick="document.getElementById(\'nxpay\').style.display=\'none\'">إغلاق</button></div>');return}if(await access(k))return;payment(k)}
function payment(k){let c=C[k];let e=layer('nxpay','<div class="nxpanel" style="max-width:560px"><h1>فتح كورس '+esc(c.name)+'</h1><h2>'+c.price+' جنيه</h2><p>حوّل من أي محفظة إلكترونية إلى الرقم:</p><h2 style="direction:ltr;text-align:center">'+WALLET+'</h2><button class="nxbtn" id="nxcopy">نسخ الرقم</button><p>ارفع صورة الإيصال أو إثبات التحويل، وسيتم فتح الكورس بعد مراجعة الأدمن.</p><form id="nxpayform"><input class="nxfield" id="nxfile" type="file" accept="image/*,application/pdf" required><button class="nxbtn nxprimary">إرسال للمراجعة</button></form><div id="nxpaymsg"></div><button class="nxbtn" id="nxback">رجوع للكورسات</button></div>');
 $('#nxcopy').onclick=()=>navigator.clipboard?.writeText(WALLET);$('#nxback').onclick=()=>{hide('nxpay');location.hash='#/'};
 $('#nxpayform').onsubmit=async ev=>{ev.preventDefault();let pending=await db.from('payments').select('id').eq('user_id',user.id).eq('course_id',c.id).eq('status','pending').maybeSingle();if(pending.data){msg('nxpaymsg','لديك بالفعل إيصال قيد المراجعة لهذا الكورس. انتظر رد الأدمن.');return}let f=$('#nxfile').files[0];if(!f||f.size>5242880){msg('nxpaymsg','الملف مطلوب وبحد أقصى 5 ميجابايت');return}let path=user.id+'/'+crypto.randomUUID()+'.'+(f.name.split('.').pop()||'jpg');let u=await db.storage.from('nexora-payment-receipts').upload(path,f);if(u.error){msg('nxpaymsg',u.error.message);return}let r=await db.from('payments').insert({user_id:user.id,course_id:c.id,amount_egp:c.price,receipt_path:path});msg('nxpaymsg',r.error?r.error.message:'تم استلام الإيصال. سيتم فتح الكورس بعد موافقة الأدمن.')};
}
function accountPanel(){let e=layer('nxadmin','<div class="nxpanel"><h2>حساب الطالب</h2><p>'+esc(profile?.full_name||user.email)+'</p><button class="nxbtn" id="nxcerts">شهاداتي</button><button class="nxbtn" id="nxclose">إغلاق</button><div id="nxaccountdata"></div></div>');$('#nxclose').onclick=()=>hide('nxadmin');$('#nxcerts').onclick=async()=>{let r=await db.from('certificates').select('*').eq('user_id',user.id).order('issued_at',{ascending:false});$('#nxaccountdata').innerHTML=(r.data||[]).map(c=>'<div class="nxbox"><b>'+esc(c.course_title)+'</b><br>'+esc(c.student_name)+'<br>رقم الشهادة: '+esc(c.cert_number)+'<br><button class="nxbtn" data-print="'+esc(c.id)+'">عرض الشهادة والتحقق منها</button></div>').join('')||'لا توجد شهادات حتى الآن';$('#nxaccountdata').querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>{let c=r.data.find(x=>x.id===b.dataset.print),w=open('','_blank');if(!w)return;let verifyUrl=location.origin+location.pathname+'?verify='+encodeURIComponent(c.cert_number),qrUrl='https://api.qrserver.com/v1/create-qr-code/?size=180x180&data='+encodeURIComponent(verifyUrl);w.document.write('<html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>@page{size:A4 landscape;margin:12mm}body{font-family:Arial,sans-serif;background:#f7f4fb;padding:18px;color:#241638}.cert{border:10px double #8b5cf6;padding:32px;text-align:center;background:white;min-height:470px;position:relative}.name{font-size:32px;font-weight:bold;margin:18px}.course{font-size:25px;color:#7045bd}.meta{margin-top:18px;font-size:14px}.qr{position:absolute;bottom:18px;left:22px;width:112px;text-align:center;font-size:10px}.qr img{width:90px;height:90px}.verify{direction:ltr;font-size:10px;overflow-wrap:anywhere}</style><div class="cert"><h1>NEXORA</h1><p>BY HEBA NASR</p><h2>شهادة إتمام كورس</h2><p>تشهد منصة NEXORA بأن</p><div class="name">'+esc(c.student_name)+'</div><p>أتم بنجاح كورس</p><div class="course">'+esc(c.course_title)+'</div><div class="meta">النتيجة: '+c.score_pct+'%　 |　 تاريخ الإصدار: '+new Date(c.issued_at).toLocaleDateString('ar-EG')+'<br>رقم الشهادة: '+esc(c.cert_number)+'</div><div class="qr"><img src="'+qrUrl+'" alt="QR للتحقق"><div>امسح للتحقق من الشهادة</div><div class="verify">'+esc(verifyUrl)+'</div></div></div><script>onload=()=>print()<\\/script></html>');w.document.close()})}}
async function adminPanel(tab){if(!admin)return;let e=layer('nxadmin','<div class="nxpanel nx-admin-shell"><div class="nx-admin-head"><div><div class="nx-admin-brand">NEXORA <span>BY HEBA NASR</span></div><h1>لوحة التحكم</h1><p class="nxmuted">إدارة المنصة والطلاب والكورسات من مكان واحد</p></div><div class="nx-admin-tools"><button class="nxbtn" id="nxadminrefresh">↻ تحديث</button><button class="nxbtn" id="nxadminlogout">خروج</button><button class="nxbtn" id="nxclose">إغلاق</button></div></div><div class="nx-admin-layout"><nav class="nx-admin-nav"><button class="nx-admin-navbtn" data-tab="overview">⌂ <span>الرئيسية</span></button><button class="nx-admin-navbtn" data-tab="payments">▣ <span>طلبات الدفع</span></button><button class="nx-admin-navbtn" data-tab="payalerts">🔔 <span>تنبيهات الدفع <b id="nxpayalertcount" style="color:#ff9b9b"></b></span></button><button class="nx-admin-navbtn" data-tab="students">♙ <span>الطلاب</span></button><button class="nx-admin-navbtn" data-tab="courses">▤ <span>الكورسات والأسعار</span></button><button class="nx-admin-navbtn" data-tab="certs">✧ <span>الشهادات</span></button><button class="nx-admin-navbtn" data-tab="lessons">▶ <span>الدروس</span></button><button class="nx-admin-navbtn" data-tab="exams">✓ <span>الامتحانات</span></button><button class="nx-admin-navbtn" data-tab="enrollments">▱ <span>الاشتراكات</span></button><button class="nx-admin-navbtn" data-tab="notifications">♧ <span>الإشعارات</span></button><button class="nx-admin-navbtn" data-tab="progress">◷ <span>التقدم والنتائج</span></button><button class="nx-admin-navbtn" data-tab="logs">☷ <span>سجل الإدارة</span></button><button class="nx-admin-navbtn" data-tab="ai">✦ <span>مساعد الذكاء الاصطناعي</span></button></nav><main class="nx-admin-main"><div class="nx-admin-sectionbar"><span id="nx-admin-current">الرئيسية</span><span class="nx-admin-live">● متصل</span></div><div id="nxadmincontent"><div class="nx-admin-loading">جاري تحميل البيانات…</div></div></main></div></div>');$('#nxclose').onclick=()=>hide('nxadmin');$('#nxadminlogout').onclick=()=>{if(confirm('تسجيل الخروج من لوحة الإدارة؟'))db.auth.signOut()};$('#nxadminrefresh').onclick=()=>adminPanel(tab);const tabNames={overview:'الرئيسية',payments:'طلبات الدفع',payalerts:'تنبيهات الدفع',students:'الطلاب',courses:'الكورسات والأسعار',certs:'الشهادات',lessons:'الدروس',exams:'الامتحانات',enrollments:'الاشتراكات',notifications:'الإشعارات',progress:'التقدم والنتائج',logs:'سجل الإدارة',ai:'مساعد الذكاء الاصطناعي'};$('#nx-admin-current').textContent=tabNames[tab]||'الرئيسية';e.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false');b.onclick=()=>adminPanel(b.dataset.tab)});let o=$('#nxadmincontent');o.innerHTML='<div class="nx-admin-loading">جاري تحميل '+esc(tabNames[tab]||'البيانات')+'…</div>';
 if(adminPaymentChannel){db.removeChannel(adminPaymentChannel);adminPaymentChannel=null}
 const refreshPayAlertCount=async()=>{const q=await db.from('admin_payment_notifications').select('id',{count:'exact',head:true}).eq('admin_user_id',user.id).eq('is_read',false);const badge=$('#nxpayalertcount');if(badge)badge.textContent=q.count?'('+q.count+')':''};
 await refreshPayAlertCount();
 adminPaymentChannel=db.channel('nx-admin-payment-alerts-'+user.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'admin_payment_notifications',filter:'admin_user_id=eq.'+user.id},payload=>{refreshPayAlertCount();const old=document.getElementById('nx-pay-alert-toast');if(old)old.remove();const toast=document.createElement('button');toast.id='nx-pay-alert-toast';toast.className='nxbtn nxprimary';toast.style.cssText='position:fixed;top:16px;left:16px;z-index:20001;max-width:min(92vw,420px);box-shadow:0 8px 30px #0009';toast.textContent='🔔 '+(payload.new?.title||'طلب دفع جديد')+' — افتحي تنبيهات الدفع';toast.onclick=()=>adminPanel('payalerts');document.body.appendChild(toast);setTimeout(()=>toast.remove(),12000);if(tab==='payments'||tab==='payalerts')adminPanel(tab)}).subscribe();
 if(tab==='ai'){
 e.classList.add('nx-ai-fullscreen');
 css.textContent+="#nxadmin.nx-ai-fullscreen{padding:0!important;display:block!important;background:#0b0716!important}#nxadmin.nx-ai-fullscreen .nx-admin-shell{width:100%;height:100dvh;max-height:none;max-width:none;border:0;border-radius:0;padding:clamp(10px,2vw,22px);box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column}#nxadmin.nx-ai-fullscreen .nx-admin-head,#nxadmin.nx-ai-fullscreen .nx-admin-nav,#nxadmin.nx-ai-fullscreen .nx-admin-sectionbar{display:none!important}#nxadmin.nx-ai-fullscreen .nx-admin-layout{display:block;flex:1;min-height:0;padding:0}#nxadmin.nx-ai-fullscreen .nx-admin-main{height:100%;min-height:0;padding:0;display:flex;flex-direction:column}#nxadmin.nx-ai-fullscreen #nxadmincontent{height:100%;min-height:0;display:flex;flex-direction:column}#nxadmin.nx-ai-fullscreen .nx-chat-shell{height:100%;min-height:0;max-height:none;flex:1}#nxadmin.nx-ai-fullscreen .nx-chat-log{min-height:0}#nxadmin.nx-ai-fullscreen .nx-chat-top{padding:5px 0 12px;border-bottom:1px solid #392951}#nxadmin.nx-ai-fullscreen .nx-chat-top .nx-chat-page-actions{display:flex;gap:6px;flex-wrap:wrap}#nxadmin.nx-ai-fullscreen .nx-chat-foot{padding:3px 0 0}@media(max-width:520px){#nxadmin.nx-ai-fullscreen .nx-chat-shell{height:100%;min-height:0}#nxadmin.nx-ai-fullscreen .nx-chat-log{flex:1}}";
 const chatKey='nx_ai_chat_v1_'+user.id;
 let messages=[],pendingPlan=null,pendingImage=null,aiImage=null,typing=false;
 try{const saved=JSON.parse(localStorage.getItem(chatKey)||'[]');if(Array.isArray(saved))messages=saved.filter(x=>x&&['user','assistant'].includes(x.role)&&typeof x.text==='string').slice(-40)}catch(e){}
 if(!messages.length)messages=[{role:'assistant',text:'أهلًا بيكي في مساعد NEXORA الذكي ✨\nاتكلمي معايا براحتك واسأليني عن المنصة أو اطلبي أي تعديل. هفهم طلبك، ولو فيه تغيير على بيانات المنصة هعرضه عليكي الأول ومش هنفذه غير بعد موافقتك.'}];
 css.textContent+=".nx-chat-shell{display:flex;flex-direction:column;gap:12px;min-height:540px;height:min(72vh,760px)}.nx-chat-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.nx-chat-brand{display:flex;align-items:center;gap:11px}.nx-chat-brand .nx-ai-mark{width:42px;height:42px}.nx-chat-brand h2{margin:0 0 3px;font-size:19px}.nx-chat-brand p{margin:0;font-size:12px}.nx-chat-log{flex:1;min-height:260px;overflow:auto;padding:14px 10px;background:#0d0917;border:1px solid #38274f;border-radius:16px;display:flex;flex-direction:column;gap:13px;scroll-behavior:smooth}.nx-chat-row{display:flex;gap:8px;align-items:flex-end;max-width:94%}.nx-chat-row.user{align-self:flex-start;flex-direction:row-reverse}.nx-chat-avatar{width:29px;height:29px;min-width:29px;border-radius:50%;display:grid;place-items:center;background:#34204f;border:1px solid #7654a8;color:#e5d6ff;font-size:13px}.nx-chat-bubble{padding:11px 14px;border-radius:16px;background:#211638;border:1px solid #493466;color:#f4edff;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}.nx-chat-row.user .nx-chat-bubble{background:#39245a;border-color:#7654a8;border-bottom-left-radius:5px}.nx-chat-row.assistant .nx-chat-bubble{border-bottom-right-radius:5px}.nx-chat-extra{margin-top:8px;padding:9px 11px;border-radius:10px;background:#130d20;border:1px solid #63478b;color:#d9c5ff;font-size:13px}.nx-chat-pending{background:#1b1329;border:1px solid #7654a8;border-radius:14px;padding:13px;margin:0 0 0 37px}.nx-chat-pending summary{cursor:pointer;color:#d9c5ff;font-weight:700}.nx-chat-pending pre{white-space:pre-wrap;overflow-wrap:anywhere;direction:ltr;text-align:left;background:#100b1c;padding:9px;border-radius:9px;font-size:11px;max-height:180px;overflow:auto}.nx-chat-typing{color:#c7b4e8;font-size:13px;padding:4px 12px}.nx-chat-suggestions{display:flex;gap:7px;flex-wrap:wrap}.nx-chat-suggestions .nxbtn{font-size:11px;padding:7px 10px}.nx-chat-compose{display:flex;align-items:flex-end;gap:8px;padding:9px;background:#130d20;border:1px solid #493466;border-radius:16px}.nx-chat-compose textarea{flex:1;min-width:0;resize:vertical;min-height:44px;max-height:130px;margin:0;background:transparent;color:#fff;border:0;outline:0;padding:10px;font:inherit;line-height:1.6}.nx-chat-iconbtn{width:42px;height:42px;min-width:42px;border:1px solid #63478b;border-radius:12px;background:#211638;color:#eee5ff;font-size:19px;cursor:pointer}.nx-chat-send{background:#8b5cf6;border-color:#a78bfa;font-weight:900}.nx-chat-send:disabled{opacity:.5;cursor:wait}.nx-chat-foot{font-size:11px;color:#a99cbe;text-align:center}@media(max-width:520px){.nx-chat-shell{height:70vh;min-height:480px}.nx-chat-log{padding:10px 7px}.nx-chat-row{max-width:98%}.nx-chat-bubble{font-size:13px;padding:9px 11px}.nx-chat-pending{margin-left:0}}";
 o.innerHTML='<section class="nx-chat-shell" dir="rtl"><header class="nx-chat-top"><div class="nx-chat-brand"><div class="nx-ai-mark">✦</div><div><h2>مساعد NEXORA الذكي</h2><p class="nxmuted">محادثة مفتوحة — اتكلمي معايا براحتك</p></div></div><div class="nx-chat-page-actions"><button type="button" class="nxbtn" id="nx-chat-back">← لوحة التحكم</button><button type="button" class="nxbtn" id="nx-chat-new">＋ محادثة جديدة</button></div></header><div class="nx-chat-log" id="nx-chat-log" role="log" aria-live="polite"></div><div class="nx-chat-suggestions"><button type="button" class="nxbtn" data-chat-example="إيه اللي تقدر تساعدني فيه؟">إيه اللي تقدر تعمله؟</button><button type="button" class="nxbtn" data-chat-example="عاوزة أضيف درس جديد لكورس البرمجة">إضافة درس</button><button type="button" class="nxbtn" data-chat-example="عاوزة أغير سعر كورس">تعديل سعر كورس</button></div><div id="nx-chat-image-label" class="nxmuted" style="display:none;font-size:12px"></div><div class="nx-chat-compose"><button type="button" class="nx-chat-iconbtn" id="nx-chat-attach" title="إرفاق صورة">＋</button><input id="nx-chat-file" type="file" accept="image/png,image/jpeg,image/webp" hidden><textarea id="nx-chat-input" rows="2" placeholder="اكتبي رسالتك هنا… (Enter للإرسال، Shift+Enter لسطر جديد)"></textarea><button type="button" class="nx-chat-iconbtn nx-chat-send" id="nx-chat-send" title="إرسال">↑</button></div><div class="nx-chat-foot">مساعد NEXORA ممكن يجهز تعديلات للمنصة، ولن يتم حفظ أي تعديل إلا بعد تأكيدك.</div></section>';
 const log=$('#nx-chat-log'),input=$('#nx-chat-input'),send=$('#nx-chat-send'),file=$('#nx-chat-file'),imageLabel=$('#nx-chat-image-label');
 const saveChat=()=>{try{localStorage.setItem(chatKey,JSON.stringify(messages.slice(-40)))}catch(e){}};
 const scrollChat=()=>{log.scrollTop=log.scrollHeight};
 const renderChat=()=>{
  log.innerHTML=messages.map(m=>'<div class="nx-chat-row '+(m.role==='user'?'user':'assistant')+'"><div class="nx-chat-avatar">'+(m.role==='user'?'أنت':'✦')+'</div><div class="nx-chat-bubble">'+esc(m.text).replace(/\n/g,'<br>')+(m.summary?'<div class="nx-chat-extra">اقتراح تعديل: '+esc(m.summary)+'</div>':'')+'</div></div>').join('');
  if(pendingPlan&&pendingPlan.type&&pendingPlan.type!=='none'){
   const p=document.createElement('div');p.className='nx-chat-pending';
   p.innerHTML='<div style="font-weight:800;color:#d9c5ff;margin-bottom:7px">✦ تعديل جاهز للمراجعة</div><div>'+esc(pendingPlan.summary||'اقتراح تعديل')+'</div><details style="margin-top:9px"><summary>تفاصيل التعديل</summary><pre>'+esc(JSON.stringify(pendingPlan.data||{},null,2))+'</pre></details><p class="nxmuted" style="font-size:12px;margin:9px 0">مش هيتنفذ أي تغيير إلا بموافقتك.</p><button type="button" class="nxbtn nxprimary" id="nx-chat-apply">تأكيد تنفيذ التعديل</button>';
   log.appendChild(p);$('#nx-chat-apply').onclick=applyPlan;
  }
  if(typing){const t=document.createElement('div');t.className='nx-chat-typing';t.textContent='مساعد NEXORA بيكتب…';log.appendChild(t)}
  scrollChat();
 };
 const addMessage=(role,text,extra={})=>{messages.push({role,text,...extra});messages=messages.slice(-40);saveChat();renderChat()};
 async function applyPlan(){
  if(!pendingPlan)return;
  if(!confirm('متأكدة إنك عايزة تنفذي التعديل ده على منصة NEXORA؟'))return;
  const btn=$('#nx-chat-apply');if(btn){btn.disabled=true;btn.textContent='جاري التنفيذ…'}
  try{
   const {data,error}=await db.functions.invoke('nexora-ai-admin',{body:{action:'apply',confirmed:true,plan:pendingPlan,image:pendingImage}});
   if(error)throw error;if(!data?.ok)throw new Error(data?.error||'تعذر حفظ التعديل.');
   pendingPlan=null;pendingImage=null;addMessage('assistant',data.message||'تم تنفيذ التعديل بنجاح ✨');
  }catch(err){const reason=err?.context?.error||err?.message||'حدث خطأ أثناء التنفيذ.';alert(reason);if(btn){btn.disabled=false;btn.textContent='إعادة المحاولة'}}
 }
 async function sendMessage(){
  const promptText=input.value.trim();if(!promptText&&!aiImage)return;if(typing)return;
  const attached=aiImage;
  const displayText=promptText+(attached?'\n📎 صورة مرفقة: '+(attached.name||'صورة'):'');
  const history=messages.slice(-12).map(m=>({role:m.role==='assistant'?'model':'user',text:m.text.slice(0,2500)}));
  pendingPlan=null;pendingImage=null;addMessage('user',displayText);input.value='';typing=true;send.disabled=true;renderChat();
  try{
   const {data,error}=await db.functions.invoke('nexora-ai-admin',{body:{action:'plan',prompt:promptText||'حللي الصورة المرفقة واشرحي محتواها.',history,image:attached}});
   if(error)throw error;if(!data?.ok||!data.plan)throw new Error(data?.error||'لم أستطع الرد. حاولي مرة أخرى.');
   const plan=data.plan,replyText=String(plan.message||'أنا معاكي، قوليلي محتاجة إيه؟');
   pendingPlan=plan.type&&plan.type!=='none'?plan:null;pendingImage=pendingPlan?attached:null;
   addMessage('assistant',replyText,{summary:pendingPlan?(plan.summary||'تعديل مقترح'):''});
   if(attached){aiImage=null;file.value='';imageLabel.style.display='none';imageLabel.textContent=''}
  }catch(err){addMessage('assistant','معلش، حصلت مشكلة وأنا بحاول أرد: '+(err?.context?.error||err?.message||'حاولي مرة تانية.'))}
  finally{typing=false;send.disabled=false;renderChat();input.focus()}
 }
 $('#nx-chat-send').onclick=sendMessage;
 input.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();sendMessage()}});
 $('#nx-chat-attach').onclick=()=>file.click();
 async function prepareAiImage(file){
  if(file.size<=1800*1024)return file;
  const bitmap=await createImageBitmap(file);
  const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.92));
  if(!blob)throw new Error('تعذر تجهيز الصورة للإرسال.');
  if(blob.size>3*1024*1024)throw new Error('الصورة كبيرة جدًا حتى بعد تجهيزها. اختاري نسخة أصغر.');
  return new File([blob],file.name.replace(/\\.[^.]+$/,'')+'.jpg',{type:'image/jpeg'});
 }
 file.onchange=async()=>{
  const f=file.files?.[0];if(!f)return;
  if(!['image/png','image/jpeg','image/webp'].includes(f.type)){alert('اختاري صورة PNG أو JPG أو WEBP.');file.value='';return}
  if(f.size>12*1024*1024){alert('حجم الصورة الأصلي أكبر من 12 ميجابايت. اختاري صورة أصغر.');file.value='';return}
  try{
   const prepared=await prepareAiImage(f);
   const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(prepared)});
   aiImage={mimeType:prepared.type,data:String(dataUrl).split(',')[1],name:f.name,originalSize:f.size,preparedSize:prepared.size};
   imageLabel.textContent='📎 '+f.name+(prepared.size<f.size?' — تم تجهيز نسخة مناسبة للإرسال مع الاحتفاظ بالأصل على جهازك':'')+' — اضغطي × لإزالة الصورة';imageLabel.style.display='block';
  }catch(e){alert(e?.message||'تعذر قراءة الصورة. حاولي مرة أخرى.');file.value=''}
 };
 imageLabel.onclick=()=>{aiImage=null;file.value='';imageLabel.style.display='none';imageLabel.textContent=''};
 $('#nx-chat-back').onclick=()=>adminPanel('overview');
 $('#nx-chat-new').onclick=()=>{if(!confirm('تبدئي محادثة جديدة؟ هتتمسح المحادثة الحالية من الجهاز.'))return;messages=[{role:'assistant',text:'بدأنا محادثة جديدة ✨ قوليلي تحبي نعمل إيه؟'}];pendingPlan=null;pendingImage=null;aiImage=null;file.value='';imageLabel.style.display='none';saveChat();renderChat()};
 o.querySelectorAll('[data-chat-example]').forEach(b=>b.onclick=()=>{input.value=b.dataset.chatExample;input.focus()});
 renderChat();
}
 else if(tab==='payments'){let [r,ps]=await Promise.all([db.from('payments').select('*,courses(title_ar,title)').order('created_at',{ascending:false}).limit(100),db.from('profiles').select('id,full_name')]);let names={};(ps.data||[]).forEach(x=>names[x.id]=x.full_name||x.id);o.innerHTML='<h2>طلبات الدفع</h2><table class="nxtable"><tr><th>الطالب</th><th>الكورس</th><th>المبلغ</th><th>الحالة</th><th>الإيصال</th><th>مراجعة</th></tr>'+(r.data||[]).map(p=>'<tr><td>'+esc(names[p.user_id]||p.user_id)+'</td><td>'+esc(p.courses?.title_ar||p.courses?.title)+'</td><td>'+p.amount_egp+'</td><td>'+esc(p.status)+'</td><td><button class="nxbtn" data-file="'+esc(p.receipt_path)+'">عرض</button></td><td>'+(p.status==='pending'?'<button class="nxbtn nxprimary" data-yes="'+p.id+'">قبول</button><button class="nxbtn" data-no="'+p.id+'">رفض</button>':'—')+'</td></tr>').join('')+'</table>';o.querySelectorAll('[data-file]').forEach(b=>b.onclick=async()=>{let s=await db.storage.from('nexora-payment-receipts').createSignedUrl(b.dataset.file,300);if(s.data)open(s.data.signedUrl,'_blank');else alert(s.error.message)});o.querySelectorAll('[data-yes],[data-no]').forEach(b=>b.onclick=async()=>{let yes=b.hasAttribute('data-yes'),id=b.dataset.yes||b.dataset.no,r=await db.rpc('review_payment',{p_payment:id,p_approve:yes,p_note:yes?null:prompt('سبب الرفض')});if(r.error)alert(r.error.message);else adminPanel('payments')})}
 else if(tab==='payalerts'){
 let r=await db.from('admin_payment_notifications').select('*').eq('admin_user_id',user.id).order('created_at',{ascending:false}).limit(100);
 o.innerHTML='<h2>تنبيهات الدفع</h2><p class="nxmuted">أي إيصال جديد يوصلك هنا فور إرساله، طالما لوحة الإدارة مفتوحة.</p>'+((r.data||[]).length?(r.data||[]).map(n=>'<div class="nxbox" style="border:1px solid '+(n.is_read?'#453264':'#8b5cf6')+'"><b>'+esc(n.title)+'</b><p>'+esc(n.body||'')+'</p><small class="nxmuted">'+new Date(n.created_at).toLocaleString('ar-EG')+'</small><br><button class="nxbtn nxprimary" data-open-payment="'+n.id+'">مراجعة طلبات الدفع</button>'+(n.is_read?'':' <button class="nxbtn" data-read-payment="'+n.id+'">تحديد كمقروء</button>')+'</div>').join(''):'<div class="nxbox">لا توجد تنبيهات دفع حتى الآن.</div>');
 o.querySelectorAll('[data-read-payment]').forEach(b=>b.onclick=async()=>{const z=await db.from('admin_payment_notifications').update({is_read:true}).eq('id',b.dataset.readPayment).eq('admin_user_id',user.id);if(z.error)alert(z.error.message);else adminPanel('payalerts')});
 o.querySelectorAll('[data-open-payment]').forEach(b=>b.onclick=async()=>{await db.from('admin_payment_notifications').update({is_read:true}).eq('id',b.dataset.openPayment).eq('admin_user_id',user.id);adminPanel('payments')});
}
else if(tab==='students'){let r=await db.from('profiles').select('*').order('created_at',{ascending:false}).limit(200);o.innerHTML='<h2>الطلاب</h2><table class="nxtable"><tr><th>الاسم</th><th>الحالة</th><th></th></tr>'+(r.data||[]).map(p=>'<tr><td>'+esc(p.full_name||'لم يكمل بياناته')+'</td><td>'+esc(p.status)+'</td><td><button class="nxbtn" data-student="'+p.id+'" data-state="'+(p.status==='active'?'suspended':'active')+'" '+(p.id===user.id?'disabled':'')+'>'+(p.status==='active'?'إيقاف':'تفعيل')+'</button></td></tr>').join('')+'</table>';o.querySelectorAll('[data-student]').forEach(b=>b.onclick=async()=>{let r=await db.from('profiles').update({status:b.dataset.state}).eq('id',b.dataset.student);if(r.error)alert(r.error.message);else adminPanel('students')})}
 else if(tab==='courses'){let r=await db.from('courses').select('*').order('sort_order');o.innerHTML='<h2>الأسعار وتفعيل الكورسات</h2><table class="nxtable"><tr><th>الكورس</th><th>السعر</th><th>نشط</th><th></th></tr>'+(r.data||[]).map(c=>'<tr><td>'+esc(c.title_ar||c.title)+'</td><td><input class="nxfield" style="width:85px" type="number" data-price="'+c.id+'" value="'+c.price_egp+'"></td><td><input type="checkbox" data-active="'+c.id+'" '+(c.active?'checked':'')+'></td><td><button class="nxbtn" data-save="'+c.id+'">حفظ</button></td></tr>').join('')+'</table>';o.querySelectorAll('[data-save]').forEach(b=>b.onclick=async()=>{let id=b.dataset.save,r=await db.from('courses').update({price_egp:Number(o.querySelector('[data-price="'+id+'"]').value),active:o.querySelector('[data-active="'+id+'"]').checked}).eq('id',id);if(r.error)alert(r.error.message);else alert('تم الحفظ')})}
 else if(tab==='certs'){
 let [r,t]=await Promise.all([db.from('certificates').select('*').order('issued_at',{ascending:false}).limit(200),db.from('certificate_template_settings').select('*').eq('id',1).maybeSingle()]);
 o.innerHTML='<h2>إدارة الشهادات</h2><div class="nxbox"><h3>قالب الشهادة الأصلي</h3><p>ارفعي صورة الشهادة كما هي. سيتم حفظها دون تغيير في التصميم أو الألوان أو التوقيع.</p>'+(t.data?.public_url?'<img src="'+esc(t.data.public_url)+'" alt="قالب الشهادة الحالي" style="display:block;width:100%;max-width:650px;max-height:300px;object-fit:contain;background:#fff;border-radius:10px;margin:12px 0"><small>القالب الحالي محفوظ على المنصة.</small>':'<p>لم يتم رفع قالب حتى الآن.</p>')+'<form id="nx-cert-template-form"><input class="nxfield" id="nx-cert-template-file" type="file" accept="image/png,image/jpeg,image/webp" required><button class="nxbtn nxprimary">حفظ صورة القالب الأصلية</button></form><div id="nx-cert-template-msg" class="nxmuted"></div></div><h3>الشهادات الصادرة</h3><table class="nxtable"><tr><th>الطالب</th><th>الكورس</th><th>النتيجة</th><th>الرقم</th></tr>'+(r.data||[]).map(c=>'<tr><td>'+esc(c.student_name)+'</td><td>'+esc(c.course_title)+'</td><td>'+c.score_pct+'%</td><td>'+esc(c.cert_number)+'</td></tr>').join('')+'</table>';
 $('#nx-cert-template-form').onsubmit=async ev=>{ev.preventDefault();let f=$('#nx-cert-template-file').files[0],m=$('#nx-cert-template-msg');if(!f)return;if(f.size>10*1024*1024){m.textContent='حجم الصورة يجب ألا يتجاوز 10 ميجابايت.';return}m.textContent='جاري حفظ القالب الأصلي…';let ext=f.type==='image/png'?'png':f.type==='image/webp'?'webp':'jpg',path='admin-template/'+crypto.randomUUID()+'.'+ext;let up=await db.storage.from('certificate-templates').upload(path,f,{contentType:f.type,upsert:false});if(up.error){m.textContent='تعذر رفع القالب: '+up.error.message;return}let url=db.storage.from('certificate-templates').getPublicUrl(path).data.publicUrl;let save=await db.from('certificate_template_settings').upsert({id:1,template_path:path,public_url:url,updated_by:user.id,updated_at:new Date().toISOString()});if(save.error){m.textContent='تم رفع الصورة لكن تعذر ربطها بإعدادات الشهادة: '+save.error.message;return}m.textContent='تم حفظ قالب الشهادة الأصلي بنجاح دون تعديل الصورة.';adminPanel('certs')};
}
 else if(tab==='lessons'){
 let r=await db.from('lessons').select('id,course_id,title,title_ar,title_en,module_ar,sort_order,ready,courses(title_ar,title)').order('course_id').order('sort_order');
 let courses=await db.from('courses').select('id,title,title_ar').eq('active',true).order('sort_order');
 o.innerHTML='<h2>إدارة الدروس</h2><div class="nxbox"><h3>إضافة درس</h3><form id="nxaddlesson"><select class="nxfield" id="nxlcourse">'+(courses.data||[]).map(x=>'<option value="'+x.id+'">'+esc(x.title_ar||x.title)+'</option>').join('')+'</select><input class="nxfield" id="nxltitle" placeholder="اسم الدرس بالعربي" required><input class="nxfield" id="nxltitleen" placeholder="Lesson title in English"><input class="nxfield" id="nxlmodule" placeholder="الوحدة / Module"><input class="nxfield" id="nxlvideo" placeholder="رابط فيديو YouTube (اختياري)"><button class="nxbtn nxprimary">إضافة الدرس</button></form></div><table class="nxtable"><tr><th>الدرس</th><th>جاهز</th><th>حفظ</th></tr>'+(r.data||[]).map(x=>'<tr><td><input class="nxfield" data-ltitle="'+x.id+'" value="'+esc(x.title_ar||x.title)+'"></td><td><input type="checkbox" data-lready="'+x.id+'" '+(x.ready?'checked':'')+'></td><td><button class="nxbtn" data-lsave="'+x.id+'">حفظ</button></td></tr>').join('')+'</table>';
 $('#nxaddlesson').onsubmit=async ev=>{ev.preventDefault();let course=$('#nxlcourse').value,title=$('#nxltitle').value.trim(),en=$('#nxltitleen').value.trim(),module=$('#nxlmodule').value.trim(),url=$('#nxlvideo').value.trim(),order=(r.data||[]).filter(x=>x.course_id===course).length+1;let a=await db.from('lessons').insert({course_id:course,title,title_ar:title,title_en:en||title,module_ar:module||'الوحدة الأولى',sort_order:order,ready:true}).select().single();if(a.error){alert(a.error.message);return}if(url){let id=(url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)||[])[1];if(id){let v=await db.from('lesson_videos').insert({lesson_id:a.data.id,youtube_id:id,start_seconds:0});if(v.error)alert(v.error.message)}}adminPanel('lessons')};
 o.querySelectorAll('[data-lsave]').forEach(b=>b.onclick=async()=>{let id=b.dataset.lsave,upd={title_ar:o.querySelector('[data-ltitle="'+id+'"]').value,title:o.querySelector('[data-ltitle="'+id+'"]').value,ready:o.querySelector('[data-lready="'+id+'"]').checked};let z=await db.from('lessons').update(upd).eq('id',id);if(z.error)alert(z.error.message);else alert('تم حفظ الدرس')});
}
else if(tab==='exams'){
 let r=await db.from('quiz_questions').select('id,course_id,prompt_ar,prompt_en,options,sort_order,courses(title_ar,title),quiz_answers(correct)').order('course_id').order('sort_order');
 o.innerHTML='<h2>إدارة أسئلة الامتحانات</h2><div class="nxbox"><p>يمكنك تعديل السؤال والاختيارات. اكتبي الاختيارات بصيغة JSON، ورقم الإجابة الصحيحة يبدأ من صفر.</p></div>'+(r.data||[]).map(q=>'<div class="nxbox"><b>'+esc(q.courses?.title_ar||q.courses?.title)+' — سؤال '+q.sort_order+'</b><input class="nxfield" data-q-ar="'+q.id+'" value="'+esc(q.prompt_ar||'')+'" placeholder="السؤال بالعربي"><input class="nxfield" data-q-en="'+q.id+'" value="'+esc(q.prompt_en||'')+'" placeholder="Question in English"><textarea class="nxfield" data-q-options="'+q.id+'" rows="4">'+esc(JSON.stringify(q.options||[]))+'</textarea><input class="nxfield" data-q-correct="'+q.id+'" type="number" min="0" max="9" value="'+esc(q.quiz_answers?.[0]?.correct||'0')+'" placeholder="رقم الإجابة الصحيحة"><button class="nxbtn" data-q-save="'+q.id+'">حفظ السؤال</button></div>').join('');
 o.querySelectorAll('[data-q-save]').forEach(b=>b.onclick=async()=>{let id=b.dataset.qSave,options;try{options=JSON.parse(o.querySelector('[data-q-options="'+id+'"]').value);if(!Array.isArray(options)||options.length<2)throw Error('');}catch{alert('صيغة الاختيارات JSON غير صحيحة');return}let correct=o.querySelector('[data-q-correct="'+id+'"]').value;let z=await db.from('quiz_questions').update({prompt_ar:o.querySelector('[data-q-ar="'+id+'"]').value,prompt_en:o.querySelector('[data-q-en="'+id+'"]').value,options}).eq('id',id);if(z.error){alert(z.error.message);return}let a=await db.from('quiz_answers').upsert({question_id:id,correct:String(correct)},{onConflict:'question_id'});if(a.error)alert(a.error.message);else alert('تم تحديث السؤال والإجابة الصحيحة')});
}
else if(tab==='enrollments'){
 let [r,ps]=await Promise.all([db.from('enrollments').select('user_id,course_id,granted_at,courses(title_ar,title)').order('granted_at',{ascending:false}).limit(300),db.from('profiles').select('id,full_name')]);let names={};(ps.data||[]).forEach(x=>names[x.id]=x.full_name||x.id);
 o.innerHTML='<h2>اشتراكات الطلاب</h2><table class="nxtable"><tr><th>الطالب</th><th>الكورس</th><th>تاريخ التفعيل</th><th></th></tr>'+(r.data||[]).map(x=>'<tr><td>'+esc(names[x.user_id]||x.user_id)+'</td><td>'+esc(x.courses?.title_ar||x.courses?.title)+'</td><td>'+new Date(x.granted_at).toLocaleDateString('ar-EG')+'</td><td><button class="nxbtn" data-revoke="'+x.user_id+'" data-course="'+x.course_id+'">إلغاء الاشتراك</button></td></tr>').join('')+'</table>';
 o.querySelectorAll('[data-revoke]').forEach(b=>b.onclick=async()=>{if(!confirm('إلغاء صلاحية هذا الطالب؟'))return;let z=await db.from('enrollments').delete().eq('user_id',b.dataset.revoke).eq('course_id',b.dataset.course);if(z.error)alert(z.error.message);else adminPanel('enrollments')});
}
else if(tab==='notifications'){
 let r=await db.from('profiles').select('id,full_name').order('created_at',{ascending:false});
 o.innerHTML='<h2>إرسال إشعار للطلاب</h2><form id="nxbroadcast"><input class="nxfield" id="nxntitle" placeholder="عنوان الإشعار" required><textarea class="nxfield" id="nxnbody" placeholder="نص الإشعار" rows="4" required></textarea><button class="nxbtn nxprimary">إرسال لكل الطلاب</button></form><div id="nxnmsg"></div>';
 $('#nxbroadcast').onsubmit=async ev=>{ev.preventDefault();let rows=(r.data||[]).map(x=>({user_id:x.id,title:$('#nxntitle').value,body:$('#nxnbody').value}));if(!rows.length){msg('nxnmsg','لا يوجد طلاب بعد');return}let z=await db.from('notifications').insert(rows);msg('nxnmsg',z.error?z.error.message:'تم إرسال الإشعار إلى '+rows.length+' طالب')};
}
else if(tab==='progress'){
 let [pr,at,students]=await Promise.all([db.from('lesson_progress').select('user_id,lesson_id,completed,updated_at,lessons(title_ar,title,course_id)').order('updated_at',{ascending:false}).limit(300),db.from('quiz_attempts').select('user_id,course_id,score_pct,passed,created_at,courses(title_ar,title)').order('created_at',{ascending:false}).limit(200),db.from('profiles').select('id,full_name')]);
 let names={};(students.data||[]).forEach(x=>names[x.id]=x.full_name||x.id);
 o.innerHTML='<h2>تقدم الطلاب ونتائج الامتحانات</h2><h3>آخر تقدم في الدروس</h3><table class="nxtable"><tr><th>الطالب</th><th>الدرس</th><th>الحالة</th><th>التاريخ</th></tr>'+(pr.data||[]).map(x=>'<tr><td>'+esc(names[x.user_id]||x.user_id)+'</td><td>'+esc(x.lessons?.title_ar||x.lessons?.title)+'</td><td>'+(x.completed?'مكتمل':'قيد الدراسة')+'</td><td>'+new Date(x.updated_at).toLocaleDateString('ar-EG')+'</td></tr>').join('')+'</table><h3>نتائج الامتحانات</h3><table class="nxtable"><tr><th>الطالب</th><th>الكورس</th><th>النتيجة</th><th>النجاح</th></tr>'+(at.data||[]).map(x=>'<tr><td>'+esc(names[x.user_id]||x.user_id)+'</td><td>'+esc(x.courses?.title_ar||x.courses?.title)+'</td><td>'+x.score_pct+'%</td><td>'+(x.passed?'ناجح':'لم ينجح')+'</td></tr>').join('')+'</table>';
}
else if(tab==='logs'){
 let r=await db.from('admin_log').select('*').order('created_at',{ascending:false}).limit(150);
 o.innerHTML='<h2>سجل الإدارة</h2><pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(JSON.stringify(r.data||[],null,2))+'</pre>';
}
 else {let a=await Promise.all([db.from('profiles').select('id',{count:'exact',head:true}),db.from('payments').select('id',{count:'exact',head:true}).eq('status','pending'),db.from('certificates').select('id',{count:'exact',head:true}),db.from('courses').select('id',{count:'exact',head:true}).eq('active',true)]);if(a.some(x=>x.error)){o.innerHTML='<div class="nx-admin-error">تعذر تحميل الإحصائيات: '+esc(a.find(x=>x.error)?.error?.message||'خطأ غير معروف')+'</div>';return}const cards=[['إجمالي الطلاب',a[0].count||0,'♙','students'],['طلبات دفع تنتظر المراجعة',a[1].count||0,'▣','payments'],['الشهادات الصادرة',a[2].count||0,'✧','certs'],['الكورسات النشطة',a[3].count||0,'▤','courses']];o.innerHTML='<div class="nx-admin-welcome"><div><span class="nx-admin-eyebrow">ADMIN OVERVIEW</span><h2>أهلًا بيكي في إدارة NEXORA ✨</h2><p>اختاري القسم اللي عايزة تديريه. كل تغيير بيتحفظ على قاعدة بيانات المنصة.</p></div></div><div class="nx-admin-stats">'+cards.map(x=>'<button class="nx-admin-stat" data-tab="'+x[3]+'"><span class="nx-admin-stat-icon">'+x[2]+'</span><span class="nx-admin-stat-label">'+x[0]+'</span><strong>'+x[1]+'</strong><small>فتح القسم ←</small></button>').join('')+'</div><h3 class="nx-admin-subtitle">اختصارات الإدارة</h3><div class="nx-admin-shortcuts"><button class="nx-admin-shortcut" data-tab="payments">مراجعة إيصالات الدفع <b>←</b></button><button class="nx-admin-shortcut" data-tab="students">إدارة الطلاب <b>←</b></button><button class="nx-admin-shortcut" data-tab="lessons">إضافة أو تعديل درس <b>←</b></button><button class="nx-admin-shortcut" data-tab="notifications">إرسال إشعار <b>←</b></button></div>';o.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>adminPanel(b.dataset.tab))}
}
function youtubeIdFromUrl(value){
 try{
  const u=new URL(value,location.href),host=u.hostname.replace(/^www\./,'').toLowerCase();
  if(host==='youtu.be')return u.pathname.split('/').filter(Boolean)[0]||null;
  if(host.endsWith('youtube.com')||host==='youtube-nocookie.com'){
   if(u.searchParams.get('v'))return u.searchParams.get('v');
   const p=u.pathname.split('/').filter(Boolean);
   if(['embed','shorts','live','v'].includes(p[0]))return p[1]||null;
  }
 }catch(e){}
 const m=String(value||'').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
 return m?.[1]||null;
}
function labelYoutubeLinks(){
 document.querySelectorAll('#app a[href]').forEach(a=>{
  const id=youtubeIdFromUrl(a.href);
  if(!id||a.dataset.nxInternalYoutube==='1')return;
  a.dataset.nxInternalYoutube='1';
  a.setAttribute('aria-label','تشغيل الفيديو داخل منصة NEXORA');
  if((a.innerText||'').includes('فتح على يوتيوب'))a.textContent='▶ تشغيل الفيديو داخل المنصة';
 });
}
function playYoutubeInside(ev){
 const a=ev.target.closest?.('#app a[href]');
 if(!a)return;
 const id=youtubeIdFromUrl(a.href);
 if(!id)return;
 ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();
 let modal=document.getElementById('nx-youtube-modal');
 if(!modal){
  modal=document.createElement('div');modal.id='nx-youtube-modal';
  modal.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(5,3,12,.94);display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box';
  modal.innerHTML='<div style="width:min(100%,920px);position:relative;background:#100b1d;border:1px solid #7654a8;border-radius:16px;padding:12px;box-sizing:border-box"><button type="button" id="nx-youtube-close" style="display:block;margin:0 0 10px auto;background:#2a1b42;color:white;border:1px solid #7654a8;border-radius:9px;padding:8px 14px;font:inherit">إغلاق ✕</button><div style="position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden"><iframe id="nx-youtube-frame" title="فيديو NEXORA" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p style="color:#d8cbed;text-align:center;margin:10px 0 0">مشاهدة الفيديو داخل NEXORA</p></div>';
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{if(e.target===modal)closeYoutubeModal()});
  document.getElementById('nx-youtube-close').addEventListener('click',closeYoutubeModal);
 }
 const frame=document.getElementById('nx-youtube-frame');
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';
 modal.style.display='flex';
}
function closeYoutubeModal(){
 const modal=document.getElementById('nx-youtube-modal');
 const frame=document.getElementById('nx-youtube-frame');
 if(frame)frame.src='about:blank';
 if(modal)modal.style.display='none';
}
function renderCourseProgress(courseKey,loading=false){
 const box=document.getElementById('dn');
 const lessons=window.__nxData?.lessons.filter(x=>x.c===courseKey).sort((a,b)=>a.o-b.o)||[];
 if(!box||!lessons.length)return;
 const completed=lessons.filter(x=>window.__nxDone?.has(x.id)).length;
 const percent=Math.round(completed/lessons.length*100);
 let bar=box.querySelector('#nx-course-progress');
 if(!bar){bar=document.createElement('div');bar.id='nx-course-progress';bar.style.cssText='margin:0 auto 18px;padding:13px 15px;border:1px solid #49356b;border-radius:14px;background:#160f25;color:#f4edff;max-width:100%';box.prepend(bar)}
 const shown=loading?0:percent;
 bar.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:9px"><strong>'+(loading?'جاري تحميل الدرس…':'تقدمك في الكورس')+'</strong><b style="color:#c4a7ff">'+(loading?'…':percent+'%')+'</b></div><div style="height:9px;background:#302342;border-radius:20px;overflow:hidden"><div data-nx-progress-fill style="height:100%;width:'+shown+'%;background:linear-gradient(90deg,#8b5cf6,#c4a7ff);border-radius:20px;transition:width .35s ease"></div></div><small style="display:block;margin-top:7px;color:#b9afd5">'+(loading?'بنجهز الفيديو للتشغيل تلقائيًا…':'تم إكمال '+completed+' من '+lessons.length+' فيديو')+'</small>';
 if(loading){const fill=bar.querySelector('[data-nx-progress-fill]');requestAnimationFrame(()=>{if(fill)fill.style.width='88%'})}
}
function renderLessonVideo(){
 try{
  const box=document.getElementById('dn');
  const match=location.hash.match(/^#\\/l\\/([^/?]+)/);
  if(!box||!match||!window.__nxData?.lessons)return;
  const lesson=window.__nxData.lessons.find(x=>x.id===match[1]);
  if(!lesson)return;
  renderCourseProgress(lesson.c,true);
  if(!lesson.v){renderCourseProgress(lesson.c,false);return}
  const raw=String(lesson.v).trim();
  const id=(raw.match(/(?:v=|youtu\\.be\\/|embed\\/|shorts\\/)([\\w-]{11})/)||[])[1]||(/^[\\w-]{11}$/.test(raw)?raw:null);
  if(!id){renderCourseProgress(lesson.c,false);return}
  const key=match[1]+':'+id;
  let player=box.querySelector('[data-nx-video]');
  if(player?.dataset.key===key)return;
  if(player)player.remove();
  player=document.createElement('div');
  player.dataset.nxVideo='1';player.dataset.key=key;
  player.style.cssText='width:100%;max-width:100%;margin:0 auto 22px;padding:0;overflow:hidden;border-radius:16px;background:#080611;border:1px solid #49356b;aspect-ratio:16/9;position:relative';
  const frame=document.createElement('iframe');
  frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1'+(Number(lesson.s)>0?'&start='+Math.floor(Number(lesson.s)):'');
  frame.title=lesson.ta||lesson.te||'NEXORA lesson video';
  frame.loading='eager';frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen=true;
  frame.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  frame.addEventListener('load',()=>renderCourseProgress(lesson.c,false),{once:true});
  player.appendChild(frame);box.insertBefore(player,box.firstChild);
  setTimeout(()=>{if(player.isConnected)renderCourseProgress(lesson.c,false)},12000);
 }catch(e){console.warn('NEXORA video player:',e)}
}
function openLessonFromCourse(ev){
 try{
  const all=window.__nxData?.lessons||[];
  if(!all.length)return;
  const route=location.hash.match(/^#\/(?:c|course)\/([^/?]+)/);
  const courseKey=route?.[1];
  const root=document.getElementById('app')||document.body;
  const path=typeof ev.composedPath==='function'?ev.composedPath():[];
  let nodes=path.filter(n=>n&&n.nodeType===1);
  if(!nodes.length){let n=ev.target?.nodeType===1?ev.target:ev.target?.parentElement;while(n&&n!==root){nodes.push(n);n=n.parentElement}}
  if(!nodes.some(n=>root.contains(n)))return;
  const norm=v=>String(v||'').toLocaleLowerCase().replace(/[\s\u0640]+/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  // If the lesson card contains a direct YouTube link, resolve it by the exact video ID first.
  // This avoids opening a preview modal or merely highlighting the card.
  for(const node of nodes){
   const href=node.getAttribute?.('href')||'';
   const videoId=youtubeIdFromUrl(href);
   if(!videoId)continue;
   const matches=all.filter(x=>(!courseKey||x.c===courseKey)&&youtubeIdFromUrl(String(x.v||''))===videoId);
   if(matches.length===1){
    ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();
    location.hash='#/l/'+matches[0].id;
    return;
   }
  }
  for(const node of nodes){
   const href=node.getAttribute?.('href')||'';
   if(href.startsWith('#/l/')){
    // Force the lesson route instead of relying on the browser's default anchor action.
    // This also survives other delegated click handlers that may cancel the event later.
    const target=href.split('?')[0];
    if(target&&target!==location.hash){
     ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();
     location.hash=target;
    }
    return;
   }
   const explicit=node.getAttribute?.('data-lesson-id')||node.getAttribute?.('data-id');
   if(explicit){
    const byId=all.find(x=>(x.id===explicit||x.dbid===explicit)&&(!courseKey||x.c===courseKey));
    if(byId){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();location.hash='#/l/'+byId.id;return}
   }
  }
  for(const node of nodes){
   const label=norm(node.innerText||node.textContent);
   if(!label||label.length>320)continue;
   let matches=all.filter(x=>(!courseKey||x.c===courseKey)&&[x.ta,x.te].some(t=>t&&label.includes(norm(t))));
   if(!matches.length)matches=all.filter(x=>[x.ta,x.te].some(t=>t&&label.includes(norm(t))));
   if(matches.length===1){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation?.();location.hash='#/l/'+matches[0].id;return}
  }
 }catch(e){console.warn('NEXORA lesson navigation:',e)}
}
async function syncLesson(ev){
 if(!user||!ev.target.closest('#dn'))return;
 const route=location.hash.match(/^#\/l\/([^/?]+)/);
 if(!route)return;
 const id=route[1];
 const control=ev.target.closest('button,a,[role="button"],input[type="button"],input[type="submit"]');
 const label=(control?.innerText||control?.value||control?.getAttribute('aria-label')||control?.title||'').trim();
 const isNext=/التالي|next/i.test(label);
 if(isNext){
  if(!window.__nxDone||typeof window.__nxDone.add!=='function')window.__nxDone=new Set();
  window.__nxDone.add(id);
  renderCourseProgress(window.__nxData?.lessons.find(x=>x.id===id)?.c);
  try{localStorage.setItem('nx_done',JSON.stringify([...window.__nxDone]))}catch{}
 }
 setTimeout(async()=>{
  try{
   const lesson=window.__nxData?.lessons.find(x=>x.id===id),course=lesson&&C[lesson.c];
   if(!lesson||!course)return;
   const lessons=window.__nxData.lessons.filter(x=>x.c===lesson.c).sort((a,b)=>a.o-b.o);
   const index=lessons.findIndex(x=>x.id===id);
   const remote=await db.from('lessons').select('id').eq('course_id',course.id).order('sort_order');
   const remoteLesson=remote.data?.[index];
   if(remoteLesson)await db.from('lesson_progress').upsert({
    user_id:user.id,lesson_id:remoteLesson.id,completed:window.__nxDone?.has(id)===true
   },{onConflict:'user_id,lesson_id'});
  }catch(e){console.warn('NEXORA lesson progress:',e)}
 },180);
}
function showExamResult(z,c,score,passed,form,submit){
 const previous=document.getElementById('nx-result-screen');if(previous)previous.remove();
 const correct=Number.isFinite(Number(z.correct_count))?Number(z.correct_count):Math.round(score/5);
 const cert=z.certificate_number?'<div style="margin-top:14px;padding:12px;border:1px solid #6f55a0;border-radius:12px;background:#201631">رقم الشهادة: <b dir="ltr">'+esc(z.certificate_number)+'</b></div>':(passed?'<div style="margin-top:14px;padding:12px;border:1px solid #8b6d40;border-radius:12px;background:#302414;color:#ffe0a3">نجحتي في الامتحان! الشهادة هتتصدر بعد إكمال جميع فيديوهات الكورس. بعد ما تكمليها، أعيدي تسليم الامتحان عشان تتصدر الشهادة.</div>':'');
 const screen=document.createElement('div');screen.id='nx-result-screen';
 screen.style.cssText='position:fixed;inset:0;z-index:10020;overflow:auto;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at top,#30204b,#0b0716 65%);color:#fff;direction:rtl;font-family:inherit';
 screen.innerHTML='<main style="width:min(100%,560px);box-sizing:border-box;padding:26px 20px;border:1px solid #604584;border-radius:22px;background:#150f26;text-align:center;box-shadow:0 20px 70px #0008"><div style="font-size:42px">'+(passed?'🎉':'📝')+'</div><div style="color:#c7a9ff;font-size:12px;letter-spacing:3px;font-weight:900">NEXORA — EXAM RESULT</div><h1 style="margin:10px 0 5px;font-size:27px">'+(passed?'مبروك! تم اجتياز الامتحان':'انتهى الامتحان')+'</h1><p style="color:#c8bdd9;margin:0 0 20px">'+esc(c.name)+'</p><div style="padding:20px 12px;border-radius:18px;background:#211638;border:1px solid #493466"><div style="font-size:13px;color:#c8bdd9">درجتك النهائية</div><div style="font-size:58px;line-height:1.2;font-weight:900;color:'+(passed?'#9fe3bd':'#ffb2c1')+'">'+score+'<span style="font-size:23px;color:#d9cbed"> / 100</span></div><div style="height:9px;background:#392b4c;border-radius:20px;overflow:hidden;margin:14px 0 8px"><div style="height:100%;width:'+score+'%;background:'+(passed?'#54c58a':'#d97891')+';border-radius:20px"></div></div><div style="font-size:14px;color:#d9cbed">الإجابات الصحيحة: <b>'+correct+' من 20</b></div></div><div style="margin:16px 0;padding:12px;border-radius:12px;background:'+(passed?'#173326':'#3a1d2a')+';color:'+(passed?'#a8f0c6':'#ffd0d9')+';font-weight:800">'+(passed?'حالة الامتحان: ناجح':'حالة الامتحان: لم تصل لدرجة النجاح')+'</div><p style="color:#c8bdd9;font-size:13px">درجة النجاح 70 من 100 — كل سؤال بـ5 درجات.</p>'+cert+'<button type="button" id="nx-result-action" style="width:100%;margin-top:20px;padding:13px;border:0;border-radius:12px;background:#8b5cf6;color:white;font:inherit;font-weight:800;cursor:pointer">'+(passed?'العودة إلى المنصة':'إعادة الامتحان')+'</button></main>';
 document.body.appendChild(screen);
 document.getElementById('nx-result-action').onclick=()=>{
  screen.remove();
  if(passed){form.querySelectorAll('input').forEach(x=>x.disabled=true);submit.disabled=true;submit.textContent='تم تسليم الامتحان';}
  else{form.reset();submit.disabled=false;submit.textContent='تسليم الامتحان وتصحيح الإجابات';}
 };
}
async function remoteExam(){
 if(!user)return;
 let m=location.hash.match(/^#\/q\/([^/?]+)/);
 if(!m)return;
 let k=m[1],c=C[k];
 if(!c||c.active===false||(!admin&&!(await access(k))))return;
 let a=await db.from('quiz_questions').select('id,prompt_ar,prompt_en,options,sort_order').eq('course_id',c.id).order('sort_order');
 let app=$('#app');
 if(a.error||!a.data?.length){app.innerHTML='<div class="nxbox">الامتحان غير متاح حاليًا. حاولي مرة أخرى لاحقًا.</div>';return}
 let ar=window.__nxLang()==='ar';
 app.innerHTML='<h1>الامتحان النهائي — '+esc(c.name)+'</h1><p class="nxmuted">درجة النجاح 70%. تقدري تدخلي الامتحان حتى لو لسه ما بدأتيش مشاهدة الفيديوهات. الشهادة تصدر بعد النجاح وإكمال جميع فيديوهات الكورس.</p><div id="nxexammsg" aria-live="polite"></div><form id="nxexam">'+a.data.map((q,i)=>'<div class="q"><b>'+(i+1)+'. '+esc(ar?q.prompt_ar:q.prompt_en)+'</b>'+(q.options||[]).map((v,j)=>'<label class="opt"><input type="radio" name="q'+q.id+'" value="'+j+'" required>'+esc(typeof v==='object'?(ar?v.ar:v.en):v)+'</label>').join('')+'</div>').join('')+'<button class="nxbtn nxprimary" id="nxexam-submit" type="submit">تسليم الامتحان وتصحيح الإجابات</button></form>';
 const form=$('#nxexam'),submit=$('#nxexam-submit');
 form.onsubmit=async ev=>{
  ev.preventDefault();
  if(submit.disabled)return;
  if(!form.reportValidity())return;
  let ans={};
  a.data.forEach(q=>{let x=form.querySelector('input[name="q'+q.id+'"]:checked');if(x)ans[q.id]=String(x.value)});
  submit.disabled=true;submit.textContent='جاري تسليم الامتحان وتصحيح الإجابات…';
  const submittedAt=new Date(Date.now()-5000).toISOString();
  try{
   // MCQ grading is deterministic: compare selected option indexes with the verified answer key.
   // Avoid a slow external AI round-trip during submission.
   let r=await db.rpc('submit_course_quiz',{p_course:c.id,p_answers:ans});
   if(r.error)throw new Error(r.error.message||'تعذر تسجيل نتيجة الامتحان');
   let z=Array.isArray(r.data)?r.data[0]:r.data;
   if(!z||typeof z.score_pct!=='number')throw new Error('لم تصل نتيجة التصحيح. حاولي مرة أخرى.');
   let score=Math.max(0,Math.min(100,Math.round(Number(z.score_pct))));
   let passed=score>=70;
   showExamResult(z,c,score,passed,form,submit);
  }catch(e){
   // Recover a saved attempt if the connection drops after the database commits.
   try{
    const recovered=await db.from('quiz_attempts').select('score_pct,passed,created_at').eq('user_id',user.id).eq('course_id',c.id).gte('created_at',submittedAt).order('created_at',{ascending:false}).limit(1).maybeSingle();
    if(recovered.data&&typeof recovered.data.score_pct==='number'){
     const z={score_pct:recovered.data.score_pct,passed:recovered.data.passed,correct_count:Math.round(recovered.data.score_pct/5)};
     showExamResult(z,c,recovered.data.score_pct,!!recovered.data.passed,form,submit);
     return;
    }
   }catch(recoveryError){console.warn('NEXORA result recovery:',recoveryError)}
   const raw=e?.message||'حدث خطأ غير متوقع';
   const friendly=raw.includes('Complete all lessons')?'أكملي جميع دروس الكورس قبل دخول الامتحان.':raw.includes('Course access required')?'لا يوجد اشتراك نشط يتيح دخول هذا الامتحان.':raw;
   msg('nxexammsg','تعذر تسليم الامتحان: '+friendly);
   submit.disabled=false;submit.textContent='إعادة محاولة التسليم';
  }
 };
}
const old=window.addEventListener;window.addEventListener('hashchange',()=>setTimeout(remoteExam,200));
start().then(()=>setTimeout(remoteExam,300)).catch(e=>auth('تعذر الاتصال: '+e.message));
})();