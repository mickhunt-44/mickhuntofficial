// Mick Hunt team CRM. Runs in the browser, talks to Supabase with the signed-in
// user's session. Row Level Security only lets emails listed in site_team see data.
import { SUPABASE } from './site.js';

// supabase-js is loaded from a CDN, pinned to a major version, so the site stays light.
const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm';
let sb;

const STAGES = [
  ['new', 'New'],
  ['contacted', 'Contacted'],
  ['qualified', 'Qualified'],
  ['proposal', 'Proposal'],
  ['booked', 'Booked'],
  ['lost', 'Lost'],
];
const KINDS = ['keynote', 'fireside', 'team_program', 'ai_readiness', 'brand_building', 'keynote_coaching', 'power_circle', 'mentorship', 'podcast_guest', 'media', 'partnership', 'other'];
const LIFECYCLES = ['subscriber', 'lead', 'prospect', 'client', 'partner', 'guest', 'other'];
const FORMS = ['speaking', 'team_program', 'ai_readiness', 'brand_building', 'keynote_coaching', 'power_circle', 'media', 'general', 'podcast_guest', 'mentorship', 'newsletter', 'resource', 'tool'];

const S = { user: null, me: null, view: 'inbox', contacts: [], subs: [], deals: [], byId: {}, q: '', filters: { form: '', status: 'new', kind: '', life: '' } };
let root;

// ---------- helpers ----------
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const label = (s) => String(s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const name = (c) => (c ? [c.first_name, c.last_name].filter(Boolean).join(' ') || c.email : 'Unknown');
const ago = (iso) => {
  if (!iso) return '';
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 3600) return Math.max(1, Math.round(d / 60)) + 'm ago';
  if (d < 86400) return Math.round(d / 3600) + 'h ago';
  if (d < 86400 * 30) return Math.round(d / 86400) + 'd ago';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
const day = (iso) => (iso ? new Date(iso + (iso.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');
const money = (n) => (n ? Number(n).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }) : '');
const today = () => new Date().toISOString().slice(0, 10);
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}
function fail(e) {
  console.error(e);
  toast(e?.message || 'Something went wrong');
}

// ---------- auth ----------
export async function start(el) {
  root = el;
  const { createClient } = await import(/* @vite-ignore */ SUPABASE_JS);
  sb = createClient(SUPABASE.url, SUPABASE.key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' } });
  sb.auth.onAuthStateChange((_e, session) => {
    const u = session?.user || null;
    if (u?.email !== S.user?.email) {
      S.user = u;
      boot();
    }
  });
  const { data } = await sb.auth.getSession();
  S.user = data.session?.user || null;
  boot();
}

async function boot() {
  if (!S.user) return renderLogin();
  const { data, error } = await sb.from('site_team').select('*').eq('email', S.user.email.toLowerCase()).maybeSingle();
  if (error || !data) return renderDenied();
  S.me = data;
  await loadAll();
  render();
}

function renderLogin(sent = false, err = '') {
  root.innerHTML = `<div class="crm-login">
    <img src="/img/mh-primary.png" alt="" width="90" />
    <div class="box">
      <h1 class="h3" style="font-size:28px">Team sign in</h1>
      ${sent ? `<p>Check <b>${esc(sent)}</b> for a sign-in link. Open it on this device.</p><button class="sbtn" id="again">Use a different email</button>` : `
      <p class="muted">We will email you a one-time sign-in link.</p>
      <form id="login" style="display:flex;flex-direction:column;gap:12px">
        <label class="sr-only" for="lemail">Email</label>
        <input class="in" id="lemail" type="email" required autocomplete="email" placeholder="you@mickunplugged.com" style="font-size:16px;padding:12px" />
        <button class="sbtn gold" type="submit" style="padding:12px">Email me a link</button>
        <p style="color:#FF9B8A;font-size:14px">${esc(err)}</p>
      </form>`}
    </div>
  </div>`;
  root.querySelector('#again')?.addEventListener('click', () => renderLogin());
  root.querySelector('#login')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = root.querySelector('#lemail').value.trim().toLowerCase();
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + '/crm', shouldCreateUser: true } });
    if (error) renderLogin(false, error.message);
    else renderLogin(email);
  });
}

