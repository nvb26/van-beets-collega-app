/* Cliendo-export voor de dossier-app van Van Beets.
   Werkt als bladwijzer op https://secure.cliendo.com/j974/ terwijl je bent ingelogd.
   Haalt alleen op (leest), verandert niets in Cliendo. Maakt een bestand voor
   Dossier-app → Gegevens → Aanvullen uit Cliendo. */
(async () => {
  if (window.__vbExportOpen) return; window.__vbExportOpen = true;
  const team = (location.pathname.match(/^\/(j\d+)\//) || [])[1] || 'j974';
  if (location.host !== 'secure.cliendo.com') { alert('Open eerst Cliendo en log in, en klik dan nog een keer op de knop.'); window.__vbExportOpen = false; return; }
  const H = { credentials: 'include', headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' } };
  const get = async (path, obj) => { const r = await fetch(path + '?_jsonData=' + encodeURIComponent(JSON.stringify(obj)), H); const t = await r.text(); try { return JSON.parse(t); } catch (e) { throw new Error('Geen gegevens van ' + path + ' (ben je nog ingelogd?)'); } };
  const iso = s => { if (!s) return null; const d = new Date(String(s).replace(' ', 'T') + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? '' : 'Z')); return isNaN(d) ? null : d.toISOString(); };
  const js = s => { if (s == null || s === '') return null; if (typeof s !== 'string') return s; try { return JSON.parse(s); } catch (e) { return null; } };
  const today = new Date().toISOString().slice(0, 10);
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;top:16px;right:16px;z-index:2147483647;width:360px;background:#fff;color:#1d2420;border:2px solid #2f6b3a;border-radius:12px;padding:16px;font:14px/1.45 system-ui,Segoe UI,Arial;box-shadow:0 8px 30px rgba(0,0,0,.25)';
  box.innerHTML = '<b style="font-size:16px;color:#2f6b3a">Export voor de dossier-app</b>'
    + '<p style="margin:6px 0">Haalt dagrapportages, cliënten, plannen en doelen op. Er verandert niets in Cliendo.</p>'
    + '<label style="display:block;margin:6px 0">Rapportages vanaf <input id="vbSince" type="date" value="2026-11-26" max="' + today + '" style="font:inherit;padding:3px"></label>'
    + '<label style="display:block;margin:6px 0"><input id="vbArch" type="checkbox"> ook de groep Archief</label>'
    + '<div style="display:flex;gap:8px;margin-top:8px"><button id="vbGo" style="font:inherit;padding:6px 12px;background:#2f6b3a;color:#fff;border:0;border-radius:8px;cursor:pointer">Start export</button><button id="vbX" style="font:inherit;padding:6px 12px;border:1px solid #ccc;background:#fff;border-radius:8px;cursor:pointer">Sluiten</button></div>'
    + '<div id="vbLog" style="margin-top:10px;max-height:180px;overflow:auto;font-size:12px;color:#555"></div>';
  document.body.appendChild(box);
  const log = t => { const p = document.createElement('div'); p.textContent = t; box.querySelector('#vbLog').appendChild(p); box.querySelector('#vbLog').scrollTop = 1e9; };
  box.querySelector('#vbX').onclick = () => { box.remove(); window.__vbExportOpen = false; };
  box.querySelector('#vbGo').onclick = async () => {
    const go = box.querySelector('#vbGo'); go.disabled = true; go.textContent = 'Bezig…';
    const since = box.querySelector('#vbSince').value || '2000-01-01'; const sinceIso = since + 'T00:00:00.000Z';
    const withArch = box.querySelector('#vbArch').checked;
    try {
      const ov = await get('/' + team + '/', { init: true });
      const groups = (ov.clientGroups || []).map((g, i) => ({ id: g.id, name: g.name, archive: !!g.isArchive, type: g.type, order: i }));
      const users = new Map();
      for (const u of ov.teamMembers || []) if (u && u.id) users.set(u.id, { id: u.id, name: u.name, email: (u.email || '').toLowerCase(), type: u.type, suspended: !!u.suspended });
      const todo = [];
      for (const g of ov.clientGroups || []) { if (g.isArchive && !withArch) continue; for (const c of g.clients || []) if (c && (c.href || c.slug)) todo.push({ c, g }); }
      log(todo.length + ' cliënten gevonden');
      const out = { clients: [], reports: [], goals: [], goalEntries: [], plan: {}, planSchema: null };
      let done = 0, warned = false, skipped = 0;
      const one = async ({ c, g }) => {
        let path = String(c.href || c.slug || '');
        if (/^https?:/i.test(path)) path = new URL(path).pathname;
        else if (!path.includes('/')) path = '/' + team + '/' + path + '/';
        else path = '/' + path.replace(/^\/+/, '');
        if (!path.startsWith('/' + team + '/')) path = '/' + team + path;
        if (!path.endsWith('/')) path += '/';
        const d = await get(path, { init: true });
        const cl = d.client || {};
        for (const u of d.usersWithTimelineItems || []) if (u && u.id && !users.has(u.id)) users.set(u.id, { id: u.id, name: String(u.name || '').replace(/^\*/, ''), email: (u.email || '').toLowerCase(), suspended: String(u.name || '').startsWith('*') });
        // rapportages: eerst de nieuwste, daarna ouder tot de gekozen datum
        let items = (d.timelineItems || []).slice(); const seen = new Set(items.map(x => x.id));
        for (let page = 0; page < 60; page++) {
          if (!items.length) break;
          const oldest = items.reduce((a, b) => ((a.adjustedCreated || a.created) < (b.adjustedCreated || b.created) ? a : b));
          if (iso(oldest.created) < sinceIso) break;
          const more = await get(path, { getTimelineItems: 1, currentLast: oldest.adjustedCreated || oldest.created, tli: null, getAll: false });
          const add = (more.timelineItems || []).filter(x => !seen.has(x.id));
          if (!add.length) { if (!more.timelineItems && !warned) { warned = true; log('Let op: oudere berichten konden niet worden opgehaald (' + Object.keys(more).slice(0, 6).join(', ') + ')'); } break; }
          add.forEach(x => seen.add(x.id)); items = items.concat(add);
        }
        for (const t of items) {
          const created = iso(t.created); if (!created || created < sinceIso || t.invalid) continue;
          const ex = js(t.extra) || {};
          out.reports.push({ id: t.id, clientId: t.client || cl.id || c.id, userId: t.user, created, originalCreated: iso(t.originalCreated) || created, text: t.text || '', private: !!t.private, type: t.type, parentId: t.timelineItem || null, visibility: t.visibility || '', likes: t.likes || '', stars: t.stars || '', goalIds: t.goalIds || '', revisions: ex.revisions || [], files: js(t.files) || [] });
        }
        // plan en persoonsgegevens
        let main = {};
        try {
          const det = await get(path + 'details/', { init: true });
          if (det.values) { out.plan[cl.id || c.id] = det.values; main = det.values.main || {}; }
          if (!out.planSchema && Array.isArray(det.tabs)) out.planSchema = det.tabs;
          for (const e of det.goalEntries || []) out.goalEntries.push({ id: e.id, goalId: e.goal || e.goalId, text: e.text || '', created: iso(e.created) || e.created, deleted: !!e.deleted });
          for (const go of det.goals || d.goals || []) out.goals.push({ id: go.id, clientId: cl.id || c.id, parentId: go.parent || go.parentId || null, name: go.name || go.title || '', created: iso(go.created) || go.created, deleted: !!go.deleted });
        } catch (e) { log('Plan niet gelezen: ' + c.name); }
        out.clients.push({ id: cl.id || c.id, groupId: g.id, name: cl.name || c.name, firstName: main.name || cl.firstName || '', lastName: main.lastName || cl.lastName || '', prefix: main.prefix || '', dateOfBirth: main.dateOfBirth || '', age: cl.age, city: main.city || cl.city || '', address: cl.address || '', street: main.street || '', houseNumber: main.houseNumber || '', postalCode: main.postalCode || '', email: main.email || '', tel: main.tel || '', telMobile: main.telMobile || '', gender: main.gender || '', bsn: main.bsn || '', tags: cl.tags || main.tags || '', created: iso(cl.created) || cl.created || '', slug: path.split('/').filter(Boolean).pop() });
        done++; if (done % 5 === 0 || done === todo.length) log(done + ' van ' + todo.length + ' cliënten klaar');
      };
      const queue = todo.slice(); const workers = Array.from({ length: 4 }, async () => { while (queue.length) { const x = queue.shift(); try { await one(x); } catch (e) { skipped++; if (skipped <= 3) log('Overgeslagen: ' + x.c.name + ' (' + e.message + ')'); } } });
      await Promise.all(workers);
      if (skipped) log(skipped + ' cliënten overgeslagen');
      const file = { version: 1, meta: { source: 'Cliendo ' + team + ' (aanvulling)', exportedAt: new Date().toISOString(), since }, users: [...users.values()], groups, clients: out.clients, reports: out.reports, goals: out.goals, goalEntries: out.goalEntries, planSchema: out.planSchema, plan: out.plan, contacts: {}, agenda: [], rooster: [], appImports: [], extra: {}, attachments: [] };
      window.__vbExportResult = file;
      const name = 'vanbeets-aanvulling-' + today + '.json';
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click();
      if (!out.reports.length) log('LET OP: geen rapportages gevonden. Staat hierboven "Overgeslagen"? Stuur een schermafbeelding van dit venster.');
      log('Klaar: ' + out.reports.length + ' rapportages, ' + out.clients.length + ' cliënten. Bestand: ' + name);
      log('Kies dit bestand in de dossier-app bij Gegevens → Aanvullen uit Cliendo.');
      go.textContent = 'Klaar';
    } catch (e) { log('Mislukt: ' + e.message); go.disabled = false; go.textContent = 'Opnieuw proberen'; }
  };
})();
