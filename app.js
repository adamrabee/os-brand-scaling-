import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

/* ================= CONFIG ================= */
const SB_URL = 'https://gtnuwiycejbkarhkxlwe.supabase.co';
const SB_KEY = 'sb_publishable_xRNhT8D4wAEinKqx0f5onw_NK60f02H';
const sb = createClient(SB_URL, SB_KEY);

const STAGES = [
  ['prospect','PROSPECT','في القائمة'],['dm_sent','DM SENT','تمت المراسلة'],['replied','REPLIED','رد'],['free_trial','FREE TRIAL','تجربة مجانية'],
  ['lead','LEAD','عميل محتمل'],['negotiation','NEGOTIATION','تفاوض'],['contract_signed','CONTRACT SIGNED','تم التعاقد'],
  ['onboarding','ONBOARDING','استقبال'],['research','RESEARCH & STRATEGY','بحث واستراتيجية'],['execution','EXECUTION','تنفيذ'],
  ['optimization','OPTIMIZATION','تحسين'],['monthly_review','MONTHLY REVIEW','مراجعة شهرية'],['renewal','RENEWAL','تجديد'],
  ['lost','LOST','رفض / اختفى'],['paused','PAUSED','متوقف'],['churned','CHURNED','منتهي']];
const STG = Object.fromEntries(STAGES.map(s => [s[0], s]));
const PIPE = STAGES.slice(0, 13).map(s => s[0]);
const PRE = ['prospect','dm_sent','replied','free_trial','lead','negotiation'];
const INACTIVE = ['lost','paused','churned'];
const ACTIVE = ['contract_signed','onboarding','research','execution','optimization','monthly_review','renewal'];
const PRI = [['high','عالية'],['medium','متوسطة'],['low','منخفضة']];
const TST = [['todo','To Do'],['progress','In Progress'],['review','Review'],['done','Completed']];
const REC = [['none','بدون'],['daily','يومي'],['weekly','أسبوعي'],['monthly','شهري']];
const EXP_CAT = [['software','Software'],['employees','Employees'],['freelancers','Freelancers'],['marketing','Marketing'],['other','Other']];
const PAY_ST = [['pending','Pending'],['paid','Paid'],['overdue','Overdue']];
const PAY_KIND = [['retainer','اشتراك'],['share','حصة %'],['other','أخرى']];
const CR_KIND = [['creative','Ad Creative'],['hook','Hook'],['angle','Angle'],['ugc','UGC'],['competitor','Competitor Ad']];
const CR_TYPE = ['', 'UGC', 'Static', 'Video', 'Carousel', 'AI Static', 'AI Video'];
const CR_ST = [['testing','Testing'],['winner','Winner'],['average','Average'],['loser','Loser']];
const FILE_KIND = [['contract','Contract'],['brand','Brand'],['asset','Asset'],['report','Report'],['other','Other']];
const TRIAL_RES = [['','—'],['pending','جارية'],['success','نجحت'],['fail','ما نجحت']];
const OUT_KIND = [['dm','DM'],['followup','متابعة'],['reply','رد منه'],['call','مكالمة'],['email','إيميل']];
const TPL_CAT = [['dm','أول DM'],['followup','متابعة'],['reply','رد على سؤال'],['offer','العرض'],['other','أخرى']];
const CT_ST = [['idea','Idea'],['script','Script'],['filming','Filming'],['editing','Editing'],['scheduled','Scheduled'],['posted','Posted']];
const CT_PLAT = ['','Instagram','TikTok','Instagram + TikTok','YouTube Shorts','Snapchat','LinkedIn'];
const CT_FMT = ['','Reel','Carousel','Post','Story','Video','Live'];
const CT_TYPE = ['','Educational','Case Study','Results / Proof','Behind the Scenes','Offer','Personal','Tips','Trend'];
const DEF_TEMPLATES = [
  ['أول DM','dm','هلا [اسم البراند] 👋\nتابعت حسابكم وعجبني [منتج / تفصيلة] — شغلكم يستاهل يوصل لناس أكثر.\nأنا آدم من UPSCALE، أشتغل على إعلانات ومحتوى البراندات عشان أزيد مبيعاتها.\nعرضي بسيط: بدون أي مبلغ مقدم، نبدأ بتجربة مجانية، وإذا جبت لكم مبيعات زيادة آخذ 15% من الزيادة بس.\nوكهدية جهزت لكم [دليل مجاني / فوتوشوت AI لأحد منتجاتكم] بدون أي التزام.\nيناسبك أرسله لك؟'],
  ['متابعة','followup','هلا [الاسم]، أتمنى أموركم طيبة 🌿\nحبيت أتابع معك بخصوص رسالتي السابقة — العرض ما زال قائم: تجربة مجانية وبدون أي مبلغ مقدم.\nإذا تبي أرسل لك [الهدية] تشوف مستوى الشغل أول. وش رايك؟'],
  ['رد على "وش يعني 15%؟"','reply','سؤال ممتاز 👌\nنحسب متوسط مبيعاتكم الشهرية قبل ما نبدأ (الأساس)، وأي مبيعات فوق هذا الرقم هي «المبيعات الإضافية».\nآخذ 15% من الإضافي بس — يعني إذا ما زادت مبيعاتكم ما تدفعون شي.\nمثال: متوسطكم 20,000 ريال، والشهر صار 30,000 ← الزيادة 10,000 ← حصتي 1,500 ريال، والباقي لكم.\nميزانية الإعلانات تكون من حسابكم وتشوفونها بأنفسكم.']];
const DEF_ONBOARD = ['جمع بيانات الدخول (Business Manager / Ad account / Pixel)','استلام صور ومحتوى البراند','مكالمة Kickoff','Competitor Research','Market & Customer Research','مراجعة المتجر وتجربة الشراء','إعداد التتبع والبكسل','خطة الشهر الأول','تجهيز أول دفعة كريتيف','إطلاق الحملات'];
const DEF_MONTHLY = ['Review Previous Month','Analyze Campaign Performance','Identify Winning Creatives','Identify Losing Creatives','Create New Growth Strategy','Set Monthly Goals','Define Testing Plan','Execute Campaigns','Weekly Optimization','End-of-Month Analysis'];
const RESEARCH = [['competitor','Competitor Research'],['market','Market Research'],['customer','Customer Research'],['product','Product Research'],['swot_s','Strengths'],['swot_w','Weaknesses'],['swot_o','Opportunities'],['swot_t','Threats'],['positioning','Brand Positioning'],['growth','Growth Opportunities'],['ideas','Notes & Ideas']];
const NAV = [
  ['overview','Overview','نظرة عامة'],['clients','Clients','العملاء'],['pipeline','Leads & Pipeline','العملاء المحتملين'],['outreach','Outreach Messages','مكتبة الرسائل'],['tasks','Tasks & Projects','المهام'],
  ['research','Brand Research','أبحاث البراند'],['creatives','Creative Library','مكتبة الإعلانات'],['campaigns','Campaigns','الحملات'],['analytics','Analytics','التحليلات'],
  ['monthly','Monthly Operations','العمليات الشهرية'],['finance','Financial Management','المالية'],['meetings','Meetings & Notes','الاجتماعات'],['content','Content Calendar','تقويم المحتوى'],['files','Files & Resources','الملفات'],
  ['ai','AI Assistant','المساعد الذكي'],['settings','Settings','الإعدادات']];

/* ================= UTILS ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const N = v => { if (v === '' || v == null) return null; const x = parseFloat(v); return isNaN(x) ? null : x; };
const fmt = (v, d = 0) => v == null || !isFinite(v) ? '—' : Number(v).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const money = v => v == null || !isFinite(v) ? '—' : fmt(v) + ' ' + cur();
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const thisMonth = () => today().slice(0, 7);
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const addMonths = (m, n) => { let [y, mo] = m.split('-').map(Number); mo += n; while (mo > 12) { mo -= 12; y++; } while (mo < 1) { mo += 12; y--; } return y + '-' + pad(mo); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
const MN = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const mLabel = m => m ? MN[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4) : '—';
const dLabel = d => d ? d.slice(8, 10) + ' ' + MN[+d.slice(5, 7) - 1] : '—';
const div = (a, b) => (a != null && b) ? a / b : null;
const chg = (a, b) => (a != null && b) ? (a - b) / Math.abs(b) * 100 : null;
const uid = () => Math.random().toString(36).slice(2);
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} a.remove(); return ok; } }
let toastT;
function toast(t, bad) { const e = $('#toast'); e.textContent = t; e.className = 'toast on' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(() => e.className = 'toast', 1800); }

/* ================= DATA ================= */
const TABLES = ['clients','contracts','payments','expenses','cycles','tasks','campaigns','creatives','metrics','meetings','files','time_entries','settings','templates','outreach','content'];
const D = Object.fromEntries(TABLES.map(t => [t, []]));
D.activity = [];
let ME = null, PROFILE = null;
const setting = (k, def) => { const r = D.settings.find(s => s.key === k); return r ? r.value : def; };
const cur = () => setting('currency', 'SAR');
const cl = id => D.clients.find(c => c.id === id);
const cName = id => id ? (cl(id)?.brand || '—') : 'عام';

async function loadAll() {
  const res = await Promise.all(TABLES.map(t => (t === 'settings' ? sb.from(t).select('*') : sb.from(t).select('*').order('created_at', { ascending: true }).limit(5000)).then(r => r, e => ({ error: e }))));
  res.forEach((r, i) => { if (r.error && TABLES[i] !== 'settings') throw r.error; D[TABLES[i]] = r.data || []; });
  if (!D.settings.length) { const s = await sb.from('settings').select('*'); D.settings = s.data || []; }
  const a = await sb.from('activity').select('*').order('created_at', { ascending: false }).limit(400);
  D.activity = a.data || [];
}
async function log(action, entity, detail, client_id) {
  const { data } = await sb.from('activity').insert({ action, entity, detail: String(detail ?? '').slice(0, 200), client_id: client_id || null }).select().single();
  if (data) D.activity.unshift(data);
}
async function ins(table, obj, quiet) {
  const { data, error } = await sb.from(table).insert(obj).select().single();
  if (error) { toast(error.message, true); throw error; }
  D[table].push(data);
  if (!quiet && table !== 'activity') log('create', table, data.title || data.name || data.brand || data.month || '', data.client_id || (table === 'clients' ? data.id : null));
  return data;
}
async function upd(table, id, patch, quiet) {
  const { data, error } = await sb.from(table).update(patch).eq('id', id).select().single();
  if (error) { toast(error.message, true); throw error; }
  const i = D[table].findIndex(r => r.id === id); if (i > -1) D[table][i] = data;
  if (!quiet) log('update', table, data.title || data.name || data.brand || data.month || '', data.client_id || (table === 'clients' ? data.id : null));
  if (table === 'metrics' && ('revenue' in patch || 'month' in patch)) await syncShare(data.client_id, data.month);
  if (table === 'clients' && ('baseline' in patch || 'pct' in patch)) for (const m of D.metrics.filter(x => x.client_id === id)) await syncShare(id, m.month);
  return data;
}
/* 15% of extra sales */
function shareOf(clientId, month) {
  const c = cl(clientId); if (!c) return {};
  const rev = N(sumMetrics(month, clientId)?.revenue), base = N(c.baseline), pct = N(c.pct);
  const extra = rev != null && base != null ? Math.max(0, rev - base) : null;
  return { rev, base, pct, extra, share: extra != null && pct != null ? extra * pct / 100 : null };
}
async function syncShare(clientId, month) {
  if (!clientId || !month) return;
  const s = shareOf(clientId, month);
  const ex = D.payments.find(p => p.client_id === clientId && p.month === month && p.kind === 'share');
  if (s.share != null && s.share > 0) {
    const amount = Math.round(s.share * 100) / 100;
    if (!ex) await ins('payments', { client_id: clientId, month, kind: 'share', amount, status: 'pending', due_date: addMonths(month, 1) + '-05', note: `${fmt(s.pct)}% × ${fmt(s.extra)}` }, true);
    else if (ex.status !== 'paid' && N(ex.amount) !== amount) await upd('payments', ex.id, { amount, note: `${fmt(s.pct)}% × ${fmt(s.extra)}` }, true);
  } else if (ex && ex.status !== 'paid') await del('payments', ex.id);
}
async function del(table, id) {
  const row = D[table].find(r => r.id === id);
  const { error } = await sb.from(table).delete().eq('id', id);
  if (error) { toast(error.message, true); throw error; }
  D[table] = D[table].filter(r => r.id !== id);
  if (table === 'clients') TABLES.forEach(t => { if (D[t][0] && 'client_id' in D[t][0]) D[t] = D[t].filter(r => r.client_id !== id); });
  log('delete', table, row?.title || row?.name || row?.brand || '', table === 'clients' ? null : row?.client_id);
}
async function setSetting(key, value) {
  const { data, error } = await sb.from('settings').upsert({ key, value, updated_at: new Date().toISOString() }).select().single();
  if (error) { toast(error.message, true); return; }
  const i = D.settings.findIndex(s => s.key === key); if (i > -1) D.settings[i] = data; else D.settings.push(data);
}

/* ================= AUTOMATIONS ================= */
async function onStatusChange(c, prev) {
  if (c.status === prev) return;
  log('status', 'clients', `${STG[prev]?.[1] || prev} → ${STG[c.status]?.[1]}`, c.id);
  const td = today(), patch0 = {};
  if (c.status === 'dm_sent') { if (!D.outreach.some(o => o.client_id === c.id && o.kind === 'dm' && o.date === td)) await ins('outreach', { client_id: c.id, date: td, kind: 'dm' }, true); patch0.last_contact = td; if (!c.next_followup) patch0.next_followup = addDays(td, 3); }
  if (c.status === 'replied') { if (!D.outreach.some(o => o.client_id === c.id && o.kind === 'reply')) await ins('outreach', { client_id: c.id, date: td, kind: 'reply' }, true); patch0.last_contact = td; }
  if (c.status === 'free_trial') { if (!c.trial_start) patch0.trial_start = td; if (!c.trial_end) patch0.trial_end = addDays(td, 14); if (!c.trial_result) patch0.trial_result = 'pending'; }
  if (Object.keys(patch0).length) c = await upd('clients', c.id, patch0, true);
  if (['contract_signed','onboarding'].includes(c.status) && !c.onboarding_created) {
    const list = setting('onboarding_template', DEF_ONBOARD);
    const base = today();
    for (let i = 0; i < list.length; i++) await ins('tasks', { client_id: c.id, title: list[i], priority: i < 3 ? 'high' : 'medium', due: addDays(base, Math.ceil((i + 1) * 1.5)), status: 'todo', source: 'onboarding' }, true);
    const patch = { onboarding_created: true };
    if (!c.start_date) patch.start_date = base;
    await upd('clients', c.id, patch, true);
    if (!D.contracts.some(k => k.client_id === c.id)) await ins('contracts', { client_id: c.id, start_date: patch.start_date || c.start_date, end_date: c.end_date, value: c.retainer, status: 'active' }, true);
    log('auto', 'tasks', `Onboarding: ${list.length} tasks`, c.id);
    toast(`تم إنشاء ${list.length} مهام Onboarding`);
  }
  if (ACTIVE.includes(c.status) && c.status !== 'contract_signed') await ensureCycles(thisMonth(), [c]);
}
async function ensureCycles(month, list) {
  const items = setting('monthly_template', DEF_MONTHLY);
  const targets = (list || D.clients.filter(c => ACTIVE.includes(c.status))).filter(c => !D.cycles.some(y => y.client_id === c.id && y.month === month));
  for (const c of targets) await ins('cycles', { client_id: c.id, month, items: items.map(t => ({ id: uid(), t, done: false })) }, true);
  if (targets.length) log('auto', 'cycles', `${mLabel(month)}: ${targets.length}`, null);
  return targets.length;
}
async function ensureMetricsRows(month) {
  for (const c of D.clients.filter(c => ACTIVE.includes(c.status))) {
    if (!D.metrics.some(m => m.client_id === c.id && m.month === month)) await ins('metrics', { client_id: c.id, month }, true);
  }
}
async function completeTask(t, done) {
  const patch = done ? { status: 'done', completed_at: new Date().toISOString() } : { status: 'todo', completed_at: null };
  await upd('tasks', t.id, patch);
  if (done && t.recurring !== 'none') {
    const base = t.due || today();
    const next = t.recurring === 'daily' ? addDays(base, 1) : t.recurring === 'weekly' ? addDays(base, 7) : addMonths(base.slice(0, 7), 1) + base.slice(7);
    await ins('tasks', { client_id: t.client_id, title: t.title, priority: t.priority, due: next, status: 'todo', notes: t.notes, links: t.links, recurring: t.recurring, source: 'recurring' }, true);
  }
}
function notifications() {
  const td = today(), out = [];
  const days = +setting('renewal_days', 30);
  D.tasks.filter(t => t.status !== 'done' && t.due && t.due < td).forEach(t => out.push(['bad', 'Overdue', t.title, cName(t.client_id), '#/tasks']));
  D.tasks.filter(t => t.status !== 'done' && t.due === td).forEach(t => out.push(['warn', 'Today', t.title, cName(t.client_id), '#/tasks']));
  D.meetings.filter(m => m.date && (m.date === td || m.date === addDays(td, 1))).forEach(m => out.push(['info', m.date === td ? 'Meeting today' : 'Meeting tomorrow', m.title + (m.time ? ' · ' + m.time : ''), cName(m.client_id), '#/meetings']));
  D.clients.filter(c => ACTIVE.includes(c.status) && c.end_date && daysBetween(td, c.end_date) <= days).forEach(c => { const n = daysBetween(td, c.end_date); out.push([n < 0 ? 'bad' : 'warn', 'Contract', n < 0 ? `انتهى من ${-n} يوم` : `ينتهي بعد ${n} يوم`, c.brand, '#/c/' + c.id + '/finance']); });
  D.payments.filter(p => p.status !== 'paid' && p.due_date && p.due_date < td).forEach(p => out.push(['bad', 'Payment', money(N(p.amount)), cName(p.client_id), '#/finance']));
  D.clients.filter(c => !INACTIVE.includes(c.status) && c.next_followup && c.next_followup <= td).forEach(c => out.push([c.next_followup < td ? 'bad' : 'warn', 'Follow-up', c.brand, STG[c.status]?.[1] || '', '#/c/' + c.id + '/info']));
  D.clients.filter(c => c.status === 'free_trial' && c.trial_end && c.trial_end <= td && (!c.trial_result || c.trial_result === 'pending')).forEach(c => out.push(['warn', 'Trial ended', c.brand, 'سجّل النتيجة', '#/c/' + c.id + '/info']));
  return out;
}

/* ================= FINANCE HELPERS ================= */
const payMonth = p => p.month || (p.paid_date ? p.paid_date.slice(0, 7) : p.due_date ? p.due_date.slice(0, 7) : null);
function revenueOf(month, clientId) { return D.payments.filter(p => p.status === 'paid' && payMonth(p) === month && (!clientId || p.client_id === clientId)).reduce((a, p) => a + (N(p.amount) || 0), 0); }
function expensesOf(month) {
  return D.expenses.filter(e => e.date && (e.recurring ? e.date.slice(0, 7) <= month : e.date.slice(0, 7) === month)).reduce((a, e) => a + (N(e.amount) || 0), 0);
}
function outstanding(clientId) { return D.payments.filter(p => p.status !== 'paid' && (!clientId || p.client_id === clientId)).reduce((a, p) => a + (N(p.amount) || 0), 0); }
const mrr = () => D.clients.filter(c => ACTIVE.includes(c.status)).reduce((a, c) => a + (N(c.retainer) || 0), 0);
function metricCalc(m) {
  if (!m) return {};
  const r = N(m.revenue), s = N(m.ad_spend), o = N(m.orders), se = N(m.sessions), nc = N(m.new_customers), rc = N(m.returning_customers), cg = N(m.cogs);
  return { revenue: r, spend: s, orders: o, sessions: se, roas: div(r, s), cpa: div(s, o), cac: div(s, nc), aov: div(r, o), cr: se ? div(o, se) * 100 : null, returning: rc, retPct: (rc != null && (nc || rc)) ? rc / ((nc || 0) + rc) * 100 : null, profit: (r != null && s != null && cg != null) ? r - s - cg : null, goal: N(m.goal) };
}
function sumMetrics(month, clientId) {
  const rows = D.metrics.filter(m => m.month === month && (!clientId || m.client_id === clientId));
  if (!rows.length) return null;
  const s = k => { const v = rows.map(r => N(r[k])).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) : null; };
  return { revenue: s('revenue'), ad_spend: s('ad_spend'), orders: s('orders'), sessions: s('sessions'), new_customers: s('new_customers'), returning_customers: s('returning_customers'), cogs: s('cogs'), goal: s('goal') };
}

/* ================= MODAL ================= */
function modal(title, html, { ok = 'حفظ', danger = false, wide = false, noCancel = false, onOpen } = {}) {
  return new Promise(res => {
    const m = $('#modal'); $('#mT').textContent = title; $('#mB').innerHTML = html;
    $('.mbox').style.maxWidth = wide ? '720px' : '460px';
    const okB = $('#mOk'), no = $('#mNo');
    okB.textContent = ok; okB.style.display = ok ? '' : 'none'; no.style.display = noCancel ? 'none' : '';
    okB.style.background = danger ? 'var(--bad)' : ''; okB.style.borderColor = danger ? 'var(--bad)' : '';
    m.classList.add('on'); bindDP($('#mB'));
    const f = $('#mB input:not([readonly]),#mB textarea'); if (f) f.focus();
    const done = v => { m.classList.remove('on'); dpClose(); okB.onclick = no.onclick = m.onmousedown = null; document.removeEventListener('keydown', kd); res(v); };
    const kd = e => { if (e.key === 'Escape') done(null); if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); okB.click(); } };
    document.addEventListener('keydown', kd);
    okB.onclick = () => { const o = {}; $$('#mB [name]').forEach(i => o[i.name] = i.type === 'checkbox' ? i.checked : i.value); done(o); };
    if (onOpen) onOpen($('#mB'), done);
    no.onclick = () => done(null);
    m.onmousedown = e => { if (e.target === m) done(null); };
  });
}
const confirmBox = (t) => modal(t, '', { ok: 'حذف', danger: true }).then(r => !!r);