function renderDenied() {
  root.innerHTML = `<div class="crm-login"><div class="box"><h1 class="h3" style="font-size:26px">No access</h1>
  <p>${esc(S.user.email)} is not on the CRM team. Ask Mick or Kris to add you.</p>
  <button class="sbtn" id="out">Sign out</button></div></div>`;
  root.querySelector('#out').addEventListener('click', () => sb.auth.signOut());
}

// ---------- data ----------
async function all(table, order = 'created_at') {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from(table).select('*').order(order, { ascending: false }).range(from, from + 999);
    if (error) throw error;
    out.push(...data);
    if (data.length < 1000) break;
  }
  return out;
}
async function loadAll() {
  const [contacts, subs, deals] = await Promise.all([all('site_contacts', 'last_activity_at'), all('site_submissions'), all('site_deals', 'updated_at')]);
  S.contacts = contacts;
  S.subs = subs;
  S.deals = deals;
  S.byId = Object.fromEntries(contacts.map((c) => [c.id, c]));
}
async function logActivity(contact_id, kind, body, deal_id = null) {
  const { error } = await sb.from('site_activities').insert({ contact_id, deal_id, kind, body, actor: S.user.email });
  if (error) throw error;
}

// ---------- shell ----------
function render() {
  const newCount = S.subs.filter((s) => s.status === 'new').length;
  const due = S.deals.filter((d) => d.follow_up_on && d.follow_up_on <= today() && !['booked', 'lost'].includes(d.stage)).length;
  root.innerHTML = `
  <header class="crm-top">
    <a href="/" aria-label="Website"><img src="/img/mh-primary.png" alt="" style="height:26px;width:auto" /></a>
    <nav class="tabs" aria-label="CRM">
      ${[['inbox', 'Inbox', newCount], ['pipeline', 'Pipeline', due], ['contacts', 'Contacts', 0]]
        .map(([k, l, n]) => `<button data-view="${k}" aria-current="${S.view === k}">${l}${n ? `<span class="count">${n}</span>` : ''}</button>`)
        .join('')}
    </nav>
    <div class="who"><span>${esc(S.me.name || S.user.email)}</span><button class="sbtn" id="refresh">Refresh</button><button class="sbtn" id="signout">Sign out</button></div>
  </header>
  <main class="crm-main" id="view"></main>`;
  root.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => ((S.view = b.dataset.view), render())));
  root.querySelector('#signout').addEventListener('click', () => sb.auth.signOut());
  root.querySelector('#refresh').addEventListener('click', async () => {
    await loadAll().catch(fail);
    render();
    toast('Up to date');
  });
  ({ inbox: viewInbox, pipeline: viewPipeline, contacts: viewContacts })[S.view]();
}

