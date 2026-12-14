/* ==========================================================================
   PRETEMPORADA 2026 (9s) v7 — Hindu
   Datos transcritos del PDF. Fuente: "PRETEMPORADA 2026 (9s) v7.pdf"
   No se inventan ni modifican entrenamientos: solo se organizan por fecha.
   ========================================================================== */

const PLAN_DATA = (function () {
  'use strict';

  // El PDF original arranca el 08/12/2025. Las fechas se corrieron 364 días
  // para que la semana tipo coincida con el calendario actual:
  // la pretemporada arranca el lunes 07/12/2026 (hoy, 14/12, es semana 2).
  const START = '2026-12-07';
  const END = '2027-02-05';
  const TOTAL_WEEKS = 9;

  const POSITIONS = [
    { id: '3/4', label: '3/4', detail: '3/4' },
    { id: 'forwards', label: 'Forwards · 2da, 3ra líneas + Hookers', detail: 'Forwards (2da + 3as + Hookers)' },
    { id: 'pilares', label: 'Pilares', detail: 'Forwards (Pilares)' }
  ];

  const TYPE_META = {
    gym: { label: 'Gimnasio', short: 'Gym', color: '#7c8cff', icon: 'dumbbell' },
    fondo: { label: 'Fondo', short: 'Fondo', color: '#3ecf8e', icon: 'route' },
    intervalos: { label: 'Intervalos 300 m', short: '300 m', color: '#ffb454', icon: 'bolt' },
    'velocidad-resistencia': { label: 'Resistencia a la velocidad', short: 'Vel. resist.', color: '#ff7a85', icon: 'activity' },
    cuestas: { label: 'Cuestas', short: 'Cuestas', color: '#c08bff', icon: 'mountain' },
    descanso: { label: 'Descanso', short: 'Descanso', color: '#7e8899', icon: 'moon' },
    libre: { label: 'Sin entrenamiento programado', short: 'Libre', color: '#5a6475', icon: 'circle' }
  };

  const WEEK_LABELS = {
    1: '07/12 – 11/12', 2: '14/12 – 18/12', 3: '21/12 – 25/12',
    4: '28/12 – 01/01', 5: '04/01 – 08/01', 6: '11/01 – 15/01',
    7: '18/01 – 22/01', 8: '25/01 – 29/01', 9: '01/02 – 05/02'
  };

  /* ---------- Utilidades de fecha (sin precisiones de zona horaria) ---------- */

  function toUTC(s) {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }
  function strFromUTC(ms) {
    return new Date(ms).toISOString().slice(0, 10);
  }
  function addDays(s, n) { return strFromUTC(toUTC(s) + n * 86400000); }
  function diffDays(a, b) { return Math.round((toUTC(b) - toUTC(a)) / 86400000); }
  function weekOf(s) { return Math.floor(diffDays(START, s) / 7) + 1; }
  function inPlan(s) { return s >= START && s <= END; }
  function dowOf(s) { return new Date(toUTC(s)).getUTCDay(); } // 0 = domingo
  function shortDate(s) { const [y, m, d] = s.split('-'); return d + '/' + m + '/' + y; }

  const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const DAY_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  function allDays() {
    const out = [];
    for (let i = 0; i <= diffDays(START, END); i++) out.push(addDays(START, i));
    return out;
  }

  /* ---------- Tablas del PDF ---------- */

  // Fondo (pág. 2). En la semana tipo se usa hasta la semana 5; la semana 6
  // delPDF se muestra en la referencia, pero el jueves pasa a ser de cuestas.
  const FONDO = {
    1: { km: { '3/4': 8, forwards: 8, pilares: 6 }, pace: { '3/4': "4'45''", forwards: "5'15''", pilares: "5'15''" } },
    2: { km: { '3/4': 6, forwards: 6, pilares: 5 }, pace: { '3/4': "4'30''", forwards: "5'00''", pilares: "5'" } },
    3: { km: { '3/4': 5, forwards: 5, pilares: 4 }, pace: { '3/4': "4'15''", forwards: "4'45''", pilares: "4'45''" } }
  };
  function fondoGroup(week) { return week <= 3 ? 1 : (week <= 6 ? 2 : 3); }

  // Interval Training, 300 m (pág. 3)
  const INTERVALOS = [
    { from: 1, to: 2, intensity: 65, recovery: "1'15''", reps: { '3/4': 10, forwards: 10, pilares: 8 } },
    { from: 3, to: 4, intensity: 70, recovery: "1'30''", reps: { '3/4': 8, forwards: 8, pilares: 8 } },
    { from: 5, to: 6, intensity: 75, recovery: "1'45''", reps: { '3/4': 7, forwards: 7, pilares: 7 }, intensityByPos: { pilares: 80 } },
    { from: 7, to: 8, intensity: 80, recovery: "2'00''", reps: { '3/4': 6, forwards: 6, pilares: 6 } },
    { from: 9, to: 9, intensity: 85, recovery: "2'30''", reps: { '3/4': 5, forwards: 5, pilares: 5 } }
  ];

  // Resistencia a la velocidad (pág. 7). Columna 1 = 3/4 + 2das/3ras + Hookers;
  // columna 2 = Pilares. Cada fila es una serie del trabajo.
  const VEL_RES = [
    {
      from: 1, to: 3, intensity: 75,
      series: {
        '3/4': [{ d: '1 x 600', rec: "8'" }, { d: '2 x 500', rec: "7'" }, { d: '3 x 400', rec: "6'" }],
        forwards: [{ d: '1 x 600', rec: "8'" }, { d: '2 x 500', rec: "7'" }, { d: '3 x 400', rec: "6'" }],
        pilares: [{ d: '1 x 600', rec: "8'" }, { d: '1 x 500', rec: "7'" }, { d: '3 x 400', rec: "6'" }]
      }
    },
    {
      from: 4, to: 6, intensity: 80,
      series: {
        '3/4': [{ d: '1 x 500', rec: "8'" }, { d: '2 x 400', rec: "7'" }, { d: '3 x 300', rec: "6'" }],
        forwards: [{ d: '1 x 500', rec: "8'" }, { d: '2 x 400', rec: "7'" }, { d: '3 x 300', rec: "6'" }],
        pilares: [{ d: '1 x 500', rec: "8'" }, { d: '3 x 400', rec: "7'" }]
      }
    },
    {
      from: 7, to: 9, intensity: 85,
      series: {
        '3/4': [{ d: '2 x 500', rec: "7'" }, { d: '3 x 400', rec: "6'" }],
        forwards: [{ d: '2 x 500', rec: "7'" }, { d: '3 x 400', rec: "6'" }],
        pilares: [{ d: '1 x 400', rec: "7'" }, { d: '1 x 500', rec: "6'" }]
      }
    }
  ];

  // Progresión de repeticiones: Sentadilla / Pecho / Remo (pág. 9)
  const GYM_REPS = {
    1: { lun: '5×10', mie: '6×10', vie: '5×10' },
    2: { lun: '5×8', mie: '6×8', vie: '5×8' },
    3: { lun: '8–8–6–6–6–6', mie: '8–8–6–6–6–6', vie: '8–8–6–6–6–6' },
    4: { lun: '5×6', mie: '6×6', vie: '5×6' },
    5: { lun: '5×5', mie: '6×5', vie: '5×5' },
    6: { lun: '6–5–5–5–5', mie: '6–5–5–5–5', vie: '6–5–5–5–5' },
    7: { lun: '6–5–4–3–3–3', mie: '6–5–4–3–3–3', vie: '6–5–4–3–3–3' },
    8: { lun: '6–5–4–3–2–2', mie: '6–5–4–3–2–2', vie: '6–5–4–3–2–2' },
    9: { lun: '6–5–4–3–2–1', mie: '6–5–4–3–2–1', vie: '6–5–4–3–2–1' }
  };

  const GYM_BASE = [
    { name: 'Hiperextensiones', value: '10–8–8' },
    { name: 'Arranque o Cargada', value: '6–5–4–4–4' },
    { name: 'Tirones', value: '3–3–3' }
  ];

  // Los seis ejercicios de gimnasia para los que se pueden registrar cargas.
  const GYM_EXERCISES = GYM_BASE.map(x => x.name).concat(['Sentadillas', 'Fuerza Pecho Banco', 'Remo']);

  const GYM_DAY_NAME = { 1: 'lun', 3: 'mie', 5: 'vie' };

  // Trabajo opcional post-entrenamiento (pág. 10)
  const OPCIONAL = {
    1: ['Vuelo 3×10–8–6', 'Bíceps 3×12', 'Tríceps 10–8–6–4', 'Abd 300'],
    2: ['Fuerza banco 45° 10–8–6–6', 'Trapecios 3×10–8–6–4', 'Hombros barra 4×8', 'Bíceps 4×8'],
    3: ['Fuerza con mancuerna 4×8', 'Bíceps 3×10', 'Abd 300'],
    4: ['Fuerza banco con impulso 10–8–6–6', 'Tríceps 3×12', 'Abd 300'],
    5: ['Vuelos 3×10–8–6', 'Bíceps 3×12', 'Abd 300']
  };

  // Semana tipo (págs. 11 y 12)
  const SCHEDULE_EARLY = { 1: 'gym', 2: 'velocidad-resistencia', 3: 'gym', 4: 'fondo', 5: 'gym', 6: 'intervalos', 0: 'descanso' };
  const SCHEDULE_LATE = { 1: 'gym', 2: 'velocidad-resistencia', 3: 'gym', 4: 'cuestas', 5: 'gym', 6: 'intervalos', 0: 'descanso' };

  function typeForDate(s) {
    if (!inPlan(s)) return 'libre';
    const week = weekOf(s);
    const schedule = week <= 5 ? SCHEDULE_EARLY : SCHEDULE_LATE;
    return schedule[dowOf(s)];
  }

  function intervaloFor(week, pos) {
    const row = INTERVALOS.find(r => week >= r.from && week <= r.to) || INTERVALOS[INTERVALOS.length - 1];
    return {
      reps: row.reps[pos],
      intensity: (row.intensityByPos && row.intensityByPos[pos]) || row.intensity,
      recovery: row.recovery
    };
  }

  function velResFor(week, pos) {
    return VEL_RES.find(r => week >= r.from && week <= r.to) || VEL_RES[VEL_RES.length - 1];
  }

  function fondoFor(week, pos) {
    const g = FONDO[fondoGroup(week)];
    return { km: g.km[pos], pace: g.pace[pos] };
  }

  function formatPaceToSeconds(pace) {
    const m = String(pace).match(/(\d+)['’](?:(\d+)['’]?)?/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2] || 0);
  }

  /* ---------- Sesión por fecha ---------- */

  function getSession(dateStr, position) {
    const pos = POSITIONS.some(p => p.id === position) ? position : '3/4';
    const type = typeForDate(dateStr);
    const week = inPlan(dateStr) ? weekOf(dateStr) : null;
    const dow = dowOf(dateStr);
    const meta = TYPE_META[type];

    const session = {
      date: dateStr,
      week: week,
      weekLabel: week ? WEEK_LABELS[week] : '',
      dow: dow,
      dayName: DAY_NAMES[dow],
      type: type,
      title: meta.label,
      short: meta.short,
      color: meta.color,
      icon: meta.icon,
      items: [],
      notes: [],
      optional: (dow >= 1 && dow <= 5 && inPlan(dateStr)) ? OPCIONAL[dow] : [],
      calc: null
    };

    if (type === 'gym') {
      session.title = 'Gimnasio · ' + DAY_NAMES[dow];
      const scheme = week ? GYM_REPS[week][GYM_DAY_NAME[dow]] : '';
      session.items = GYM_BASE.map(x => ({ name: x.name, value: x.value }));
      session.items.push(
        { name: 'Sentadillas', value: scheme },
        { name: 'Fuerza Pecho Banco', value: scheme },
        { name: 'Remo', value: scheme }
      );
      session.notes = ['Estructura fija de lunes a viernes, semanas 1 a 9. Lo que cambia es la cantidad de repeticiones por semana.'];
    } else if (type === 'fondo') {
      const f = fondoFor(week, pos);
      const sec = formatPaceToSeconds(f.pace);
      session.items = [
        { name: 'Distancia', value: f.km + ' km' },
        { name: 'Ritmo estimado', value: f.pace + ' / km' },
        { name: 'Tiempo total aprox.', value: sec ? '~' + formatDuration(sec * f.km) : '' }
      ];
      session.notes = ['Carrera continua para construir base física. El tiempo total es una estimación a partir del ritmo del plan.'];
    } else if (type === 'intervalos') {
      const i = intervaloFor(week, pos);
      session.items = [
        { name: 'Distancia', value: '300 m' },
        { name: 'Repeticiones', value: String(i.reps) },
        { name: 'Intensidad', value: i.intensity + '%' },
        { name: 'Recuperación', value: i.recovery }
      ];
      session.notes = ['Trabajo por repeticiones para aprender a correr a distintas intensidades. Usá la calculadora de intensidad del plan para obtener tu tiempo objetivo.'];
      session.calc = { kind: '300', intensity: i.intensity };
    } else if (type === 'velocidad-resistencia') {
      const v = velResFor(week, pos);
      session.items = [{ name: 'Intensidad', value: v.intensity + '%' }];
      v.series[pos].forEach((s, idx) => session.items.push({ name: 'Serie ' + (idx + 1), value: s.d, extra: 'Recuperación ' + s.rec }));
      session.notes = ['Hacer una repetición a máxima velocidad para obtener tu 100% y calcular el tiempo objetivo (tiempo en segundos ÷ intensidad).'];
      session.calc = { kind: 'generic', intensity: v.intensity };
    } else if (type === 'cuestas') {
      session.items = [
        { name: 'Distancia', value: '30 m (toda la cuesta)' },
        { name: 'Intensidad', value: '90%' },
        { name: 'Repeticiones', value: '10' },
        { name: 'Recuperación entre reps', value: 'Misma distancia, trote cuesta abajo' },
        { name: 'Recuperación entre series', value: '3’–5’' }
      ];
      session.notes = ['Se usa la nueva Cuesta — Espacio Zamora. Técnica: buena elevación de rodilla, impulso y acción de brazos.'];
    } else if (type === 'descanso') {
      session.notes = ['Día de descanso. Recuperación.'];
    } else {
      session.notes = ['Fuera del período del plan (' + shortDate(START) + ' – ' + shortDate(END) + '). Podés registrar igual una anotación o un entrenamiento libre.'];
    }
    return session;
  }

  function formatDuration(totalSeconds) {
    const s = Math.round(totalSeconds);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return m + "'" + String(rem).padStart(2, '0') + "''";
  }

  /* ---------- Referencia completa del PDF para la vista Plan ---------- */

  const REFERENCE = [
    {
      id: 'fondo',
      title: '1 · Resistencia aeróbica — Fondo',
      intro: 'Carrera continua para construir base física.',
      columns: ['Semanas / fechas', '3/4', 'Forwards (2da, 3ra + Hookers)', 'Pilares'],
      rows: [
        ['1-2-3 · 07/12 al 25/12', '8 km · 4’45’’', '8 km · 5’15’’', '6 km · 5’15’’'],
        ['4-5-6 · 28/12 al 15/01', '6 km · 4’30’’', '6 km · 5’00’’', '5 km · 5’'],
        ['7-8-9 · 18/01 al 05/02', '5 km · 4’15’’', '5 km · 4’45’’', '4 km · 4’45’’']
      ],
      notes: ['En la semana tipo el fondo se hace los jueves hasta la semana 5; desde la semana 6 el jueves pasa a ser de cuestas.']
    },
    {
      id: 'intervalos',
      title: '2 · Interval Training — 300 m',
      intro: 'Trabajo por repeticiones para aprender a correr a distintas intensidades.',
      columns: ['Semanas / fechas', '3/4 + 2das/3ras + Hookers', 'Pilares', 'Recuperación'],
      rows: [
        ['1-2 · 07/12 al 18/12', '10 reps · 65%', '8 reps · 65%', '1’15’’'],
        ['3-4 · 21/12 al 01/01', '8 reps · 70%', '8 reps · 70%', '1’30’’'],
        ['5-6 · 04/01 al 15/01', '7 reps · 75%', '7 reps · 80%', '1’45’’'],
        ['7-8 · 18/01 al 29/01', '6 reps · 80%', '6 reps · 80%', '2’00’’'],
        ['9 · 01/02 al 05/02', '5 reps · 85%', '5 reps · 85%', '2’30’’']
      ],
      notes: ['Cómo calcular el % de intensidad: correr 1 repetición a máxima velocidad (tu 100%), pasar todo a segundos y dividir por el porcentaje (ej.: 60 ÷ 0,65 = 92,3 s → 1’32’’).']
    },
    {
      id: 'fartlek',
      title: '3 · Fartlek (juego de carreras)',
      intro: 'Carrera lenta intercalada con carreras intensas. Trabajo continuo para toda la pretemporada (semanas 1–9), igual para todos los puestos.',
      columns: ['Punto', 'Detalle'],
      rows: [
        ['Cambios de ritmo', 'Lento ↔ intenso'],
        ['Distancias', 'Variables según cada hoyo: 100 / 200 / 300 m'],
        ['Duración', '30’ a 40’ de trabajo continuo'],
        ['Recuperación', 'Suave entre tramos'],
        ['Forma de correrlo (Golf)', '1 hoyo fuerte → 1 hoyo de trote, sucesivamente hasta el hoyo 18'],
        ['Alternativa 2', 'Bosque de Palermo, 30’ a 40’']
      ],
      notes: ['Objetivo: mejorar capacidad aeróbica, control del ritmo y eficiencia corriendo.', 'Qué NO es: todo rápido, un pique eterno ni un trote continuo.', 'El PDF no le asigna un día concreto dentro de la semana tipo.']
    },
    {
      id: 'cuestas',
      title: '4 · Cuestas',
      intro: 'Se usa la nueva cuesta — Espacio Zamora. A partir de la semana 6 hasta la semana 9.',
      columns: ['Semanas / fechas', 'Distancia', 'Intensidad', 'Repeticiones', 'Recuperación', 'Entre series'],
      rows: [['6-7-8-9 · 11/01 al 05/02', '30 m (toda la cuesta)', '90%', '10', 'Misma distancia, trote cuesta abajo', '3’–5’']],
      notes: ['Técnica: buena elevación de rodilla, impulso y acción de brazos.']
    },
    {
      id: 'velocidad',
      title: '5 · Velocidad (sub maximal 90–95%)',
      intro: 'Comienza en la semana 7 hasta la semana 9 (18/01/2027 al 05/02/2027).',
      columns: ['Trabajo', 'Detalle'],
      rows: [
        ['Series', '2 series × 5 repeticiones × 60 m'],
        ['Micropausa', '90’’ entre repeticiones'],
        ['Macropausa', '10’ entre series'],
        ['Salida', 'Siempre lanzada (5 a 10 m previos trotando)']
      ],
      notes: ['El PDF no le asigna un día concreto dentro de la semana tipo.']
    },
    {
      id: 'vel-res',
      title: '5.1 · Resistencia a la velocidad',
      intro: 'Trabajo de martes. Intensidad creciente por bloque de semanas.',
      columns: ['Semanas / fechas', '3/4 + 2das/3ras + Hookers', 'Pilares', 'Recuperación', 'Intensidad'],
      rows: [
        ['1-2-3 · 07/12/26 al 25/12/26', '1×600 (8’) · 2×500 (7’) · 3×400 (6’)', '1×600 (8’) · 1×500 (7’) · 3×400 (6’)', '8’ / 7’ / 6’', '75%'],
        ['4-5-6 · 28/12/26 al 15/01/27', '1×500 (8’) · 2×400 (7’) · 3×300 (6’)', '1×500 (8’) · 3×400 (7’)', '8’ / 7’ / 6’', '80%'],
        ['7-8-9 · 18/01/27 al 05/02/27', '2×500 (7’) · 3×400 (6’)', '1×400 (7’) · 1×500 (6’)', '7’ / 6’', '85%']
      ],
      notes: ['Cómo calcular el tiempo estimado: hacer 1 repetición a máxima velocidad, pasar a segundos y dividir por el porcentaje. Ej.: 600 m en 2’00’’ (120 s) al 75% → 160 s = 2’40’’.', 'La salida es siempre lanzada en cualquiera de las dos etapas.']
    },
    {
      id: 'pesas',
      title: '6 · Entrenamiento con pesas',
      intro: 'Lunes – Miércoles – Viernes. Estructura fija de la semana, siempre igual (semanas 1 a 9). Lo que cambia es la cantidad de repeticiones por semana.',
      columns: ['Ejercicio', 'Series / repeticiones'],
      rows: [
        ['Hiperextensiones', '10–8–8'],
        ['Arranque o Cargada', '6–5–4–4–4'],
        ['Tirones', '3–3–3'],
        ['Sentadilla / Fuerza Pecho Banco / Remo', 'Según progresión semanal (ver abajo)']
      ],
      notes: []
    },
    {
      id: 'progresion',
      title: '6.1 · Progresión de repeticiones (Sentadilla / Pecho / Remo)',
      intro: 'Semanas 1 a 9.',
      columns: ['Semana / fechas', 'Lunes', 'Miércoles', 'Viernes'],
      rows: [
        ['1 · 07/12 al 11/12', '5×10', '6×10', '5×10'],
        ['2 · 14 al 18/12', '5×8', '6×8', '5×8'],
        ['3 · 21 al 25/12', '8–8–6–6–6–6', '8–8–6–6–6–6', '8–8–6–6–6–6'],
        ['4 · 28/12 al 01/01', '5×6', '6×6', '5×6'],
        ['5 · 04/01 al 08/01', '5×5', '6×5', '5×5'],
        ['6 · 11/01 al 15/01', '6–5–5–5–5', '6–5–5–5–5', '6–5–5–5–5'],
        ['7 · 18/01 al 22/01', '6–5–4–3–3–3', '6–5–4–3–3–3', '6–5–4–3–3–3'],
        ['8 · 25/01 al 29/01', '6–5–4–3–2–2', '6–5–4–3–2–2', '6–5–4–3–2–2'],
        ['9 · 01/02 al 05/02', '6–5–4–3–2–1', '6–5–4–3–2–1', '6–5–4–3–2–1']
      ],
      notes: []
    },
    {
      id: 'opcional',
      title: '7 · Trabajo opcional (post entrenamiento)',
      intro: 'Trabajo opcional según el día.',
      columns: ['Día', 'Ejercicios'],
      rows: [
        ['Lunes', 'Vuelo 3×10–8–6 · Bíceps 3×12 · Tríceps 10–8–6–4 · Abd 300'],
        ['Martes', 'Fuerza banco 45° 10–8–6–6 · Trapecios 3×10–8–6–4 · Hombros barra 4×8 · Bíceps 4×8'],
        ['Miércoles', 'Fuerza con mancuerna 4×8 · Bíceps 3×10 · Abd 300'],
        ['Jueves', 'Fuerza banco con impulso 10–8–6–6 · Tríceps 3×12 · Abd 300'],
        ['Viernes', 'Vuelos 3×10–8–6 · Bíceps 3×12 · Abd 300']
      ],
      notes: []
    },
    {
      id: 'semana',
      title: '8 · Nuestra semana',
      intro: 'Si sabés qué día es, sabés qué toca entrenar.',
      columns: ['Día', 'Semanas 1-2-3-4-5 · 07/12/2026 al 08/01/2027', 'Semanas 6-7-8-9 · 11/01/2027 al 05/02/2027'],
      rows: [
        ['Lunes', 'Gimnasio', 'Gimnasio'],
        ['Martes', 'Resistencia a la Velocidad', 'Resistencia a la Velocidad'],
        ['Miércoles', 'Gimnasio', 'Gimnasio'],
        ['Jueves', 'Fondo', 'Cuestas'],
        ['Viernes', 'Gimnasio', 'Gimnasio'],
        ['Sábado', 'Intervalos (300 mts – x10 reps al 65%)', 'Intervalos (300 mts)'],
        ['Domingo', 'Descanso', 'Descanso']
      ],
      notes: ['Las repeticiones y el % de los intervalos del sábado se actualizan semana a semana según la tabla del punto 2.']
    }
  ];

  return {
    START, END, TOTAL_WEEKS, POSITIONS, TYPE_META, WEEK_LABELS,
    DAY_NAMES, DAY_SHORT, FONDO, INTERVALOS, VEL_RES, GYM_REPS, GYM_BASE, GYM_EXERCISES,
    OPCIONAL, REFERENCE,
    addDays, diffDays, weekOf, inPlan, dowOf, allDays, getSession,
    intervaloFor, velResFor, fondoFor, formatDuration, formatPaceToSeconds
  };
})();