/* fields: [name,label,type,opts,cls] types: text,num,date,month,area,sel,chk,client */
function fld(def, v = {}) {
  const [k, l, t = 'text', o, cls = ''] = def;
  const val = v[k] ?? '';
  if (t === 'sel' || t === 'client') {
    const opts = t === 'client' ? [['', o === 'req' ? '— اختر —' : 'عام / بدون عميل'], ...D.clients.slice().sort((a, b) => (a.brand || '').localeCompare(b.brand || '')).map(c => [c.id, c.brand || '—'])] : o.map(x => Array.isArray(x) ? x : [x, x]);
    return `<div class="f ${cls}"><label>${l}</label><select name="${k}" data-k="${k}">${opts.map(([a, b]) => `<option value="${esc(a)}" ${String(val) === String(a) ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>`;
  }
  if (t === 'area') return `<div class="f ${cls}"><label>${l}</label><textarea name="${k}" data-k="${k}">${esc(val)}</textarea></div>`;
  if (t === 'chk') return `<div class="f ${cls}"><label><input type="checkbox" name="${k}" data-k="${k}" ${val ? 'checked' : ''} style="width:auto;margin-left:6px;accent-color:#A8E6C9">${l}</label></div>`;
  if (t === 'date' || t === 'month') return `<div class="f ${cls}"><label>${l}</label><input name="${k}" data-k="${k}" readonly data-dp="${t}" class="dpi ltr" placeholder="—" value="${esc(val)}"></div>`;
  return `<div class="f ${cls}"><label>${l}</label><input name="${k}" data-k="${k}" ${t === 'num' ? 'type="number" step="any"' : t === 'email' ? 'type="email"' : t === 'pass' ? 'type="password"' : ''} class="${t === 'ltr' ? 'ltr' : ''}" value="${esc(val)}"></div>`;
}
const numify = (o, keys) => { keys.forEach(k => { if (k in o) o[k] = N(o[k]); }); Object.keys(o).forEach(k => { if (o[k] === '') o[k] = null; }); return o; };

/* ================= DATE PICKER ================= */
let dpEl = null, dpIn = null;
function dpClose() { if (dpEl) { dpEl.remove(); dpEl = null; dpIn = null; } }
function dpSet(v) { const i = dpIn; i.value = v; i.dispatchEvent(new Event('change', { bubbles: true })); dpClose(); }
function dpOpen(inp) {
  dpClose(); dpIn = inp; const mode = inp.dataset.dp; const now = new Date(); let y, m; const v = inp.value;
  if (/^\d{4}-\d{2}/.test(v)) { y = +v.slice(0, 4); m = +v.slice(5, 7) - 1; }
  if (y == null || isNaN(y)) { y = now.getFullYear(); m = now.getMonth(); }
  dpEl = document.createElement('div'); dpEl.className = 'dp'; document.body.appendChild(dpEl);
  const td = today();
  const draw = () => {
    let g;
    if (mode === 'month') g = `<div class="g m">${MN.map((n, i) => { const val = y + '-' + pad(i + 1); return `<button class="d ${val === inp.value ? 's' : ''} ${val === td.slice(0, 7) ? 't' : ''}" data-v="${val}">${n}</button>`; }).join('')}</div>`;
    else {
      const first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), prev = new Date(y, m, 0).getDate();
      let c = ['S','M','T','W','T','F','S'].map(d => `<div class="wd">${d}</div>`).join('');
      for (let i = first - 1; i >= 0; i--) { const mm = m === 0 ? 12 : m, yy = m === 0 ? y - 1 : y; c += `<button class="d o" data-v="${yy}-${pad(mm)}-${pad(prev - i)}">${prev - i}</button>`; }
      for (let d = 1; d <= dim; d++) { const val = y + '-' + pad(m + 1) + '-' + pad(d); c += `<button class="d ${val === inp.value ? 's' : ''} ${val === td ? 't' : ''}" data-v="${val}">${d}</button>`; }
      const rest = (7 - (first + dim) % 7) % 7; for (let d = 1; d <= rest; d++) { const mm = m === 11 ? 1 : m + 2, yy = m === 11 ? y + 1 : y; c += `<button class="d o" data-v="${yy}-${pad(mm)}-${pad(d)}">${d}</button>`; }
      g = `<div class="g">${c}</div>`;
    }
    dpEl.innerHTML = `<div class="hd"><button class="nv" data-n="-1">‹</button><b>${mode === 'month' ? y : MN[m] + ' ' + y}</b><button class="nv" data-n="1">›</button></div>${g}<div class="ft"><button data-x="clear">مسح</button><button data-x="today">${mode === 'month' ? 'هذا الشهر' : 'اليوم'}</button></div>`;
    $$('[data-n]', dpEl).forEach(b => b.onclick = e => { e.stopPropagation(); const n = +b.dataset.n; if (mode === 'month') y += n; else { m += n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } } draw(); });
    $$('[data-v]', dpEl).forEach(b => b.onclick = e => { e.stopPropagation(); dpSet(b.dataset.v); });
    $('[data-x=clear]', dpEl).onclick = e => { e.stopPropagation(); dpSet(''); };
    $('[data-x=today]', dpEl).onclick = e => { e.stopPropagation(); dpSet(mode === 'month' ? td.slice(0, 7) : td); };
  };
  draw();
  const r = inp.getBoundingClientRect(); let left = r.right + scrollX - 272; if (left < 8) left = 8; if (left + 280 > innerWidth) left = innerWidth - 280;
  let top = r.bottom + scrollY + 6; if (r.bottom + dpEl.offsetHeight + 10 > innerHeight && r.top > dpEl.offsetHeight + 10) top = r.top + scrollY - dpEl.offsetHeight - 6;
  dpEl.style.left = left + 'px'; dpEl.style.top = top + 'px';
  dpEl.addEventListener('mousedown', e => e.stopPropagation());
}
function bindDP(root) { $$('[data-dp]', root).forEach(i => i.onclick = e => { e.stopPropagation(); if (dpIn === i) dpClose(); else dpOpen(i); }); }
document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('[data-dp]')) return; dpClose(); });
addEventListener('resize', dpClose);

/* ================= EDITABLE TABLE ================= */
/* cols: {k,l,t:text|num|date|month|sel|chk|client|out,o,f(row),w} */
function edTable(table, rows, cols, { empty = 'فارغ', del: canDel = true } = {}) {
  return `<div class="wrap scroll"><table class="ed" data-table="${table}"><thead><tr>${cols.map(c => `<th>${c.l}</th>`).join('')}${canDel ? '<th></th>' : ''}</tr></thead><tbody>
  ${rows.map(r => `<tr data-id="${r.id}">${cols.map(c => cell(c, r)).join('')}${canDel ? `<td><button class="x" data-rdel="${r.id}" title="حذف">✕</button></td>` : ''}</tr>`).join('')}
  </tbody></table>${rows.length ? '' : `<div class="empty">${empty}</div>`}</div>`;
}
function cell(c, r) {
  const v = r[c.k] ?? '';
  const st = c.w ? ` style="min-width:${c.w}px"` : '';
  if (c.t === 'out') return `<td class="out">${c.f(r)}</td>`;
  if (c.t === 'chk') return `<td class="chk"><input type="checkbox" data-f="${c.k}" ${v ? 'checked' : ''}></td>`;
  if (c.t === 'sel' || c.t === 'client') {
    const opts = c.t === 'client' ? [['', 'عام'], ...D.clients.map(x => [x.id, x.brand || '—'])] : c.o.map(x => Array.isArray(x) ? x : [x, x]);
    return `<td><select data-f="${c.k}"${st}>${opts.map(([a, b]) => `<option value="${esc(a)}" ${String(v) === String(a) ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></td>`;
  }
  if (c.t === 'date' || c.t === 'month') return `<td><input data-f="${c.k}" readonly data-dp="${c.t}" class="dpi ltr" placeholder="—" value="${esc(v)}"${st}></td>`;
  return `<td><input data-f="${c.k}" ${c.t === 'num' ? 'type="number" step="any"' : ''} value="${esc(v)}"${st}></td>`;
}
function bindEd(root, rerender, numKeys = []) {
  $$('table.ed', root).forEach(tb => {
    const table = tb.dataset.table;
    $$('[data-f]', tb).forEach(el => el.addEventListener('change', async () => {
      const id = el.closest('tr').dataset.id; const k = el.dataset.f;
      let v = el.type === 'checkbox' ? el.checked : el.value;
      if (el.type === 'number' || numKeys.includes(k)) v = N(v); else if (v === '') v = null;
      await upd(table, id, { [k]: v }, true); rerender();
    }));
    $$('[data-rdel]', tb).forEach(b => b.onclick = async () => { if (!(await confirmBox('حذف الصف؟'))) return; await del(table, b.dataset.rdel); rerender(); });
  });
  bindDP(root);
}

/* ================= SHELL ================= */
const app = $('#app');
let ROUTE = [];
function go(h) { if (location.hash === h) route(); else location.hash = h; }
addEventListener('hashchange', () => route());

function shell(active, content) {
  const nots = notifications();
  const counts = { tasks: D.tasks.filter(t => t.status !== 'done' && t.due && t.due <= today()).length, pipeline: D.clients.filter(c => PRE.includes(c.status)).length, clients: D.clients.filter(c => ACTIVE.includes(c.status)).length };
  app.innerHTML = `
  <div class="mnav"><img src="logo.png" alt="UPSCALE"><button class="btn" id="mBtn">☰</button></div>
  <div class="layout">
  <aside id="side">
    <img class="logo" src="logo.png" alt="UPSCALE" data-go="#/overview">
    <div class="mono">Agency OS</div>
    ${NAV.map(([k, en, ar], i) => `<div class="nav ${active === k ? 'on' : ''}" data-go="#/${k}"><span class="mono" style="margin:0;min-width:18px">${pad(i + 1)}</span><span>${ar}</span>${counts[k] ? `<span class="ct ${k === 'tasks' ? 'hot' : ''}">${counts[k]}</span>` : ''}</div>`).join('')}
    <div class="me"><b>${esc(PROFILE?.full_name || ME?.email || '')}</b><span class="ltr">${esc(ME?.email || '')}</span><div style="margin-top:8px"><button class="btn sm" id="logout">تسجيل خروج</button></div></div>
  </aside>
  <main>
    <div class="topbar">
      <div class="search"><input id="gs" placeholder="بحث في كل شيء…  ( / )" autocomplete="off"><div class="sres" id="gsr"></div></div>
      <div class="row">
        <div class="qa"><button class="btn pri" id="qaBtn">+ إضافة سريعة</button><div class="menu" id="qaMenu">
          <button data-qa="client">عميل</button><button data-qa="lead">عميل محتمل</button><button data-qa="task">مهمة</button><button data-qa="meeting">اجتماع</button><button data-qa="payment">دفعة</button><button data-qa="expense">مصروف</button><button data-qa="creative">إعلان / Hook</button><button data-qa="time">وقت</button></div></div>
        <div class="qa"><button class="btn bell" id="bell">🔔${nots.length ? `<span class="nb">${nots.length}</span>` : ''}</button><div class="menu wide" id="bellMenu">${nots.length ? nots.map(n => `<a class="ni ni-${n[0]}" href="${n[4]}"><small>${esc(n[1])}</small><b>${esc(n[2])}</b><span>${esc(n[3])}</span></a>`).join('') : '<div class="empty">لا توجد تنبيهات</div>'}</div></div>
      </div>
    </div>
    <div id="page">${content}</div>
  </main></div>`;
  $$('[data-go]').forEach(e => e.onclick = () => { $('#side').classList.remove('open'); go(e.dataset.go); });
  $('#mBtn').onclick = () => $('#side').classList.toggle('open');
  $('#logout').onclick = async () => { await sb.auth.signOut(); location.hash = '#/'; location.reload(); };
  const qa = $('#qaMenu'), bm = $('#bellMenu');
  $('#qaBtn').onclick = e => { e.stopPropagation(); bm.classList.remove('on'); qa.classList.toggle('on'); };
  $('#bell').onclick = e => { e.stopPropagation(); qa.classList.remove('on'); bm.classList.toggle('on'); };
  $$('[data-qa]').forEach(b => b.onclick = () => { qa.classList.remove('on'); quickAdd(b.dataset.qa); });
  bindSearch();
}
document.addEventListener('click', e => { if (!e.target.closest('.qa')) $$('.menu.on').forEach(m => m.classList.remove('on')); if (!e.target.closest('.search')) { const r = $('#gsr'); if (r) r.classList.remove('on'); } });
document.addEventListener('keydown', e => { if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName) && !$('#modal').classList.contains('on')) { e.preventDefault(); $('#gs')?.focus(); } });

function bindSearch() {
  const i = $('#gs'), r = $('#gsr');
  i.oninput = () => {
    const q = i.value.trim().toLowerCase(); if (q.length < 2) { r.classList.remove('on'); return; }
    const hit = s => String(s || '').toLowerCase().includes(q);
    const res = [];
    D.clients.filter(c => hit(c.brand) || hit(c.contact_name) || hit(c.niche) || hit(c.instagram)).slice(0, 6).forEach(c => res.push(['عميل', c.brand, STG[c.status]?.[1], '#/c/' + c.id + '/overview']));
    D.tasks.filter(t => hit(t.title) || hit(t.notes)).slice(0, 6).forEach(t => res.push(['مهمة', t.title, cName(t.client_id), '#/tasks?open=' + t.id]));
    D.creatives.filter(c => hit(c.name) || hit(c.hook) || hit(c.angle) || hit(c.product)).slice(0, 6).forEach(c => res.push(['إعلان', c.name || c.hook, cName(c.client_id), '#/creatives?open=' + c.id]));
    D.files.filter(f => hit(f.name)).slice(0, 5).forEach(f => res.push(['ملف', f.name, cName(f.client_id), '#/files']));
    D.meetings.filter(m => hit(m.title) || hit(m.notes)).slice(0, 5).forEach(m => res.push(['اجتماع', m.title, dLabel(m.date), '#/meetings']));
    D.campaigns.filter(c => hit(c.name)).slice(0, 5).forEach(c => res.push(['حملة', c.name, cName(c.client_id), '#/campaigns?client=' + c.client_id]));
    r.innerHTML = res.length ? res.map(x => `<a href="${x[3]}"><small>${x[0]}</small><b>${esc(x[1])}</b><span>${esc(x[2] || '')}</span></a>`).join('') : '<div class="empty">لا نتائج</div>';
    r.classList.add('on');
    $$('a', r).forEach(a => a.onclick = () => { r.classList.remove('on'); i.value = ''; });
  };
  i.onkeydown = e => { if (e.key === 'Escape') { i.value = ''; r.classList.remove('on'); i.blur(); } if (e.key === 'Enter') { const a = $('a', r); if (a) { location.hash = a.getAttribute('href'); r.classList.remove('on'); i.value = ''; } } };
}

/* ================= QUICK ADD / FORMS ================= */
const CLIENT_BASIC = [['contact_name','اسم العميل'],['brand','اسم البراند'],['niche','المجال'],['status','الحالة','sel',STAGES.map(s => [s[0], s[1] + ' · ' + s[2]])],['start_date','بداية التعاقد','date'],['end_date','نهاية التعاقد','date'],['retainer','الاشتراك الشهري','num'],['ad_budget','ميزانية الإعلانات','num'],['pct','النسبة %','num'],['baseline','Baseline (متوسط المبيعات قبل البدء)','num']];
async function addClient(lead) {
  const v = await modal(lead ? 'براند جديد (محتمل)' : 'عميل جديد', `<div class="form two">${(lead ? [['brand','اسم البراند'],['instagram','Instagram','ltr'],['status','المرحلة','sel',[...PRE.map(s => [s, STG[s][1]])]],['contact_name','اسم صاحب البراند'],['niche','المجال'],['lead_source','المصدر','sel',['','DM','Cold call','Email','Referral','Inbound','Other']],['phone','الجوال','ltr'],['next_followup','المتابعة القادمة','date']] : CLIENT_BASIC).map(f => fld(f, { status: lead ? 'prospect' : 'contract_signed', lead_source: lead ? 'DM' : '' })).join('')}</div>`, { ok: 'إضافة', wide: true });
  if (!v) return;
  if (!v.brand) return toast('اكتب اسم البراند', true);
  numify(v, ['retainer','ad_budget','pct','lead_value','baseline']);
  if (lead && !PRE.includes(v.status)) v.status = 'prospect';
  const c = await ins('clients', v);
  await onStatusChange(c, 'prospect');
  toast('تمت الإضافة');
  go(lead ? '#/pipeline' : '#/c/' + c.id + '/overview');
}
const TASK_F = [['title','المهمة','text','','w3'],['client_id','العميل','client'],['priority','الأولوية','sel',PRI],['due','الموعد النهائي','date'],['status','الحالة','sel',TST],['recurring','التكرار','sel',REC],['links','روابط','text','','w3'],['notes','ملاحظات','area','','w3']];
async function taskModal(t, preset = {}) {
  const v = await modal(t ? 'تعديل مهمة' : 'مهمة جديدة', `<div class="form two">${TASK_F.map(f => fld(f, t || { priority: 'medium', status: 'todo', recurring: 'none', ...preset })).join('')}</div>${t ? `<div class="row" style="margin-top:12px"><button class="btn del sm" id="tDel">حذف المهمة</button></div>` : ''}`, { wide: true, onOpen: (r, done) => { const b = $('#tDel', r); if (b) b.onclick = () => done('__del'); } });
  if (v === '__del') { if (await confirmBox('حذف المهمة؟')) { await del('tasks', t.id); return { deleted: true }; } return null; }
  if (!v) return null;
  if (!v.title) { toast('اكتب المهمة', true); return null; }
  numify(v, []);
  if (t) {
    const wasDone = t.status === 'done';
    const row = await upd('tasks', t.id, { ...v, completed_at: v.status === 'done' ? (t.completed_at || new Date().toISOString()) : null });
    if (!wasDone && v.status === 'done' && t.recurring !== 'none') { await upd('tasks', t.id, { status: 'todo' }, true); await completeTask(row, true); }
    return row;
  }
  return ins('tasks', v);
}
async function openTask(t) { if (!t) return; const r = await taskModal(t); if (r) keep(); }

async function quickAdd(kind) {
  const C = ROUTE[0] === 'c' ? ROUTE[1] : '';
  if (kind === 'client') return addClient(false);
  if (kind === 'lead') return addClient(true);
  if (kind === 'task') { const r = await taskModal(null, { client_id: C }); if (r) { toast('تمت الإضافة'); route(); } return; }
  if (kind === 'meeting') { const v = await modal('اجتماع جديد', `<div class="form two">${[['title','العنوان','text','','w3'],['client_id','العميل','client'],['date','التاريخ','date'],['time','الوقت (HH:MM)','ltr'],['link','الرابط','ltr'],['notes','ملاحظات','area','','w3']].map(f => fld(f, { client_id: C, date: today() })).join('')}</div>`, { wide: true }); if (v) { await ins('meetings', numify(v, [])); toast('تمت الإضافة'); route(); } return; }
  if (kind === 'payment') { const v = await modal('دفعة', `<div class="form two">${[['client_id','العميل','client','req'],['amount','المبلغ','num'],['month','عن شهر','month'],['due_date','تاريخ الاستحقاق','date'],['status','الحالة','sel',PAY_ST],['paid_date','تاريخ الدفع','date'],['note','ملاحظة','text','','w3']].map(f => fld(f, { client_id: C, month: thisMonth(), status: 'pending' })).join('')}</div>`, { wide: true }); if (v) { if (!v.client_id) return toast('اختر العميل', true); await ins('payments', numify(v, ['amount'])); toast('تمت الإضافة'); route(); } return; }
  if (kind === 'expense') { const v = await modal('مصروف', `<div class="form two">${[['name','البند'],['category','الفئة','sel',EXP_CAT],['amount','المبلغ','num'],['date','التاريخ','date'],['recurring','مصروف شهري متكرر','chk'],['note','ملاحظة']].map(f => fld(f, { date: today(), category: 'software' })).join('')}</div>`); if (v) { await ins('expenses', numify(v, ['amount'])); toast('تمت الإضافة'); route(); } return; }
  if (kind === 'creative') { const r = await creativeModal(null, { client_id: C }); if (r) route(); return; }
  if (kind === 'time') { const v = await modal('تسجيل وقت', `<div class="form two">${[['client_id','العميل','client'],['date','التاريخ','date'],['minutes','الدقائق','num'],['note','ملاحظة']].map(f => fld(f, { client_id: C, date: today() })).join('')}</div>`); if (v) { await ins('time_entries', numify(v, ['minutes'])); toast('تم'); route(); } }
}

/* ================= ROUTER ================= */
async function route() {
  dpClose();
  const h = location.hash.replace(/^#\/?/, '');
  const [path, qs] = h.split('?');
  ROUTE = path.split('/').filter(Boolean);
  const Q = Object.fromEntries(new URLSearchParams(qs || ''));
  if (!ME) return authPage(ROUTE[0] === 'signup' ? 'signup' : 'login');
  if (PROFILE?.role !== 'admin') return pendingPage();
  const p = ROUTE[0] || 'overview';
  const pages = { overview: pOverview, clients: pClients, c: pClient, pipeline: pPipeline, outreach: pOutreach, content: pContent, tasks: pTasks, research: pResearch, creatives: pCreatives, campaigns: pCampaigns, analytics: pAnalytics, monthly: pMonthly, finance: pFinance, meetings: pMeetings, files: pFiles, ai: pAI, settings: pSettings, activity: pActivity };
  const fn = pages[p] || pOverview;
  try { await fn(Q); } catch (err) { console.error(err); shell(p, `<div class="empty">خطأ: ${esc(err.message)}</div>`); }
  window.scrollTo?.(0, window.__keepY || 0); window.__keepY = 0;
}
const keep = () => { window.__keepY = scrollY; route(); };

/* ================= AUTH ================= */
function authPage(mode) {
  app.innerHTML = `<div class="auth"><div class="abox"><img src="logo.png" alt="UPSCALE"><div class="mono">Agency OS</div>
  ${mode === 'signup' ? fld(['full_name','الاسم']) : ''}${fld(['email','الإيميل','email'])}${fld(['password','كلمة المرور','pass'])}
  <div class="err" id="aerr"></div><button class="btn pri" id="ago">${mode === 'signup' ? 'إنشاء حساب' : 'تسجيل الدخول'}</button>
  <div class="alt">${mode === 'signup' ? '<a href="#/login">عندي حساب</a>' : '<a href="#/signup">إنشاء حساب</a>'}</div></div></div>`;
  const go2 = async () => {
    const email = $('[name=email]').value.trim(), password = $('[name=password]').value; const err = $('#aerr'); err.textContent = '';
    if (!email || password.length < 6) { err.textContent = 'الإيميل وكلمة مرور ٦ أحرف على الأقل'; return; }
    $('#ago').disabled = true;
    if (mode === 'signup') {
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: $('[name=full_name]').value.trim() }, emailRedirectTo: location.origin } });
      $('#ago').disabled = false;
      if (error) { err.textContent = error.message; return; }
      if (!data.session) { err.style.color = 'var(--ac)'; err.textContent = 'تم إنشاء الحساب — افتح الإيميل وأكّد الحساب، ثم سجّل الدخول.'; return; }
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      $('#ago').disabled = false;
      if (error) { err.textContent = error.message === 'Email not confirmed' ? 'الإيميل لم يتم تأكيده بعد' : 'بيانات الدخول غير صحيحة'; return; }
    }
    await boot();
  };
  $('#ago').onclick = go2;
  $$('.abox input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go2(); });
}
function pendingPage() {
  app.innerHTML = `<div class="auth"><div class="abox"><img src="logo.png" alt="UPSCALE"><div class="mono">Agency OS</div><p style="text-align:center;color:var(--mu)">الحساب بانتظار التفعيل من مدير النظام.</p><div class="alt"><button class="btn" id="lo">تسجيل خروج</button></div></div></div>`;
  $('#lo').onclick = async () => { await sb.auth.signOut(); location.reload(); };
}