// ---------- inbox ----------
function viewInbox() {
  const v = root.querySelector('#view');
  const f = S.filters;
  const rows = S.subs.filter((s) => (!f.form || s.form_type === f.form) && (!f.status || s.status === f.status));
  const week = S.subs.filter((s) => Date.now() - new Date(s.created_at) < 7 * 86400e3).length;
  const open = S.deals.filter((d) => !['booked', 'lost'].includes(d.stage));
  const pipeVal = open.reduce((a, d) => a + (Number(d.value) || 0), 0);
  v.innerHTML = `
  <div class="stats4">
    <div class="stat4"><div class="n">${S.subs.filter((s) => s.status === 'new').length}</div><div class="t">New in the inbox</div></div>
    <div class="stat4"><div class="n">${week}</div><div class="t">Submissions this week</div></div>
    <div class="stat4"><div class="n">${open.length}</div><div class="t">Open deals</div></div>
    <div class="stat4"><div class="n">${money(pipeVal) || '$0'}</div><div class="t">Open pipeline value</div></div>
    <div class="stat4"><div class="n">${S.contacts.length}</div><div class="t">Contacts</div></div>
  </div>
  <div class="toolbar">
    <h1>Inbox</h1>
    <select class="sel" id="fs"><option value="">All statuses</option>${['new', 'reviewed', 'archived'].map((s) => `<option ${f.status === s ? 'selected' : ''} value="${s}">${label(s)}</option>`).join('')}</select>
    <select class="sel" id="ff"><option value="">All forms</option>${FORMS.map((s) => `<option ${f.form === s ? 'selected' : ''} value="${s}">${label(s)}</option>`).join('')}</select>
  </div>
  <div class="list">${
    rows.length
      ? rows
          .map((s) => {
            const c = S.byId[s.contact_id];
            const d = s.data || {};
            const gist = d.message || d.goals || d.core_message || d.what_you_do || d.event_name || d.topic || d.resource_name || d.tool || '';
            return `<button class="li ${s.status === 'new' ? 'new' : ''}" data-sub="${s.id}">
              <span><span class="chip ${s.form_type === 'speaking' ? 'gold' : ''}">${esc(label(s.form_type))}</span></span>
              <span class="trunc"><b>${esc(name(c))}</b><div class="sub trunc">${esc(c?.email || '')}</div></span>
              <span class="trunc hide-sm">${esc(c?.company || d.company || '')}</span>
              <span class="trunc hide-sm sub">${esc(typeof gist === 'string' ? gist : JSON.stringify(gist))}</span>
              <span class="sub">${ago(s.created_at)}</span>
            </button>`;
          })
          .join('')
      : `<div class="empty">Nothing here. ${f.status === 'new' ? 'Inbox zero.' : ''}</div>`
  }</div>`;
  v.querySelector('#fs').addEventListener('change', (e) => ((f.status = e.target.value), viewInbox()));
  v.querySelector('#ff').addEventListener('change', (e) => ((f.form = e.target.value), viewInbox()));
  v.querySelectorAll('[data-sub]').forEach((b) => b.addEventListener('click', () => openSubmission(b.dataset.sub)));
}

