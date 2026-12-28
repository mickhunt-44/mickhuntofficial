// Browser code shared by every page: form submission to the CRM and video embeds.
import { SUPABASE } from './site.js';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref'];

function firstTouch() {
  try {
    const params = new URLSearchParams(location.search);
    const found = {};
    UTM_KEYS.forEach((k) => params.get(k) && (found[k] = params.get(k)));
    if (Object.keys(found).length) {
      found.landing = location.pathname;
      localStorage.setItem('mh_utm', JSON.stringify(found));
      return found;
    }
    const saved = localStorage.getItem('mh_utm');
    const utm = saved ? JSON.parse(saved) : {};
    if (!utm.referrer && document.referrer && !document.referrer.includes(location.host)) utm.referrer = document.referrer;
    return utm;
  } catch {
    return {};
  }
}

// Mick's private podcast invite goes straight to HQ, which checks the invite code.
const HQ_INVITE_URL = 'https://hq.mickhuntofficial.com/api/public/guest-invite';
// A yes from the guest page goes to Kris the same way.
const HQ_YES_URL = 'https://hq.mickhuntofficial.com/api/public/guest-yes';

export async function submitToCRM(form, data, page) {
  const res = form === 'guest_yes'
    ? await fetch(HQ_YES_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, weeks: [].concat(data.weeks || []) }),
      })
    : form === 'podcast_vip'
    ? await fetch(HQ_INVITE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, code: data.invite_code || '', page: page || location.pathname }),
      })
    : await fetch(`${SUPABASE.url}/rest/v1/rpc/site_submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE.key },
        body: JSON.stringify({ p_form: form, p_data: data, p_page: page || location.pathname, p_utm: firstTouch() }),
      });
  if (!res.ok) {
    let msg = 'Something went wrong. Please try again.';
    try {
      const j = await res.json();
      if (j && j.message) msg = j.message;
    } catch {}
    throw new Error(msg);
  }
  return res.json().catch(() => ({}));
}

function collect(form) {
  const data = {};
  const fd = new FormData(form);
  for (const [k, v] of fd.entries()) {
    if (typeof v !== 'string') continue;
    const val = v.trim();
    if (!val) continue;
    if (data[k]) data[k] = [].concat(data[k], val);
    else data[k] = val;
  }
  form.querySelectorAll('input[type=checkbox][name]').forEach((c) => {
    if (!c.checked && !(c.name in data) && !c.dataset.group) data[c.name] = 'no';
    if (c.checked && !c.dataset.group) data[c.name] = 'yes';
  });
  return data;
}

export function wireForms(root = document) {
  firstTouch();
  root.querySelectorAll('form[data-form]').forEach((form) => {
    if (form.dataset.wired) return;
    form.dataset.wired = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const btn = form.querySelector('[type=submit]');
      const label = btn ? btn.textContent : '';
      if (status) {
        status.textContent = '';
        status.classList.remove('err');
      }
      if (!form.reportValidity()) return;
      const data = collect(form);
      if (form.dataset.extra) Object.assign(data, JSON.parse(form.dataset.extra));
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Sending...';
      }
      try {
        await submitToCRM(form.dataset.form, data);
        const done = form.dataset.doneTarget && document.getElementById(form.dataset.doneTarget);
        if (done) {
          form.hidden = true;
          done.classList.add('show');
          done.setAttribute('tabindex', '-1');
          done.focus();
        } else if (status) {
          status.textContent = form.dataset.done || 'Thank you. We have it.';
          form.querySelectorAll('input:not([type=hidden]),textarea').forEach((i) => (i.value = ''));
        }
        form.dispatchEvent(new CustomEvent('crm:sent', { detail: data }));
      } catch (err) {
        if (status) {
          status.textContent = err.message;
          status.classList.add('err');
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = label;
        }
      }
    });
  });
}

function embedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu')) {
      const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.searchParams.get('v') || u.pathname.split('/').pop();
      return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
    }
    if (u.hostname.includes('vimeo')) {
      const id = u.pathname.split('/').filter(Boolean).pop();
      return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1`;
    }
  } catch {}
  return null;
}

export function wireVideos(root = document) {
  root.querySelectorAll('[data-video]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const url = btn.dataset.video;
      const box = document.getElementById(btn.dataset.target) || btn.closest('.media');
      if (!url || !box) return;
      e.preventDefault();
      const src = embedUrl(url);
      if (src) {
        box.innerHTML = `<iframe src="${src}" title="${btn.dataset.title || 'Video'}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        box.innerHTML = `<video src="${url}" controls autoplay playsinline></video>`;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}