/* ================= COMPONENTS ================= */
const badge = s => `<span class="badge"><span class="sdot s-${s}"></span>${STG[s]?.[1] || s}</span>`;
const kpi = (label, val, sub, cls = '') => `<div class="kpi"><small>${label}</small><b>${val}</b>${sub != null ? `<i class="${cls}">${sub}</i>` : ''}</div>`;
const chgTxt = (a, b, inverse) => { const c = chg(a, b); if (c == null) return [null, '']; const good = inverse ? c < 0 : c > 0; return [(c > 0 ? '▲ ' : '▼ ') + fmt(Math.abs(c), 1) + '% vs prev', good ? 'up' : 'down']; };
function taskRow(t, showClient = true) {
  const od = t.status !== 'done' && t.due && t.due < today();
  return `<div class="trow ${t.status === 'done' ? 'dn' : ''}" data-tid="${t.id}"><input type="checkbox" data-done="${t.id}" ${t.status === 'done' ? 'checked' : ''}><div class="tt"><b>${esc(t.title)}</b><span>${showClient ? esc(cName(t.client_id)) + ' · ' : ''}<em class="pr-${t.priority}">${PRI.find(p => p[0] === t.priority)?.[1] || ''}</em>${t.due ? ` · <em class="ltr ${od ? 'od' : ''}">${dLabel(t.due)}</em>` : ''}${t.recurring !== 'none' ? ' · ↻' : ''}</span></div></div>`;
}
function bindTaskRows(root) {
  $$('[data-done]', root).forEach(c => { c.onclick = e => e.stopPropagation(); c.onchange = async () => { const t = D.tasks.find(x => x.id === c.dataset.done); await completeTask(t, c.checked); keep(); }; });
  $$('.trow[data-tid]', root).forEach(r => r.onclick = () => openTask(D.tasks.find(t => t.id === r.dataset.tid)));
}
function barChart(months, series) {
  /* series: [{label,color,vals,type:'bar'|'line',axis:'l'|'r'}] */
  if (!series.some(s => s.vals.some(v => v))) return '<div class="card"><div class="empty">لا توجد بيانات بعد</div></div>';
  const W = 720, H = 240, P = { l: 52, r: 44, t: 16, b: 30 };
  const iw = W - P.l - P.r, ih = H - P.t - P.b;
  const bars = series.filter(s => s.type === 'bar'), lines = series.filter(s => s.type === 'line');
  const maxL = Math.max(1, ...bars.flatMap(s => s.vals.map(v => v || 0)));
  const maxR = Math.max(1, ...lines.flatMap(s => s.vals.map(v => v || 0)));
  const n = months.length || 1, gw = iw / n, bw = Math.min(26, (gw - 10) / Math.max(1, bars.length));
  let g = '';
  for (let i = 0; i <= 4; i++) { const y = P.t + ih - ih * i / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.07)"/><text x="${P.l - 8}" y="${y + 4}" fill="#5F7B75" font-size="10" text-anchor="end" font-family="IBM Plex Mono">${fmt(maxL * i / 4 / (maxL > 9999 ? 1000 : 1))}${maxL > 9999 ? 'k' : ''}</text>${lines.length ? `<text x="${W - P.r + 8}" y="${y + 4}" fill="#5F7B75" font-size="10" font-family="IBM Plex Mono">${fmt(maxR * i / 4, 1)}</text>` : ''}`; }
  months.forEach((m, i) => {
    const x0 = P.l + gw * i + (gw - bw * bars.length) / 2;
    bars.forEach((s, j) => { const v = s.vals[i] || 0; const h = ih * v / maxL; g += `<rect x="${x0 + j * bw}" y="${P.t + ih - h}" width="${bw - 3}" height="${h}" rx="3" fill="${s.color}"><title>${s.label}: ${fmt(v)}</title></rect>`; });
    g += `<text x="${P.l + gw * i + gw / 2}" y="${H - 10}" fill="#8EA7A1" font-size="10" text-anchor="middle" font-family="IBM Plex Mono">${mLabel(m).slice(0, 3)}</text>`;
  });
  lines.forEach(s => { const pts = s.vals.map((v, i) => v == null ? null : [P.l + gw * i + gw / 2, P.t + ih - ih * v / maxR]).filter(Boolean); if (pts.length) g += `<polyline fill="none" stroke="${s.color}" stroke-width="2" points="${pts.map(p => p.join(',')).join(' ')}"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${s.color}"/>`).join(''); });
  const lg = series.map(s => `<span><i style="background:${s.color}"></i>${s.label}</span>`).join('');
  return `<div class="card"><svg viewBox="0 0 ${W} ${H}" class="chart" direction="ltr">${g}</svg><div class="legend">${lg}</div></div>`;
}

/* ================= 01 OVERVIEW ================= */
async function pOverview() {
  const m = thisMonth(), td = today();
  if (D.clients.some(c => ACTIVE.includes(c.status))) { const n = await ensureCycles(m); if (n) toast(`تم إنشاء دورات ${mLabel(m)} لـ ${n} عملاء`); }
  const active = D.clients.filter(c => ACTIVE.includes(c.status));
  const rev = revenueOf(m), exp = expensesOf(m);
  const open = D.tasks.filter(t => t.status !== 'done');
  const overdue = open.filter(t => t.due && t.due < td);
  const doneM = D.tasks.filter(t => t.status === 'done' && t.completed_at && t.completed_at.slice(0, 7) === m);
  const days = +setting('renewal_days', 30);
  const ending = active.filter(c => c.end_date && daysBetween(td, c.end_date) <= days).sort((a, b) => a.end_date.localeCompare(b.end_date));
  const meets = D.meetings.filter(x => x.date && x.date >= td && x.date <= addDays(td, 7)).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  const focus = open.filter(t => t.due && t.due <= td).concat(open.filter(t => (!t.due || t.due > td) && t.priority === 'high')).slice(0, 12);
  const followups = D.clients.filter(c => !INACTIVE.includes(c.status) && c.next_followup && c.next_followup <= td).sort((a, b) => a.next_followup.localeCompare(b.next_followup));
  shell('overview', `
  <div class="top"><div><div class="mono">01 · Overview</div><h1>${esc(setting('agency_name', 'UPSCALE'))}</h1><div class="sub ltr">${dLabel(td)} ${td.slice(0, 4)}</div></div></div>
  <div class="kpis sec">
    ${kpi('ACTIVE CLIENTS', active.length)}${kpi('MONTHLY REVENUE', money(rev), 'MRR ' + money(mrr()))}${kpi('SHARE DUE · 15%', money(D.clients.reduce((s, c) => s + (shareOf(c.id, m).share || 0), 0)), 'Extra ' + fmt(D.clients.reduce((s, c) => s + (shareOf(c.id, m).extra || 0), 0)))}${kpi('MONTHLY EXPENSES', money(exp))}${kpi('NET PROFIT', money(rev - exp), null)}
    ${kpi('PENDING TASKS', open.length)}${kpi('OVERDUE TASKS', overdue.length, null)}${kpi('UPCOMING MEETINGS', meets.length, '7 days')}${kpi('CONTRACTS ENDING', ending.length, days + ' days')}${kpi('COMPLETED THIS MONTH', doneM.length)}
  </div>
  <div class="grid2">
    <div class="sec"><h3>متابعات اليوم · Follow-ups <span class="mono" style="margin:0">${followups.length}</span></h3><div class="card">${followups.length ? followups.map(c => `<div class="li fu" data-fu="${c.id}"><b class="ltr ${c.next_followup < td ? 'od' : ''}">${dLabel(c.next_followup)}</b><span><a href="#/c/${c.id}/info">${esc(c.brand)}</a> · <em>${STG[c.status][1]}</em>${c.last_contact ? ` · <em class="ltr">آخر تواصل ${dLabel(c.last_contact)}</em>` : ''}</span><span class="row" style="gap:4px"><button class="btn sm" data-fudone title="تم التواصل — المتابعة بعد 3 أيام">✓ تواصلت</button><button class="btn sm" data-fusnz title="أجّل يوم">+1</button></span></div>`).join('') : '<div class="empty">لا توجد متابعات اليوم</div>'}</div></div>
    ${outreachStats()}
    <div class="sec"><h3>Today's Focus <button class="btn sm" data-qa2="task">+ مهمة</button></h3><div class="card tl0">${focus.length ? focus.map(t => taskRow(t)).join('') : '<div class="empty">لا يوجد</div>'}</div></div>
    <div>
      <div class="sec"><h3>Upcoming Meetings</h3><div class="card">${meets.length ? meets.map(x => `<div class="li"><b class="ltr">${dLabel(x.date)} ${esc(x.time || '')}</b><span>${esc(x.title)}</span><em>${esc(cName(x.client_id))}</em></div>`).join('') : '<div class="empty">لا يوجد</div>'}</div></div>
      <div class="sec"><h3>Contracts Ending Soon</h3><div class="card">${ending.length ? ending.map(c => `<a class="li" href="#/c/${c.id}/finance"><b class="ltr">${dLabel(c.end_date)}</b><span>${esc(c.brand)}</span><em>${daysBetween(td, c.end_date)} يوم</em></a>`).join('') : '<div class="empty">لا يوجد</div>'}</div></div>

    </div>
  </div>
  <div class="grid2">
    <div class="sec"><h3>Clients</h3><div class="wrap scroll">${active.length ? `<table class="dt"><thead><tr><th>البراند</th><th>المرحلة</th><th>مهام مفتوحة</th><th>دورة الشهر</th></tr></thead><tbody>${active.map(c => { const cy = D.cycles.find(y => y.client_id === c.id && y.month === m); const p = cy ? Math.round(cy.items.filter(i => i.done).length / Math.max(1, cy.items.length) * 100) : null; return `<tr class="click" data-go="#/c/${c.id}/overview"><td>${esc(c.brand)}</td><td>${badge(c.status)}</td><td class="n">${D.tasks.filter(t => t.client_id === c.id && t.status !== 'done').length}</td><td class="n">${p == null ? '—' : p + '%'}</td></tr>`; }).join('')}</tbody></table>` : '<div class="empty">لا يوجد عملاء نشطين</div>'}</div></div>
    <div class="sec"><h3>Activity <a class="btn sm" href="#/activity">الكل</a></h3><div class="card">${actList(D.activity.slice(0, 10))}</div></div>
  </div>`);
  bindTaskRows($('#page'));
  bindFollowups($('#page'));
  $$('[data-qa2]').forEach(b => b.onclick = () => quickAdd(b.dataset.qa2));
  $$('#page [data-go]').forEach(e => e.onclick = () => go(e.dataset.go));
}
function actList(rows) {
  const A = { create: 'إضافة', update: 'تعديل', delete: 'حذف', status: 'تغيير مرحلة', auto: 'تلقائي' };
  return rows.length ? rows.map(a => `<div class="li"><b class="ltr">${dLabel(a.created_at.slice(0, 10))} ${a.created_at.slice(11, 16)}</b><span>${A[a.action] || a.action} · ${esc(a.entity)}${a.detail ? ' — ' + esc(a.detail) : ''}</span><em>${a.client_id ? esc(cName(a.client_id)) : ''}</em></div>`).join('') : '<div class="empty">لا يوجد</div>';
}
async function pActivity() {
  shell('overview', `<div class="top"><div><div class="mono">Activity Log</div><h1>سجل النشاط</h1></div></div><div class="card">${actList(D.activity)}</div>`);
}

/* ================= OUTREACH HELPERS ================= */
function giftBox(c, k, label) {
  return `<label class="gift ${c[k] ? 'on' : ''}"><input type="checkbox" data-gift="${k}" ${c[k] ? 'checked' : ''}><span>${c[k] ? '✅' : '⬜'} ${label}</span>${c[k] ? `<input data-k="${k}" readonly data-dp="date" class="dpi ltr" value="${esc(c[k])}">` : ''}</label>`;
}
function outreachStats() {
  const td = today(), target = +setting('dm_target', 50);
  const dmsToday = D.outreach.filter(o => o.date === td && o.kind === 'dm').length;
  const fuToday = D.outreach.filter(o => o.date === td && o.kind === 'followup').length;
  const contacted = new Set(D.outreach.filter(o => o.kind === 'dm').map(o => o.client_id));
  const replied = new Set(D.outreach.filter(o => o.kind === 'reply' && contacted.has(o.client_id)).map(o => o.client_id));
  const rate = contacted.size ? replied.size / contacted.size * 100 : null;
  const week = Array.from({ length: 7 }, (_, i) => addDays(td, i - 6)).map(d => D.outreach.filter(o => o.date === d && o.kind === 'dm').length);
  return `<div class="sec"><h3>Outreach · اليوم</h3><div class="card ost">
    <div class="ostt"><div><small class="mono" style="margin:0">DMs TODAY</small><b class="ltr">${dmsToday}<span> / ${target}</span></b></div><div><small class="mono" style="margin:0">REPLY RATE</small><b class="ltr">${rate == null ? '—' : fmt(rate, 1) + '%'}</b><em class="ltr">${replied.size} / ${contacted.size}</em></div><div><small class="mono" style="margin:0">FOLLOW-UPS TODAY</small><b class="ltr">${fuToday}</b></div></div>
    <div class="bar"><i style="width:${Math.min(100, dmsToday / Math.max(1, target) * 100)}%"></i></div>
    <div class="spark ltr">${week.map((v, i) => `<span title="${addDays(td, i - 6)}: ${v}"><i style="height:${Math.max(3, v / Math.max(1, target, ...week) * 34)}px"></i></span>`).join('')}</div></div></div>`;
}
function bindFollowups(root) {
  $$('[data-fu]', root).forEach(r => {
    const c = cl(r.dataset.fu);
    $('[data-fudone]', r).onclick = async e => { e.stopPropagation(); await ins('outreach', { client_id: c.id, date: today(), kind: 'followup' }, true); await upd('clients', c.id, { last_contact: today(), next_followup: addDays(today(), 3) }, true); toast('تم — المتابعة بعد 3 أيام'); keep(); };
    $('[data-fusnz]', r).onclick = async e => { e.stopPropagation(); await upd('clients', c.id, { next_followup: addDays(today(), 1) }, true); keep(); };
  });
}
function outreachLog(cid) {
  const list = D.outreach.filter(o => o.client_id === cid).sort((a, b) => (b.date + b.created_at).localeCompare(a.date + a.created_at));
  return `<div class="card">${list.length ? list.map(o => { const t = D.templates.find(x => x.id === o.template_id); return `<div class="li"><b class="ltr">${dLabel(o.date)}</b><span>${OUT_KIND.find(k => k[0] === o.kind)?.[1] || o.kind}${t ? ' · ' + esc(t.title) : ''}${o.note ? ' — ' + esc(o.note) : ''}</span><button class="x" data-odel="${o.id}">✕</button></div>`; }).join('') : '<div class="empty">لا يوجد</div>'}</div>`;
}
function bindOutreachLog(root) { $$('[data-odel]', root).forEach(b => b.onclick = async () => { if (await confirmBox('حذف السجل؟')) { await del('outreach', b.dataset.odel); keep(); } }); }
async function logMessage(c, preset = {}) {
  const v = await modal('تسجيل رسالة · ' + c.brand, `<div class="form two">${fld(['kind','النوع','sel',OUT_KIND], { kind: preset.kind || 'dm' })}${fld(['date','التاريخ','date'], { date: today() })}${fld(['template_id','الرسالة المستخدمة','sel',[['','—'], ...D.templates.map(t => [t.id, t.title])]], { template_id: preset.template_id || '' })}${fld(['next_followup','المتابعة القادمة','date'], { next_followup: addDays(today(), 3) })}${fld(['note','ملاحظة','text','','w3'])}</div>`, { ok: 'تسجيل' });
  if (!v) return;
  await ins('outreach', { client_id: c.id, date: v.date || today(), kind: v.kind, template_id: v.template_id || null, note: v.note || null }, true);
  const patch = { last_contact: v.date || today() };
  if (v.next_followup) patch.next_followup = v.next_followup;
  const prev = c.status;
  if (v.kind === 'dm' && c.status === 'prospect') patch.status = 'dm_sent';
  if (v.kind === 'reply' && ['prospect','dm_sent'].includes(c.status)) patch.status = 'replied';
  const n = await upd('clients', c.id, patch, true);
  if (patch.status) await onStatusChange(n, prev);
  else if (v.kind === 'reply' && !D.outreach.some(o => o.client_id === c.id && o.kind === 'reply')) {}
  toast('تم التسجيل'); keep();
}
async function quickDM(c) {
  const prev = c.status; const td = today();
  await ins('outreach', { client_id: c.id, date: td, kind: c.status === 'prospect' ? 'dm' : 'followup' }, true);
  const patch = { last_contact: td, next_followup: addDays(td, 3) }; if (c.status === 'prospect') patch.status = 'dm_sent';
  const n = await upd('clients', c.id, patch, true);
  if (patch.status) { /* outreach already logged */ log('status', 'clients', 'PROSPECT → DM SENT', c.id); }
  toast(prev === 'prospect' ? 'DM ✓' : 'متابعة ✓');
}

/* ================= 02 CLIENTS ================= */
async function pClients(Q) {
  const f = Q.f || 'active';
  const list = D.clients.filter(c => f === 'all' ? true : f === 'active' ? ACTIVE.includes(c.status) : f === 'leads' ? PRE.includes(c.status) : INACTIVE.includes(c.status));
  shell('clients', `
  <div class="top"><div><div class="mono">02 · Clients</div><h1>العملاء</h1></div><button class="btn pri" id="addC">+ عميل جديد</button></div>
  <div class="row sec">${[['active','نشط'],['leads','محتمل'],['inactive','LOST / متوقف / منتهي'],['all','الكل']].map(([k, l]) => `<button class="btn sm ${f === k ? 'on' : ''}" data-go="#/clients?f=${k}">${l} (${D.clients.filter(c => k === 'all' ? true : k === 'active' ? ACTIVE.includes(c.status) : k === 'leads' ? PRE.includes(c.status) : INACTIVE.includes(c.status)).length})</button>`).join('')}</div>
  <div class="wrap scroll">${list.length ? `<table class="dt"><thead><tr><th>البراند</th><th>العميل</th><th>المجال</th><th>المرحلة</th><th>البداية</th><th>النهاية</th><th>الاشتراك</th><th>الإعلانات</th><th>متأخرات</th></tr></thead><tbody>
  ${list.map(c => `<tr class="click" data-go="#/c/${c.id}/overview"><td>${esc(c.brand)}</td><td>${esc(c.contact_name || '—')}</td><td>${esc(c.niche || '—')}</td><td>${badge(c.status)}</td><td class="n">${dLabel(c.start_date)}</td><td class="n">${dLabel(c.end_date)}</td><td class="n">${fmt(N(c.retainer))}</td><td class="n">${fmt(N(c.ad_budget))}</td><td class="n">${fmt(outstanding(c.id)) || '—'}</td></tr>`).join('')}
  </tbody></table>` : '<div class="empty">لا يوجد</div>'}</div>`);
  $('#addC').onclick = () => addClient(false);
  $$('#page [data-go]').forEach(e => e.onclick = () => go(e.dataset.go));
}