function openSubmission(id) {
  const s = S.subs.find((x) => x.id === id);
  const c = S.byId[s.contact_id];
  const deal = S.deals.find((d) => d.submission_id === s.id);
  const d = s.data || {};
  const skip = new Set(['website_url']);
  const pairs = Object.entries(d).filter(([k, v]) => !skip.has(k) && v !== '' && v != null);
  drawer(`
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:start">
      <div><span class="chip gold">${esc(label(s.form_type))}</span><h2 style="margin-top:10px">${esc(name(c))}</h2><p class="muted">${esc(c?.email)} · ${ago(s.created_at)}${s.page ? ' · from ' + esc(s.page) : ''}</p></div>
      <button class="sbtn" data-close>Close</button>
    </div>
    <div class="toolbar" style="margin:0">
      ${s.status !== 'reviewed' ? `<button class="sbtn gold" data-status="reviewed">Mark reviewed</button>` : ''}
      ${s.status !== 'archived' ? `<button class="sbtn" data-status="archived">Archive</button>` : ''}
      ${s.status !== 'new' ? `<button class="sbtn" data-status="new">Back to new</button>` : ''}
      <button class="sbtn" data-contact="${s.contact_id}">Open contact</button>
      ${deal ? `<button class="sbtn" data-deal="${deal.id}">Open deal</button>` : `<button class="sbtn" data-newdeal>Create deal</button>`}
      ${c?.email ? `<a class="sbtn" href="mailto:${esc(c.email)}">Email</a>` : ''}
    </div>
    <h3>What they sent</h3>
    <dl class="kv">${pairs.map(([k, v]) => `<dt>${esc(label(k))}</dt><dd>${esc(typeof v === 'object' ? JSON.stringify(v, null, 1) : v)}</dd>`).join('')}</dl>
    ${s.utm && Object.keys(s.utm).length ? `<h3>Source</h3><dl class="kv">${Object.entries(s.utm).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
  `, (dr) => {
    dr.querySelectorAll('[data-status]').forEach((b) =>
      b.addEventListener('click', async () => {
        const { error } = await sb.from('site_submissions').update({ status: b.dataset.status }).eq('id', s.id);
        if (error) return fail(error);
        s.status = b.dataset.status;
        closeDrawer();
        render();
        toast('Updated');
      })
    );
    dr.querySelector('[data-contact]')?.addEventListener('click', () => openContact(s.contact_id));
    dr.querySelector('[data-deal]')?.addEventListener('click', (e) => openDeal(e.target.dataset.deal));
    dr.querySelector('[data-newdeal]')?.addEventListener('click', () => newDeal(s.contact_id, s));
  });
}

// ---------- pipeline ----------
function viewPipeline() {
  const v = root.querySelector('#view');
  const f = S.filters;
  const deals = S.deals.filter((d) => !f.kind || d.kind === f.kind);
  const due = deals.filter((d) => d.follow_up_on && d.follow_up_on <= today() && !['booked', 'lost'].includes(d.stage));
  v.innerHTML = `
  <div class="toolbar">
    <h1>Pipeline</h1>
    <select class="sel" id="fk"><option value="">All deal types</option>${KINDS.map((k) => `<option ${f.kind === k ? 'selected' : ''} value="${k}">${label(k)}</option>`).join('')}</select>
    <button class="sbtn gold" id="add">New deal</button>
  </div>
  ${due.length ? `<div class="stat4" style="margin-bottom:16px;border-color:rgba(255,155,138,.4)"><b style="color:#FF9B8A">Follow-ups due:</b> ${due.map((d) => `<a href="#" data-deal="${d.id}" style="margin-left:10px">${esc(d.title)}</a>`).join(' ·')}</div>` : ''}
  <div class="board">${STAGES.map(([k, l]) => {
    const col = deals.filter((d) => d.stage === k);
    const sum = col.reduce((a, d) => a + (Number(d.value) || 0), 0);
    return `<section class="col" data-stage="${k}" aria-label="${l}">
      <h2><span>${l} · ${col.length}</span><span>${money(sum)}</span></h2>
      ${col
        .map((d) => {
          const c = S.byId[d.contact_id];
          const late = d.follow_up_on && d.follow_up_on <= today() && !['booked', 'lost'].includes(d.stage);
          return `<button class="deal" draggable="true" data-deal="${d.id}">
            <b>${esc(d.title)}</b>
            <span class="meta"><span>${esc(name(c))}</span>${d.value ? `<span>${money(d.value)}</span>` : ''}</span>
            <span class="meta"><span class="chip grey">${esc(label(d.kind))}</span>${d.event_date ? `<span>Event ${day(d.event_date)}</span>` : ''}${d.follow_up_on ? `<span class="${late ? 'due' : ''}">Follow up ${day(d.follow_up_on)}</span>` : ''}</span>
          </button>`;
        })
        .join('')}
    </section>`;
  }).join('')}</div>`;
  v.querySelector('#fk').addEventListener('change', (e) => ((f.kind = e.target.value), viewPipeline()));
  v.querySelector('#add').addEventListener('click', () => newDeal(null));
  v.querySelectorAll('[data-deal]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      openDeal(b.dataset.deal);
    })
  );
  v.querySelectorAll('.deal').forEach((card) => card.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', card.dataset.deal)));
  v.querySelectorAll('.col').forEach((col) => {
    col.addEventListener('dragover', (e) => (e.preventDefault(), col.classList.add('over')));
    col.addEventListener('dragleave', () => col.classList.remove('over'));
    col.addEventListener('drop', async (e) => {
      e.preventDefault();
      col.classList.remove('over');
      const id = e.dataTransfer.getData('text/plain');
      await setStage(id, col.dataset.stage);
    });
  });
}

async function setStage(id, stage) {
  const d = S.deals.find((x) => x.id === id);
  if (!d || d.stage === stage) return;
  const { data, error } = await sb.from('site_deals').update({ stage }).eq('id', id).select().single();
  if (error) return fail(error);
  Object.assign(d, data);
  const c = S.byId[d.contact_id];
  if (c && stage === 'booked') c.lifecycle = 'client';
  render();
  toast(`Moved to ${label(stage)}`);
}

async function openDeal(id) {
  const d = S.deals.find((x) => x.id === id);
  const c = S.byId[d.contact_id];
  const { data: acts } = await sb.from('site_activities').select('*').eq('deal_id', d.id).order('created_at', { ascending: false });
  drawer(`
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:start">
      <div><span class="chip gold">${esc(label(d.kind))}</span><h2 style="margin-top:10px">${esc(d.title)}</h2>
      <p class="muted"><a href="#" data-contact="${d.contact_id}">${esc(name(c))}</a> · ${esc(c?.company || '')} · created ${ago(d.created_at)}</p></div>
      <button class="sbtn" data-close>Close</button>
    </div>
    <form class="g2" id="dealform">
      <label class="full">Title<input class="in" name="title" value="${esc(d.title)}" required /></label>
      <label>Stage<select class="sel" name="stage">${STAGES.map(([k, l]) => `<option value="${k}" ${d.stage === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Type<select class="sel" name="kind">${KINDS.map((k) => `<option value="${k}" ${d.kind === k ? 'selected' : ''}>${label(k)}</option>`).join('')}</select></label>
      <label>Value ($)<input class="in" name="value" type="number" step="100" value="${esc(d.value ?? '')}" /></label>
      <label>Event date<input class="in" name="event_date" type="date" value="${esc(d.event_date ?? '')}" /></label>
      <label>Follow up on<input class="in" name="follow_up_on" type="date" value="${esc(d.follow_up_on ?? '')}" /></label>
      <label>Lost reason<input class="in" name="lost_reason" value="${esc(d.lost_reason ?? '')}" /></label>
      <label class="full">Next step<textarea class="in" name="next_step" rows="2">${esc(d.next_step ?? '')}</textarea></label>
      <div class="full" style="display:flex;gap:10px;justify-content:space-between"><button class="sbtn gold" type="submit">Save deal</button><button class="sbtn" type="button" id="deldeal" style="color:#FF9B8A">Delete deal</button></div>
    </form>
    ${d.submission_id ? `<button class="sbtn" data-sub="${d.submission_id}" style="align-self:flex-start">View the original submission</button>` : ''}
    <h3>Notes and history</h3>
    <form id="note" style="display:flex;flex-direction:column;gap:8px">
      <textarea class="in" name="body" rows="3" placeholder="Add a note: call recap, next step, anything" required></textarea>
      <div style="display:flex;gap:8px"><select class="sel" name="kind"><option value="note">Note</option><option value="call">Call</option><option value="email">Email</option><option value="meeting">Meeting</option></select><button class="sbtn gold" type="submit">Add</button></div>
    </form>
    <div class="tl">${(acts || []).map(evHtml).join('') || '<p class="muted">No history yet.</p>'}</div>
  `, (dr) => {
    dr.querySelector('[data-contact]').addEventListener('click', (e) => (e.preventDefault(), openContact(d.contact_id)));
    dr.querySelector('[data-sub]')?.addEventListener('click', () => openSubmission(d.submission_id));
    dr.querySelector('#dealform').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      const patch = { ...fd, value: fd.value ? Number(fd.value) : null, event_date: fd.event_date || null, follow_up_on: fd.follow_up_on || null, lost_reason: fd.lost_reason || null, next_step: fd.next_step || null };
      const { data, error } = await sb.from('site_deals').update(patch).eq('id', d.id).select().single();
      if (error) return fail(error);
      Object.assign(d, data);
      toast('Deal saved');
      render();
      openDeal(d.id);
    });
    dr.querySelector('#deldeal').addEventListener('click', async () => {
      if (!confirm('Delete this deal? Its notes stay on the contact.')) return;
      const { error } = await sb.from('site_deals').delete().eq('id', d.id);
      if (error) return fail(error);
      S.deals = S.deals.filter((x) => x.id !== d.id);
      closeDrawer();
      render();
      toast('Deal deleted');
    });
    dr.querySelector('#note').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      try {
        await logActivity(d.contact_id, fd.kind, fd.body, d.id);
        openDeal(d.id);
      } catch (err) {
        fail(err);
      }
    });
  });
}

