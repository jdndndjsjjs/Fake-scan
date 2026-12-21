const T = {
en: { home: 'Home', dash: 'Dashboard', finds: 'Findings', login: 'Log in', reg: 'Create account', out: 'Log out', notif: 'Notifications', cancel: 'Cancel',
  tag: 'Your Identity. Your Protection.', h1: 'Find where your photos are being reused', sub: 'FakeScan searches the public web for pages that contain copies of your photos and shows you the exact profile links it finds, so you can review and report them.', start: 'Get started',
  honest: 'What FakeScan does and doesn’t do', yes: ['Sends your photo to Google Cloud Vision web detection and lists public pages with matching images.', 'Shows a profile link only when the found page is itself a social profile page. Otherwise it says the link is unavailable.', 'Labels every result “potential” until you check it yourself and confirm it.'], no: ['It does not log in to or monitor Instagram, X, Facebook, TikTok or any private area of a platform.', 'It cannot see private accounts, stories or messages.', 'The matching service returns no numeric confidence score, only “exact copy” or “partial match”.'],
  foot: 'FakeScan. Automated results can be wrong. Always check a profile yourself before acting.',
  nm: 'Name', em: 'Email', pw: 'Password (10+ characters)', gate: 'Log in to use the dashboard and findings.',
  ph: 'Your photos', phd: 'JPG, PNG or WebP, up to 8 MB. Stored encrypted on the server. Only you can view them.', pick: 'Upload photo',
  ac: 'Your official accounts', acd: 'Paste the profile link of each account that is really yours, so it is never flagged.', url: 'Profile link (https://…)', add: 'Add account',
  sc: 'Run a scan', selp: 'Photo to scan', consent: 'I agree to send this photo to Google Cloud Vision to search the public web for matching images.', run: 'Start scan', busy: 'Scanning…', none: 'None yet.',
  svc: 'Matching service', svcon: 'Connected: Google Cloud Vision', svcoff: 'Not configured on this server. Scans are unavailable.', mailon: 'Email alerts: on', mailoff: 'Email alerts: off (in-app notifications only)',
  hist: 'Scan history', done: 'Completed', failed: 'Failed', running: 'Running', found: 'new matches', del: 'Delete my account and all data', conf: 'This permanently deletes your account, photos and findings. Continue?',
  nf: 'new potential matches found', nonew: 'Nothing new.', mr: 'Mark all read', view: 'View findings',
  fnone: 'No findings yet. Run a scan from the dashboard.', st_potential: 'Potential match', st_confirmed: 'Confirmed by you', st_incorrect: 'Reported incorrect', nouser: 'Account name unavailable',
  disc: 'Discovered', lvl: 'Match', lv_exact: 'Exact copy of your photo', lv_partial: 'Partial match', lvnote: 'No numeric confidence score is provided by the matching service.',
  visit: 'Visit Profile', unavail: 'Direct profile link unavailable. This page could not be verified as a profile.', src: 'Open source page', pg: 'Page where the image was found',
  confirm: 'I verified it: confirm', report: 'Report incorrect match', undo: 'Reset to potential', thanks: 'Saved.',
  e_unauthenticated: 'Please log in again.', e_invalid_input: 'Check your details. The password needs 10+ characters.', e_email_taken: 'This email is already registered.', e_bad_credentials: 'Email or password is incorrect.', e_rate_limited: 'Too many attempts. Try again in 15 minutes.',
  e_invalid_file: 'Upload a real JPG, PNG or WebP image up to 8 MB.', e_photo_limit: 'You can store up to 20 photos.', e_unsupported_url: 'This is not a supported profile link (Instagram, X, Facebook, TikTok, YouTube, LinkedIn).',
  e_provider_not_configured: 'The image-matching service is not configured on this server, so scans are unavailable.', e_consent_required: 'Tick the consent box first.', e_provider_error: 'The matching service returned an error:', e_network: 'Cannot reach the server. Check your connection.', e_generic: 'Something went wrong. Try again.' },
ar: { home: 'الرئيسية', dash: 'لوحة التحكم', finds: 'النتائج', login: 'تسجيل الدخول', reg: 'إنشاء حساب', out: 'تسجيل الخروج', notif: 'الإشعارات', cancel: 'إلغاء',
  tag: 'هويتك الرقمية تستحق الحماية.', h1: 'اعرف أين يُعاد استخدام صورك', sub: 'يبحث FakeScan في الويب العام عن صفحات تحتوي نسخًا من صورك، ويعرض لك روابط الحسابات الدقيقة التي يعثر عليها لتراجعها وتبلّغ عنها.', start: 'ابدأ الآن',
  honest: 'ما يفعله FakeScan وما لا يفعله', yes: ['يرسل صورتك إلى خدمة Google Cloud Vision ويعرض الصفحات العامة التي تحتوي صورًا مطابقة.', 'يعرض رابط الحساب فقط إذا كانت الصفحة المكتشفة نفسها صفحة حساب. وإلا يذكر أن الرابط غير متاح.', 'يصنّف كل نتيجة «محتملة» إلى أن تتحقق منها بنفسك وتؤكدها.'], no: ['لا يسجّل الدخول إلى إنستغرام أو X أو فيسبوك أو تيك توك ولا يراقب أي جزء خاص من المنصات.', 'لا يستطيع رؤية الحسابات الخاصة أو القصص أو الرسائل.', 'خدمة المطابقة لا تعطي نسبة ثقة رقمية، بل «نسخة مطابقة» أو «تطابق جزئي» فقط.'],
  foot: 'FakeScan. قد تكون النتائج الآلية خاطئة. تحقق من الحساب بنفسك قبل أي إجراء.',
  nm: 'الاسم', em: 'البريد الإلكتروني', pw: 'كلمة المرور (10 أحرف أو أكثر)', gate: 'سجّل الدخول لاستخدام لوحة التحكم والنتائج.',
  ph: 'صورك', phd: 'JPG أو PNG أو WebP حتى 8 ميغابايت. تُخزَّن مشفّرة على الخادم ولا يراها غيرك.', pick: 'رفع صورة',
  ac: 'حساباتك الرسمية', acd: 'الصق رابط كل حساب يخصّك فعلًا حتى لا يُرصد أبدًا.', url: 'رابط الحساب (https://…)', add: 'إضافة الحساب',
  sc: 'تشغيل فحص', selp: 'الصورة المراد فحصها', consent: 'أوافق على إرسال هذه الصورة إلى Google Cloud Vision للبحث في الويب العام عن صور مطابقة.', run: 'ابدأ الفحص', busy: 'جارٍ الفحص…', none: 'لا شيء بعد.',
  svc: 'خدمة المطابقة', svcon: 'متصلة: Google Cloud Vision', svcoff: 'غير مُهيّأة على هذا الخادم. الفحص غير متاح.', mailon: 'تنبيهات البريد: مفعّلة', mailoff: 'تنبيهات البريد: متوقفة (إشعارات داخل الموقع فقط)',
  hist: 'سجل الفحوصات', done: 'اكتمل', failed: 'فشل', running: 'جارٍ', found: 'تطابقات جديدة', del: 'حذف حسابي وكل بياناتي', conf: 'سيتم حذف حسابك وصورك ونتائجك نهائيًا. هل تريد المتابعة؟',
  nf: 'تطابقات محتملة جديدة', nonew: 'لا جديد.', mr: 'تعليم الكل كمقروء', view: 'عرض النتائج',
  fnone: 'لا توجد نتائج بعد. شغّل فحصًا من لوحة التحكم.', st_potential: 'تطابق محتمل', st_confirmed: 'مؤكَّد من قِبلك', st_incorrect: 'أُبلغ عنه كخطأ', nouser: 'اسم الحساب غير متاح',
  disc: 'تاريخ الاكتشاف', lvl: 'التطابق', lv_exact: 'نسخة مطابقة لصورتك', lv_partial: 'تطابق جزئي', lvnote: 'خدمة المطابقة لا توفّر نسبة ثقة رقمية.',
  visit: 'زيارة الحساب', unavail: 'رابط الحساب المباشر غير متاح. تعذّر التحقق من أن هذه الصفحة حساب.', src: 'فتح صفحة المصدر', pg: 'الصفحة التي وُجدت فيها الصورة',
  confirm: 'تحققت منه: تأكيد', report: 'الإبلاغ عن تطابق خاطئ', undo: 'إعادته إلى محتمل', thanks: 'تم الحفظ.',
  e_unauthenticated: 'سجّل الدخول من جديد.', e_invalid_input: 'راجع بياناتك. كلمة المرور 10 أحرف على الأقل.', e_email_taken: 'هذا البريد مسجّل مسبقًا.', e_bad_credentials: 'البريد أو كلمة المرور غير صحيحة.', e_rate_limited: 'محاولات كثيرة. حاول بعد 15 دقيقة.',
  e_invalid_file: 'ارفع صورة JPG أو PNG أو WebP حقيقية حتى 8 ميغابايت.', e_photo_limit: 'يمكنك تخزين 20 صورة كحدّ أقصى.', e_unsupported_url: 'هذا ليس رابط حساب مدعومًا (إنستغرام، X، فيسبوك، تيك توك، يوتيوب، لينكدإن).',
  e_provider_not_configured: 'خدمة مطابقة الصور غير مُهيّأة على هذا الخادم، لذا الفحص غير متاح.', e_consent_required: 'فعّل خانة الموافقة أولًا.', e_provider_error: 'أعادت خدمة المطابقة خطأ:', e_network: 'تعذّر الوصول إلى الخادم. تحقق من اتصالك.', e_generic: 'حدث خطأ. حاول مرة أخرى.' } };
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let S = { lang: localStorage.getItem('fs_lang') || (navigator.language || '').startsWith('ar') ? 'ar' : 'en', me: null, st: {}, photos: [], acc: [], fin: [], scans: [], notes: [], busy: false };
if (localStorage.getItem('fs_lang')) S.lang = localStorage.getItem('fs_lang');
const t = k => T[S.lang][k], fmt = ts => new Date(ts).toLocaleString(S.lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium', timeStyle: 'short' });
const em = e => (T[S.lang]['e_' + e.code] || t('e_generic')) + (e.detail ? ' ' + e.detail : '');
const toast = m => { $('#toast').innerHTML = '<div>' + esc(m) + '</div>'; setTimeout(() => $('#toast').innerHTML = '', 3000); };
async function api(p, o = {}) {
  const h = { 'X-Requested-With': 'fakescan' }; let b = o.body;
  if (b && !(b instanceof FormData)) { h['content-type'] = 'application/json'; b = JSON.stringify(b); }
  let r; try { r = await fetch('/api/' + p, { method: o.method || (b ? 'POST' : 'GET'), headers: h, body: b, credentials: 'same-origin' }); } catch { throw { code: 'network' }; }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw { code: j.error || 'generic', detail: j.detail }; return j;
}
const route = () => ['home', 'dashboard', 'findings'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
const unread = () => S.notes.filter(n => !n.read).length;
async function load() {
  S.st = await api('status').catch(() => ({}));
  try { S.me = await api('me'); [S.photos, S.acc, S.fin, S.scans, S.notes] = await Promise.all(['photos', 'accounts', 'findings', 'scans', 'notifications'].map(x => api(x))); } catch { S.me = null; }
  render();
}
function chrome() {
  const r = route(), l = S.lang; document.documentElement.lang = l; document.documentElement.dir = l == 'ar' ? 'rtl' : 'ltr';
  $('#nav').innerHTML = [['home', 'home'], ['dashboard', 'dash'], ['findings', 'finds']].map(([h, k]) => `<a href="#${h}" ${r == h ? 'aria-current="page"' : ''}>${t(k)}</a>`).join('');
  $('#lang').textContent = l == 'ar' ? 'English' : 'العربية'; $('#auth').textContent = S.me ? t('out') : t('login');
  $('#bell').innerHTML = t('notif') + (unread() ? `<span class="dot">${unread()}</span>` : ''); $('#bell').style.display = S.me ? '' : 'none'; $('#foot').textContent = t('foot'); $('#np').hidden = true;
}
const home = () => `<div class="hero"><div><h1>${t('tag')}</h1><div class="tag">${t('h1')}</div><p>${t('sub')}</p><div class="row"><button class="btn" data-go="dashboard">${t('start')}</button></div></div>
<div class="vis" aria-hidden="true"><svg viewBox="0 0 200 250"><defs><filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="100" cy="95" r="38" fill="#542078"/><path d="M30 250c0-62 31-92 70-92s70 30 70 92z" fill="#542078"/><path d="M20 40L70 20L130 35L180 15M20 40L45 110L20 170M70 20L100 60L130 35M45 110L100 60L155 105L180 15M155 105L180 175L130 215L70 205L20 170M100 60L100 130M45 110L100 130L155 105" stroke="#FF69B4" stroke-opacity=".6" stroke-width=".9" fill="none"/><g fill="#FF2D95" filter="url(#g)"><circle cx="20" cy="40" r="3"/><circle cx="70" cy="20" r="3"/><circle cx="130" cy="35" r="3"/><circle cx="180" cy="15" r="3"/><circle cx="45" cy="110" r="3"/><circle cx="100" cy="60" r="3.5"/><circle cx="155" cy="105" r="3"/><circle cx="100" cy="130" r="3.5"/><circle cx="20" cy="170" r="3"/><circle cx="180" cy="175" r="3"/></g><path d="M52 60h24M52 60v24M148 60h-24M148 60v24M52 190h24M52 190v-24M148 190h-24M148 190v-24" stroke="#FFB6D9" stroke-width="3" fill="none" stroke-linecap="round"/></svg><div class="scanl"></div></div></div>
<section><h2>${t('honest')}</h2><div class="two"><div class="gl"><ul>${t('yes').map(x => `<li>${x}</li>`).join('')}</ul></div><div class="gl"><ul>${t('no').map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>`;
const gate = () => `<div class="em"><p>${t('gate')}</p><button class="btn" data-auth="login">${t('login')}</button> <button class="btn s" data-auth="reg">${t('reg')}</button></div>`;
const dash = () => `<h2 style="margin-top:26px">${t('dash')}</h2><div class="dash"><div class="stk">
<div class="gl"><h3>${t('ph')}</h3><p style="color:var(--mut);margin:0 0 12px">${t('phd')}</p><input type="file" id="fi" accept="image/jpeg,image/png,image/webp" hidden><button class="btn" id="pk">${t('pick')}</button><div class="err" id="e1"></div>
<div class="ph">${S.photos.map(p => `<figure><img src="/api/photos/${p.id}/file" alt="${esc(p.name)}"><button data-rp="${p.id}" aria-label="Delete">×</button></figure>`).join('')}</div></div>
<div class="gl"><h3>${t('ac')}</h3><p style="color:var(--mut);margin:0">${t('acd')}</p><label for="uf">${t('url')}</label><input id="uf" type="url" dir="ltr" placeholder="https://www.instagram.com/yourname"><div class="err" id="e2"></div><button class="btn" id="ad">${t('add')}</button>
${S.acc.map(a => `<div class="li"><span><b>${esc(a.platform)}</b> @${esc(a.username)}<div class="lk">${esc(a.url)}</div></span><button class="btn s sm" data-ra="${a.id}">×</button></div>`).join('')}</div></div>
<div class="stk"><div class="gl"><h3>${t('sc')}</h3><p class="${S.st.matching ? '' : 'err'}" style="margin:0 0 6px">${t('svc')}: ${S.st.matching ? t('svcon') : t('svcoff')}<br><span style="color:var(--mut)">${S.st.email ? t('mailon') : t('mailoff')}</span></p>
<label for="sp">${t('selp')}</label><select id="sp">${S.photos.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
<label style="font-weight:400"><input type="checkbox" id="cs">${t('consent')}</label><div class="err" id="e3"></div><button class="btn" id="rn" ${S.busy || !S.st.matching || !S.photos.length ? 'disabled' : ''}>${S.busy ? t('busy') : t('run')}</button></div>
<div class="gl"><h3>${t('hist')}</h3>${S.scans.length ? S.scans.map(s => `<div class="li"><span>${fmt(s.ts)}<div class="lk">${s.error ? esc(s.error) : ''}</div></span><span class="badge ${s.status == 'failed' ? 'x' : ''}">${t(s.status)}${s.status == 'done' ? ' · ' + s.found + ' ' + t('found') : ''}</span></div>`).join('') : `<p style="color:var(--mut);margin:0">${t('none')}</p>`}</div>
<button class="btn s sm" id="dl">${t('del')}</button></div></div>`;
const card = f => `<div class="gl fd ${f.status == 'confirmed' ? 'cf' : f.status == 'incorrect' ? 'inc' : ''}"><div class="h"><b>${f.platform ? esc(f.platform) + ' · @' + esc(f.username) : t('nouser')}</b><span class="badge ${f.status == 'confirmed' ? 'c' : f.status == 'incorrect' ? 'x' : ''}">${t('st_' + f.status)}</span></div>
<div class="meta">${t('disc')}: ${fmt(f.ts)} · ${t('lvl')}: ${t('lv_' + f.level)}<br>${t('lvnote')}</div>
<div class="row">${f.profile ? `<a class="btn" href="${esc(f.profile)}" target="_blank" rel="noopener noreferrer nofollow">${t('visit')}</a>` : `<span class="err" style="margin:0">${t('unavail')}</span>`}<a class="btn s" href="${esc(f.page)}" target="_blank" rel="noopener noreferrer nofollow">${t('src')}</a></div>
<div class="meta">${t('pg')}:<div class="lk">${esc(f.page)}</div></div>
<div class="row">${f.status != 'confirmed' ? `<button class="btn s sm" data-fs="${f.id}:confirmed">${t('confirm')}</button>` : ''}${f.status != 'incorrect' ? `<button class="btn s sm" data-fs="${f.id}:incorrect">${t('report')}</button>` : ''}${f.status != 'potential' ? `<button class="btn s sm" data-fs="${f.id}:potential">${t('undo')}</button>` : ''}</div></div>`;
const finds = () => `<h2 style="margin-top:26px">${t('finds')}</h2>` + (S.fin.length ? S.fin.map(card).join('') : `<div class="em">${t('fnone')}</div>`);
function render() { chrome(); const r = route(); $('#app').innerHTML = r == 'home' ? home() : !S.me ? gate() : r == 'dashboard' ? dash() : finds(); }
function form(mode) {
  const d = $('#dlg'), R = mode == 'reg';
  d.innerHTML = `<h3>${R ? t('reg') : t('login')}</h3>${R ? `<label for="fn">${t('nm')}</label><input id="fn" autocomplete="name">` : ''}<label for="fe">${t('em')}</label><input id="fe" type="email" dir="ltr" autocomplete="email"><label for="fp">${t('pw')}</label><input id="fp" type="password" autocomplete="${R ? 'new' : 'current'}-password"><div class="err" id="fr"></div><div class="row"><button class="btn" id="fg">${R ? t('reg') : t('login')}</button><button class="btn s" id="fc">${t('cancel')}</button></div>`;
  d.showModal(); $('#fc').onclick = () => d.close();
  $('#fg').onclick = async () => { try { await api(R ? 'register' : 'login', { body: { name: R ? $('#fn').value : undefined, email: $('#fe').value, password: $('#fp').value } }); d.close(); location.hash = 'dashboard'; await load(); } catch (e) { $('#fr').textContent = em(e); } };
}
const run = async (fn, errId) => { try { await fn(); } catch (e) { if (e.code == 'unauthenticated') { S.me = null; render(); } else if ($(errId)) $(errId).textContent = em(e); else toast(em(e)); } };
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id == 'lang') { S.lang = S.lang == 'ar' ? 'en' : 'ar'; localStorage.setItem('fs_lang', S.lang); render(); }
  else if (b.id == 'auth') { if (S.me) { await api('logout', { method: 'POST' }).catch(() => 0); S.me = null; location.hash = 'home'; render(); } else form('login'); }
  else if (b.id == 'bell') { const n = $('#np'); if (n.hidden) n.innerHTML = `<ul>${S.notes.length ? S.notes.slice(0, 8).map(x => `<li>${x.read ? '' : '● '}${x.n} ${t('nf')} · ${fmt(x.ts)}</li>`).join('') : `<li>${t('nonew')}</li>`}</ul><button class="btn s sm" id="mr">${t('mr')}</button> <button class="btn sm" data-go="findings">${t('view')}</button>`; n.hidden = !n.hidden; }
  else if (b.id == 'mr') run(async () => { await api('notifications/read', { method: 'POST' }); S.notes.forEach(n => n.read = 1); render(); });
  else if (b.dataset.go) { location.hash = b.dataset.go; render(); }
  else if (b.dataset.auth) form(b.dataset.auth);
  else if (b.id == 'pk') $('#fi').click();
  else if (b.dataset.rp) run(async () => { await api('photos/' + b.dataset.rp, { method: 'DELETE' }); await load(); });
  else if (b.id == 'ad') run(async () => { await api('accounts', { body: { url: $('#uf').value } }); await load(); }, '#e2');
  else if (b.dataset.ra) run(async () => { await api('accounts/' + b.dataset.ra, { method: 'DELETE' }); await load(); });
  else if (b.dataset.fs) run(async () => { const [id, status] = b.dataset.fs.split(':'); await api(`findings/${id}/status`, { body: { status } }); S.fin.find(f => f.id == id).status = status; render(); toast(t('thanks')); });
  else if (b.id == 'dl') { if (confirm(t('conf'))) run(async () => { await api('me', { method: 'DELETE' }); S.me = null; location.hash = 'home'; render(); }); }
  else if (b.id == 'rn') {
    S.busy = true; render(); const c = $('#cs'); 
    try { await api('scans', { body: { photoId: +$('#sp').value, consent: $('#cs').checked } }); }
    catch (er) { S.busy = false; await load(); if (er.code == 'unauthenticated') { S.me = null; render(); } else $('#e3') ? $('#e3').textContent = em(er) : toast(em(er)); return; }
    S.busy = false; await load(); location.hash = 'findings'; render();
  }
});
document.addEventListener('change', e => {
  if (e.target.id != 'fi' || !e.target.files[0]) return; const fd = new FormData(); fd.append('photo', e.target.files[0]);
  run(async () => { await api('photos', { body: fd }); await load(); }, '#e1');
});
addEventListener('hashchange', render);
(() => { // animated pink network background
  const c = $('#net'), x = c.getContext('2d'); let W, H, P = [];
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; P = Array.from({ length: Math.min(60, W * H / 22000 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 })); };
  const dr = () => { x.clearRect(0, 0, W, H); for (const p of P) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; }
    for (let i = 0; i < P.length; i++) { for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y); if (d < 150) { x.strokeStyle = `rgba(255,45,149,${.22 * (1 - d / 150)})`; x.beginPath(); x.moveTo(P[i].x, P[i].y); x.lineTo(P[j].x, P[j].y); x.stroke(); } } x.fillStyle = 'rgba(255,105,180,.8)'; x.beginPath(); x.arc(P[i].x, P[i].y, 1.8, 0, 7); x.fill(); } };
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches; rs(); dr(); addEventListener('resize', () => { rs(); dr(); });
  if (!rm) (function l() { dr(); requestAnimationFrame(l); })();
})();
load();