/* ================= CLIENT WORKSPACE ================= */
const CTABS = [['overview','نظرة عامة'],['info','البيانات'],['research','البحث'],['tasks','المهام'],['monthly','الشهري'],['campaigns','الحملات'],['analytics','الأداء'],['creatives','الإعلانات'],['finance','المالية'],['meetings','الاجتماعات'],['files','الملفات'],['time','الوقت'],['timeline','السجل']];
async function pClient(Q) {
  const c = cl(ROUTE[1]); if (!c) return go('#/clients');
  const tab = ROUTE[2] || 'overview';
  let body = '';
  const m = thisMonth();
  if (tab === 'overview') {
    const cy = D.cycles.find(y => y.client_id === c.id && y.month === m);
    const mt = metricCalc(sumMetrics(m, c.id)), pm = metricCalc(sumMetrics(addMonths(m, -1), c.id));
    const open = D.tasks.filter(t => t.client_id === c.id && t.status !== 'done').sort((a, b) => (a.due || '9').localeCompare(b.due || '9'));
    const stIdx = PIPE.indexOf(c.status);
    body = `
    <div class="life sec">${PIPE.map((s, i) => `<div class="lf ${i < stIdx ? 'past' : ''} ${s === c.status ? 'now' : ''}" data-st="${s}">${STG[s][1]}</div>`).join('')}</div>
    <div class="kpis sec">${kpi('REVENUE ' + mLabel(m), money(mt.revenue), ...chgTxt(mt.revenue, pm.revenue))}${kpi('AD SPEND', money(mt.spend))}${kpi('ROAS', mt.roas ? fmt(mt.roas, 2) + 'x' : '—', ...chgTxt(mt.roas, pm.roas))}${kpi('GOAL', mt.goal ? Math.round((mt.revenue || 0) / mt.goal * 100) + '%' : '—', mt.goal ? money(mt.goal) : null)}${kpi('OPEN TASKS', open.length)}${kpi('MONTHLY CYCLE', cy ? Math.round(cy.items.filter(i => i.done).length / Math.max(1, cy.items.length) * 100) + '%' : '—')}${kpi('EXTRA SALES', money(shareOf(c.id, m).extra), c.baseline != null ? 'Baseline ' + fmt(N(c.baseline)) : 'أضف Baseline')}${kpi('MY SHARE ' + (c.pct != null ? fmt(N(c.pct)) + '%' : ''), money(shareOf(c.id, m).share))}${kpi('RETAINER', money(N(c.retainer)))}${kpi('OUTSTANDING', money(outstanding(c.id)))}</div>
    <div class="grid2"><div class="sec"><h3>Open Tasks <button class="btn sm" id="cAddT">+ مهمة</button></h3><div class="card">${open.length ? open.slice(0, 10).map(t => taskRow(t, false)).join('') : '<div class="empty">لا يوجد</div>'}</div></div>
    <div class="sec"><h3>Growth Timeline</h3><div class="card">${growthTimeline(c.id)}</div></div></div>`;
  }
  if (tab === 'info') {
    body = `<div class="sec"><h3>Basic Information</h3><div class="form">${CLIENT_BASIC.filter(f => !['retainer','pct','baseline'].includes(f[0])).map(f => fld(f, c)).join('')}</div></div>
    <div class="sec"><h3>Business Information</h3><div class="form">${[['website','Website','ltr'],['shopify','Shopify / Store','ltr'],['instagram','Instagram','ltr'],['tiktok','TikTok','ltr'],['facebook_ads','Facebook Ads (Ad account)','ltr'],['phone','الجوال','ltr'],['email','الإيميل','ltr'],['target_audience','Target Audience','area','','w3'],['products','Products','area'],['competitors','Competitors','area'],['notes','ملاحظات','area']].map(f => fld(f, c)).join('')}</div></div>
    <div class="sec"><h3>Financial · 15% of Extra Sales</h3><div class="form">${[['baseline','Baseline — متوسط المبيعات الشهرية قبل البدء','num'],['pct','النسبة %','num'],['retainer','الاشتراك الشهري','num']].map(f => fld(f, c)).join('')}</div></div>
    <div class="sec"><h3>Free Trial</h3><div class="form">${[['trial_start','بداية التجربة','date'],['trial_end','نهاية التجربة','date'],['trial_result','النتيجة','sel',TRIAL_RES],['trial_goal','هدف التجربة','text','','w2'],['trial_sales','مبيعات فترة التجربة','num']].map(f => fld(f, c)).join('')}</div>${c.trial_sales != null && c.baseline != null && c.trial_start && c.trial_end ? `<div class="sub" style="margin-top:8px">متوسط Baseline لنفس المدة: <b class="ltr">${fmt(N(c.baseline) / 30 * (daysBetween(c.trial_start, c.trial_end) + 1))}</b></div>` : ''}</div>
    <div class="sec"><h3>Outreach</h3><div class="form">${[['lead_source','المصدر','sel',['','DM','Cold call','Email','Referral','Inbound','Other']],['last_contact','آخر تواصل','date'],['next_followup','المتابعة القادمة','date'],['lead_value','القيمة المتوقعة','num'],['lost_reason','سبب الرفض (LOST)','text','','w2']].map(f => fld(f, c)).join('')}</div>
    <div class="gifts">${giftBox(c, 'gift_guide_at', 'أرسلت الدليل المجاني')}${giftBox(c, 'gift_photoshoot_at', 'أرسلت فوتوشوت AI مجاني')}</div></div>
    <div class="sec"><h3>الرسائل المرسلة <button class="btn sm" id="logMsg">+ تسجيل رسالة</button></h3>${outreachLog(c.id)}</div>
    <div class="row"><button class="btn del sm" id="delC">حذف العميل</button></div>`;
  }
  if (tab === 'research') body = researchForm(c);
  if (tab === 'tasks') { const ts = D.tasks.filter(t => t.client_id === c.id); body = `<div class="row sec"><button class="btn pri sm" id="cAddT">+ مهمة</button><span class="sp"></span><span class="mono">${ts.filter(t => t.status === 'done').length}/${ts.length} DONE</span></div>${kanban(ts, false)}`; }
  if (tab === 'monthly') body = cyclesFor(c.id);
  if (tab === 'campaigns') body = campCard(D.campaigns.filter(x => x.client_id === c.id), c.id, Q.month);
  if (tab === 'analytics') body = analyticsFor(c.id, Q.month || m);
  if (tab === 'creatives') body = creativeTable(D.creatives.filter(x => x.client_id === c.id), true) + `<div class="under"><button class="btn sm" id="cAddCr">+ إضافة</button></div>`;
  if (tab === 'finance') {
    body = `<div class="kpis sec">${kpi('RETAINER', money(N(c.retainer)))}${kpi('AD BUDGET', money(N(c.ad_budget)))}${kpi('PAID TOTAL', money(D.payments.filter(p => p.client_id === c.id && p.status === 'paid').reduce((a, p) => a + (N(p.amount) || 0), 0)))}${kpi('OUTSTANDING', money(outstanding(c.id)))}</div>
    <div class="sec"><h3>Payments <button class="btn sm" id="cAddP">+ دفعة</button></h3>${edTable('payments', D.payments.filter(p => p.client_id === c.id).sort((a, b) => (b.month || '').localeCompare(a.month || '')), [{ k: 'month', l: 'الشهر', t: 'month' }, { k: 'amount', l: 'المبلغ', t: 'num' }, { k: 'due_date', l: 'الاستحقاق', t: 'date' }, { k: 'status', l: 'الحالة', t: 'sel', o: PAY_ST }, { k: 'paid_date', l: 'تاريخ الدفع', t: 'date' }, { k: 'note', l: 'ملاحظة' }])}</div>
    <div class="sec"><h3>Contract History <button class="btn sm" id="cAddK">+ عقد</button></h3>${edTable('contracts', D.contracts.filter(k => k.client_id === c.id), [{ k: 'start_date', l: 'البداية', t: 'date' }, { k: 'end_date', l: 'النهاية', t: 'date' }, { k: 'value', l: 'القيمة الشهرية', t: 'num' }, { k: 'status', l: 'الحالة', t: 'sel', o: [['active','Active'],['renewed','Renewed'],['ended','Ended']] }, { k: 'notes', l: 'ملاحظات' }])}</div>`;
  }
  if (tab === 'meetings') body = `<div class="under" style="margin:0 0 10px"><button class="btn sm" data-qa2="meeting">+ اجتماع</button></div>` + meetingsTable(D.meetings.filter(x => x.client_id === c.id));
  if (tab === 'files') body = filesUI(c.id);
  if (tab === 'time') {
    const te = D.time_entries.filter(t => t.client_id === c.id).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const tm = te.filter(t => (t.date || '').startsWith(m)).reduce((a, t) => a + (N(t.minutes) || 0), 0);
    const run = JSON.parse(localStorage.getItem('upscale_timer') || 'null');
    body = `<div class="kpis sec">${kpi('THIS MONTH', fmt(tm / 60, 1) + ' h')}${kpi('TOTAL', fmt(te.reduce((a, t) => a + (N(t.minutes) || 0), 0) / 60, 1) + ' h')}${kpi('EFFECTIVE RATE', N(c.retainer) && tm ? money(N(c.retainer) / (tm / 60)) + '/h' : '—')}</div>
    <div class="row sec">${run && run.client === c.id ? `<button class="btn pri" id="tStop">⏹ إيقاف المؤقت (<span id="tEl"></span>)</button>` : `<button class="btn pri" id="tStart">▶ بدء المؤقت</button>`}<button class="btn" data-qa2="time">+ تسجيل يدوي</button></div>
    ${edTable('time_entries', te, [{ k: 'date', l: 'التاريخ', t: 'date' }, { k: 'minutes', l: 'الدقائق', t: 'num' }, { k: 'note', l: 'ملاحظة' }])}`;
  }
  if (tab === 'timeline') {
    const ev = [...D.activity.filter(a => a.client_id === c.id).map(a => [a.created_at, actList([a])]),
      ...D.payments.filter(p => p.client_id === c.id && p.paid_date).map(p => [p.paid_date + 'T12', `<div class="li"><b class="ltr">${dLabel(p.paid_date)}</b><span>دفعة مستلمة · ${money(N(p.amount))}</span><em></em></div>`]),
      ...D.meetings.filter(x => x.client_id === c.id && x.date).map(x => [x.date + 'T' + (x.time || '00'), `<div class="li"><b class="ltr">${dLabel(x.date)}</b><span>اجتماع · ${esc(x.title)}</span><em></em></div>`])].sort((a, b) => b[0].localeCompare(a[0]));
    body = `<div class="card">${ev.length ? ev.map(e => e[1]).join('') : '<div class="empty">لا يوجد</div>'}</div>`;
  }
  shell('clients', `
  <div class="top"><div><div class="mono">Client Workspace</div><h1>${esc(c.brand)}</h1><div class="sub">${badge(c.status)} ${c.contact_name ? '· ' + esc(c.contact_name) : ''} ${c.niche ? '· ' + esc(c.niche) : ''}</div></div>
  <div class="row"><select class="selb" id="stSel">${STAGES.map(s => `<option value="${s[0]}" ${s[0] === c.status ? 'selected' : ''}>${s[1]}</option>`).join('')}</select></div></div>
  <div class="tabs">${CTABS.map(([k, l]) => `<button class="tab ${k === tab ? 'on' : ''}" data-go="#/c/${c.id}/${k}">${l}</button>`).join('')}</div>
  <div id="cb">${body}</div>`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $('#stSel').onchange = async e => { const prev = c.status; const n = await upd('clients', c.id, { status: e.target.value }, true); await onStatusChange(n, prev); keep(); };
  $$('.lf[data-st]', P).forEach(e => e.onclick = async () => { const prev = c.status; const n = await upd('clients', c.id, { status: e.dataset.st }, true); await onStatusChange(n, prev); keep(); });
  if ($('#cAddT')) $('#cAddT').onclick = async () => { if (await taskModal(null, { client_id: c.id })) keep(); };
  $$('[data-qa2]', P).forEach(b => b.onclick = () => quickAdd(b.dataset.qa2));
  bindTaskRows(P); bindKanban(P);
  if (tab === 'info') {
    $$('[data-k]', P).forEach(el => el.addEventListener('change', async () => {
      const k = el.dataset.k; if (!k) return; let v = el.type === 'checkbox' ? el.checked : el.value; if (['retainer','ad_budget','pct','lead_value','baseline','trial_sales'].includes(k)) v = N(v); else if (v === '') v = null;
      if (k === 'brand' && !v) return toast('اسم البراند مطلوب', true);
      const prev = c.status; const n = await upd('clients', c.id, { [k]: v }, true);
      if (k === 'status') { await onStatusChange(n, prev); keep(); } else { toast('تم الحفظ'); if (['brand','baseline','pct','trial_sales','trial_start','trial_end'].includes(k) || k.startsWith('gift_')) keep(); }
    }));
    $$('[data-gift]', P).forEach(ch => ch.onchange = async () => { await upd('clients', c.id, { [ch.dataset.gift]: ch.checked ? today() : null }, true); toast('تم الحفظ'); keep(); });
    $('#logMsg').onclick = () => logMessage(c);
    bindOutreachLog(P);
    bindDP(P);
    $('#delC').onclick = async () => { if (!(await confirmBox(`حذف ${c.brand} وكل بياناته نهائيًا؟`))) return; await del('clients', c.id); go('#/clients'); };
  }
  if (tab === 'research') bindResearch(P, c);
  if (tab === 'monthly') bindCycles(P);
  if (tab === 'campaigns') bindCamp(P, c.id);
  if (tab === 'analytics') bindAnalytics(P, c.id);
  if (tab === 'creatives') { bindCreatives(P); $('#cAddCr').onclick = async () => { if (await creativeModal(null, { client_id: c.id })) keep(); }; }
  if (tab === 'finance') {
    bindEd(P, keep, ['amount','value']);
    $('#cAddP').onclick = async () => { await ins('payments', { client_id: c.id, month: thisMonth(), amount: N(c.retainer), status: 'pending', due_date: today() }); keep(); };
    $('#cAddK').onclick = async () => { await ins('contracts', { client_id: c.id, start_date: today(), value: N(c.retainer), status: 'active' }); keep(); };
  }
  if (tab === 'meetings') bindMeetings(P);
  if (tab === 'files') bindFiles(P, c.id);
  if (tab === 'time') {
    bindEd(P, keep, ['minutes']);
    if ($('#tStart')) $('#tStart').onclick = () => { localStorage.setItem('upscale_timer', JSON.stringify({ client: c.id, start: Date.now() })); keep(); };
    if ($('#tStop')) {
      const run = JSON.parse(localStorage.getItem('upscale_timer')); const tick = () => { const s = Math.floor((Date.now() - run.start) / 1000); const e = $('#tEl'); if (!e) return clearInterval(iv); e.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; }; const iv = setInterval(tick, 1000); tick();
      $('#tStop').onclick = async () => { const min = Math.max(1, Math.round((Date.now() - run.start) / 60000)); localStorage.removeItem('upscale_timer'); clearInterval(iv); await ins('time_entries', { client_id: c.id, date: today(), minutes: min }); toast(min + ' دقيقة'); keep(); };
    }
  }
}
function growthTimeline(cid) {
  const rows = D.metrics.filter(x => x.client_id === cid && (x.revenue != null || x.milestone)).sort((a, b) => a.month.localeCompare(b.month));
  if (!rows.length) return '<div class="empty">لا توجد بيانات شهرية</div>';
  return `<div class="tl">${rows.map(r => { const k = metricCalc(r); return `<div class="tli"><div class="mo">${mLabel(r.month)}</div><div><div class="vals"><span>${money(k.revenue)}</span><span>${k.roas ? fmt(k.roas, 2) + 'x' : '—'}</span></div>${r.milestone ? `<div class="ms">${esc(r.milestone)}</div>` : ''}</div></div>`; }).join('')}</div>`;
}

/* ================= 03 PIPELINE ================= */
const PIPE_COLS = [...PIPE, 'lost'];
async function pPipeline(Q) {
  const view = Q.view || localStorage.getItem('upscale_pview') || 'kanban'; localStorage.setItem('upscale_pview', view);
  const fs = Q.st || '', fq = (Q.q || '').toLowerCase();
  const qs = o => '#/pipeline?' + new URLSearchParams({ view, st: fs, q: Q.q || '', ...o });
  const pre = D.clients.filter(c => PRE.includes(c.status));
  const LIMIT = 40;
  let body = '';
  if (view === 'kanban') {
    body = `<div class="pipe">${PIPE_COLS.map(s => { const list = D.clients.filter(c => c.status === s && (!fq || hitC(c, fq))).sort((a, b) => (a.next_followup || '9').localeCompare(b.next_followup || '9')); return `<div class="col" data-pcol="${s}"><h4><span>${STG[s][1]}</span><span>${list.length}</span></h4>${list.slice(0, LIMIT).map(c => pCard(c)).join('')}${list.length > LIMIT ? `<a class="btn sm" style="width:100%;text-align:center" href="${qs({ view: 'list', st: s })}">+${list.length - LIMIT} عرض الكل</a>` : ''}</div>`; }).join('')}</div>
    ${D.clients.some(c => ['paused','churned'].includes(c.status)) ? `<div class="sec" style="margin-top:20px"><h3>Paused / Churned</h3><div class="row">${D.clients.filter(c => ['paused','churned'].includes(c.status)).map(c => `<a class="btn sm" href="#/c/${c.id}/overview">${esc(c.brand)} · ${STG[c.status][1]}</a>`).join('')}</div></div>` : ''}`;
  } else {
    const list = D.clients.filter(c => (fs ? c.status === fs : (PRE.includes(c.status) || c.status === 'lost')) && (!fq || hitC(c, fq))).sort((a, b) => PIPE_COLS.indexOf(a.status) - PIPE_COLS.indexOf(b.status) || (a.next_followup || '9').localeCompare(b.next_followup || '9'));
    const lastTpl = id => { const o = D.outreach.filter(x => x.client_id === id && x.template_id).sort((a, b) => b.date.localeCompare(a.date))[0]; return o ? D.templates.find(t => t.id === o.template_id)?.title || '' : ''; };
    body = `<div class="wrap scroll">${list.length ? `<table class="dt plist"><thead><tr><th>البراند</th><th>Instagram</th><th>المرحلة</th><th>آخر تواصل</th><th>المتابعة</th><th>آخر رسالة</th><th>🎁</th><th></th></tr></thead><tbody>${list.map(c => `<tr data-pl="${c.id}"><td><a href="#/c/${c.id}/info">${esc(c.brand)}</a>${c.niche ? `<div class="sub">${esc(c.niche)}</div>` : ''}</td><td class="ltr">${c.instagram ? `<a href="${igUrl(c.instagram)}" target="_blank" rel="noopener">${esc(c.instagram)}</a>` : '—'}</td><td><select class="selb sm" data-pst>${STAGES.map(s => `<option value="${s[0]}" ${s[0] === c.status ? 'selected' : ''}>${s[1]}</option>`).join('')}</select></td><td class="n">${dLabel(c.last_contact)}</td><td><input readonly data-dp="date" data-pfu class="dpi ltr selb sm" value="${esc(c.next_followup || '')}" placeholder="—" style="width:112px;${c.next_followup && c.next_followup <= today() ? 'color:var(--bad)' : ''}"></td><td>${esc(lastTpl(c.id)) || '—'}</td><td>${c.gift_guide_at ? '📘' : ''}${c.gift_photoshoot_at ? '📸' : ''}</td><td style="white-space:nowrap"><button class="btn sm" data-pdm>${c.status === 'prospect' ? '📩 DM' : '↻ متابعة'}</button> <button class="btn sm" data-pmsg title="تسجيل رسالة">✎</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">لا يوجد</div>'}</div>`;
  }
  const cnt = s => D.clients.filter(c => c.status === s).length;
  shell('pipeline', `
  <div class="top"><div><div class="mono">03 · Leads & Pipeline</div><h1>العملاء المحتملين</h1></div><div class="row"><button class="btn" id="impL">⬆ استيراد CSV / Excel</button><button class="btn pri" id="addL">+ براند</button></div></div>
  <div class="grid2"><div>${outreachStats()}</div><div class="sec"><h3>Pipeline</h3><div class="kpis">${kpi('PROSPECTS', cnt('prospect'))}${kpi('DM SENT', cnt('dm_sent'))}${kpi('REPLIED', cnt('replied'))}${kpi('FREE TRIAL', cnt('free_trial'))}${kpi('LEAD + NEGOTIATION', cnt('lead') + cnt('negotiation'))}${kpi('LOST', cnt('lost'))}</div></div></div>
  <div class="row sec"><div class="seg">${[['kanban','Kanban'],['list','List']].map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-go="${qs({ view: k })}">${l}</button>`).join('')}</div>
  <input class="selb" id="pQ" placeholder="بحث…" value="${esc(Q.q || '')}" style="min-width:200px">
  ${view === 'list' ? `<select class="selb" id="pS"><option value="">كل المحتملين</option>${PIPE_COLS.map(s => `<option value="${s}" ${fs === s ? 'selected' : ''}>${STG[s][1]} (${cnt(s)})</option>`).join('')}</select>` : ''}</div>
  ${body}`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $('#addL').onclick = () => addClient(true);
  $('#impL').onclick = () => importProspects();
  let t; $('#pQ').oninput = e => { clearTimeout(t); t = setTimeout(() => { go(qs({ q: e.target.value })); setTimeout(() => { const i = $('#pQ'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 30); }, 350); };
  if ($('#pS')) $('#pS').onchange = e => go(qs({ st: e.target.value }));
  $$('.pc', P).forEach(card => {
    const c = cl(card.dataset.cid);
    card.ondragstart = e => { e.dataTransfer.setData('text/plain', c.id); card.classList.add('drag'); };
    card.ondragend = () => card.classList.remove('drag');
    $('[data-open]', card).onclick = e => { e.stopPropagation(); go('#/c/' + c.id + '/info'); };
    $('[data-dm]', card).onclick = async e => { e.stopPropagation(); await quickDM(c); keep(); };
    $('[data-lost]', card).onclick = async e => { e.stopPropagation(); await markLost(c); };
    $$('[data-mv]', card).forEach(b => b.onclick = async e => { e.stopPropagation(); const i = PIPE.indexOf(c.status) + +b.dataset.mv; if (c.status === 'lost' || i < 0 || i >= PIPE.length) return; await setStage(c, PIPE[i]); });
    card.onclick = () => go('#/c/' + c.id + '/info');
  });
  $$('[data-pcol]', P).forEach(col => {
    col.ondragover = e => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = () => col.classList.remove('over');
    col.ondrop = async e => { e.preventDefault(); col.classList.remove('over'); const c = cl(e.dataTransfer.getData('text/plain')); if (!c || c.status === col.dataset.pcol) return; if (col.dataset.pcol === 'lost') return markLost(c); await setStage(c, col.dataset.pcol); };
  });
  $$('[data-pl]', P).forEach(tr => {
    const c = cl(tr.dataset.pl);
    $('[data-pst]', tr).onchange = async e => { if (e.target.value === 'lost') return markLost(c); await setStage(c, e.target.value); };
    $('[data-pfu]', tr).addEventListener('change', async e => { await upd('clients', c.id, { next_followup: e.target.value || null }, true); keep(); });
    $('[data-pdm]', tr).onclick = async () => { await quickDM(c); keep(); };
    $('[data-pmsg]', tr).onclick = () => logMessage(c);
  });
  bindDP(P);
}
const hitC = (c, q) => [c.brand, c.contact_name, c.instagram, c.niche, c.phone, c.notes].some(s => String(s || '').toLowerCase().includes(q));
const igUrl = h => /^https?:/.test(h) ? h : 'https://instagram.com/' + String(h).replace(/^@/, '');
function pCard(c) {
  const td = today();
  return `<div class="tk pc" draggable="true" data-cid="${c.id}"><b>${esc(c.brand)}</b><div class="m">${c.instagram ? `<span class="ltr">${esc(c.instagram)}</span>` : ''}${N(c.lead_value) ? `<span class="ltr">${fmt(N(c.lead_value))}</span>` : ''}${c.last_contact ? `<span class="ltr">✉ ${dLabel(c.last_contact)}</span>` : ''}${c.next_followup ? `<span class="ltr ${c.next_followup <= td ? 'od' : ''}">↻ ${dLabel(c.next_followup)}</span>` : ''}${c.gift_guide_at ? '<span>📘</span>' : ''}${c.gift_photoshoot_at ? '<span>📸</span>' : ''}${c.status === 'free_trial' && c.trial_end ? `<span class="ltr ${c.trial_end <= td ? 'od' : ''}">⏳ ${dLabel(c.trial_end)}</span>` : ''}</div>
  <div class="mv"><button data-mv="-1" title="السابق">›</button><button data-dm title="${c.status === 'prospect' ? 'أرسلت DM' : 'تابعت'}">${c.status === 'prospect' ? '📩' : '↻'}</button><button data-open title="فتح">↗</button><button data-lost title="LOST">✕</button><button data-mv="1" title="التالي">‹</button></div></div>`;
}
async function setStage(c, s) { const prev = c.status; const n = await upd('clients', c.id, { status: s }, true); await onStatusChange(n, prev); keep(); }
async function markLost(c) {
  const v = await modal('LOST · ' + c.brand, `<div class="form two">${fld(['lost_reason','السبب','sel',['','رفض','ما رد / اختفى','السعر / النسبة','عنده وكالة','مو مناسب','أخرى']], { lost_reason: c.lost_reason || '' })}${fld(['note','ملاحظة'])}</div>`, { ok: 'تأكيد' });
  if (!v) return keep();
  const prev = c.status; const n = await upd('clients', c.id, { status: 'lost', lost_reason: [v.lost_reason, v.note].filter(Boolean).join(' — ') || null, next_followup: null }, true);
  await onStatusChange(n, prev); keep();
}

/* ---------- import CSV / Excel ---------- */
function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  const sep = (text.split('\n')[0].match(/;/g) || []).length > (text.split('\n')[0].match(/,/g) || []).length ? ';' : (text.split('\n')[0].includes('\t') ? '\t' : ',');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === sep) { row.push(f); f = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += ch;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim()));
}
const IMP_F = [['brand','اسم البراند *',['brand','name','براند','اسم','store','متجر','account','حساب']],['instagram','Instagram',['insta','ig','انستا','إنستا','انستقرام']],['tiktok','TikTok',['tiktok','تيك']],['contact_name','اسم صاحب البراند',['owner','contact','صاحب','المالك','العميل']],['phone','الجوال / واتساب',['phone','mobile','whats','جوال','واتس','رقم','هاتف']],['email','الإيميل',['mail','ايميل','إيميل','بريد']],['website','الموقع',['site','web','url','موقع','link','رابط']],['niche','المجال',['niche','category','مجال','نوع','فئة','قسم']],['notes','ملاحظات',['note','ملاحظ']],['next_followup','المتابعة (YYYY-MM-DD)',['follow','متابعة']]];
async function importProspects() {
  const pick = await modal('استيراد براندات (CSV / Excel)', `<div class="f"><label>الملف (.csv أو .xlsx) — أول صف = عناوين الأعمدة</label><input type="file" id="impF" accept=".csv,.txt,.xlsx,.xls"></div>`, { ok: 'التالي', onOpen: (r, done) => { $('#impF', r).onchange = e => { window.__impFile = e.target.files[0]; }; } });
  const file = window.__impFile; window.__impFile = null;
  if (!pick || !file) return;
  let rows;
  try {
    if (/\.xlsx?$/i.test(file.name)) {
      const mod = await import('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/+esm'); const XLSX = mod.read ? mod : mod.default;
      const wb = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
      rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false, defval: '' }).filter(r => r.some(x => String(x).trim()));
    } else rows = parseCSV((await file.text()).replace(/^﻿/, ''));
  } catch (e) { return toast('تعذّر قراءة الملف: ' + e.message, true); }
  if (!rows || rows.length < 2) return toast('الملف فاضي', true);
  const head = rows[0].map(x => String(x).trim()), data = rows.slice(1);
  const guess = keys => { const i = head.findIndex(h => keys.some(k => h.toLowerCase().includes(k))); return i; };
  const used = new Set(); const map = {};
  IMP_F.forEach(([k, , keys]) => { const i = guess(keys); if (i > -1 && !used.has(i)) { map[k] = i; used.add(i); } });
  if (map.brand == null) map.brand = 0;
  const v = await modal(`ربط الأعمدة · ${data.length} صف`, `<div class="form two">${IMP_F.map(([k, l]) => `<div class="f"><label>${l}</label><select name="${k}"><option value="">—</option>${head.map((h, i) => `<option value="${i}" ${map[k] === i ? 'selected' : ''}>${esc(h || 'عمود ' + (i + 1))}</option>`).join('')}</select></div>`).join('')}
  ${fld(['_status','المرحلة','sel',PRE.map(s => [s, STG[s][1]])], { _status: 'prospect' })}${fld(['_source','المصدر','sel',['','DM','Cold call','Email','Referral','Inbound','Other']], { _source: 'DM' })}</div>
  <div class="sub" style="margin-top:8px">أول صف: ${esc(data[0].slice(0, 4).join(' · '))}</div>`, { ok: 'استيراد', wide: true });
  if (!v) return;
  if (v.brand === '') return toast('اختر عمود اسم البراند', true);
  const norm = s => String(s || '').toLowerCase().replace(/^@/, '').replace(/https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/$/, '').trim();
  const haveB = new Set(D.clients.map(c => norm(c.brand))), haveI = new Set(D.clients.map(c => norm(c.instagram)).filter(Boolean));
  const out = []; let dup = 0;
  for (const r of data) {
    const o = { status: v._status || 'prospect', lead_source: v._source || null };
    IMP_F.forEach(([k]) => { if (v[k] !== '' && v[k] != null) { const val = String(r[+v[k]] ?? '').trim(); if (val) o[k] = val; } });
    if (!o.brand) { if (o.instagram) o.brand = norm(o.instagram); else continue; }
    if (o.next_followup && !/^\d{4}-\d{2}-\d{2}$/.test(o.next_followup)) delete o.next_followup;
    const kb = norm(o.brand), ki = norm(o.instagram);
    if (haveB.has(kb) || (ki && haveI.has(ki))) { dup++; continue; }
    haveB.add(kb); if (ki) haveI.add(ki); out.push(o);
  }
  if (!out.length) return toast(`لا يوجد جديد (${dup} مكرر)`, true);
  let added = 0;
  for (let i = 0; i < out.length; i += 200) {
    const { data: rs, error } = await sb.from('clients').insert(out.slice(i, i + 200)).select();
    if (error) { toast(error.message, true); break; }
    D.clients.push(...rs); added += rs.length;
  }
  log('import', 'clients', `${added} prospects` + (dup ? ` · ${dup} duplicates skipped` : ''), null);
  toast(`تم استيراد ${added}` + (dup ? ` · تخطي ${dup} مكرر` : ''));
  go('#/pipeline?view=list');
}

/* ================= OUTREACH MESSAGES ================= */
async function pOutreach(Q) {
  if (!D.templates.length && !setting('templates_seeded', false)) { for (const [title, category, body] of DEF_TEMPLATES) await ins('templates', { title, category, body }, true); await setSetting('templates_seeded', true); }
  const fc = Q.cat || '';
  const uses = id => D.outreach.filter(o => o.template_id === id).length;
  const replies = id => { const ids = new Set(D.outreach.filter(o => o.template_id === id).map(o => o.client_id)); return D.outreach.filter(o => o.kind === 'reply' && ids.has(o.client_id)).length; };
  const list = D.templates.filter(t => !fc || t.category === fc);
  shell('outreach', `<div class="top"><div><div class="mono">04 · Outreach Messages</div><h1>مكتبة الرسائل</h1></div><button class="btn pri" id="tAdd">+ رسالة</button></div>
  <div class="row sec"><div class="seg"><button class="${!fc ? 'on' : ''}" data-go="#/outreach">الكل</button>${TPL_CAT.map(([k, l]) => `<button class="${fc === k ? 'on' : ''}" data-go="#/outreach?cat=${k}">${l}</button>`).join('')}</div></div>
  <div class="tplg">${list.length ? list.map(t => `<div class="tpl" data-tpl="${t.id}"><div class="tplh"><b>${esc(t.title)}</b><span class="badge">${TPL_CAT.find(c => c[0] === t.category)?.[1] || ''}</span></div><pre>${esc(t.body)}</pre><div class="row"><button class="btn pri sm" data-tcopy>نسخ</button><button class="btn sm" data-tuse>استخدام مع براند</button><button class="btn sm" data-tedit>تعديل</button><span class="sp"></span><span class="mono ltr" style="margin:0">${uses(t.id)} SENT · ${replies(t.id)} REPLIES</span><button class="x" data-tdel>✕</button></div></div>`).join('') : '<div class="empty">لا يوجد</div>'}</div>`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  const edit = async t => {
    const v = await modal(t ? 'تعديل الرسالة' : 'رسالة جديدة', `<div class="form two">${fld(['title','العنوان'], t || {})}${fld(['category','النوع','sel',TPL_CAT], t || { category: fc || 'dm' })}<div class="f w3"><label>النص — استخدم [اسم البراند] [الاسم] كأماكن تعبئة</label><textarea name="body" style="min-height:220px">${esc(t?.body || '')}</textarea></div></div>`, { wide: true });
    if (!v || !v.body.trim()) return;
    if (t) await upd('templates', t.id, { title: v.title || 'رسالة', category: v.category, body: v.body }, true); else await ins('templates', { title: v.title || 'رسالة', category: v.category, body: v.body }, true);
    keep();
  };
  $('#tAdd').onclick = () => edit(null);
  $$('[data-tpl]', P).forEach(box => {
    const t = D.templates.find(x => x.id === box.dataset.tpl);
    $('[data-tcopy]', box).onclick = async () => { await copyText(t.body); toast('تم النسخ'); };
    $('[data-tedit]', box).onclick = () => edit(t);
    $('[data-tdel]', box).onclick = async () => { if (await confirmBox('حذف الرسالة؟')) { await del('templates', t.id); keep(); } };
    $('[data-tuse]', box).onclick = async () => {
      const opts = D.clients.filter(c => !['paused','churned'].includes(c.status)).sort((a, b) => PIPE_COLS.indexOf(a.status) - PIPE_COLS.indexOf(b.status));
      const v = await modal('استخدام: ' + t.title, `<div class="form two">${fld(['client_id','البراند','sel',[['', '— اختر —'], ...opts.map(c => [c.id, c.brand + ' · ' + (STG[c.status]?.[1] || '')])]])}${fld(['kind','النوع','sel',OUT_KIND], { kind: t.category === 'followup' ? 'followup' : 'dm' })}</div><div class="sub">يتم نسخ النص مع اسم البراند وتسجيل الرسالة للبراند.</div>`, { ok: 'نسخ وتسجيل' });
      if (!v || !v.client_id) return;
      const c = cl(v.client_id);
      const text = t.body.replace(/\[اسم البراند\]/g, c.brand || '').replace(/\[الاسم\]/g, c.contact_name || c.brand || '');
      await copyText(text);
      await ins('outreach', { client_id: c.id, date: today(), kind: v.kind, template_id: t.id }, true);
      const patch = { last_contact: today(), next_followup: addDays(today(), 3) }; const prev = c.status;
      if (v.kind === 'dm' && c.status === 'prospect') patch.status = 'dm_sent';
      const n = await upd('clients', c.id, patch, true); if (patch.status) log('status', 'clients', 'PROSPECT → DM SENT', c.id);
      toast('تم النسخ والتسجيل — الصقها في DM'); keep();
    };
  });
}

/* ================= CONTENT CALENDAR ================= */
const CT_F = [['idea','الفكرة','text','','w3'],['status','الحالة','sel',CT_ST],['platform','المنصة','sel',CT_PLAT],['format','الفورمات','sel',CT_FMT],['content_type','نوع المحتوى','sel',CT_TYPE],['publish_date','تاريخ النشر','date'],['views','المشاهدات','num'],['hook','الهوك','text','','w3'],['caption','الكابشن','area','','w3'],['url','الرابط','ltr','','w3'],['notes','ملاحظات','area','','w3']];
async function contentModal(x, preset = {}) {
  const v = await modal(x ? 'تعديل بوست' : 'بوست جديد', `<div class="form two">${CT_F.map(f => fld(f, x || { status: 'idea', platform: 'Instagram + TikTok', ...preset })).join('')}</div>${x ? '<div class="row" style="margin-top:10px"><button class="btn del sm" id="ctDel">حذف</button></div>' : ''}`, { wide: true, onOpen: (r, done) => { const b = $('#ctDel', r); if (b) b.onclick = () => done('__del'); } });
  if (v === '__del') { if (await confirmBox('حذف البوست؟')) { await del('content', x.id); return true; } return null; }
  if (!v) return null;
  if (!v.idea) { toast('اكتب الفكرة', true); return null; }
  numify(v, ['views']);
  return x ? upd('content', x.id, v, true) : ins('content', v, true);
}
async function pContent(Q) {
  const view = Q.view || localStorage.getItem('upscale_cview') || 'kanban'; localStorage.setItem('upscale_cview', view);
  const mo = Q.m || thisMonth();
  const qs = o => '#/content?' + new URLSearchParams({ view, m: mo, ...o });
  const inMonth = D.content.filter(x => (x.publish_date || '').startsWith(mo));
  const posted = inMonth.filter(x => x.status === 'posted');
  const views = posted.reduce((a, x) => a + (N(x.views) || 0), 0);
  let body;
  if (view === 'kanban') {
    body = `<div class="kan ckan">${CT_ST.map(([s, l]) => { const list = D.content.filter(x => x.status === s).sort((a, b) => (a.publish_date || '9').localeCompare(b.publish_date || '9')); return `<div class="col" data-ccol="${s}"><h4><span>${l}</span><span>${list.length}</span></h4>${list.map(x => `<div class="tk" draggable="true" data-ct="${x.id}"><b>${esc(x.idea)}</b>${x.hook ? `<div class="sub clip" style="max-width:none">${esc(x.hook)}</div>` : ''}<div class="m">${x.platform ? `<span>${esc(x.platform)}</span>` : ''}${x.format ? `<span>${esc(x.format)}</span>` : ''}${x.content_type ? `<span>${esc(x.content_type)}</span>` : ''}${x.publish_date ? `<span class="ltr">${dLabel(x.publish_date)}</span>` : ''}${N(x.views) != null ? `<span class="ltr">👁 ${fmt(N(x.views))}</span>` : ''}</div></div>`).join('')}</div>`; }).join('')}</div>`;
  } else {
    const [y, mm] = mo.split('-').map(Number);
    const first = new Date(y, mm - 1, 1).getDay(), dim = new Date(y, mm, 0).getDate();
    let cells = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'].map(d => `<div class="cwd">${d}</div>`).join('');
    for (let i = 0; i < first; i++) cells += '<div class="cd o"></div>';
    for (let d = 1; d <= dim; d++) { const iso = mo + '-' + pad(d); const xs = D.content.filter(x => x.publish_date === iso); cells += `<div class="cd ${iso === today() ? 't' : ''}" data-cday="${iso}"><span class="dn2">${d}</span>${xs.map(x => `<div class="ce cst-${x.status}" data-ct="${x.id}" draggable="true">${esc(x.idea)}</div>`).join('')}</div>`; }
    const unsched = D.content.filter(x => !x.publish_date && x.status !== 'posted');
    body = `<div class="row sec"><button class="btn sm" data-go="${qs({ m: addMonths(mo, -1) })}">›</button><b class="ltr" style="font-family:var(--wide);font-weight:300;min-width:110px;text-align:center">${mLabel(mo)}</b><button class="btn sm" data-go="${qs({ m: addMonths(mo, 1) })}">‹</button><span class="sub">دبل كليك على يوم = بوست جديد · اسحب البوست ليوم آخر</span></div><div class="cal">${cells}</div>
    ${unsched.length ? `<div class="sec" style="margin-top:18px"><h3>بدون تاريخ</h3><div class="row">${unsched.map(x => `<span class="btn sm" data-ct="${x.id}" draggable="true">${esc(x.idea)} · ${CT_ST.find(s => s[0] === x.status)?.[1]}</span>`).join('')}</div></div>` : ''}`;
  }
  shell('content', `<div class="top"><div><div class="mono">Content Calendar · @upscalebrand</div><h1>تقويم المحتوى</h1></div><button class="btn pri" id="ctAdd">+ بوست</button></div>
  <div class="kpis sec">${kpi('PLANNED · ' + mLabel(mo), inMonth.length)}${kpi('POSTED', posted.length)}${kpi('VIEWS', fmt(views))}${kpi('AVG VIEWS', posted.length ? fmt(views / posted.length) : '—')}${kpi('IDEAS', D.content.filter(x => x.status === 'idea').length)}${kpi('IN PRODUCTION', D.content.filter(x => ['script','filming','editing'].includes(x.status)).length)}</div>
  <div class="row sec"><div class="seg">${[['kanban','Kanban'],['calendar','Calendar']].map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-go="${qs({ view: k })}">${l}</button>`).join('')}</div></div>${body}`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $('#ctAdd').onclick = async () => { if (await contentModal(null)) keep(); };
  $$('[data-ct]', P).forEach(el => {
    el.onclick = async ev => { ev.stopPropagation(); if (await contentModal(D.content.find(x => x.id === el.dataset.ct))) keep(); };
    el.ondragstart = e => { e.dataTransfer.setData('text/plain', el.dataset.ct); el.classList.add('drag'); };
    el.ondragend = () => el.classList.remove('drag');
  });
  const drop = (sel, key) => $$(sel, P).forEach(col => {
    col.ondragover = e => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = () => col.classList.remove('over');
    col.ondrop = async e => { e.preventDefault(); col.classList.remove('over'); const x = D.content.find(c => c.id === e.dataTransfer.getData('text/plain')); const val = col.dataset[key]; if (!x || !val) return; await upd('content', x.id, key === 'ccol' ? { status: val } : { publish_date: val }, true); keep(); };
  });
  drop('[data-ccol]', 'ccol'); drop('[data-cday]', 'cday');
  $$('[data-cday]', P).forEach(d => d.ondblclick = async () => { if (await contentModal(null, { publish_date: d.dataset.cday, status: 'scheduled' })) keep(); });
}

/* ================= 04 TASKS ================= */
function kanban(tasks, showClient = true) {
  return `<div class="kan">${TST.map(([s, l]) => { const list = tasks.filter(t => t.status === s).sort((a, b) => (a.due || '9').localeCompare(b.due || '9')); return `<div class="col" data-col="${s}"><h4><span>${l}</span><span>${list.length}</span></h4>${list.map(t => `<div class="tk" draggable="true" data-kt="${t.id}"><b>${esc(t.title)}</b><div class="m">${showClient ? `<span>${esc(cName(t.client_id))}</span>` : ''}<span class="pr-${t.priority}">● ${PRI.find(p => p[0] === t.priority)?.[1] || ''}</span>${t.due ? `<span class="ltr ${t.status !== 'done' && t.due < today() ? 'od' : ''}">${dLabel(t.due)}</span>` : ''}${t.recurring !== 'none' ? '<span>↻</span>' : ''}${t.links ? '<span>🔗</span>' : ''}</div></div>`).join('')}</div>`; }).join('')}</div>`;
}
function bindKanban(root) {
  $$('[data-kt]', root).forEach(el => {
    el.onclick = () => openTask(D.tasks.find(t => t.id === el.dataset.kt));
    el.ondragstart = e => { e.dataTransfer.setData('text/plain', el.dataset.kt); el.classList.add('drag'); };
    el.ondragend = () => el.classList.remove('drag');
  });
  $$('[data-col]', root).forEach(col => {
    col.ondragover = e => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = () => col.classList.remove('over');
    col.ondrop = async e => { e.preventDefault(); col.classList.remove('over'); const t = D.tasks.find(x => x.id === e.dataTransfer.getData('text/plain')); if (!t || t.status === col.dataset.col) return; if (col.dataset.col === 'done') await completeTask(t, true); else await upd('tasks', t.id, { status: col.dataset.col, completed_at: null }); keep(); };
  });
}
async function pTasks(Q) {
  const view = Q.view || localStorage.getItem('upscale_tview') || 'kanban'; localStorage.setItem('upscale_tview', view);
  const fc = Q.client || '', fp = Q.pri || '', fs = Q.st || '';
  let list = D.tasks.filter(t => (!fc || (fc === 'general' ? !t.client_id : t.client_id === fc)) && (!fp || t.priority === fp) && (!fs || t.status === fs));
  const qs = o => '#/tasks?' + new URLSearchParams({ view, client: fc, pri: fp, st: fs, ...o }).toString();
  let body = '';
  if (view === 'kanban') body = kanban(list);
  if (view === 'list') {
    list = list.slice().sort((a, b) => (a.status === 'done') - (b.status === 'done') || (a.due || '9').localeCompare(b.due || '9'));
    body = `<div class="wrap scroll">${list.length ? `<table class="dt"><thead><tr><th></th><th>المهمة</th><th>العميل</th><th>الأولوية</th><th>الموعد</th><th>الحالة</th><th>تكرار</th></tr></thead><tbody>${list.map(t => `<tr class="click" data-lt="${t.id}"><td style="width:30px"><input type="checkbox" data-done="${t.id}" ${t.status === 'done' ? 'checked' : ''} style="accent-color:#A8E6C9"></td><td class="${t.status === 'done' ? 'dn' : ''}">${esc(t.title)}</td><td>${esc(cName(t.client_id))}</td><td class="pr-${t.priority}">${PRI.find(p => p[0] === t.priority)?.[1]}</td><td class="n ${t.status !== 'done' && t.due && t.due < today() ? 'od' : ''}">${dLabel(t.due)}</td><td>${TST.find(s => s[0] === t.status)?.[1]}</td><td>${t.recurring !== 'none' ? REC.find(r => r[0] === t.recurring)[1] : ''}</td></tr>`).join('')}</tbody></table>` : '<div class="empty">لا يوجد</div>'}</div>`;
  }
  if (view === 'calendar') {
    const mo = Q.m || thisMonth(); const [y, mm] = mo.split('-').map(Number);
    const first = new Date(y, mm - 1, 1).getDay(), dim = new Date(y, mm, 0).getDate();
    let cells = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'].map(d => `<div class="cwd">${d}</div>`).join('');
    for (let i = 0; i < first; i++) cells += '<div class="cd o"></div>';
    for (let d = 1; d <= dim; d++) { const iso = mo + '-' + pad(d); const ts = list.filter(t => t.due === iso); const ms = D.meetings.filter(x => x.date === iso && (!fc || x.client_id === fc)); cells += `<div class="cd ${iso === today() ? 't' : ''}" data-day="${iso}"><span class="dn2">${d}</span>${ms.map(x => `<div class="ce m">${esc(x.time || '')} ${esc(x.title)}</div>`).join('')}${ts.map(t => `<div class="ce ${t.status === 'done' ? 'dn' : ''} pr-b-${t.priority}" data-ct="${t.id}">${esc(t.title)}</div>`).join('')}</div>`; }
    body = `<div class="row sec"><button class="btn sm" data-go="${qs({ m: addMonths(mo, -1) })}">›</button><b class="ltr" style="font-family:var(--wide);font-weight:300;min-width:110px;text-align:center">${mLabel(mo)}</b><button class="btn sm" data-go="${qs({ m: addMonths(mo, 1) })}">‹</button></div><div class="cal">${cells}</div>`;
  }
  shell('tasks', `
  <div class="top"><div><div class="mono">04 · Tasks & Projects</div><h1>المهام</h1></div><button class="btn pri" id="addT">+ مهمة</button></div>
  <div class="row sec">
    <div class="seg">${[['kanban','Kanban'],['calendar','Calendar'],['list','List']].map(([k, l]) => `<button class="${view === k ? 'on' : ''}" data-go="${qs({ view: k })}">${l}</button>`).join('')}</div>
    <select class="selb" id="fC"><option value="">كل العملاء</option><option value="general" ${fc === 'general' ? 'selected' : ''}>عام</option>${D.clients.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select>
    <select class="selb" id="fP"><option value="">كل الأولويات</option>${PRI.map(([k, l]) => `<option value="${k}" ${fp === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    ${view === 'list' ? `<select class="selb" id="fS"><option value="">كل الحالات</option>${TST.map(([k, l]) => `<option value="${k}" ${fs === k ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}
  </div>${body}`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $('#fC').onchange = e => go(qs({ client: e.target.value })); $('#fP').onchange = e => go(qs({ pri: e.target.value })); if ($('#fS')) $('#fS').onchange = e => go(qs({ st: e.target.value }));
  $('#addT').onclick = async () => { if (await taskModal(null, { client_id: fc && fc !== 'general' ? fc : '' })) keep(); };
  bindKanban(P);
  $$('[data-lt]', P).forEach(r => r.onclick = () => openTask(D.tasks.find(t => t.id === r.dataset.lt)));
  $$('[data-done]', P).forEach(c => { c.onclick = e => e.stopPropagation(); c.onchange = async () => { await completeTask(D.tasks.find(t => t.id === c.dataset.done), c.checked); keep(); }; });
  $$('[data-ct]', P).forEach(e => e.onclick = ev => { ev.stopPropagation(); openTask(D.tasks.find(t => t.id === e.dataset.ct)); });
  $$('[data-day]', P).forEach(d => d.ondblclick = async () => { if (await taskModal(null, { due: d.dataset.day, client_id: fc && fc !== 'general' ? fc : '' })) keep(); });
  if (Q.open) { const t = D.tasks.find(x => x.id === Q.open); history.replaceState(null, '', qs({})); if (t) openTask(t); }
}

/* ================= 05 RESEARCH ================= */
function researchForm(c) {
  const r = c.research || {};
  return `<div class="form two rs">${RESEARCH.map(([k, l]) => `<div class="f ${['competitor','market','customer','product','positioning','growth','ideas'].includes(k) ? 'w3' : ''}"><label>${l}</label><textarea data-rk="${k}" style="min-height:${k.startsWith('swot') ? 110 : 130}px">${esc(r[k])}</textarea></div>`).join('')}</div><div class="mono" id="rsSaved" style="margin-top:8px"></div>`;
}
function bindResearch(root, c) {
  let t;
  $$('[data-rk]', root).forEach(el => el.addEventListener('input', () => {
    clearTimeout(t); $('#rsSaved').textContent = 'saving…';
    t = setTimeout(async () => { const research = { ...(cl(c.id).research || {}) }; $$('[data-rk]', root).forEach(x => research[x.dataset.rk] = x.value); await upd('clients', c.id, { research }, true); $('#rsSaved').textContent = 'saved ✓'; }, 700);
  }));
}
async function pResearch(Q) {
  const id = Q.client || D.clients.filter(c => ACTIVE.includes(c.status))[0]?.id || D.clients[0]?.id;
  const c = cl(id);
  shell('research', `<div class="top"><div><div class="mono">05 · Brand Research</div><h1>أبحاث البراند</h1></div>
  <select class="selb" id="rC">${D.clients.map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${esc(x.brand)}</option>`).join('')}</select></div>
  ${c ? researchForm(c) : '<div class="empty">أضف عميل أولًا</div>'}`);
  if ($('#rC')) $('#rC').onchange = e => go('#/research?client=' + e.target.value);
  if (c) bindResearch($('#page'), c);
}

/* ================= 06 CREATIVES ================= */
const roasOf = x => div(N(x.revenue), N(x.spend));
function creativeTable(list, hideClient) {
  return `<div class="wrap scroll">${list.length ? `<table class="dt"><thead><tr><th>الاسم</th><th>النوع</th>${hideClient ? '' : '<th>العميل</th>'}<th>المنتج</th><th>Hook / Angle</th><th>الحالة</th><th>Spend</th><th>ROAS</th><th>CTR</th><th>CPA</th><th>تاريخ</th><th></th></tr></thead><tbody>
  ${list.map(x => `<tr class="click" data-cr="${x.id}"><td>${esc(x.name || '—')}</td><td>${CR_KIND.find(k => k[0] === x.kind)?.[1] || ''}${x.type ? ' · ' + esc(x.type) : ''}</td>${hideClient ? '' : `<td>${esc(cName(x.client_id))}</td>`}<td>${esc(x.product || '—')}</td><td class="clip">${esc(x.hook || x.angle || '—')}</td><td><span class="badge b-${x.status}">${CR_ST.find(s => s[0] === x.status)?.[1] || ''}</span></td><td class="n">${fmt(N(x.spend))}</td><td class="n">${roasOf(x) != null ? fmt(roasOf(x), 2) + 'x' : '—'}</td><td class="n">${N(x.ctr) != null ? fmt(N(x.ctr), 2) + '%' : '—'}</td><td class="n">${fmt(N(x.cpa), 2)}</td><td class="n">${dLabel(x.tested_at)}</td><td>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener" data-stop>↗</a>` : ''}${x.file_path ? ` <a href="#" data-crf="${x.id}" data-stop>📎</a>` : ''}</td></tr>`).join('')}
  </tbody></table>` : '<div class="empty">لا يوجد</div>'}</div>`;
}
function bindCreatives(root) {
  $$('[data-stop]', root).forEach(a => a.addEventListener('click', e => e.stopPropagation()));
  $$('[data-crf]', root).forEach(a => a.onclick = async e => { e.preventDefault(); const x = D.creatives.find(c => c.id === a.dataset.crf); const { data } = await sb.storage.from('files').createSignedUrl(x.file_path, 300); if (data) window.open(data.signedUrl, '_blank'); });
  $$('[data-cr]', root).forEach(r => r.onclick = async () => { if (await creativeModal(D.creatives.find(x => x.id === r.dataset.cr))) keep(); });
}
async function creativeModal(x, preset = {}) {
  let file = null;
  const F = [['kind','القسم','sel',CR_KIND],['client_id','العميل','client'],['name','الاسم'],['product','المنتج'],['type','النوع','sel',CR_TYPE],['status','الحالة','sel',CR_ST],['hook','Hook','text','','w3'],['angle','Angle','text','','w3'],['url','رابط (Drive / Ad Library / Video)','ltr','','w3'],['tested_at','تاريخ الاختبار / الإطلاق','date'],['spend','Spend','num'],['revenue','Revenue','num'],['ctr','CTR %','num'],['cpa','CPA','num'],['notes','ملاحظات / نتائج الاختبار','area','','w3']];
  const v = await modal(x ? 'تعديل' : 'إضافة للمكتبة', `<div class="form two">${F.map(f => fld(f, x || { kind: 'creative', status: 'testing', ...preset })).join('')}<div class="f w3"><label>ملف (صورة / فيديو)</label><input type="file" id="crFile" accept="image/*,video/*"></div></div>${x ? '<div class="row"><button class="btn del sm" id="crDel">حذف</button></div>' : ''}`, { wide: true, onOpen: (r, done) => { const b = $('#crDel', r); if (b) b.onclick = () => done('__del'); $('#crFile', r).onchange = e => { file = e.target.files[0]; }; } });
  if (v === '__del') { if (await confirmBox('حذف؟')) { await del('creatives', x.id); return true; } return null; }
  if (!v) return null;
  numify(v, ['spend','revenue','ctr','cpa']);
  const row = x ? await upd('creatives', x.id, v) : await ins('creatives', v);
  if (file) { const path = `${row.client_id || 'general'}/creatives/${Date.now()}-${file.name.replace(/[^\w.\-]+/g, '_')}`; const { error } = await sb.storage.from('files').upload(path, file); if (error) toast(error.message, true); else await upd('creatives', row.id, { file_path: path }, true); }
  toast('تم الحفظ'); return row;
}
async function pCreatives(Q) {
  const tab = Q.tab || 'all', fc = Q.client || '', fq = (Q.q || '').toLowerCase(), ft = Q.type || '';
  let list = D.creatives.filter(x => (tab === 'all' || (tab === 'winning' ? x.status === 'winner' : tab === 'history' ? x.tested_at : x.kind === tab)) && (!fc || x.client_id === fc) && (!ft || x.type === ft) && (!fq || [x.name, x.product, x.hook, x.angle, x.notes].some(s => String(s || '').toLowerCase().includes(fq))));
  if (tab === 'history') list.sort((a, b) => (b.tested_at || '').localeCompare(a.tested_at || '')); else list.sort((a, b) => (roasOf(b) ?? -1) - (roasOf(a) ?? -1));
  const qs = o => '#/creatives?' + new URLSearchParams({ tab, client: fc, q: Q.q || '', type: ft, ...o });
  const tabs = [['all','الكل'],['creative','Ad Creatives'],['hook','Hooks'],['angle','Angles'],['ugc','UGC'],['winning','Winning Ads'],['competitor','Competitor Ads'],['history','Testing History']];
  shell('creatives', `<div class="top"><div><div class="mono">06 · Creative & Ads Library</div><h1>مكتبة الإعلانات</h1></div><button class="btn pri" id="addCr">+ إضافة</button></div>
  <div class="tabs">${tabs.map(([k, l]) => `<button class="tab ${k === tab ? 'on' : ''}" data-go="${qs({ tab: k })}">${l} <span class="mono" style="margin:0">${D.creatives.filter(x => k === 'all' || (k === 'winning' ? x.status === 'winner' : k === 'history' ? x.tested_at : x.kind === k)).length}</span></button>`).join('')}</div>
  <div class="row sec"><input class="selb" id="crQ" placeholder="بحث (اسم، منتج، هوك…)" value="${esc(Q.q || '')}" style="min-width:220px"><select class="selb" id="crC"><option value="">كل العملاء</option>${D.clients.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select><select class="selb" id="crT">${CR_TYPE.map(t => `<option value="${t}" ${ft === t ? 'selected' : ''}>${t || 'كل الأنواع'}</option>`).join('')}</select></div>
  ${creativeTable(list)}`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $('#crC').onchange = e => go(qs({ client: e.target.value })); $('#crT').onchange = e => go(qs({ type: e.target.value }));
  let t; $('#crQ').oninput = e => { clearTimeout(t); t = setTimeout(() => { go(qs({ q: e.target.value })); setTimeout(() => { const i = $('#crQ'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 30); }, 350); };
  $('#addCr').onclick = async () => { if (await creativeModal(null, { client_id: fc, kind: ['creative','hook','angle','ugc','competitor'].includes(tab) ? tab : 'creative' })) keep(); };
  bindCreatives(P);
  if (Q.open) { const x = D.creatives.find(c => c.id === Q.open); history.replaceState(null, '', qs({})); if (x && await creativeModal(x)) keep(); }
}

/* ================= 07 CAMPAIGNS (white card) ================= */
function campCard(rows, cid, month) {
  const showClient = !cid;
  rows = rows.filter(r => !month || r.month === month);
  const ttl = (cid ? cName(cid) : 'ALL CLIENTS') + ' — CAMPAIGNS' + (month ? ' · ' + mLabel(month) : '');
  const tS = rows.reduce((a, r) => a + (N(r.spend) || 0), 0), tR = rows.reduce((a, r) => a + (N(r.results) || 0), 0), tV = rows.reduce((a, r) => a + (N(r.revenue) || 0), 0);
  const months = [...new Set(D.campaigns.filter(r => !cid || r.client_id === cid).map(r => r.month).filter(Boolean))].sort().reverse();
  return `<div class="row sec"><select class="selb" id="cmM"><option value="">كل الشهور</option>${months.map(x => `<option value="${x}" ${x === month ? 'selected' : ''}>${mLabel(x)}</option>`).join('')}</select></div>
  <div class="rep"><div class="ttl">${esc(ttl.toUpperCase())}</div>
  <table><colgroup><col class="w1"><col class="w2"><col class="w3"><col class="w4"><col class="w5"><col class="w6"><col class="w7"></colgroup>
  <thead><tr><th>Campaign</th><th class="c">Objective</th><th class="r">Spend<span class="lg"> (${cur()})</span></th><th class="r">Results</th><th class="r">CPR</th><th class="r">CTR</th><th class="c"></th></tr></thead><tbody>
  ${rows.map(r => { const sp = N(r.spend), rs = N(r.results); return `<tr data-cmp="${r.id}">
   <td><span class="dot tg ${r.active ? 'on' : 'off'}" data-tog title="On / Off"></span><span contenteditable="true" data-cf="name">${esc(r.name)}</span>${showClient ? `<span class="cn"> · ${esc(cName(r.client_id))}</span>` : ''}</td>
   <td class="c"><span class="bdg" contenteditable="true" data-cf="objective">${esc(r.objective)}</span></td>
   <td class="r"><span contenteditable="true" data-cf="spend">${esc(r.spend ?? '')}</span></td>
   <td class="r res"><span contenteditable="true" data-cf="results">${esc(r.results ?? '')}</span></td>
   <td class="r">${sp != null && rs ? (sp / rs).toFixed(2) : '—'}</td>
   <td class="r"><span contenteditable="true" data-cf="ctr">${r.ctr != null ? esc(r.ctr) : ''}</span>%</td>
   <td class="c"><button class="ob" data-dup><span class="lg">Duplicate ↗</span><span class="sm">↗</span></button><button class="xr" data-cdel>✕</button></td></tr>`; }).join('')}
  ${rows.length ? '' : '<tr><td colspan="7" style="text-align:center;color:#9aa0a8;padding:18px">No campaigns</td></tr>'}
  </tbody></table>
  <div class="acts"><button class="ob" id="dupTop">Duplicate top campaign ↗</button><button class="ob" id="newCamp">Create new campaign</button></div></div>
  ${rows.length ? `<div class="kpis" style="margin-top:12px">${kpi('TOTAL SPEND', money(tS))}${kpi('RESULTS', fmt(tR))}${kpi('AVG CPR', tR ? fmt(tS / tR, 2) : '—')}${kpi('REVENUE', money(tV))}${kpi('ROAS', tS ? fmt(tV / tS, 2) + 'x' : '—')}</div>
  <div class="sec" style="margin-top:16px"><h3>تفاصيل (Platform · Month · Revenue)</h3>${edTable('campaigns', rows, [{ k: 'name', l: 'Campaign' }, ...(showClient ? [{ k: 'client_id', l: 'العميل', t: 'out', f: r => esc(cName(r.client_id)) }] : []), { k: 'platform', l: 'Platform', t: 'sel', o: ['Meta','TikTok','Snapchat','Google','Other'] }, { k: 'month', l: 'Month', t: 'month' }, { k: 'revenue', l: 'Revenue', t: 'num' }, { k: 'roas', l: 'ROAS', t: 'out', f: r => roasOf({ revenue: r.revenue, spend: r.spend }) != null ? fmt(roasOf({ revenue: r.revenue, spend: r.spend }), 2) + 'x' : '—' }], { del: false })}</div>` : ''}`;
}
function bindCamp(root, cid) {
  const base = location.hash.split('?')[0];
  $('#cmM').onchange = e => go(base + (e.target.value ? '?month=' + e.target.value : '') + (!cid && CAMP_CLIENT ? (e.target.value ? '&' : '?') + 'client=' + CAMP_CLIENT : ''));
  $$('[data-cmp]', root).forEach(tr => {
    const id = tr.dataset.cmp; const r = D.campaigns.find(x => x.id === id);
    $$('[data-cf]', tr).forEach(el => { el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } }); el.addEventListener('blur', async () => { const k = el.dataset.cf; let v = el.textContent.trim(); if (['spend','results','ctr'].includes(k)) v = N(v.replace(/[^\d.\-]/g, '')); if (String(v ?? '') === String(r[k] ?? '')) return; await upd('campaigns', id, { [k]: v }, true); keep(); }); });
    $('[data-tog]', tr).onclick = async () => { await upd('campaigns', id, { active: !r.active }, true); keep(); };
    $('[data-dup]', tr).onclick = async () => { const { id: _, created_at, ...rest } = r; await ins('campaigns', { ...rest, name: r.name + ' (copy)' }); toast('Duplicated'); keep(); };
    $('[data-cdel]', tr).onclick = async () => { if (!(await confirmBox('حذف الحملة؟'))) return; await del('campaigns', id); keep(); };
  });
  bindEd(root, keep, ['revenue']);
  const month = new URLSearchParams(location.hash.split('?')[1] || '').get('month') || thisMonth();
  $('#dupTop').onclick = async () => { const rows = D.campaigns.filter(r => (!cid || r.client_id === cid)); if (!rows.length) return toast('No campaigns', true); let best = rows[0], bv = Infinity; rows.forEach(r => { const s = N(r.spend), q = N(r.results); const v = q ? s / q : Infinity; if (v < bv) { bv = v; best = r; } }); const { id, created_at, ...rest } = best; await ins('campaigns', { ...rest, name: best.name + ' (copy)' }); toast('Duplicated top campaign'); keep(); };
  $('#newCamp').onclick = async () => { let c = cid; if (!c) { const v = await modal('Create new campaign', `<div class="form two">${fld(['client_id','العميل','client','req'], { client_id: CAMP_CLIENT })}${fld(['month','Month','month'], { month })}</div>`); if (!v || !v.client_id) return; c = v.client_id; await ins('campaigns', { client_id: c, name: 'New campaign', month: v.month || month, objective: 'Sales', spend: 0, results: 0 }); return keep(); } await ins('campaigns', { client_id: c, name: 'New campaign', month, objective: 'Sales', spend: 0, results: 0 }); keep(); };
}
let CAMP_CLIENT = '';
async function pCampaigns(Q) {
  CAMP_CLIENT = Q.client || '';
  const rows = D.campaigns.filter(r => !CAMP_CLIENT || r.client_id === CAMP_CLIENT);
  shell('campaigns', `<div class="top"><div><div class="mono">07 · Campaigns</div><h1>الحملات</h1></div>
  <select class="selb" id="cmC"><option value="">كل العملاء</option>${D.clients.map(c => `<option value="${c.id}" ${CAMP_CLIENT === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div>
  ${campCard(rows, CAMP_CLIENT || null, Q.month)}`);
  $('#cmC').onchange = e => go('#/campaigns' + (e.target.value ? '?client=' + e.target.value : ''));
  bindCamp($('#page'), CAMP_CLIENT || null);
}

/* ================= 08 ANALYTICS ================= */
function analyticsFor(cid, month) {
  const cur0 = metricCalc(sumMetrics(month, cid)), prev = metricCalc(sumMetrics(addMonths(month, -1), cid));
  const months = [...new Set(D.metrics.filter(m => !cid || m.client_id === cid).map(m => m.month))].sort().slice(-12);
  const series = months.map(m => metricCalc(sumMetrics(m, cid)));
  const camps = D.campaigns.filter(r => (!cid || r.client_id === cid) && r.month === month && N(r.spend));
  const ranked = camps.map(r => ({ r, roas: roasOf(r), cpr: N(r.results) ? N(r.spend) / N(r.results) : null })).sort((a, b) => (b.roas ?? -1) - (a.roas ?? -1) || (a.cpr ?? 1e9) - (b.cpr ?? 1e9));
  const K = [['REVENUE','revenue',money],['AD SPEND','spend',money,1],['ROAS','roas',v => v != null ? fmt(v, 2) + 'x' : '—'],['CPA','cpa',v => fmt(v, 2),1],['CAC','cac',v => fmt(v, 2),1],['AOV','aov',v => fmt(v, 2)],['CONV. RATE','cr',v => v != null ? fmt(v, 2) + '%' : '—'],['ORDERS','orders',v => fmt(v)],['SESSIONS','sessions',v => fmt(v)],['RETURNING','returning',v => fmt(v)],['PROFIT (EST.)','profit',money],['GOAL','goal',v => cur0.goal ? Math.round((cur0.revenue || 0) / cur0.goal * 100) + '% of ' + fmt(v) : '—']];
  const shClients = (cid ? [cl(cid)] : D.clients.filter(c => c.baseline != null)).filter(Boolean);
  const shNow = shClients.map(c => shareOf(c.id, month)), shPrev = shClients.map(c => shareOf(c.id, addMonths(month, -1)));
  const sumK = (arr, k) => { const v = arr.map(s => s[k]).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) : null; };
  cur0.baseline = sumK(shNow, 'base'); cur0.extra = sumK(shNow, 'extra'); cur0.share = sumK(shNow, 'share'); prev.extra = sumK(shPrev, 'extra'); prev.share = sumK(shPrev, 'share');
  K.unshift(['BASELINE','baseline',money], ['EXTRA SALES','extra',money], ['MY SHARE' + (cid && cl(cid)?.pct != null ? ' · ' + fmt(N(cl(cid).pct)) + '%' : ''),'share',money]);
  const rowsCols = [{ k: 'month', l: 'Month', t: 'month' }, ...(cid ? [] : [{ k: 'client_id', l: 'Client', t: 'out', f: r => esc(cName(r.client_id)) }]), { k: 'revenue', l: 'Revenue', t: 'num' }, { k: 'ad_spend', l: 'Ad Spend', t: 'num' }, { k: 'orders', l: 'Orders', t: 'num' }, { k: 'sessions', l: 'Sessions', t: 'num' }, { k: 'new_customers', l: 'New Cust.', t: 'num' }, { k: 'returning_customers', l: 'Returning', t: 'num' }, { k: 'cogs', l: 'COGS + Shipping', t: 'num' }, { k: 'goal', l: 'Goal', t: 'num' }, { k: 'roas', l: 'ROAS', t: 'out', f: r => { const k = metricCalc(r); return k.roas ? fmt(k.roas, 2) + 'x' : '—'; } }, { k: 'extra', l: 'Extra Sales', t: 'out', f: r => fmt(shareOf(r.client_id, r.month).extra) }, { k: 'share', l: 'My Share', t: 'out', f: r => fmt(shareOf(r.client_id, r.month).share) }, { k: 'milestone', l: 'Milestone', w: 140 }];
  const mrows = D.metrics.filter(m => !cid || m.client_id === cid).sort((a, b) => b.month.localeCompare(a.month) || cName(a.client_id).localeCompare(cName(b.client_id)));
  return `<div class="row sec"><input readonly data-dp="month" class="dpi ltr selb" id="anM" value="${month}" style="width:130px"><span class="mono">vs ${mLabel(addMonths(month, -1))}</span></div>
  <div class="kpis sec">${K.map(([l, k, f, inv]) => { const [t, cls] = k === 'goal' ? [null, ''] : chgTxt(cur0[k], prev[k], inv); return kpi(l, f(cur0[k]), t, cls); }).join('')}</div>
  ${months.length ? `<div class="sec"><h3>Revenue · Ad Spend · ROAS</h3>${barChart(months, [{ label: 'Revenue', color: '#A8E6C9', vals: series.map(s => s.revenue), type: 'bar' }, { label: 'Ad Spend', color: '#3d6b62', vals: series.map(s => s.spend), type: 'bar' }, { label: 'ROAS', color: '#F2C37A', vals: series.map(s => s.roas), type: 'line' }])}</div>` : ''}
  <div class="grid2"><div class="sec"><h3>Top Campaigns · ${mLabel(month)}</h3><div class="card">${ranked.length ? ranked.slice(0, 5).map(x => `<div class="li"><b class="ltr">${x.roas != null ? fmt(x.roas, 2) + 'x' : 'CPR ' + fmt(x.cpr, 2)}</b><span>${esc(x.r.name)}</span><em>${esc(cName(x.r.client_id))}</em></div>`).join('') : '<div class="empty">لا يوجد</div>'}</div></div>
  <div class="sec"><h3>Needs Improvement</h3><div class="card">${ranked.length > 1 ? ranked.slice(-Math.min(5, ranked.length - 1)).reverse().map(x => `<div class="li"><b class="ltr down">${x.roas != null ? fmt(x.roas, 2) + 'x' : 'CPR ' + fmt(x.cpr, 2)}</b><span>${esc(x.r.name)}</span><em>${esc(cName(x.r.client_id))}</em></div>`).join('') : '<div class="empty">لا يوجد</div>'}</div></div></div>
  <div class="sec"><h3>Monthly Data ${cid ? `<button class="btn sm" id="anAdd">+ شهر</button>` : `<button class="btn sm" id="anAddAll">+ صفوف ${mLabel(month)} لكل العملاء النشطين</button>`}</h3>${edTable('metrics', mrows, rowsCols)}</div>`;
}
function bindAnalytics(root, cid) {
  bindEd(root, keep, ['revenue','ad_spend','orders','sessions','new_customers','returning_customers','cogs','goal']);
  $('#anM').addEventListener('change', e => { const base = location.hash.split('?')[0]; const q = new URLSearchParams(location.hash.split('?')[1] || ''); q.set('month', e.target.value || thisMonth()); go(base + '?' + q); });
  if ($('#anAdd')) $('#anAdd').onclick = async () => { const have = D.metrics.filter(m => m.client_id === cid).map(m => m.month); let m = thisMonth(); while (have.includes(m)) m = addMonths(m, -1); await ins('metrics', { client_id: cid, month: m }); keep(); };
  if ($('#anAddAll')) $('#anAddAll').onclick = async () => { await ensureMetricsRows($('#anM').value || thisMonth()); keep(); };
}
async function pAnalytics(Q) {
  const cid = Q.client || '';
  shell('analytics', `<div class="top"><div><div class="mono">08 · Analytics</div><h1>التحليلات</h1></div>
  <select class="selb" id="anC"><option value="">كل العملاء</option>${D.clients.map(c => `<option value="${c.id}" ${cid === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div>
  ${analyticsFor(cid || null, Q.month || thisMonth())}`);
  $('#anC').onchange = e => go('#/analytics' + (e.target.value ? '?client=' + e.target.value : ''));
  bindAnalytics($('#page'), cid || null);
}

/* ================= 09 MONTHLY OPS ================= */
function cycleCard(y, showClient) {
  const done = y.items.filter(i => i.done).length, p = Math.round(done / Math.max(1, y.items.length) * 100);
  return `<div class="cyc" data-cy="${y.id}"><div class="cyh"><div><b>${showClient ? esc(cName(y.client_id)) : mLabel(y.month)}</b><span class="mono" style="margin:0 8px">${done}/${y.items.length}</span></div><span class="ltr mono" style="margin:0">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div>
  <div class="cyi">${y.items.map(i => `<label class="${i.done ? 'on' : ''}"><input type="checkbox" data-ci="${i.id}" ${i.done ? 'checked' : ''}><span>${esc(i.t)}</span></label>`).join('')}</div>
  <div class="row" style="margin:6px 0 10px"><input class="addi" placeholder="+ بند إضافي" data-addi></div>
  <div class="form">${[['goals','Monthly Goals'],['testing_plan','Testing Plan'],['review','End-of-Month Review']].map(([k, l]) => `<div class="f"><label>${l}</label><textarea data-cyf="${k}">${esc(y[k])}</textarea></div>`).join('')}</div></div>`;
}
function cyclesFor(cid) {
  const list = D.cycles.filter(y => y.client_id === cid).sort((a, b) => b.month.localeCompare(a.month));
  return `<div class="row sec"><button class="btn sm" id="cyNew">+ دورة ${mLabel(thisMonth())}</button></div>${list.length ? list.map(y => cycleCard(y, false)).join('') : '<div class="empty">لا يوجد</div>'}`;
}
function bindCycles(root) {
  $$('[data-cy]', root).forEach(box => {
    const id = box.dataset.cy;
    $$('[data-ci]', box).forEach(ch => ch.onchange = async () => { const y = D.cycles.find(x => x.id === id); const items = y.items.map(i => i.id === ch.dataset.ci ? { ...i, done: ch.checked } : i); await upd('cycles', id, { items }, true); keep(); });
    $('[data-addi]', box).onkeydown = async e => { if (e.key === 'Enter' && e.target.value.trim()) { const y = D.cycles.find(x => x.id === id); await upd('cycles', id, { items: [...y.items, { id: uid(), t: e.target.value.trim(), done: false }] }, true); keep(); } };
    let t; $$('[data-cyf]', box).forEach(ta => ta.oninput = () => { clearTimeout(t); t = setTimeout(() => upd('cycles', id, { [ta.dataset.cyf]: ta.value }, true), 600); });
  });
  if ($('#cyNew')) $('#cyNew').onclick = async () => { const c = cl(ROUTE[1]); const n = await ensureCycles(thisMonth(), [c]); toast(n ? 'تم الإنشاء' : 'موجودة بالفعل'); keep(); };
}
async function pMonthly(Q) {
  const month = Q.m || thisMonth();
  const list = D.cycles.filter(y => y.month === month).sort((a, b) => cName(a.client_id).localeCompare(cName(b.client_id)));
  const all = list.flatMap(y => y.items), done = all.filter(i => i.done).length;
  const months = [...new Set(D.cycles.map(y => y.month).concat(thisMonth()))].sort().reverse();
  shell('monthly', `<div class="top"><div><div class="mono">09 · Monthly Operations</div><h1>العمليات الشهرية</h1></div>
  <div class="row"><select class="selb" id="moM">${months.map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>${mLabel(m)}</option>`).join('')}</select><button class="btn pri" id="moGen">إنشاء دورات ${mLabel(month)}</button></div></div>
  <div class="kpis sec">${kpi('CLIENTS', list.length)}${kpi('PROGRESS', all.length ? Math.round(done / all.length * 100) + '%' : '—')}${kpi('ITEMS DONE', done + '/' + all.length)}</div>
  ${list.length ? `<div class="cycg">${list.map(y => cycleCard(y, true)).join('')}</div>` : '<div class="empty">لا توجد دورات لهذا الشهر</div>'}`);
  $('#moM').onchange = e => go('#/monthly?m=' + e.target.value);
  $('#moGen').onclick = async () => { const n = await ensureCycles(month); toast(n ? `تم إنشاء ${n}` : 'كل العملاء النشطين لديهم دورة'); keep(); };
  bindCycles($('#page'));
}

/* ================= 10 FINANCE ================= */
async function pFinance(Q) {
  const month = Q.m || thisMonth(), year = month.slice(0, 4);
  const rev = revenueOf(month), exp = expensesOf(month);
  const yRev = D.payments.filter(p => p.status === 'paid' && (payMonth(p) || '').startsWith(year)).reduce((a, p) => a + (N(p.amount) || 0), 0);
  let yExp = 0; for (let i = 1; i <= 12; i++) yExp += expensesOf(year + '-' + pad(i));
  const pays = D.payments.filter(p => payMonth(p) === month || (p.status !== 'paid')).sort((a, b) => (a.status === 'paid') - (b.status === 'paid') || (a.due_date || '').localeCompare(b.due_date || ''));
  const exps = D.expenses.filter(e => e.date && (e.recurring ? e.date.slice(0, 7) <= month : e.date.slice(0, 7) === month));
  const byCat = EXP_CAT.map(([k, l]) => [l, exps.filter(e => e.category === k).reduce((a, e) => a + (N(e.amount) || 0), 0)]).filter(x => x[1]);
  const byClient = D.clients.map(c => [c, revenueOf(month, c.id), outstanding(c.id)]).filter(x => x[1] || x[2] || ACTIVE.includes(x[0].status));
  const last6 = Array.from({ length: 6 }, (_, i) => addMonths(month, i - 5));
  shell('finance', `<div class="top"><div><div class="mono">10 · Financial Management</div><h1>المالية</h1></div>
  <div class="row"><input readonly data-dp="month" class="dpi ltr selb" id="fiM" value="${month}" style="width:130px"><button class="btn" id="fiInv">إنشاء فواتير ${mLabel(month)}</button></div></div>
  <div class="kpis sec">${kpi('REVENUE · ' + mLabel(month), money(rev))}${kpi('EXPENSES', money(exp))}${kpi('NET PROFIT', money(rev - exp))}${kpi('SHARE DUE · ' + mLabel(month), money(D.clients.reduce((a, c) => a + (shareOf(c.id, month).share || 0), 0)))}${kpi('MRR (RECURRING)', money(mrr()))}${kpi('OUTSTANDING', money(outstanding()))}${kpi('REVENUE ' + year, money(yRev))}${kpi('NET ' + year, money(yRev - yExp))}</div>
  <div class="sec"><h3>Revenue vs Expenses</h3>${barChart(last6, [{ label: 'Revenue', color: '#A8E6C9', vals: last6.map(m => revenueOf(m)), type: 'bar' }, { label: 'Expenses', color: '#F09A8E', vals: last6.map(m => expensesOf(m)), type: 'bar' }])}</div>
  <div class="grid2">
    <div class="sec"><h3>Revenue by Client</h3><div class="wrap">${byClient.length ? `<table class="dt"><thead><tr><th>العميل</th><th>الاشتراك</th><th>المحصّل</th><th>متأخرات</th></tr></thead><tbody>${byClient.map(([c, r, o]) => `<tr class="click" data-go="#/c/${c.id}/finance"><td>${esc(c.brand)}</td><td class="n">${fmt(N(c.retainer))}</td><td class="n">${fmt(r)}</td><td class="n ${o ? 'od' : ''}">${fmt(o)}</td></tr>`).join('')}</tbody></table>` : '<div class="empty">لا يوجد</div>'}</div></div>
    <div class="sec"><h3>Expenses by Category</h3><div class="card">${byCat.length ? byCat.map(([l, v]) => `<div class="li"><b class="ltr">${money(v)}</b><span>${l}</span><em>${exp ? Math.round(v / exp * 100) + '%' : ''}</em></div>`).join('') : '<div class="empty">لا يوجد</div>'}</div></div>
  </div>
  <div class="sec"><h3>حصتي من المبيعات الإضافية · ${mLabel(month)}</h3>${shareTable(month)}</div>
  <div class="sec"><h3>Payments <button class="btn sm" data-qa2="payment">+ دفعة</button></h3>${edTable('payments', pays, [{ k: 'client_id', l: 'العميل', t: 'client' }, { k: 'kind', l: 'النوع', t: 'sel', o: PAY_KIND }, { k: 'month', l: 'الشهر', t: 'month' }, { k: 'amount', l: 'المبلغ', t: 'num' }, { k: 'due_date', l: 'الاستحقاق', t: 'date' }, { k: 'status', l: 'الحالة', t: 'sel', o: PAY_ST }, { k: 'paid_date', l: 'تاريخ الدفع', t: 'date' }, { k: 'note', l: 'ملاحظة' }])}</div>
  <div class="sec"><h3>Expenses <button class="btn sm" id="fiExp">+ مصروف</button></h3>${edTable('expenses', exps.sort((a, b) => (b.date || '').localeCompare(a.date || '')), [{ k: 'name', l: 'البند' }, { k: 'category', l: 'الفئة', t: 'sel', o: EXP_CAT }, { k: 'amount', l: 'المبلغ', t: 'num' }, { k: 'date', l: 'التاريخ', t: 'date' }, { k: 'recurring', l: 'شهري', t: 'chk' }, { k: 'note', l: 'ملاحظة' }])}</div>`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $$('[data-qa2]', P).forEach(b => b.onclick = () => quickAdd(b.dataset.qa2));
  bindEd(P, keep, ['amount']);
  $('#fiM').addEventListener('change', e => go('#/finance?m=' + (e.target.value || thisMonth())));
  $('#fiExp').onclick = async () => { await ins('expenses', { date: month === thisMonth() ? today() : month + '-01', category: 'software', name: '', amount: null }); keep(); };
  $('#fiInv').onclick = async () => { let n = 0; for (const c of D.clients.filter(c => ACTIVE.includes(c.status) && N(c.retainer))) { if (D.payments.some(p => p.client_id === c.id && p.month === month && (p.kind || 'retainer') === 'retainer')) continue; await ins('payments', { client_id: c.id, month, kind: 'retainer', amount: N(c.retainer), status: 'pending', due_date: month + '-' + pad(Math.min(28, +(c.start_date || '').slice(8, 10) || 1)) }, true); n++; } toast(n ? `تم إنشاء ${n} فواتير` : 'لا يوجد جديد'); if (n) log('auto', 'payments', mLabel(month) + ': ' + n); keep(); };
}

function shareTable(month) {
  const list = D.clients.filter(c => N(c.pct) != null && (c.baseline != null || D.metrics.some(m => m.client_id === c.id && m.month === month)));
  if (!list.length) return '<div class="card"><div class="empty">أضف Baseline والنسبة للعميل (البيانات ← Financial)، وإيرادات الشهر في التحليلات</div></div>';
  return `<div class="wrap scroll"><table class="dt"><thead><tr><th>العميل</th><th>Revenue</th><th>Baseline</th><th>Extra Sales</th><th>%</th><th>حصتي</th><th>الدفعة</th></tr></thead><tbody>${list.map(c => { const s = shareOf(c.id, month); const p = D.payments.find(x => x.client_id === c.id && x.month === month && x.kind === 'share'); return `<tr class="click" data-go="#/c/${c.id}/analytics?month=${month}"><td>${esc(c.brand)}</td><td class="n">${fmt(s.rev)}</td><td class="n">${c.baseline == null ? '<span class="od">—</span>' : fmt(s.base)}</td><td class="n">${fmt(s.extra)}</td><td class="n">${fmt(s.pct)}%</td><td class="n" style="color:var(--ac)">${money(s.share)}</td><td>${p ? `<span class="badge">${PAY_ST.find(x => x[0] === p.status)?.[1]}</span>` : '—'}</td></tr>`; }).join('')}</tbody></table></div>`;
}

/* ================= 11 MEETINGS ================= */
function meetingsTable(list) {
  list = list.slice().sort((a, b) => ((b.date || '') + (b.time || '')).localeCompare((a.date || '') + (a.time || '')));
  return list.length ? list.map(m => `<div class="mt" data-mt="${m.id}"><div class="mth"><b>${esc(m.title || '—')}</b><span class="ltr mono" style="margin:0">${dLabel(m.date)} ${m.date ? m.date.slice(0, 4) : ''} ${esc(m.time || '')}</span></div>
  <div class="form" style="grid-template-columns:2fr 1fr 1fr 1fr 2fr"><div class="f"><label>العنوان</label><input data-mf="title" value="${esc(m.title)}"></div><div class="f"><label>العميل</label><select data-mf="client_id"><option value="">عام</option>${D.clients.map(c => `<option value="${c.id}" ${m.client_id === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div><div class="f"><label>التاريخ</label><input data-mf="date" readonly data-dp="date" class="dpi ltr" value="${esc(m.date)}"></div><div class="f"><label>الوقت</label><input data-mf="time" class="ltr" value="${esc(m.time)}" placeholder="HH:MM"></div><div class="f"><label>الرابط</label><input data-mf="link" class="ltr" value="${esc(m.link)}"></div><div class="f w3"><label>Notes (سطر يبدأ بـ - أو [ ] = مهمة)</label><textarea data-mf="notes">${esc(m.notes)}</textarea></div></div>
  <div class="row" style="margin-top:8px">${m.link ? `<a class="btn sm" href="${esc(m.link)}" target="_blank" rel="noopener">فتح الرابط ↗</a>` : ''}<button class="btn sm" data-mx>استخراج المهام</button><button class="btn sm" data-mai>تلخيص بالذكاء الاصطناعي</button><span class="sp"></span><button class="btn del sm" data-mdel>حذف</button></div></div>`).join('') : '<div class="empty">لا يوجد</div>';
}
function bindMeetings(root) {
  bindDP(root);
  $$('[data-mt]', root).forEach(box => {
    const id = box.dataset.mt;
    $$('[data-mf]', box).forEach(el => el.addEventListener('change', async () => { await upd('meetings', id, { [el.dataset.mf]: el.value || null }, true); toast('تم الحفظ'); if (['date','title'].includes(el.dataset.mf)) keep(); }));
    $('[data-mdel]', box).onclick = async () => { if (await confirmBox('حذف الاجتماع؟')) { await del('meetings', id); keep(); } };
    $('[data-mx]', box).onclick = async () => {
      const m = D.meetings.find(x => x.id === id); const lines = String(m.notes || '').split('\n').map(l => l.trim()).filter(l => /^(-|\*|\[ ?\]|•)/.test(l)).map(l => l.replace(/^(-|\*|\[ ?\]|•)\s*/, '')).filter(Boolean);
      if (!lines.length) return toast('لا توجد أسطر تبدأ بـ - أو [ ]', true);
      const v = await modal(`إضافة ${lines.length} مهام`, `<div class="cyi">${lines.map((l, i) => `<label class="on"><input type="checkbox" name="l${i}" checked><span>${esc(l)}</span></label>`).join('')}</div><div class="form two" style="margin-top:10px">${fld(['due','الموعد','date'], { due: addDays(today(), 3) })}${fld(['priority','الأولوية','sel',PRI], { priority: 'medium' })}</div>`, { ok: 'إضافة' });
      if (!v) return; let n = 0;
      for (let i = 0; i < lines.length; i++) if (v['l' + i]) { await ins('tasks', { client_id: m.client_id, title: lines[i], due: v.due || null, priority: v.priority, status: 'todo', source: 'meeting' }, true); n++; }
      log('auto', 'tasks', 'From meeting: ' + n, m.client_id); toast(`تمت إضافة ${n} مهام`);
    };
    $('[data-mai]', box).onclick = () => go('#/ai?action=meeting&meeting=' + id);
  });
}
async function pMeetings(Q) {
  const fc = Q.client || '', when = Q.when || 'upcoming';
  const td = today();
  let list = D.meetings.filter(m => (!fc || m.client_id === fc) && (when === 'all' || (when === 'upcoming' ? (m.date || '9') >= td : (m.date || '') < td)));
  shell('meetings', `<div class="top"><div><div class="mono">11 · Meetings & Notes</div><h1>الاجتماعات والملاحظات</h1></div><button class="btn pri" data-qa2="meeting">+ اجتماع</button></div>
  <div class="row sec"><div class="seg">${[['upcoming','القادمة'],['past','السابقة'],['all','الكل']].map(([k, l]) => `<button class="${when === k ? 'on' : ''}" data-go="#/meetings?when=${k}&client=${fc}">${l}</button>`).join('')}</div><select class="selb" id="meC"><option value="">كل العملاء</option>${D.clients.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div>
  ${meetingsTable(list)}`);
  const P = $('#page');
  $$('[data-go]', P).forEach(e => e.onclick = () => go(e.dataset.go));
  $$('[data-qa2]', P).forEach(b => b.onclick = () => quickAdd(b.dataset.qa2));
  $('#meC').onchange = e => go(`#/meetings?when=${when}&client=${e.target.value}`);
  bindMeetings(P);
}

/* ================= 12 FILES ================= */
function filesUI(cid) {
  const list = D.files.filter(f => cid === undefined || cid === null ? true : f.client_id === cid).sort((a, b) => b.created_at.localeCompare(a.created_at));
  return `<div class="card sec"><div class="form" style="grid-template-columns:1fr 1fr 1fr auto">${cid === undefined ? fld(['client_id','العميل','client'], {}) : ''}${fld(['kind','النوع','sel',FILE_KIND], { kind: 'other' })}<div class="f"><label>ملف</label><input type="file" id="fUp" multiple></div><div class="f"><label>&nbsp;</label><button class="btn pri" id="fGo">رفع</button></div></div>
  <div class="form" style="grid-template-columns:1fr 2fr auto;margin-top:10px"><div class="f"><label>اسم الرابط</label><input id="lName"></div><div class="f"><label>رابط (Google Drive / Notion / …)</label><input id="lUrl" class="ltr"></div><div class="f"><label>&nbsp;</label><button class="btn" id="lGo">إضافة رابط</button></div></div></div>
  <div class="wrap scroll">${list.length ? `<table class="dt"><thead><tr><th>الاسم</th>${cid === undefined ? '<th>العميل</th>' : ''}<th>النوع</th><th>الحجم</th><th>التاريخ</th><th></th></tr></thead><tbody>${list.map(f => `<tr><td>${esc(f.name)}</td>${cid === undefined ? `<td>${esc(cName(f.client_id))}</td>` : ''}<td>${FILE_KIND.find(k => k[0] === f.kind)?.[1] || ''}</td><td class="n">${f.size ? fmt(f.size / 1048576, 2) + ' MB' : f.url ? 'link' : ''}</td><td class="n">${dLabel(f.created_at.slice(0, 10))}</td><td style="white-space:nowrap"><button class="btn sm" data-fo="${f.id}">فتح</button> <button class="x" data-fd="${f.id}">✕</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">لا يوجد</div>'}</div>`;
}
function bindFiles(root, cid) {
  $('#fGo', root).onclick = async () => {
    const files = $('#fUp', root).files; if (!files.length) return toast('اختر ملف', true);
    const client_id = cid !== undefined ? cid : ($('[name=client_id]', root).value || null); const kind = $('[name=kind]', root).value;
    $('#fGo', root).disabled = true;
    for (const file of files) { const path = `${client_id || 'general'}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g, '_')}`; const { error } = await sb.storage.from('files').upload(path, file); if (error) { toast(error.message, true); continue; } await ins('files', { client_id, name: file.name, kind, path, size: file.size }); }
    toast('تم الرفع'); keep();
  };
  $('#lGo', root).onclick = async () => { const url = $('#lUrl', root).value.trim(); if (!/^https?:\/\//.test(url)) return toast('رابط غير صالح', true); const client_id = cid !== undefined ? cid : ($('[name=client_id]', root).value || null); await ins('files', { client_id, name: $('#lName', root).value.trim() || url, kind: $('[name=kind]', root).value, url }); keep(); };
  $$('[data-fo]', root).forEach(b => b.onclick = async () => { const f = D.files.find(x => x.id === b.dataset.fo); if (f.url) return window.open(f.url, '_blank', 'noopener'); const { data, error } = await sb.storage.from('files').createSignedUrl(f.path, 600); if (error) return toast(error.message, true); window.open(data.signedUrl, '_blank'); });
  $$('[data-fd]', root).forEach(b => b.onclick = async () => { const f = D.files.find(x => x.id === b.dataset.fd); if (!(await confirmBox('حذف الملف؟'))) return; if (f.path) await sb.storage.from('files').remove([f.path]); await del('files', f.id); keep(); });
}
async function pFiles(Q) {
  const fc = Q.client || '';
  shell('files', `<div class="top"><div><div class="mono">12 · Files & Resources</div><h1>الملفات والموارد</h1></div><select class="selb" id="fiC"><option value="">كل العملاء</option>${D.clients.map(c => `<option value="${c.id}" ${fc === c.id ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div>${fc ? filesUI(fc) : filesUI(undefined)}`);
  $('#fiC').onchange = e => go('#/files' + (e.target.value ? '?client=' + e.target.value : ''));
  bindFiles($('#page'), fc ? fc : undefined);
}

/* ================= 13 AI ASSISTANT ================= */
const AI_ACTIONS = [['analyze','تحليل بيانات العميل'],['growth','اقتراح فرص النمو'],['campaigns','تحليل نتائج الحملات'],['report','كتابة التقرير الشهري'],['problems','اكتشاف المشكلات'],['ads','أفكار إعلانية'],['meeting','تلخيص اجتماع + استخراج المهام']];
function clientContext(cid, month) {
  const c = cl(cid); if (!c) return {};
  const pick = (arr, keys) => arr.map(r => Object.fromEntries(keys.filter(k => r[k] != null && r[k] !== '').map(k => [k, r[k]])));
  return {
    client: pick([c], ['brand','contact_name','niche','status','start_date','end_date','retainer','ad_budget','website','instagram','tiktok','target_audience','products','competitors','notes'])[0],
    research: c.research,
    monthly_metrics: pick(D.metrics.filter(m => m.client_id === cid).sort((a, b) => a.month.localeCompare(b.month)), ['month','revenue','ad_spend','orders','sessions','new_customers','returning_customers','cogs','goal','milestone']),
    campaigns: pick(D.campaigns.filter(r => r.client_id === cid), ['name','platform','objective','month','active','spend','results','revenue','ctr']),
    creatives: pick(D.creatives.filter(r => r.client_id === cid), ['kind','name','product','type','hook','angle','status','tested_at','spend','revenue','ctr','cpa','notes']),
    current_cycle: D.cycles.find(y => y.client_id === cid && y.month === month) || null,
    open_tasks: pick(D.tasks.filter(t => t.client_id === cid && t.status !== 'done'), ['title','priority','due','status']),
    report_month: month,
  };
}
function buildPrompt(action, cid, month, meeting) {
  const base = `You are a senior brand-scaling strategist assisting a freelance growth agency. Reply in Arabic (keep marketing terms like ROAS, CTR, CPA in English). Use ONLY the data provided below. Never invent numbers, results or facts; if data is missing, say exactly what is missing. Be specific and practical, use short headings and bullet points.`;
  const tasks = {
    analyze: 'Analyze this client: current state, key numbers and trends month over month, what the data says.',
    growth: 'Suggest the 5 most important growth opportunities, each tied to a specific data point, with the expected impact and the first concrete step.',
    campaigns: `Analyze campaign and creative performance${month ? ' for ' + month : ''}: winners, losers, what to scale, what to pause, what to test next.`,
    report: `Write the monthly report for ${month} with these sections: 01 Executive Summary, 02 Financial Performance (Revenue, Ad Spend, ROAS, profitability if COGS exists), 03 Campaign Performance, 04 Growth Analysis (what worked, what did not, new opportunities), 05 Next Month Strategy (goals, ad plan, focus products, suggested budget, creative testing plan).`,
    problems: 'Detect problems and risks in the data (funnel, spend efficiency, creative fatigue, retention, overdue work). Rank by severity.',
    ads: 'Generate 10 ad concepts (hook, angle, format UGC/Static/Video, product) grounded in the research, audience and past creative results.',
    meeting: 'Summarize the meeting notes below into: Summary, Decisions, and Action items. Output the action items at the end as a JSON array exactly like: ```json\n[{"title":"...","due":"YYYY-MM-DD or null","priority":"high|medium|low"}]\n```',
  };
  const ctx = cid ? clientContext(cid, month) : {};
  const extra = action === 'meeting' && meeting ? `\n\nMEETING (${meeting.date || ''} ${meeting.title}):\n${meeting.notes || ''}` : '';
  return `${base}\n\nTASK: ${tasks[action]}\nToday: ${today()}\n\nDATA (JSON):\n${JSON.stringify(ctx, null, 1)}${extra}`;
}
async function pAI(Q) {
  const action = Q.action || 'analyze', meetingId = Q.meeting || '';
  const mt = D.meetings.find(m => m.id === meetingId);
  const cid = Q.client || mt?.client_id || D.clients.filter(c => ACTIVE.includes(c.status))[0]?.id || '';
  const month = Q.month || thisMonth();
  const key = localStorage.getItem('upscale_ai_key') || '';
  const qs = o => '#/ai?' + new URLSearchParams({ action, client: cid, month, meeting: meetingId, ...o });
  shell('ai', `<div class="top"><div><div class="mono">13 · AI Assistant</div><h1>المساعد الذكي</h1></div></div>
  <div class="card sec"><div class="form">
   <div class="f"><label>المهمة</label><select id="aiA">${AI_ACTIONS.map(([k, l]) => `<option value="${k}" ${k === action ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
   <div class="f"><label>العميل</label><select id="aiC"><option value="">—</option>${D.clients.map(c => `<option value="${c.id}" ${c.id === cid ? 'selected' : ''}>${esc(c.brand)}</option>`).join('')}</select></div>
   ${action === 'meeting' ? `<div class="f"><label>الاجتماع</label><select id="aiMt"><option value="">—</option>${D.meetings.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(m => `<option value="${m.id}" ${m.id === meetingId ? 'selected' : ''}>${esc(dLabel(m.date) + ' · ' + m.title)}</option>`).join('')}</select></div>` : `<div class="f"><label>الشهر</label><input readonly data-dp="month" class="dpi ltr" id="aiM" value="${month}"></div>`}
  </div>
  <div class="row" style="margin-top:14px"><button class="btn pri" id="aiRun" ${key ? '' : 'disabled'}>تشغيل</button><button class="btn" id="aiCopy">نسخ الطلب مع البيانات</button>${key ? '' : '<span class="sub">أضف مفتاح Anthropic API في الإعدادات للتشغيل المباشر</span>'}</div></div>
  <div class="card ai-out" id="aiOut"><div class="empty">—</div></div><div class="row under" id="aiAfter"></div>`);
  bindDP($('#page'));
  $('#aiA').onchange = e => go(qs({ action: e.target.value }));
  $('#aiC').onchange = e => go(qs({ client: e.target.value }));
  if ($('#aiM')) $('#aiM').addEventListener('change', e => go(qs({ month: e.target.value || thisMonth() })));
  if ($('#aiMt')) $('#aiMt').onchange = e => go(qs({ meeting: e.target.value }));
  const prompt = () => buildPrompt(action, cid, month, mt);
  $('#aiCopy').onclick = async () => { await copyText(prompt()); toast('تم النسخ — الصقه في Claude'); };
  $('#aiRun').onclick = async () => {
    if (!cid && action !== 'meeting') return toast('اختر العميل', true);
    if (action === 'meeting' && !mt) return toast('اختر الاجتماع', true);
    const out = $('#aiOut'); out.innerHTML = '<div class="empty">… جاري التحليل</div>'; $('#aiRun').disabled = true;
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model: localStorage.getItem('upscale_ai_model') || 'claude-sonnet-5-5', max_tokens: 4000, messages: [{ role: 'user', content: prompt() }] }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error?.message || r.status);
      const text = j.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
      out.innerHTML = `<div class="md">${md(text)}</div>`;
      const after = $('#aiAfter'); after.innerHTML = `<button class="btn sm" id="aiCp">نسخ النتيجة</button>`;
      $('#aiCp').onclick = () => { copyText(text); toast('تم النسخ'); };
      if (action === 'meeting') {
        const mm = text.match(/```json\s*([\s\S]*?)```/); let items = []; try { items = JSON.parse(mm[1]); } catch (e) {}
        if (items.length) { after.insertAdjacentHTML('beforeend', `<button class="btn pri sm" id="aiTasks">إضافة ${items.length} مهام</button>`); $('#aiTasks').onclick = async () => { for (const it of items) await ins('tasks', { client_id: mt.client_id, title: String(it.title || '').slice(0, 300), due: /^\d{4}-\d{2}-\d{2}$/.test(it.due || '') ? it.due : null, priority: ['high','medium','low'].includes(it.priority) ? it.priority : 'medium', status: 'todo', source: 'ai-meeting' }, true); log('auto', 'tasks', 'AI meeting: ' + items.length, mt.client_id); toast('تمت الإضافة'); }; }
        after.insertAdjacentHTML('beforeend', `<button class="btn sm" id="aiSave">حفظ الملخص في الاجتماع</button>`);
        $('#aiSave').onclick = async () => { await upd('meetings', mt.id, { notes: (mt.notes || '') + '\n\n--- AI Summary ---\n' + text.replace(/```json[\s\S]*?```/, '').trim() }, true); toast('تم الحفظ'); };
      }
      if (action === 'report' || action === 'growth' || action === 'analyze') {
        after.insertAdjacentHTML('beforeend', `<button class="btn sm" id="aiNote">حفظ في Notes & Ideas</button>`);
        $('#aiNote').onclick = async () => { const c = cl(cid); const research = { ...(c.research || {}) }; research.ideas = (research.ideas ? research.ideas + '\n\n' : '') + `--- ${AI_ACTIONS.find(a => a[0] === action)[1]} · ${today()} ---\n` + text; await upd('clients', cid, { research }, true); toast('تم الحفظ'); };
      }
    } catch (err) { out.innerHTML = `<div class="empty" style="color:var(--bad)">${esc(err.message)}</div>`; }
    $('#aiRun').disabled = false;
  };
}
function md(t) {
  let h = esc(t);
  h = h.replace(/```[\s\S]*?```/g, m => `<pre>${m.replace(/```\w*/g, '')}</pre>`);
  h = h.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h3>$1</h3>').replace(/^# (.*)$/gm, '<h3>$1</h3>');
  h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  h = h.replace(/^\s*[-*•] (.*)$/gm, '<li>$1</li>').replace(/(<li>[\s\S]*?<\/li>)(?!\s*<li>)/g, '<ul>$1</ul>');
  return h.replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
}

/* ================= 14 SETTINGS ================= */
async function pSettings() {
  shell('settings', `<div class="top"><div><div class="mono">14 · Settings</div><h1>الإعدادات</h1></div></div>
  <div class="sec"><h3>Agency</h3><div class="form">${fld(['agency_name','اسم الوكالة'], { agency_name: setting('agency_name', 'UPSCALE') })}${fld(['currency','العملة','sel',['SAR','USD','EGP','AED','EUR']], { currency: cur() })}${fld(['renewal_days','تنبيه التجديد قبل (يوم)','num'], { renewal_days: setting('renewal_days', 30) })}${fld(['dm_target','هدف الـ DMs اليومي','num'], { dm_target: setting('dm_target', 50) })}</div></div>
  <div class="sec"><h3>Templates</h3><div class="form two"><div class="f"><label>Onboarding tasks (سطر لكل مهمة)</label><textarea id="tOn" style="min-height:240px">${esc(setting('onboarding_template', DEF_ONBOARD).join('\n'))}</textarea></div><div class="f"><label>Monthly cycle (سطر لكل بند)</label><textarea id="tMo" style="min-height:240px">${esc(setting('monthly_template', DEF_MONTHLY).join('\n'))}</textarea></div></div><div class="under"><button class="btn pri" id="sSave">حفظ</button></div></div>
  <div class="sec"><h3>AI Assistant (محفوظ على هذا الجهاز فقط)</h3><div class="form">${fld(['ai_key','Anthropic API key','pass'], { ai_key: localStorage.getItem('upscale_ai_key') || '' })}${fld(['ai_model','Model','ltr'], { ai_model: localStorage.getItem('upscale_ai_model') || 'claude-sonnet-5-5' })}<div class="f"><label>&nbsp;</label><button class="btn" id="aiSaveK">حفظ</button></div></div></div>
  <div class="sec"><h3>Data</h3><div class="row"><button class="btn" id="sExp">Export JSON ↓</button><a class="btn" href="#/activity">Activity Log</a></div></div>`);
  $('#sSave').onclick = async () => {
    await setSetting('agency_name', $('[name=agency_name]').value.trim() || 'UPSCALE');
    await setSetting('currency', $('[name=currency]').value);
    await setSetting('renewal_days', N($('[name=renewal_days]').value) || 30);
    await setSetting('dm_target', N($('[name=dm_target]').value) || 50);
    await setSetting('onboarding_template', $('#tOn').value.split('\n').map(s => s.trim()).filter(Boolean));
    await setSetting('monthly_template', $('#tMo').value.split('\n').map(s => s.trim()).filter(Boolean));
    toast('تم الحفظ');
  };
  $$('[name=agency_name],[name=currency],[name=renewal_days],[name=dm_target]').forEach(i => i.addEventListener('change', () => $('#sSave').click()));
  $('#aiSaveK').onclick = () => { localStorage.setItem('upscale_ai_key', $('[name=ai_key]').value.trim()); localStorage.setItem('upscale_ai_model', $('[name=ai_model]').value.trim() || 'claude-sonnet-5-5'); toast('تم الحفظ'); };
  $('#sExp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], { type: 'application/json' })); a.download = 'upscale-os-' + today() + '.json'; a.click(); };
}

/* ================= BOOT ================= */
async function boot() {
  const { data: { session } } = await sb.auth.getSession();
  ME = session?.user || null;
  if (ME) {
    const { data } = await sb.from('profiles').select('*').eq('id', ME.id).single();
    PROFILE = data;
    if (PROFILE?.role === 'admin') { try { await loadAll(); } catch (e) { toast(e.message, true); } }
  }
  if (ME && ['login','signup',''].includes((location.hash.replace(/^#\/?/, '').split(/[/?]/)[0]))) location.hash = '#/overview';
  route();
}
sb.auth.onAuthStateChange((ev) => { if (ev === 'SIGNED_OUT') { ME = null; PROFILE = null; } });
boot();