function newDeal(contactId, sub = null) {
  const opts = S.contacts.slice().sort((a, b) => name(a).localeCompare(name(b)));
  const kindFromForm = { speaking: 'keynote', fireside: 'fireside', team_program: 'team_program', ai_readiness: 'ai_readiness', brand_building: 'brand_building', keynote_coaching: 'keynote_coaching', power_circle: 'power_circle', mentorship: 'mentorship', podcast_guest: 'podcast_guest', media: 'media' };
  drawer(`
    <div style="display:flex;justify-content:space-between"><h2>New deal</h2><button class="sbtn" data-close>Close</button></div>
    <form class="g2" id="nd">
      <label class="full">Contact
        ${contactId ? `<input class="in" value="${esc(name(S.byId[contactId]))}" disabled /><input type="hidden" name="contact_id" value="${contactId}" />` : `<input class="in" list="clist" name="contact_pick" placeholder="Start typing a name or email" required /><datalist id="clist">${opts.map((c) => `<option value="${esc(c.email)}">${esc(name(c))}</option>`).join('')}</datalist>`}
      </label>
      <label class="full">Title<input class="in" name="title" required value="${esc(sub ? label(kindFromForm[sub.form_type] || 'other') + ': ' + (S.byId[contactId]?.company || name(S.byId[contactId])) : '')}" /></label>
      <label>Type<select class="sel" name="kind">${KINDS.map((k) => `<option value="${k}" ${sub && kindFromForm[sub.form_type] === k ? 'selected' : ''}>${label(k)}</option>`).join('')}</select></label>
      <label>Value ($)<input class="in" name="value" type="number" step="100" /></label>
      <label>Event date<input class="in" name="event_date" type="date" /></label>
      <label>Follow up on<input class="in" name="follow_up_on" type="date" /></label>
      <div class="full"><button class="sbtn gold" type="submit">Create deal</button></div>
    </form>`, (dr) => {
    dr.querySelector('#nd').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      let cid = fd.contact_id;
      if (!cid) {
        const c = S.contacts.find((x) => x.email_lower === String(fd.contact_pick).trim().toLowerCase());
        if (!c) return toast('Pick a contact from the list');
        cid = c.id;
      }
      const row = { contact_id: cid, submission_id: sub?.id || null, title: fd.title, kind: fd.kind, stage: 'new', value: fd.value ? Number(fd.value) : null, event_date: fd.event_date || null, follow_up_on: fd.follow_up_on || null };
      const { data, error } = await sb.from('site_deals').insert(row).select().single();
      if (error) return fail(error);
      S.deals.unshift(data);
      toast('Deal created');
      render();
      openDeal(data.id);
    });
  });
}

