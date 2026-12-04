/* Reads the administrator's saved content bundle and reflects it on the public portal. */
(function () {
  'use strict';
  const cfgNode = document.getElementById('portal-config');
  const cfg = cfgNode ? JSON.parse(cfgNode.textContent) : { api: {} };
  const apiBase = (cfg.api && cfg.api.academic) || '';
  const requestsBase = (cfg.api && cfg.api.requests) || '';
  const authBase = (cfg.api && cfg.api.auth) || '';
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function renderAcademic(data) {
    const roots = { info: 'infoPortalRoot', infoLmd: 'infoLmdPortalRoot', st: 'stPortalRoot', mi: 'miPortalRoot' };
    Object.entries(roots).forEach(([pageKey, rootId]) => {
      const root = document.getElementById(rootId);
      if (!root) return;
      const fields = (data.fields || []).filter(x => x.pageKey === pageKey);
      if (!fields.length) return;
      root.innerHTML = fields.map(field => {
        const specialties = (data.specialties || []).filter(x => x.fieldId === field.id);
        return `<div class="space-y-4">${specialties.map(specialty => {
          const years = (data.years || []).filter(x => x.specialtyId === specialty.id).sort((a,b)=>(a.order||0)-(b.order||0));
          return `<section class="glass-card rounded-2xl p-5"><h3 class="font-serif text-2xl text-white">${esc(specialty.name)}</h3><p class="text-sm text-slate-400 mt-1">${esc(specialty.description || '')}</p><div class="mt-4 space-y-3">${years.map(year => {
            const semesters = (data.semesters || []).filter(x => x.yearId === year.id).sort((a,b)=>(a.order||0)-(b.order||0));
            return `<details class="rounded-xl border border-white/10 bg-white/[0.03] p-4"><summary class="cursor-pointer text-amber-300 font-semibold">${esc(year.title || year.name || year.code)}</summary><div class="mt-3 grid md:grid-cols-2 gap-3">${semesters.map(semester => {
              const modules = (data.modules || []).filter(x => x.semesterId === semester.id).sort((a,b)=>(a.order||0)-(b.order||0));
              return `<div class="rounded-xl bg-black/10 p-3"><h4 class="text-white font-semibold mb-2">${esc(semester.name || semester.code)}</h4><ul class="space-y-1 text-sm text-slate-300">${modules.map(m=>`<li>• ${esc(m.name)}</li>`).join('') || '<li class="text-slate-500">No modules added yet</li>'}</ul></div>`;
            }).join('')}</div></details>`;
          }).join('')}</div></section>`;
        }).join('')}</div>`;
      }).join('');
    });
  }

  function renderProfessors(data) {
    const root = document.getElementById('profList');
    if (!root || !Array.isArray(data.professors) || !data.professors.length) return;
    root.innerHTML = data.professors.map(p => `<article class="glass-card rounded-2xl p-5"><h3 class="font-serif text-xl text-white">${esc(p.name)}</h3><a class="text-amber-300 text-sm break-all" href="mailto:${esc(p.email)}">${esc(p.email)}</a><p class="text-xs text-slate-400 mt-2">${esc(p.office || p.department_block || '')}</p></article>`).join('');
  }

  function renderDemands(data) {
    const root = document.getElementById('demandeList');
    if (!root || !Array.isArray(data.demands) || !data.demands.length) return;
    root.innerHTML = data.demands.filter(d => d.enabled !== false).map(d => `<details class="glass-card rounded-2xl p-5"><summary class="cursor-pointer"><span class="text-xs uppercase tracking-wider text-amber-300">${esc(d.tag || 'Administrative service')}</span><h3 class="font-serif text-2xl text-white mt-1">${esc(d.title || d.name)}</h3><p class="text-sm text-slate-400 mt-1">${esc(d.intro || d.description || '')}</p></summary><div class="mt-4 text-sm text-slate-300 space-y-2">${(d.steps || []).map((step,i)=>`<p>${i+1}. ${esc(step)}</p>`).join('')}${(d.content || []).map(x=>`<p>${esc(typeof x==='string'?x:(x.text||''))}</p>`).join('')}${d.id !== 'minha' ? `<button type="button" class="btn-gold mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold" data-public-request="${esc(d.id)}">Submit this request</button>` : (d.linkUrl ? `<a class="btn-gold inline-block mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold" href="${esc(d.linkUrl)}" target="_blank" rel="noopener">${esc(d.linkTitle || 'Open service')}</a>` : '')}</div></details>`).join('');
  }

  function renderMap(data) {
    const img = document.getElementById('mapImage');
    if (!img || !data.map) return;
    if (data.map.src) img.src = data.map.src;
    if (data.map.title) img.alt = data.map.title;
    const wrapper = img.closest('section') || img.parentElement;
    if (wrapper && data.map.enabled === false) wrapper.classList.add('hidden');
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-public-request]');
    if (!button) return;
    const code = button.dataset.publicRequest;
    const modal = document.getElementById('appModal');
    const modalBody = document.getElementById('modalBody');
    if (!modal || !modalBody) return;
    modalBody.innerHTML = `<span class="text-xs uppercase tracking-widest text-amber-400">Administrative request</span><h2 class="font-serif text-3xl text-white mt-1 mb-4">Submit request</h2><form id="portalRequestForm" class="space-y-3"><label class="block text-xs text-slate-300">Student full name<input name="full_name" required maxlength="180" class="w-full mt-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white"></label><label class="block text-xs text-slate-300">Matricule<input name="matricule" required maxlength="20" inputmode="numeric" class="w-full mt-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white"></label><label class="block text-xs text-slate-300">Email (optional)<input name="email" type="email" class="w-full mt-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white"></label><label class="block text-xs text-slate-300">Message (optional)<textarea name="note" rows="3" maxlength="1000" class="w-full mt-1 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-white"></textarea></label><label class="block text-xs text-slate-300">Supporting file (PDF, JPG, PNG — max 5 MB)<input name="attachment" type="file" accept=".pdf,.jpg,.jpeg,.png" class="w-full mt-1 text-sm text-slate-300"></label><p id="portalRequestError" class="hidden text-sm text-rose-300"></p><button type="submit" class="btn-gold w-full py-3 rounded-xl font-semibold">Send request</button></form>`;
    modal.classList.remove('hidden'); modal.classList.add('flex');
    const form = document.getElementById('portalRequestForm');
    const error = document.getElementById('portalRequestError');
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const file = form.elements.attachment.files[0];
      if (file && file.size > 5 * 1024 * 1024) { error.textContent='The file is larger than 5 MB.'; error.classList.remove('hidden'); return; }
      const body = new FormData();
      body.append('request_type', code); body.append('full_name', form.elements.full_name.value.trim());
      body.append('matricule', form.elements.matricule.value.trim()); body.append('email', form.elements.email.value.trim());
      body.append('note', form.elements.note.value.trim()); if (file) body.append('attachment', file);
      const submit = form.querySelector('button[type=submit]'); submit.disabled = true;
      try {
        const response = await fetch(requestsBase + '/api/requests/submit/', { method:'POST', body });
        const result = await response.json();
        if (!response.ok) throw new Error(result.detail || Object.values(result).flat().join(' '));
        modal.classList.add('hidden'); modal.classList.remove('flex');
        const toast = document.getElementById('toast'), toastText = document.getElementById('toastText');
        if (toast && toastText) { toastText.textContent = `Request submitted. Reference: ${result.reference}`; toast.classList.remove('opacity-0','translate-y-4'); setTimeout(()=>toast.classList.add('opacity-0','translate-y-4'),4000); }
      } catch (err) { error.textContent = err.message; error.classList.remove('hidden'); submit.disabled = false; }
    });
  });

  fetch(apiBase + '/api/academic/portal-content/', { headers: { 'Accept': 'application/json' } })
    .then(r => r.ok ? r.json() : null)
    .then(payload => {
      if (!payload || !payload.data) return;
      const data = payload.data;
      renderAcademic(data);
      renderProfessors(data);
      renderDemands(data);
      renderMap(data);
      document.dispatchEvent(new CustomEvent('portal:content-loaded'));
    })
    .catch(err => console.warn('Portal content could not be loaded from the server.', err));
})();
