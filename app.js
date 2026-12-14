/* ==========================================================================
   Pretemporada 2026 — lógica de la app
   Guardado local (localStorage). Sin servidor, sin conexión.
   ========================================================================== */

(function () {
  'use strict';

  const D = PLAN_DATA;
  const KEY = 'pretempo2026:v1';

  const ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.05A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.05A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.05A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.05a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.05a1.7 1.7 0 0 0-1.55 1z"/>',
    dumbbell: '<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h4a4 4 0 0 0 0-8h-1a4 4 0 0 1 0-8h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    mountain: '<path d="m3 19 6-11 4 6 2-3 6 8z"/><path d="m7 12 2 2"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    note: '<path d="M5 3h14v18l-7-4-7 4z"/><path d="M9 8h6M9 12h6"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3"/>',
    upload: '<path d="M12 16V4m0 0 4 4m-4-4L8 8M4 17v3h16v-3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-3 3S9 6 8 3C6 6 5 9 5 13c0 5 3 9 7 9z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 6M20 5v6h-6"/>',
    calendarCheck: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18m5 7-2 2-3-3"/>'
  };

  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.circle) + '</svg>';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function localDateStr(dt) { return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate()); }

  function defaultState() {
    return {
      version: 1,
      profile: { name: '', position: '3/4' },
      settings: { referenceDate: '' },
      entries: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const p = JSON.parse(raw);
      const base = defaultState();
      const settings = { ...base.settings, ...(p.settings || {}) };
      // Fechas fijadas con el plan anterior se descartan para no mostrar un día viejo.
      if (settings.referenceDate && (settings.referenceDate < D.START || settings.referenceDate > D.END)) settings.referenceDate = '';
      return {
        version: 1,
        profile: { ...base.profile, ...(p.profile || {}) },
        settings,
        entries: (p.entries && typeof p.entries === 'object') ? p.entries : {}
      };
    } catch (e) {
      return defaultState();
    }
  }

  let S = loadState();
  let currentView = 'hoy';
  let lastSyncTime = new Date();
  let renderedDate = null;
  let swReg = null;
  let calMonth = null;
  let modalDate = null;
  let openAcc = new Set(['fondo']);
  const calcState = { best300: '1:00', best: '2:00', pct: '75' };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('No se pudo guardar en este navegador'); }
  }

  function todayStr() { return S.settings.referenceDate || localDateStr(new Date()); }
  function entry(d) {
    const e = S.entries[d];
    if (e && !e.loads) e.loads = {};
    return e || null;
  }
  function ensureEntry(d) {
    if (!S.entries[d]) S.entries[d] = { done: false, notes: '', rpe: null, optional: [], at: null, loads: {}, bodyWeight: null };
    if (!S.entries[d].loads) S.entries[d].loads = {};
    return S.entries[d];
  }
  function isDone(d) { return !!(S.entries[d] && S.entries[d].done); }
  function hasNotes(d) { return !!(S.entries[d] && S.entries[d].notes && String(S.entries[d].notes).trim()); }

  function shortDate(s) { const [y, m, d] = s.split('-'); return d + '/' + m + '/' + y; }
  function longDate(s) {
    const [y, m, d] = s.split('-').map(Number);
    return D.DAY_NAMES[D.dowOf(s)] + ' ' + d + ' de ' + MONTHS[m - 1] + ' de ' + y;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function stats() {
    const days = D.allDays();
    const t = todayStr();
    const done = days.filter(isDone).length;
    const elapsed = days.filter(d => d <= t);
    const doneElapsed = elapsed.filter(isDone).length;

    let cursor = t;
    if (!isDone(cursor)) cursor = D.addDays(cursor, -1);
    let current = 0;
    while (isDone(cursor) && current < 500) { current++; cursor = D.addDays(cursor, -1); }
    let best = 0, run = 0;
    days.forEach(d => { if (isDone(d)) { run++; best = Math.max(best, run); } else { run = 0; } });

    const weeks = [];
    for (let w = 1; w <= 9; w++) {
      const wd = days.filter(d => D.weekOf(d) === w);
      const dn = wd.filter(isDone).length;
      weeks.push({ week: w, done: dn, total: wd.length, pct: Math.round(dn / wd.length * 100) });
    }
    const byType = {};
    days.forEach(d => {
      const tp = D.getSession(d, S.profile.position).type;
      if (!byType[tp]) byType[tp] = { done: 0, total: 0 };
      byType[tp].total++;
      if (isDone(d)) byType[tp].done++;
    });

    return {
      total: days.length, done, current, best,
      pct: Math.round(done / days.length * 100),
      elapsed: elapsed.length, doneElapsed,
      pctElapsed: elapsed.length ? Math.round(doneElapsed / elapsed.length * 100) : 0,
      weeks, byType
    };
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------------------------- Render común -------------------------------- */

  function renderChrome() {
    const t = todayStr();
    const st = stats();
    const week = D.inPlan(t) ? D.weekOf(t) : null;
    document.getElementById('topbarTitle').textContent = { hoy: 'Hoy', calendario: 'Calendario', progreso: 'Progreso', plan: 'El plan', ajustes: 'Ajustes' }[currentView] || 'Hoy';
    document.getElementById('topbarKicker').textContent = week ? 'PRETEMPORADA 2026 · SEMANA ' + week : 'PRETEMPORADA 2026 · ' + shortDate(D.START) + ' → ' + shortDate(D.END);
    document.title = 'Pretempo 2026 · ' + (D.inPlan(t) ? (isDone(t) ? 'Hecho hoy' : 'Pendiente hoy') : 'Registro diario');
    document.getElementById('topbarDate').innerHTML = '<strong>' + cap(D.DAY_NAMES[D.dowOf(t)]) + '</strong> · ' + shortDate(t);
    document.getElementById('todayBtn').innerHTML = icon('calendarCheck');
    document.getElementById('sidebarPos').textContent = (S.profile.name ? S.profile.name + ' · ' : '') + (D.POSITIONS.find(p => p.id === S.profile.position) || D.POSITIONS[0]).label;
    document.getElementById('sidebarMini').innerHTML =
      '<div class="mini-label">CUMPLIMIENTO</div>' +
      '<div class="mini-value">' + st.pct + '%<span> del plan</span></div>' +
      '<div class="mini-bar"><i style="width:' + st.pct + '%"></i></div>' +
      '<div class="mini-foot"><span>' + st.done + '/' + st.total + ' sesiones</span><span>racha ' + st.current + ' d</span></div>';
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === currentView));
  }

  function setView(v) {
    currentView = v;
    document.querySelectorAll('.view').forEach(s => { s.hidden = s.id !== 'view-' + v; });
    window.scrollTo(0, 0);
    renderView();
  }

  function renderView() {
    renderedDate = todayStr();
    lastSyncTime = new Date();
    renderChrome();
    if (currentView === 'hoy') renderHoy();
    else if (currentView === 'calendario') renderCalendario();
    else if (currentView === 'progreso') renderProgreso();
    else if (currentView === 'plan') renderPlan();
    else if (currentView === 'ajustes') renderAjustes();
  }

  /* --------------------------------- Hoy ----------------------------------- */

  function taskRows(session, compact) {
    return session.items.map((it, i) =>
      '<div class="task-row">' +
        '<span class="task-num">' + (i + 1) + '</span>' +
        '<div><div class="task-name">' + esc(it.name) + '</div>' +
        (it.value ? '<div class="task-value">' + esc(it.value) + '</div>' : '') +
        (it.extra ? '<div class="task-extra">' + esc(it.extra) + '</div>' : '') +
        '</div></div>'
    ).join('');
  }

  function notesBlock(session, extraClass) {
    if (!session.notes.length) return '';
    return '<div class="' + (extraClass || 'note-box') + '">' + session.notes.map(n => '<p>' + esc(n) + '</p>').join('') + '</div>';
  }

  function dailyLog(t) {
    const s = D.getSession(t, S.profile.position);
    const e = entry(t) || {};
    const inPlan = D.inPlan(t);
    const loads = e.loads || {};
    const gymItems = s.type === 'gym' ? s.items : [];
    const loadCount = gymItems.filter(it => loads[it.name] !== undefined && loads[it.name] !== null && String(loads[it.name]).trim() !== '').length;
    const opts = e.optional || [];
    const bw = e.bodyWeight;

    const checks = [];
    if (inPlan && s.type !== 'descanso') {
      checks.push({ label: 'Entrenamiento del día', value: s.title, ok: !!e.done });
      if (gymItems.length) checks.push({ label: 'Cargas registradas', value: loadCount + ' / ' + gymItems.length, ok: loadCount > 0 });
      if (s.optional.length) checks.push({ label: 'Opcionales', value: opts.length + ' / ' + s.optional.length, ok: opts.length > 0 });
    } else if (inPlan) {
      checks.push({ label: 'Descanso programado', value: e.done ? 'Registrado' : 'Sin registrar', ok: !!e.done });
    }
    checks.push({ label: 'Peso corporal', value: bw ? bw + ' kg' : 'Sin registrar', ok: !!bw });
    checks.push({ label: 'Anotaciones', value: hasNotes(t) ? 'Guardadas' : 'Sin notas', ok: hasNotes(t) });

    const checkRows = checks.map(c =>
      '<div class="log-check"><span class="log-check-icon' + (c.ok ? ' ok' : '') + '">' + icon(c.ok ? 'check' : 'circle') + '</span>' +
      '<span>' + esc(c.label) + '</span><b>' + esc(c.value) + '</b></div>'
    ).join('');

    const anchor = t > D.END ? D.END : (t < D.START ? D.addDays(D.START, 6) : t);
    const recent = [];
    for (let i = 0; i < 7; i++) {
      const d = D.addDays(anchor, -i);
      if (D.inPlan(d)) recent.push(d);
    }
    const recentRows = recent.map(d => {
      const ss = D.getSession(d, S.profile.position);
      const done = isDone(d);
      const pending = d < todayStr() && !done && ss.type !== 'descanso';
      return '<div class="log-row">' +
        '<button class="log-day" data-action="open-day" data-date="' + d + '">' +
        '<b>' + cap(D.DAY_SHORT[ss.dow]) + ' ' + Number(d.slice(8)) + '</b><span>' + esc(ss.short) + '</span></button>' +
        '<span class="log-status' + (done ? ' ok' : (pending ? ' warn' : '')) + '">' +
        (done ? 'Hecho' : (pending ? 'Pendiente' : (ss.type === 'descanso' ? 'Descanso' : 'Hoy'))) + '</span>' +
        (pending ? '<button class="log-mark" data-action="quick-complete" data-date="' + d + '" title="Marcar como completado">' + icon('check') + '</button>' : '') +
        '</div>';
    }).join('');

    const status = !inPlan ? 'Fuera del plan' : (s.type === 'descanso' ? (e.done ? 'Descanso registrado' : 'Día de descanso') : (e.done ? 'Completado' : 'Pendiente'));

    return '<div class="card side-card daily-log">' +
      '<div class="log-head"><div><div class="section-title">Registro de hoy</div>' +
      '<div class="section-sub">Actualizado ' + lastSyncTime.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) + ' · se refresca al abrir la app</div></div>' +
      '<span class="status-chip' + (e.done ? ' done' : '') + '">' + icon(e.done ? 'check' : 'circle') + status + '</span></div>' +
      '<div class="log-checks">' + checkRows + '</div>' +
      '<button class="btn btn-sm" style="margin-top:12px" data-action="open-day" data-date="' + t + '">' + icon('note') + ' Abrir detalle del día</button>' +
      '<div class="mini-label" style="margin-top:18px">ÚLTIMOS DÍAS DEL PLAN</div>' +
      '<div class="log-days">' + recentRows + '</div>' +
      '</div>';
  }

  function sideStack(st, t) {
    const weekNow = D.inPlan(t) ? D.weekOf(t) : null;
    const strip = st.weeks.map(w =>
      '<div class="week-strip-cell' + (w.week === weekNow ? ' current' : '') + '">' +
      '<span>' + w.week + '</span><i style="--fill:' + w.pct + '%" title="Semana ' + w.week + ': ' + w.done + '/' + w.total + '"></i></div>'
    ).join('');

    const next = D.allDays().find(d => d > t && D.getSession(d, S.profile.position).type !== 'descanso' && !isDone(d));

    return '<div class="side-stack">' +
      dailyLog(t) +
      '<div class="card side-card">' +
        '<div class="section-title">Tu disciplina</div>' +
        '<div class="stat-row"><span class="stat-label">Racha actual</span><span class="stat-num">' + st.current + '<small> días</small></span></div>' +
        '<div class="stat-row"><span class="stat-label">Mejor racha</span><span class="stat-num">' + st.best + '<small> días</small></span></div>' +
        '<div class="stat-row"><span class="stat-label">Cumplimiento hasta hoy</span><span class="stat-num">' + st.pctElapsed + '<small>%</small></span></div>' +
        '<div class="stat-row"><span class="stat-label">Sesiones completadas</span><span class="stat-num">' + st.done + '<small>/ ' + st.total + '</small></span></div>' +
        '<div class="mini-label" style="margin-top:16px">SEMANAS 1–9</div>' +
        '<div class="week-strip">' + strip + '</div>' +
        (next ? '<div class="setting-help" style="margin-top:14px">Próxima sesión: <strong>' + esc(D.getSession(next, S.profile.position).title) + '</strong> · ' + cap(D.DAY_NAMES[D.dowOf(next)]) + ' ' + shortDate(next) + '</div>' : '') +
      '</div>' +
      '<div class="card side-card">' +
        '<div class="section-title">Anotaciones rápidas</div>' +
        '<div class="section-sub">Notas de este día. Se guardan solas.</div>' +
        '<textarea id="notesQuick" class="notes-short" placeholder="Cómo te sentiste, cargas, tiempos, observaciones...">' + esc(entry(t) && entry(t).notes || '') + '</textarea>' +
        '<div class="field" style="margin-top:12px"><label>Peso corporal hoy (kg)</label>' +
        '<input id="quickWeight" type="number" step="0.1" min="20" max="300" placeholder="Ej.: 78,5" value="' + esc((entry(t) && entry(t).bodyWeight) || '') + '"></div>' +
        '<div class="save-hint" id="quickSaveHint"></div>' +
      '</div>' +
      '</div>';
  }

  function renderHoy() {
    const el = document.getElementById('view-hoy');
    const t = todayStr();
    const st = stats();
    const inPlan = D.inPlan(t);
    const s = D.getSession(t, S.profile.position);
    const done = isDone(t);

    let left;
    if (!inPlan) {
      left = '<div class="card empty-state">' + icon('calendar') +
        '<h3>El plan no cubre esta fecha</h3>' +
        '<p>La pretemporada va del ' + shortDate(D.START) + ' al ' + shortDate(D.END) + '. Podés navegar el calendario, consultar el plan o registrar igual esta fecha.</p>' +
        '<button class="btn btn-primary" data-action="open-day" data-date="' + t + '">' + icon('note') + ' Registrar este día</button> ' +
        '<button class="btn" data-action="goto-calendario">' + icon('calendar') + ' Ver calendario</button>' +
        '</div>';
    } else {
      left = '<div class="card hero" style="--session-color:' + s.color + '">' +
        '<div class="hero-top">' +
          '<div class="hero-icon">' + icon(s.icon) + '</div>' +
          '<div><div class="hero-day">' + cap(D.DAY_NAMES[s.dow]) + ' · Semana ' + s.week + ' · ' + s.weekLabel + '</div>' +
          '<h2 class="hero-title">' + esc(s.title) + '</h2>' +
          '<div class="hero-date">' + longDate(t) + '</div></div>' +
          '<span class="tag" style="--tag-color:' + s.color + '"><i class="tag-dot"></i> Semana ' + s.week + '</span>' +
        '</div>' +
        (s.items.length ? '<div class="task-list">' + taskRows(s, true) + '</div>' : '') +
        (s.optional.length ? '<div class="setting-help" style="margin-top:16px">Incluye ' + s.optional.length + ' trabajos opcionales post-entrenamiento. Miralos en el detalle del día.</div>' : '') +
        notesBlock(s) +
        '<div class="hero-actions">' +
          '<button class="btn ' + (done ? '' : 'btn-primary') + '" data-action="toggle-done" data-date="' + t + '">' + icon(done ? 'refresh' : 'check') + (done ? 'Completado — desmarcar' : 'Marcar como completado') + '</button>' +
          '<button class="btn" data-action="open-day" data-date="' + t + '">' + icon('note') + ' Detalle y anotaciones</button>' +
        '</div>' +
      '</div>';
    }

    el.innerHTML = '<div class="hoy-grid">' + left + sideStack(st, t) + '</div>';
    document.getElementById('view-hoy').style.setProperty('--session-color', inPlan ? s.color : '#46c98b');
  }

  /* ------------------------------ Calendario -------------------------------- */

  function renderCalendario() {
    const el = document.getElementById('view-calendario');
    if (!calMonth) {
      const t = todayStr();
      calMonth = (D.inPlan(t) ? t : D.START).slice(0, 7);
    }
    const [y, m] = calMonth.split('-').map(Number);
    const first = calMonth + '-01';
    const startDow = (D.dowOf(first) + 6) % 7;
    const gridStart = D.addDays(first, -startDow);
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const cells = Math.ceil((startDow + daysInMonth) / 7) * 7;
    const t = todayStr();

    let grid = '';
    for (let r = 0; r < cells / 7; r++) {
      grid += '<div class="cal-week">';
      for (let c = 0; c < 7; c++) {
        const ds = D.addDays(gridStart, r * 7 + c);
        const s = D.getSession(ds, S.profile.position);
        const outside = ds.slice(0, 7) !== calMonth;
        const done = isDone(ds);
        const isToday = ds === t;
        const meta = done ? icon('check') + ' Hecho' : (s.week ? 'S' + s.week : '—');
        grid += '<button class="cal-cell' + (outside ? ' outside' : '') + (done ? ' done' : '') + (isToday ? ' today' : '') + (s.type === 'descanso' ? ' rest' : '') +
          '" style="--cell-color:' + s.color + '" data-action="open-day" data-date="' + ds + '" title="' + esc(longDate(ds) + ' · ' + s.title) + '">' +
          '<span class="cal-cell-top"><span class="cal-daynum">' + Number(ds.slice(8)) + '</span>' + (isToday ? '<i class="today-dot"></i>' : '') + '</span>' +
          '<span class="cal-chip">' + icon(s.icon) + esc(s.short) + '</span>' +
          '<span class="cal-meta">' + meta + (hasNotes(ds) ? '<i class="cal-note-dot"></i>' : '') + '</span>' +
          '</button>';
      }
      grid += '</div>';
    }

    const legend = Object.keys(D.TYPE_META).map(k => {
      const tp = D.TYPE_META[k];
      return '<span class="legend-item"><i class="legend-swatch" style="--swatch:' + tp.color + '"></i>' + esc(tp.label) + '</span>';
    }).join('');

    el.innerHTML =
      '<div class="section-head">' +
        '<div><div class="section-title">Calendario de entrenamientos</div>' +
        '<div class="section-sub">Clic en un día para ver la indicación exacta del PDF, marcarlo y escribir anotaciones.</div></div>' +
        '<div class="cal-head">' +
          '<button class="icon-btn" data-action="cal-prev" aria-label="Mes anterior">' + icon('left') + '</button>' +
          '<div class="cal-month">' + cap(MONTHS[m - 1]) + ' ' + y + '</div>' +
          '<button class="icon-btn" data-action="cal-next" aria-label="Mes siguiente">' + icon('right') + '</button>' +
          '<button class="btn btn-sm" data-action="cal-today">Hoy</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-grid">' +
        '<div class="cal-dow">' + D.DAY_SHORT.map((n, i) => '<div>' + ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'][i] + '</div>').join('') + '</div>' +
        grid +
      '</div>' +
      '<div class="legend">' + legend + '</div>';
  }

  /* ------------------------------- Progreso --------------------------------- */

  function sparkline(values, color) {
    if (!values.length) return '<span class="tiny muted">Sin registros</span>';
    const w = 180, h = 42;
    const min = Math.min(...values), max = Math.max(...values);
    const span = (max - min) || 1;
    const pts = values.map((v, i) =>
      (values.length === 1 ? w / 2 : i * w / (values.length - 1)) + ',' + (h - 4 - ((v - min) / span) * (h - 8))
    ).join(' ');
    const dot = values.length === 1 ? '<circle cx="' + (w / 2) + '" cy="' + (h - 4) + '" r="3" fill="' + color + '"/>' : '';
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' +
      '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + dot + '</svg>';
  }

  function weightsPanel() {
    const bw = [];
    const liftData = {};
    D.GYM_EXERCISES.forEach(x => { liftData[x] = []; });
    D.allDays().forEach(d => {
      const e = entry(d);
      if (!e) return;
      if (e.bodyWeight !== null && e.bodyWeight !== undefined && String(e.bodyWeight).trim() !== '') {
        const v = Number(String(e.bodyWeight).replace(',', '.'));
        if (isFinite(v) && v > 0) bw.push({ d, v });
      }
      D.GYM_EXERCISES.forEach(x => {
        const val = e.loads && e.loads[x];
        if (val !== undefined && val !== null && String(val).trim() !== '') {
          const v = Number(String(val).replace(',', '.'));
          if (isFinite(v) && v > 0) liftData[x].push({ d, v });
        }
      });
    });
    const fmt = v => String(v).replace('.', ',');
    const lastBw = bw[bw.length - 1];
    const prevBw = bw[bw.length - 2];
    const delta = lastBw && prevBw ? lastBw.v - prevBw.v : null;
    const bwHtml = '<div class="weight-bw">' +
      '<div class="stat-k">Peso corporal</div>' +
      '<div class="stat-v">' + (lastBw ? fmt(lastBw.v) + '<small> kg</small>' : '—') + '</div>' +
      '<div class="stat-h">' + (lastBw ? 'Último: ' + shortDate(lastBw.d) + (delta !== null ? ' · ' + (delta > 0 ? '+' : '') + fmt(delta) + ' kg' : '') : 'Todavía no registraste peso corporal') + '</div>' +
      sparkline(bw.slice(-12).map(x => x.v), '#7c8cff') + '</div>';
    const liftRows = D.GYM_EXERCISES.map(name => {
      const arr = liftData[name];
      const last = arr[arr.length - 1];
      const max = arr.length ? Math.max(...arr.map(x => x.v)) : null;
      return '<div class="lift-row"><span class="lift-name">' + esc(name) + '</span>' +
        '<span class="lift-num">' + (last ? fmt(last.v) + ' kg' : '—') + '</span>' +
        '<span class="lift-num">máx. ' + (max !== null ? fmt(max) + ' kg' : '—') + '</span>' +
        '<span class="lift-num">' + arr.length + ' reg.</span>' +
        sparkline(arr.slice(-12).map(x => x.v), D.TYPE_META.gym.color) + '</div>';
    }).join('');
    return '<div class="card panel">' +
      '<div class="panel-head"><div><div class="section-title">Registro de pesos</div>' +
      '<div class="section-sub">Cargas por ejercicio en días de gimnasia y peso corporal diario. Se cargan desde el detalle de cada día.</div></div></div>' +
      '<div class="weights-layout">' + bwHtml + '<div class="weight-lifts">' +
      '<div class="lift-row lift-header"><span class="lift-name">Ejercicio</span><span class="lift-num">Último</span><span class="lift-num">Máximo</span><span class="lift-num">Registros</span><span class="lift-num">Tendencia</span></div>' +
      liftRows + '</div></div></div>';
  }

  function renderProgreso() {
    const el = document.getElementById('view-progreso');
    const st = stats();
    const t = todayStr();

    const cards = [
      ['Racha actual', st.current, ' días', 'días consecutivos marcados'],
      ['Mejor racha', st.best, ' días', 'registro histórico'],
      ['Sesiones hechas', st.done, ' / ' + st.total, 'de las 9 semanas'],
      ['Cumplimiento', st.pct, '%', 'hasta hoy: ' + st.pctElapsed + '%']
    ].map(c =>
      '<div class="card stat-card"><div class="stat-k">' + c[0] + '</div><div class="stat-v">' + c[1] + '<small>' + c[2] + '</small></div><div class="stat-h">' + c[3] + '</div></div>'
    ).join('');

    const bars = st.weeks.map(w =>
      '<div class="bar-row"><span class="bar-label">Semana ' + w.week + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + w.pct + '%"></div></div>' +
      '<span class="bar-value">' + w.done + '/' + w.total + '</span></div>'
    ).join('');

    const dows = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    let heat = '<div class="heat"><div></div>' + dows.map(d => '<div class="heat-header">' + d + '</div>').join('');
    for (let w = 1; w <= 9; w++) {
      heat += '<div class="heat-label">S' + w + '</div>';
      for (let c = 0; c < 7; c++) {
        const ds = D.addDays(D.START, (w - 1) * 7 + c);
        const s = D.getSession(ds, S.profile.position);
        const done = isDone(ds);
        const missed = ds < t && !done && s.type !== 'descanso';
        heat += '<div class="heat-cell' + (done ? ' done' : (missed ? ' miss' : '')) + '" data-action="open-day" data-date="' + ds +
          '" title="' + esc(shortDate(ds) + ' · ' + s.title + (done ? ' · completado' : '')) + '">' + (done ? icon('check') : Number(ds.slice(8))) + '</div>';
      }
    }
    heat += '</div>';

    const doneTotal = st.done;
    let acc = 0;
    const stops = [];
    Object.keys(st.byType).forEach(k => {
      const v = st.byType[k];
      if (v.done > 0) {
        const deg = v.done / doneTotal * 360;
        stops.push(D.TYPE_META[k].color + ' ' + acc.toFixed(1) + 'deg ' + (acc + deg).toFixed(1) + 'deg');
        acc += deg;
      }
    });
    const donut = '<div class="donut" style="background:conic-gradient(' + (stops.length ? stops.join(',') : '#263647 0deg 360deg') + ')">' +
      '<div class="donut-inner"><b>' + st.pct + '%</b><span>del plan</span></div></div>';
    const legend = Object.keys(st.byType).map(k => {
      const v = st.byType[k];
      return '<div class="donut-legend-row"><span><i style="background:' + D.TYPE_META[k].color + '"></i>' + esc(D.TYPE_META[k].label) + '</span>' +
        '<b>' + v.done + '/' + v.total + '</b></div>';
    }).join('');

    el.innerHTML =
      '<div class="stats-grid">' + cards + '</div>' +
      '<div class="panel card" style="margin-top:18px">' +
        '<div class="panel-head"><div><div class="section-title">Cumplimiento por semana</div><div class="section-sub">7 días por semana, del ' + shortDate(D.START) + ' al ' + shortDate(D.END) + '</div></div></div>' +
        '<div class="bars">' + bars + '</div>' +
      '</div>' +
      '<div class="panel card">' +
        '<div class="panel-head"><div><div class="section-title">Mapa de constancia</div><div class="section-sub">Clic en cualquier casilla para abrir ese día</div></div>' +
        '<div class="legend"><span class="legend-item"><i class="legend-swatch" style="--swatch:#2fd486"></i>Completado</span><span class="legend-item"><i class="legend-swatch" style="--swatch:rgba(255,122,133,.45)"></i>Pendiente</span></div></div>' +
        heat +
      '</div>' +
      '<div class="panel card">' +
        '<div class="panel-head"><div><div class="section-title">Distribución de lo completado</div><div class="section-sub">Sesiones marcadas por tipo de trabajo</div></div></div>' +
        '<div class="donut-wrap">' + donut + '<div class="donut-legend">' + legend + '</div></div>' +
      '</div>' +
      weightsPanel();
  }

  /* --------------------------------- Plan ---------------------------------- */

  function parseTime(str) {
    let s = String(str == null ? '' : str).trim();
    if (!s) return null;
    s = s.replace(/[’']/g, ':').replace(/:+/g, ':').replace(/^:|:$/g, '');
    const parts = s.split(':').map(p => parseFloat(p.replace(/[^\d.]/g, '')));
    if (parts.some(isNaN)) return null;
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return null;
  }

  function renderAccordion() {
    return D.REFERENCE.map((r, idx) => {
      const open = openAcc.has(r.id);
      const rows = r.rows.map(row => '<tr>' + row.map(cell => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('');
      return '<div class="acc-item' + (open ? ' open' : '') + '">' +
        '<button class="acc-head" data-action="acc-toggle" data-id="' + r.id + '">' +
          '<span><span class="acc-num">PÁGINA ' + (idx + 1) + '</span><span class="acc-title">' + esc(r.title) + '</span></span>' +
          '<span class="acc-chev">' + icon('down') + '</span>' +
        '</button>' +
        (open ? '<div class="acc-body"><div class="acc-intro">' + esc(r.intro) + '</div>' +
          '<div class="table-wrap"><table><thead><tr>' + r.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
          (r.notes.length ? '<div class="acc-notes">' + r.notes.map(n => '<div class="acc-note">' + esc(n) + '</div>').join('') + '</div>' : '') +
          '</div>' : '') +
        '</div>';
    }).join('');
  }

  function renderPlan() {
    const el = document.getElementById('view-plan');
    const pos = S.profile.position;
    const posLabel = (D.POSITIONS.find(p => p.id === pos) || D.POSITIONS[0]).label;

    const calc300Rows = D.INTERVALOS.map(r => {
      const inten = (r.intensityByPos && r.intensityByPos[pos]) || r.intensity;
      return '<tr><td>' + (r.from === r.to ? 'S' + r.from : 'S' + r.from + '–' + r.to) + '</td>' +
        '<td>' + r.reps[pos] + '</td><td>' + inten + '%</td><td>' + esc(r.recovery) + '</td>' +
        '<td id="c300-' + r.from + '">—</td></tr>';
    }).join('');

    el.innerHTML =
      '<div class="card panel" style="margin-bottom:18px">' +
        '<div class="section-title">Cómo usar el documento</div>' +
        '<div class="section-sub">Transcripción literal del plan. No inventes, no agregues, no modifiques.</div>' +
        '<div class="acc-notes" style="margin-top:14px">' +
          '<div class="acc-note">Mirá qué día de la semana es.</div>' +
          '<div class="acc-note">Buscá el bloque correspondiente al día (Trabajos de carrera o Pesas).</div>' +
          '<div class="acc-note">Hacé solo lo que figura para ese día.</div>' +
          '<div class="acc-note">Tu posición seleccionada: <strong style="margin-left:4px">' + esc(posLabel) + '</strong> (podés cambiarla en Ajustes).</div>' +
        '</div>' +
      '</div>' +
      '<div class="accordion">' + renderAccordion() + '</div>' +
      '<div class="card panel" style="margin-top:18px">' +
        '<div class="panel-head"><div><div class="section-title">Calculadora de intensidad</div>' +
        '<div class="section-sub">Fórmula del PDF: tiempo en segundos ÷ intensidad = tiempo objetivo.</div></div></div>' +
        '<div class="calc-grid">' +
          '<div class="card calc-card">' +
            '<div class="section-title" style="font-size:14px">Objetivos de 300 m (' + esc(posLabel) + ')</div>' +
            '<div class="field-row" style="margin-top:14px">' +
              '<div class="field"><label>Tu mejor 300 m (mm:ss)</label><input id="calcBest300" data-calc="best300" placeholder="1:00" value="' + esc(calcState.best300) + '"></div>' +
              '<div class="field"><label>&nbsp;</label><button class="btn btn-primary" data-action="calc-300">Calcular</button></div>' +
            '</div>' +
            '<div id="calc300Result"></div>' +
            '<div class="table-wrap calc-table"><table><thead><tr><th>Semana</th><th>Reps</th><th>%</th><th>Recup.</th><th>Objetivo</th></tr></thead><tbody>' + calc300Rows + '</tbody></table></div>' +
          '</div>' +
          '<div class="card calc-card">' +
            '<div class="section-title" style="font-size:14px">Tiempo objetivo general</div>' +
            '<div class="field-row" style="margin-top:14px">' +
              '<div class="field"><label>Tiempo base (mm:ss)</label><input id="calcBest" data-calc="best" placeholder="2:00" value="' + esc(calcState.best) + '"></div>' +
              '<div class="field"><label>Intensidad (%)</label><input id="calcPct" data-calc="pct" type="number" min="1" max="200" value="' + esc(calcState.pct) + '"></div>' +
            '</div>' +
            '<button class="btn btn-primary" data-action="calc-generic">Calcular tiempo objetivo</button>' +
            '<div id="calcResult"></div>' +
            '<div class="acc-note" style="margin-top:16px">Ejemplo del PDF: 600 m en 2:00 (120 s) al 75% → 120 ÷ 0,75 = 160 s = 2’40’’.</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function runCalc300() {
    const best = parseTime(calcState.best300);
    if (!best || best <= 0) { toast('Ingresá un tiempo válido, por ejemplo 1:00'); return; }
    D.INTERVALOS.forEach(r => {
      const inten = (r.intensityByPos && r.intensityByPos[S.profile.position]) || r.intensity;
      const cell = document.getElementById('c300-' + r.from);
      if (cell) cell.textContent = D.formatDuration(best / (inten / 100));
    });
    const result = document.getElementById('calc300Result');
    if (result) result.innerHTML = '<div class="calc-result"><div class="cr-label">Tu 100%</div><div class="cr-value">' + D.formatDuration(best) + '</div><div class="cr-sub">Objetivos calculados en la tabla de abajo · ' + esc((D.POSITIONS.find(p => p.id === S.profile.position) || D.POSITIONS[0]).label) + '</div></div>';
  }

  function runCalcGeneric() {
    const best = parseTime(calcState.best);
    const pct = parseFloat(calcState.pct);
    if (!best || !pct || pct <= 0) { toast('Ingresá tiempo e intensidad válidos'); return; }
    const target = best / (pct / 100);
    const secs = Math.round(target);
    const result = document.getElementById('calcResult');
    if (result) result.innerHTML = '<div class="calc-result"><div class="cr-label">Tiempo objetivo al ' + pct + '%</div>' +
      '<div class="cr-value">' + D.formatDuration(secs) + '</div>' +
      '<div class="cr-sub">' + Math.round(best) + ' s ÷ ' + (pct / 100).toFixed(2) + ' = ' + secs + ' s</div></div>';
  }

  /* -------------------------------- Ajustes --------------------------------- */

  function renderAjustes() {
    const el = document.getElementById('view-ajustes');
    const t = todayStr();
    const posOptions = D.POSITIONS.map(p =>
      '<button class="pos-option' + (p.id === S.profile.position ? ' active' : '') + '" data-action="set-position" data-position="' + p.id + '">' +
      '<span class="pos-radio"></span><span>' + esc(p.label) + '</span></button>'
    ).join('');

    el.innerHTML =
      '<div class="settings-grid">' +
        '<div class="card panel">' +
          '<div class="section-title">Perfil</div><div class="section-sub">Sirve para mostrarte los valores correctos de tu puesto.</div>' +
          '<div class="setting-row"><div class="setting-label">Nombre</div><div class="setting-help">Opcional, solo se muestra en la barra lateral.</div>' +
          '<div class="field"><input id="settingName" placeholder="Tu nombre" value="' + esc(S.profile.name) + '"></div></div>' +
          '<div class="setting-row"><div class="setting-label">Puesto</div><div class="setting-help">Según las tablas del PDF.</div>' +
          '<div class="pos-options">' + posOptions + '</div></div>' +
          '<div class="setting-row"><div class="setting-label">Fecha de referencia (“hoy”)</div>' +
          '<div class="setting-help">Por defecto usa la fecha real. Podés fijar otra fecha para revisar o registrar otro día.</div>' +
          '<div class="field"><input id="settingDate" type="date" value="' + esc(t) + '"></div>' +
          '<button class="btn btn-sm btn-ghost" data-action="clear-date" style="margin-top:8px">' + icon('refresh') + ' Usar fecha real</button></div>' +
        '</div>' +
        '<div>' +
          '<div class="card panel">' +
            '<div class="section-title">Tus datos</div><div class="section-sub">Todo se guarda en este navegador, en tu equipo. No se envía a ningún servidor.</div>' +
            '<div class="setting-row"><div class="setting-label">Respaldo</div><div class="setting-help">Descargá una copia en JSON para no perder tu progreso.</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:11px">' +
              '<button class="btn btn-sm" data-action="export-json">' + icon('download') + ' Exportar JSON</button>' +
              '<button class="btn btn-sm" data-action="import-json">' + icon('upload') + ' Importar JSON</button>' +
              '<button class="btn btn-sm" data-action="export-csv">' + icon('download') + ' Exportar CSV</button>' +
            '</div></div>' +
            '<div class="setting-row"><div class="setting-label">Plan cubierto</div><div class="setting-help">' + shortDate(D.START) + ' → ' + shortDate(D.END) + ' · 9 semanas · 61 días</div></div>' +
          '</div>' +
          '<div class="card panel danger-zone" style="margin-top:18px">' +
            '<div class="section-title" style="color:#ff9ba3">Zona de riesgo</div>' +
            '<div class="section-sub">Borra todas las marcas, notas, RPE y opcionales. No se puede deshacer.</div>' +
            '<button class="btn btn-sm btn-danger" data-action="reset" style="margin-top:14px">' + icon('trash') + ' Borrar todos mis datos</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* -------------------------------- Modal ----------------------------------- */

  function openDay(date) {
    modalDate = date || todayStr();
    renderModal();
    const m = document.getElementById('dayModal');
    m.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    document.getElementById('dayModal').hidden = true;
    document.body.style.overflow = '';
    modalDate = null;
  }

  function renderModal() {
    if (!modalDate) return;
    const d = modalDate;
    const s = D.getSession(d, S.profile.position);
    const e = entry(d) || { done: false, notes: '', rpe: null, optional: [] };
    const done = !!e.done;
    const opts = e.optional || [];

    document.getElementById('modalKicker').textContent = cap(D.DAY_NAMES[s.dow]) + ' · ' + shortDate(d) + (s.week ? ' · Semana ' + s.week : '');
    document.getElementById('modalTitle').textContent = s.title;

    let body = '<div class="modal-hero" style="--session-color:' + s.color + '">' +
      '<div class="hero-icon">' + icon(s.icon) + '</div>' +
      '<div><div class="tag" style="--tag-color:' + s.color + '"><i class="tag-dot"></i>' + esc(s.type === 'libre' ? 'Fuera del plan' : 'Semana ' + s.week + ' · ' + s.weekLabel) + '</div>' +
      '<div class="setting-help" style="margin-top:6px">' + longDate(d) + '</div></div></div>';

    if (s.items.length) body += '<div class="modal-section-title">Trabajo del día</div><div class="task-list">' + taskRows(s) + '</div>';

    if (s.optional.length) {
      body += '<div class="modal-section-title">Opcional post-entrenamiento</div><div class="opt-list">' +
        s.optional.map((o, i) => '<label class="opt-row' + (opts.indexOf(i) >= 0 ? ' checked' : '') + '">' +
          '<input type="checkbox" data-action="toggle-optional" data-index="' + i + '"' + (opts.indexOf(i) >= 0 ? ' checked' : '') + '>' +
          '<span>' + esc(o) + '</span></label>').join('') + '</div>';
    }

    if (s.type === 'gym') {
      const loads = e.loads || {};
      body += '<div class="modal-section-title">Cargas utilizadas (kg)</div><div class="weight-grid">' +
        s.items.map(it => '<div class="field"><label>' + esc(it.name) + ' · ' + esc(it.value) + '</label>' +
          '<input type="number" step="0.5" min="0" max="1000" placeholder="kg" data-load="' + esc(it.name) + '" value="' + esc(loads[it.name] == null ? '' : loads[it.name]) + '"></div>').join('') +
        '</div>';
    }

    body += '<div class="modal-section-title">Peso corporal (kg)</div>' +
      '<div class="field" style="max-width:220px"><input id="modalBodyWeight" type="number" step="0.1" min="20" max="300" placeholder="Ej.: 78,5" value="' + esc(e.bodyWeight || '') + '"></div>';

    body += '<div class="modal-section-title">Esfuerzo percibido (RPE)</div><div class="rpe-row">' +
      Array.from({ length: 10 }, (_, i) => i + 1).map(n =>
        '<button class="rpe-btn' + (e.rpe === n ? ' active' : '') + '" data-action="set-rpe" data-value="' + n + '">' + n + '</button>'
      ).join('') + '</div>';

    body += '<div class="modal-section-title">Anotaciones</div>' +
      '<textarea id="modalNotes" class="notes-short" style="min-height:120px" placeholder="Tiempos, cargas, sensaciones, lo que quieras recordar...">' + esc(e.notes || '') + '</textarea>' +
      '<div class="save-hint" id="modalSaveHint"></div>';
    body += notesBlock(s, 'modal-note' + (done ? ' done' : ''));

    document.getElementById('modalBody').innerHTML = body;
    document.getElementById('modalFoot').innerHTML =
      '<span class="status-chip' + (done ? ' done' : '') + '">' + icon(done ? 'check' : 'circle') + (done ? 'Completado' + (e.at ? ' · ' + shortDate(e.at.slice(0, 10)) : '') : 'Pendiente') + '</span>' +
      '<button class="btn ' + (done ? '' : 'btn-primary') + '" data-action="toggle-done" data-date="' + d + '">' + icon(done ? 'refresh' : 'check') + (done ? 'Desmarcar día' : 'Marcar como completado') + '</button>';
  }

  /* ------------------------------- Exportar --------------------------------- */

  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function exportJSON() {
    download('pretempo-2026-backup.json', JSON.stringify({ app: 'pretempo2026', exportedAt: new Date().toISOString(), ...S }, null, 2), 'application/json');
    toast('Respaldo descargado');
  }

  function csvCell(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }

  function exportCSV() {
    const head = ['fecha', 'dia', 'semana', 'entrenamiento', 'completado', 'rpe', 'peso_corporal_kg', 'cargas_kg', 'opcional', 'anotaciones'];
    const rows = D.allDays().map(d => {
      const s = D.getSession(d, S.profile.position);
      const e = entry(d) || {};
      const loads = Object.keys(e.loads || {}).map(k => k + ': ' + e.loads[k] + ' kg').join(' | ');
      return [d, D.DAY_NAMES[s.dow], s.week || '', s.title, e.done ? 'SI' : 'NO', e.rpe || '',
        e.bodyWeight || '', loads,
        (e.optional || []).map(i => s.optional[i]).filter(Boolean).join(' | '), e.notes || ''].map(csvCell).join(';');
    });
    download('pretempo-2026-registro.csv', '\uFEFF' + head.map(csvCell).join(';') + '\r\n' + rows.join('\r\n'), 'text/csv;charset=utf-8');
    toast('Registro CSV descargado');
  }

  /* -------------------------------- Eventos --------------------------------- */

  function toggleDone(date) {
    const e = ensureEntry(date);
    e.done = !e.done;
    e.at = e.done ? new Date().toISOString() : null;
    save();
    if (modalDate === date) renderModal();
    renderView();
    toast(e.done ? 'Día marcado como completado' : 'Día desmarcado');
  }

  function setHint(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-view]');
    if (nav) { setView(nav.dataset.view); return; }

    const el = e.target.closest('[data-action]');
    if (!el) {
      if (e.target.id === 'dayModal') closeModal();
      return;
    }
    const a = el.dataset.action;

    if (a === 'open-day') { openDay(el.dataset.date || todayStr()); }
    else if (a === 'close-modal') { closeModal(); }
    else if (a === 'toggle-done') { toggleDone(el.dataset.date || modalDate || todayStr()); }
    else if (a === 'quick-complete') {
      const d = el.dataset.date;
      const ent = ensureEntry(d);
      ent.done = true;
      ent.at = new Date().toISOString();
      save();
      if (modalDate === d) renderModal();
      renderView();
      toast(shortDate(d) + ' marcado como completado');
    }
    else if (a === 'goto-calendario') { setView('calendario'); }
    else if (a === 'cal-prev') {
      const [y, m] = calMonth.split('-').map(Number);
      const dt = new Date(Date.UTC(y, m - 2, 1));
      calMonth = dt.toISOString().slice(0, 7); renderCalendario();
    }
    else if (a === 'cal-next') {
      const [y, m] = calMonth.split('-').map(Number);
      const dt = new Date(Date.UTC(y, m, 1));
      calMonth = dt.toISOString().slice(0, 7); renderCalendario();
    }
    else if (a === 'cal-today') {
      const t = todayStr();
      calMonth = (D.inPlan(t) ? t : D.START).slice(0, 7);
      renderCalendario();
    }
    else if (a === 'acc-toggle') {
      if (openAcc.has(el.dataset.id)) openAcc.delete(el.dataset.id); else openAcc.add(el.dataset.id);
      renderPlan();
    }
    else if (a === 'set-rpe') {
      const n = Number(el.dataset.value);
      const ent = ensureEntry(modalDate);
      ent.rpe = ent.rpe === n ? null : n;
      save(); renderModal();
    }
    else if (a === 'toggle-optional') {
      const ent = ensureEntry(modalDate);
      const idx = Number(el.dataset.index);
      ent.optional = ent.optional || [];
      const p = ent.optional.indexOf(idx);
      if (p >= 0) ent.optional.splice(p, 1); else ent.optional.push(idx);
      save(); renderModal();
    }
    else if (a === 'calc-300') { runCalc300(); }
    else if (a === 'calc-generic') { runCalcGeneric(); }
    else if (a === 'set-position') {
      S.profile.position = el.dataset.position;
      save(); renderView();
      toast('Puesto actualizado: ' + (D.POSITIONS.find(p => p.id === S.profile.position) || {}).label);
    }
    else if (a === 'clear-date') {
      S.settings.referenceDate = ''; save(); renderView(); toast('Usando la fecha real');
    }
    else if (a === 'export-json') { exportJSON(); }
    else if (a === 'export-csv') { exportCSV(); }
    else if (a === 'import-json') { document.getElementById('importFile').click(); }
    else if (a === 'reset') {
      if (confirm('¿Borrar TODAS tus marcas, anotaciones, RPE y opcionales? Esta acción no se puede deshacer.')) {
        S = defaultState(); save(); calMonth = null; renderView(); toast('Datos borrados');
      }
    }
  });

  document.addEventListener('input', e => {
    const target = e.target;
    if (target.dataset && target.dataset.calc) {
      calcState[target.dataset.calc] = target.value;
      return;
    }
    if (target.id === 'notesQuick') {
      const t = todayStr();
      ensureEntry(t).notes = target.value;
      save(); setHint('quickSaveHint', 'Guardado ✓');
    }
    if (target.id === 'modalNotes') {
      if (modalDate) {
        ensureEntry(modalDate).notes = target.value;
        save(); setHint('modalSaveHint', 'Guardado ✓');
      }
    }
    if (target.dataset && 'load' in target.dataset && modalDate) {
      const ent = ensureEntry(modalDate);
      ent.loads = ent.loads || {};
      if (target.value.trim() === '') delete ent.loads[target.dataset.load];
      else ent.loads[target.dataset.load] = target.value;
      save(); setHint('modalSaveHint', 'Guardado ✓');
    }
    if (target.id === 'modalBodyWeight' && modalDate) {
      ensureEntry(modalDate).bodyWeight = target.value.trim() === '' ? null : target.value;
      save(); setHint('modalSaveHint', 'Guardado ✓');
    }
    if (target.id === 'quickWeight') {
      ensureEntry(todayStr()).bodyWeight = target.value.trim() === '' ? null : target.value;
      save(); setHint('quickSaveHint', 'Guardado ✓');
    }
    if (target.id === 'settingName') {
      S.profile.name = target.value; save(); renderChrome();
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'settingDate') {
      S.settings.referenceDate = e.target.value;
      save(); calMonth = null; renderView();
      toast(e.target.value ? 'Fecha de referencia actualizada' : 'Usando la fecha real');
    }
    if (e.target.id === 'importFile') {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const p = JSON.parse(reader.result);
          if (!p || typeof p.entries !== 'object' || !p.entries) throw new Error('formato');
          S.entries = { ...S.entries, ...p.entries };
          if (p.profile) S.profile = { ...S.profile, ...p.profile };
          if (p.settings) S.settings = { ...S.settings, ...p.settings };
          save(); renderView(); toast('Respaldo importado correctamente');
        } catch (err) { toast('No se pudo importar: archivo inválido'); }
        e.target.value = '';
      };
      reader.readAsText(f);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('dayModal').hidden) closeModal();
  });

  /* -------------------------------- Inicio ---------------------------------- */

  function refreshOnEntry() {
    const t = todayStr();
    const active = document.activeElement;
    const typing = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
    const changed = t !== renderedDate;
    if (typing && !changed) return;
    renderView();
    if (changed) toast('Nuevo día: ' + longDate(t));
    if (swReg) swReg.update().catch(() => {});
  }

  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshOnEntry(); });
  window.addEventListener('focus', refreshOnEntry);

  document.querySelectorAll('.nav-icon').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  document.querySelector('[data-action="close-modal"]').innerHTML = icon('x');
  renderView();

  // Instalable como app en el celular (solo cuando se sirve por http/https).
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloading) { reloading = true; location.reload(); }
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        swReg = reg;
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (worker) worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) toast('Instalando versión actualizada…');
          });
        });
        reg.update().catch(() => {});
      }).catch(() => {});
    });
  }
})();