// ---------- contacts ----------
function viewContacts() {
  const v = root.querySelector('#view');
  const f = S.filters;
  const q = S.q.toLowerCase();
  const rows = S.contacts.filter(
    (c) => (!f.life || c.lifecycle === f.life) && (!q || [c.email, c.first_name, c.last_name, c.company, (c.tags || []).join(' ')].join(' ').toLowerCase().includes(q))
  );
  v.innerHTML = `
  <div class="toolbar">
    <h1>Contacts</h1>
    <input class="in" id="q" type="search" placeholder="Search name, email, company, tag" value="${esc(S.q)}" style="min-width:260px" />
    <select class="sel" id="fl"><option value="">All types</option>${LIFECYCLES.map((l) => `<option ${f.life === l ? 'selected' : ''} value="${l}">${label(l)}</option>`).join('')}</select>
    <button class="sbtn" id="csv">Export CSV (${rows.length})</button>
    <button class="sbtn gold" id="addc">New contact</button>
  </div>
  <div style="overflow-x:auto"><table class="ct"><thead><tr><th>Name</th><th>Email</th><th>Company</th><th>Type</th><th>Source</th><th>Newsletter</th><th>Last activity</th></tr></thead><tbody>
  ${rows
    .slice(0, 500)
    .map(
      (c) => `<tr data-c="${c.id}"><td><b>${esc(name(c))}</b></td><td>${esc(c.email)}</td><td>${esc(c.company || '')}</td><td><span class="chip grey">${esc(c.lifecycle)}</span></td><td class="muted">${esc(label(c.source || ''))}</td><td>${c.newsletter ? 'Yes' : ''}</td><td class="muted">${ago(c.last_activity_at)}</td></tr>`
    )
    .join('')}
  </tbody></table>${rows.length > 500 ? `<p class="muted" style="padding:12px">Showing 500 of ${rows.length}. Search to narrow down.</p>` : ''}</div>`;
  const qi = v.querySelector('#q');
  qi.addEventListener('input', () => {
    S.q = qi.value;
    clearTimeout(viewContacts.t);
    viewContacts.t = setTimeout(() => {
      viewContacts();
      const n = root.querySelector('#q');
      n.focus();
      n.setSelectionRange(n.value.length, n.value.length);
    }, 200);
  });
  v.querySelector('#fl').addEventListener('change', (e) => ((f.life = e.target.value), viewContacts()));
  v.querySelector('#csv').addEventListener('click', () => exportCsv(rows));
  v.querySelector('#addc').addEventListener('click', newContact);
  v.querySelectorAll('[data-c]').forEach((r) => r.addEventListener('click', () => openContact(r.dataset.c)));
}

function exportCsv(rows) {
  const cols = ['first_name', 'last_name', 'email', 'phone', 'company', 'title', 'lifecycle', 'source', 'tags', 'newsletter', 'created_at', 'last_activity_at'];
  const cell = (v) => {
    const s = Array.isArray(v) ? v.join('; ') : String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `mick-hunt-contacts-${today()}.csv`;
  a.click();
}

function contactForm(c = {}) {
  return `<form class="g2" id="cform">
    <label>First name<input class="in" name="first_name" value="${esc(c.first_name ?? '')}" /></label>
    <label>Last name<input class="in" name="last_name" value="${esc(c.last_name ?? '')}" /></label>
    <label class="full">Email<input class="in" name="email" type="email" required value="${esc(c.email ?? '')}" /></label>
    <label>Phone<input class="in" name="phone" value="${esc(c.phone ?? '')}" /></label>
    <label>Company<input class="in" name="company" value="${esc(c.company ?? '')}" /></label>
    <label>Title<input class="in" name="title" value="${esc(c.title ?? '')}" /></label>
    <label>Type<select class="sel" name="lifecycle">${LIFECYCLES.map((l) => `<option ${c.lifecycle === l ? 'selected' : ''} value="${l}">${label(l)}</option>`).join('')}</select></label>
    <label>LinkedIn<input class="in" name="linkedin" value="${esc(c.linkedin ?? '')}" /></label>
    <label>Website<input class="in" name="website" value="${esc(c.website ?? '')}" /></label>
    <label class="full">Tags (comma separated)<input class="in" name="tags" value="${esc((c.tags || []).join(', '))}" /></label>
    <label class="full">Background notes<textarea class="in" name="notes" rows="3">${esc(c.notes ?? '')}</textarea></label>
    <label style="flex-direction:row;align-items:center;gap:8px;color:var(--bone)"><input type="checkbox" name="newsletter" ${c.newsletter ? 'checked' : ''} /> On the newsletter</label>
    <div class="full"><button class="sbtn gold" type="submit">Save contact</button></div>
  </form>`;
}
function readContactForm(form) {
  const fd = Object.fromEntries(new FormData(form));
  const blank = (v) => (v && String(v).trim()) || null;
  return {
    first_name: blank(fd.first_name), last_name: blank(fd.last_name), email: String(fd.email).trim().toLowerCase(), phone: blank(fd.phone), company: blank(fd.company), title: blank(fd.title),
    lifecycle: fd.lifecycle, linkedin: blank(fd.linkedin), website: blank(fd.website), notes: blank(fd.notes), newsletter: !!fd.newsletter,
    tags: String(fd.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
  };
}

function newContact() {
  drawer(`<div style="display:flex;justify-content:space-between"><h2>New contact</h2><button class="sbtn" data-close>Close</button></div>${contactForm({ lifecycle: 'lead' })}`, (dr) => {
    dr.querySelector('#cform').addEventListener('submit', async (e) => {
      e.preventDefault();
      const row = { ...readContactForm(e.target), source: 'manual' };
      const { data, error } = await sb.from('site_contacts').insert(row).select().single();
      if (error) return fail(error.code === '23505' ? new Error('That email is already a contact.') : error);
      S.contacts.unshift(data);
      S.byId[data.id] = data;
      toast('Contact added');
      render();
      openContact(data.id);
    });
  });
}

function evHtml(a) {
  return `<div class="ev ${a.kind === 'note' ? 'note' : ''}"><div class="when">${esc(label(a.kind))} · ${ago(a.created_at)} · ${esc(a.actor || '')}</div><p>${esc(a.body)}</p></div>`;
}

async function openContact(id) {
  const c = S.byId[id];
  const [{ data: acts }] = await Promise.all([sb.from('site_activities').select('*').eq('contact_id', id).order('created_at', { ascending: false })]);
  const deals = S.deals.filter((d) => d.contact_id === id);
  const subs = S.subs.filter((s) => s.contact_id === id);
  drawer(`
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:start">
      <div><span class="chip grey">${esc(c.lifecycle)}</span><h2 style="margin-top:10px">${esc(name(c))}</h2><p class="muted">${esc(c.email)} · added ${ago(c.created_at)} · source ${esc(label(c.source || 'unknown'))}</p></div>
      <button class="sbtn" data-close>Close</button>
    </div>
    <div class="toolbar" style="margin:0"><a class="sbtn gold" href="mailto:${esc(c.email)}">Email</a>${c.phone ? `<a class="sbtn" href="tel:${esc(c.phone)}">Call</a>` : ''}<button class="sbtn" id="nd">New deal</button></div>
    ${deals.length ? `<h3>Deals</h3>${deals.map((d) => `<button class="deal" data-deal="${d.id}" style="cursor:pointer"><b>${esc(d.title)}</b><span class="meta"><span class="chip ${d.stage === 'booked' ? 'gold' : 'grey'}">${esc(d.stage)}</span>${d.value ? money(d.value) : ''}</span></button>`).join('')}` : ''}
    ${subs.length ? `<h3>Submissions</h3>${subs.map((s) => `<button class="deal" data-sub="${s.id}" style="cursor:pointer"><b>${esc(label(s.form_type))}</b><span class="meta">${ago(s.created_at)} · ${esc(s.status)}</span></button>`).join('')}` : ''}
    <h3>Notes and history</h3>
    <form id="note" style="display:flex;flex-direction:column;gap:8px">
      <textarea class="in" name="body" rows="3" placeholder="Add a note" required></textarea>
      <div style="display:flex;gap:8px"><select class="sel" name="kind"><option value="note">Note</option><option value="call">Call</option><option value="email">Email</option><option value="meeting">Meeting</option></select><button class="sbtn gold" type="submit">Add</button></div>
    </form>
    <div class="tl">${(acts || []).map(evHtml).join('') || '<p class="muted">No history yet.</p>'}</div>
    <h3>Details</h3>
    ${contactForm(c)}
  `, (dr) => {
    dr.querySelector('#nd').addEventListener('click', () => newDeal(id));
    dr.querySelectorAll('[data-deal]').forEach((b) => b.addEventListener('click', () => openDeal(b.dataset.deal)));
    dr.querySelectorAll('[data-sub]').forEach((b) => b.addEventListener('click', () => openSubmission(b.dataset.sub)));
    dr.querySelector('#note').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      try {
        await logActivity(id, fd.kind, fd.body);
        c.last_activity_at = new Date().toISOString();
        openContact(id);
      } catch (err) {
        fail(err);
      }
    });
    dr.querySelector('#cform').addEventListener('submit', async (e) => {
      e.preventDefault();
      const patch = readContactForm(e.target);
      if (patch.newsletter && !c.newsletter) patch.newsletter_at = new Date().toISOString();
      if (!patch.newsletter && c.newsletter) patch.unsubscribed_at = new Date().toISOString();
      const { data, error } = await sb.from('site_contacts').update(patch).eq('id', id).select().single();
      if (error) return fail(error);
      Object.assign(c, data);
      toast('Contact saved');
      if (S.view === 'contacts') viewContacts();
    });
  });
}

// ---------- drawer ----------
function drawer(html, wire) {
  closeDrawer();
  const bg = document.createElement('div');
  bg.className = 'drawer-bg';
  const dr = document.createElement('aside');
  dr.className = 'drawer';
  dr.setAttribute('role', 'dialog');
  dr.setAttribute('aria-modal', 'true');
  dr.innerHTML = html;
  document.body.append(bg, dr);
  bg.addEventListener('click', closeDrawer);
  dr.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', escClose);
  wire && wire(dr);
  dr.querySelector('button,input,select,textarea,a')?.focus();
}
function escClose(e) {
  if (e.key === 'Escape') closeDrawer();
}
function closeDrawer() {
  document.querySelectorAll('.drawer,.drawer-bg').forEach((n) => n.remove());
  document.removeEventListener('keydown', escClose);
}
