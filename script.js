// ==================== BIOMECHANICAL SVG ILLUSTRATIONS ====================
    function getExerciseSVG(type, large = false) {
      const cls = large ? 'w-44 h-36' : 'w-20 h-16';
      const y = '#FAB900', c = '#3D3D3D', g = '#9CA3AF', bg = '#F3F4F6';
      const wrap = (inner) => `<svg viewBox="0 0 120 96" class="${cls}" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

      const icons = {
        hip_thrust: wrap(`
          <rect x="8" y="48" width="22" height="36" rx="4" fill="#E5E7EB" stroke="${g}" stroke-width="2"/>
          <line x1="20" y1="84" x2="108" y2="84" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round"/>
          <circle cx="24" cy="36" r="7" fill="${c}"/>
          <path d="M29 44 L60 44 L78 82" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="56" cy="44" r="9" fill="${y}"/>
          <path d="M60 44 L78 56 L78 81" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="47" y="25" width="18" height="4" rx="2" fill="#4B5563" transform="rotate(90 56 27)"/>
          <circle cx="56" cy="36" r="10" fill="none" stroke="${c}" stroke-width="3.5"/>
          <circle cx="56" cy="36" r="3" fill="${y}"/>
          <path d="M56 24 L56 14 M51 19 L56 13 L61 19" stroke="${y}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        `),
        leg_press: wrap(`
          <path d="M20 82 L106 82" stroke="#D1D5DB" stroke-width="2"/>
          <path d="M18 46 L42 74 L68 74" stroke="${g}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="58" y1="74" x2="104" y2="22" stroke="${g}" stroke-width="4"/>
          <rect x="78" y="18" width="6" height="32" rx="2" transform="rotate(-38 81 34)" fill="${c}"/>
          <circle cx="28" cy="36" r="7" fill="${c}"/>
          <path d="M30 44 L44 62 L62 46 L82 32" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="55" cy="54" r="8" fill="${y}"/>
          <path d="M72 34 L84 25 M78 24 L85 24 L84 31" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        leg_ext: wrap(`
          <path d="M24 38 L24 72 L62 72" stroke="${g}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="34" cy="24" r="7" fill="${c}"/>
          <path d="M34 32 L34 62 L64 62" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M64 62 L92 50" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/>
          <rect x="44" y="55" width="22" height="10" rx="5" fill="${y}"/>
          <circle cx="88" cy="54" r="5" fill="#4B5563"/>
          <path d="M78 68 Q92 64 96 42" stroke="${y}" stroke-width="2.5" stroke-dasharray="3 3" stroke-linecap="round"/>
          <path d="M91 45 L96 40 L100 46" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        lunge: wrap(`
          <line x1="12" y1="84" x2="108" y2="84" stroke="#D1D5DB" stroke-width="2"/>
          <rect x="14" y="64" width="20" height="20" rx="3" fill="#E5E7EB" stroke="${g}" stroke-width="2"/>
          <circle cx="62" cy="18" r="7" fill="${c}"/>
          <path d="M62 26 L58 50 L80 54 L80 82" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M58 50 L40 64 L26 64" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="60" cy="48" r="8" fill="${y}"/>
          <line x1="62" y1="30" x2="62" y2="56" stroke="${g}" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="57" y="54" width="10" height="6" rx="2" fill="${c}"/>
        `),
        abduction: wrap(`
          <circle cx="60" cy="20" r="8" fill="${c}"/>
          <path d="M44 36 L76 36 L68 58 L52 58 Z" fill="${c}"/>
          <path d="M52 56 L30 78" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
          <path d="M68 56 L90 78" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
          <ellipse cx="44" cy="60" rx="8" ry="6" fill="${y}"/>
          <ellipse cx="76" cy="60" rx="8" ry="6" fill="${y}"/>
          <path d="M24 62 L14 62 M19 57 L13 62 L19 67" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M96 62 L106 62 M101 57 L107 62 L101 67" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        calf: wrap(`
          <rect x="34" y="72" width="52" height="12" rx="2" fill="#E5E7EB" stroke="${g}" stroke-width="2"/>
          <circle cx="60" cy="18" r="7" fill="${c}"/>
          <path d="M60 26 L60 50" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
          <path d="M56 50 L56 71" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M64 50 L64 71" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>
          <ellipse cx="56" cy="62" rx="4.5" ry="6.5" fill="${y}"/>
          <ellipse cx="64" cy="62" rx="4.5" ry="6.5" fill="${y}"/>
          <path d="M84 56 L84 40 M79 45 L84 39 L89 45" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        lat_pulldown: wrap(`
          <line x1="20" y1="12" x2="100" y2="12" stroke="${g}" stroke-width="3"/>
          <line x1="60" y1="12" x2="60" y2="26" stroke="${g}" stroke-width="2" stroke-dasharray="2 2"/>
          <path d="M32 26 L88 26" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="60" cy="36" r="7" fill="${c}"/>
          <path d="M46 46 L74 46 L68 78 L52 78 Z" fill="${c}"/>
          <path d="M46 46 L34 26 M74 46 L86 26" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M47 48 L55 68 L50 68 Z" fill="${y}"/>
          <path d="M73 48 L65 68 L70 68 Z" fill="${y}"/>
          <path d="M22 30 L22 46 M18 41 L22 47 L26 41" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M98 30 L98 46 M94 41 L98 47 L102 41" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        seated_row: wrap(`
          <line x1="16" y1="80" x2="104" y2="80" stroke="#D1D5DB" stroke-width="2"/>
          <line x1="94" y1="20" x2="94" y2="80" stroke="${g}" stroke-width="4"/>
          <line x1="94" y1="48" x2="54" y2="48" stroke="${g}" stroke-width="2.5"/>
          <circle cx="38" cy="28" r="7" fill="${c}"/>
          <path d="M38 36 L38 66 L76 66" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M38 44 L54 48" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
          <ellipse cx="38" cy="48" rx="6" ry="10" fill="${y}"/>
          <path d="M62 36 L44 36 M49 32 L43 36 L49 40" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        incline_press: wrap(`
          <path d="M18 76 L58 76 L88 46" stroke="${g}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="62" cy="34" r="7" fill="${c}"/>
          <path d="M58 42 L42 62 L24 78" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="52" cy="48" rx="7" ry="6" fill="${y}"/>
          <path d="M54 44 L44 20" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <rect x="34" y="16" width="18" height="6" rx="2" fill="#4B5563"/>
          <path d="M32 34 L28 20 M24 25 L28 19 L33 24" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        lateral_raise: wrap(`
          <circle cx="60" cy="20" r="7" fill="${c}"/>
          <path d="M48 34 L72 34 L67 74 L53 74 Z" fill="${c}"/>
          <path d="M48 35 L20 38" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M72 35 L100 38" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <rect x="13" y="34" width="10" height="8" rx="2" fill="#4B5563"/>
          <rect x="97" y="34" width="10" height="8" rx="2" fill="#4B5563"/>
          <circle cx="46" cy="36" r="6" fill="${y}"/>
          <circle cx="74" cy="36" r="6" fill="${y}"/>
          <path d="M22 52 Q16 44 20 32" stroke="${y}" stroke-width="2.2" stroke-dasharray="3 2"/>
          <path d="M98 52 Q104 44 100 32" stroke="${y}" stroke-width="2.2" stroke-dasharray="3 2"/>
        `),
        face_pull: wrap(`
          <line x1="98" y1="16" x2="98" y2="82" stroke="${g}" stroke-width="4"/>
          <line x1="98" y1="30" x2="54" y2="30" stroke="${g}" stroke-width="2.5"/>
          <circle cx="42" cy="24" r="7" fill="${c}"/>
          <path d="M42 32 L42 62 L32 82" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M42 62 L52 82" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
          <path d="M42 36 L58 30" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="44" cy="34" r="6.5" fill="${y}"/>
          <path d="M62 20 L46 20 M51 16 L45 20 L51 24" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        bicep_curl: wrap(`
          <circle cx="52" cy="20" r="7" fill="${c}"/>
          <path d="M52 28 L52 78" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
          <path d="M52 38 L56 54 L76 38" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="72" y="30" width="12" height="7" rx="2" fill="#4B5563" transform="rotate(-30 78 33)"/>
          <ellipse cx="64" cy="44" rx="5.5" ry="7" fill="${y}"/>
          <path d="M84 52 Q86 42 78 32" stroke="${y}" stroke-width="2.2" stroke-dasharray="3 2"/>
        `),
        rdl: wrap(`
          <line x1="12" y1="84" x2="108" y2="84" stroke="#D1D5DB" stroke-width="2"/>
          <circle cx="80" cy="28" r="7" fill="${c}"/>
          <path d="M74 34 L42 46 L48 82" stroke="${c}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M70 36 L68 68" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="68" cy="70" r="8" fill="${bg}" stroke="${c}" stroke-width="3.5"/>
          <circle cx="68" cy="70" r="2.5" fill="${y}"/>
          <ellipse cx="44" cy="54" rx="7" ry="11" fill="${y}"/>
          <path d="M36 42 L26 42 M31 38 L25 42 L31 46" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        leg_curl: wrap(`
          <rect x="20" y="54" width="76" height="8" rx="3" fill="#E5E7EB" stroke="${g}" stroke-width="2"/>
          <circle cx="82" cy="42" r="7" fill="${c}"/>
          <path d="M76 48 L48 48 L28 24" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="42" cy="46" rx="10" ry="5.5" fill="${y}"/>
          <circle cx="28" cy="28" r="5" fill="#4B5563"/>
          <path d="M18 46 Q18 28 32 20" stroke="${y}" stroke-width="2.2" stroke-dasharray="3 2"/>
        `),
        glute_kick: wrap(`
          <line x1="94" y1="16" x2="94" y2="82" stroke="${g}" stroke-width="4"/>
          <line x1="94" y1="74" x2="30" y2="56" stroke="${g}" stroke-width="2"/>
          <circle cx="68" cy="24" r="7" fill="${c}"/>
          <path d="M64 32 L60 54 L66 82" stroke="${c}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M60 54 L28 48" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/>
          <circle cx="56" cy="50" r="8" fill="${y}"/>
          <path d="M68 38 L86 38" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
          <path d="M22 44 L12 42" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        plank: wrap(`
          <line x1="12" y1="74" x2="108" y2="74" stroke="#D1D5DB" stroke-width="2"/>
          <circle cx="88" cy="46" r="7" fill="${c}"/>
          <path d="M24 68 L80 48 L84 68 L96 68" stroke="${c}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="46" y="48" width="20" height="8" rx="4" transform="rotate(-18 56 52)" fill="${y}"/>
        `),
        barbell_row: wrap(`
          <line x1="12" y1="84" x2="108" y2="84" stroke="#D1D5DB" stroke-width="2"/>
          <circle cx="80" cy="28" r="7" fill="${c}"/>
          <path d="M74 35 L42 48 L48 82" stroke="${c}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M66 38 L66 64" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="66" cy="68" r="8" fill="none" stroke="${c}" stroke-width="3.5"/>
          <ellipse cx="58" cy="42" rx="10" ry="6" transform="rotate(-20 58 42)" fill="${y}"/>
          <path d="M84 54 L84 38 M79 43 L84 37 L89 43" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        overhead_press: wrap(`
          <circle cx="60" cy="34" r="7" fill="${c}"/>
          <path d="M48 48 L72 48 L67 82 L53 82 Z" fill="${c}"/>
          <path d="M48 48 L36 18 M72 48 L84 18" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
          <rect x="28" y="14" width="14" height="6" rx="2" fill="#4B5563"/>
          <rect x="78" y="14" width="14" height="6" rx="2" fill="#4B5563"/>
          <circle cx="46" cy="46" r="6" fill="${y}"/>
          <circle cx="74" cy="46" r="6" fill="${y}"/>
          <path d="M20 34 L20 18 M16 23 L20 17 L24 23" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `),
        pec_deck: wrap(`
          <circle cx="60" cy="22" r="7" fill="${c}"/>
          <path d="M46 38 L74 38 L68 78 L52 78 Z" fill="${c}"/>
          <path d="M46 40 L34 50 L50 56" stroke="${c}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M74 40 L86 50 L70 56" stroke="${c}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <ellipse cx="60" cy="48" rx="12" ry="7" fill="${y}"/>
          <path d="M36 66 L48 66 M43 62 L49 66 L43 70" stroke="${y}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M84 66 L72 66 M77 62 L71 66 L77 70" stroke="${y}" stroke-width="2.2" stroke-linecap="round"/>
        `),
        tricep_push: wrap(`
          <line x1="80" y1="10" x2="80" y2="30" stroke="${g}" stroke-width="2.5"/>
          <circle cx="46" cy="24" r="7" fill="${c}"/>
          <path d="M46 32 L46 78" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
          <path d="M46 38 L58 50 L76 62" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="80" y1="30" x2="76" y2="62" stroke="${g}" stroke-width="2"/>
          <ellipse cx="52" cy="46" rx="5" ry="7" fill="${y}"/>
          <path d="M88 46 L88 64 M84 59 L88 65 L92 59" stroke="${y}" stroke-width="2.5" stroke-linecap="round"/>
        `)
      };
      return icons[type] || icons.hip_thrust;
    }

    // ==================== ROUTINE DATA (Matched to User's 4-Day Split) ====================
    const ROUTINE_DAYS = [
      {
        id: 'lun', short: 'Lun', weekday: 1, isRest: false,
        title: 'Pierna A — Glúteos',
        subtitle: 'Enfoque glúteos y cuádriceps',
        time: '6:00 PM · ~55 min',
        exercises: [
          {
            id: 'lun_1', name: 'Hip Thrust en máquina o barra', muscle: 'Glúteos', icon: 'hip_thrust',
            sets: 4, reps: '8–10', rest: 120, rir: 'RIR 1–2', defaultWeight: 60,
            cue: 'Pausa 1–2 seg arriba apretando glúteos; barbilla ligeramente hacia el pecho.',
            steps: [
              'Apoya las escápulas en el banco o respaldo y coloca la barra/almohadilla sobre la cadera.',
              'Ubica los pies al ancho de hombros, con las rodillas a 90° en la parte alta.',
              'Empuja con los talones y extiende la cadera hasta quedar paralelo al suelo.',
              'Mantén 1–2 segundos arriba apretando glúteos y baja controlado.'
            ],
            mistake: 'Hiperextender la zona lumbar o mirar al techo en vez de mantener el torso compacto.'
          },
          {
            id: 'lun_2', name: 'Prensa de piernas (pies altos)', muscle: 'Glúteos / Cuádriceps', icon: 'leg_press',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 100,
            cue: 'Pies altos y separados en la plataforma para mayor activación de glúteo.',
            steps: [
              'Siéntate con la espalda y el sacro completamente apoyados en el respaldo.',
              'Coloca los pies altos, separados ligeramente más allá del ancho de hombros.',
              'Baja la plataforma controlado sin que se despegue la cadera del asiento.',
              'Empuja fuerte sin bloquear del todo las rodillas arriba.'
            ],
            mistake: 'Despegar la cola del respaldo al bajar demasiado profundo.'
          },
          {
            id: 'lun_3', name: 'Extensión de cuádriceps en máquina', muscle: 'Cuádriceps', icon: 'leg_ext',
            sets: 3, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 35,
            cue: 'Aprieta arriba 1 segundo y baja en 2–3 segundos sin soltar tensión.',
            steps: [
              'Ajusta el respaldo para que la rodilla quede alineada con el eje de la máquina.',
              'Ubica el rodillo justo encima de los tobillos.',
              'Extiende las piernas de forma controlada hasta arriba.',
              'Pausa 1 segundo contrayendo el cuádriceps y regresa despacio.'
            ],
            mistake: 'Usar impulso con la cadera o dejar caer las placas de golpe.'
          },
          {
            id: 'lun_4', name: 'Sentadilla búlgara con mancuernas', muscle: 'Glúteos / Cuádriceps', icon: 'lunge',
            sets: 3, reps: '10 c/u', rest: 90, rir: 'RIR 2', defaultWeight: 12,
            cue: 'Inclina el torso levemente hacia adelante para cargar más el glúteo.',
            steps: [
              'Apoya el empeine del pie trasero en un banco detrás de ti.',
              'Da un paso largo al frente e inclina suavemente el tronco.',
              'Baja la rodilla trasera hacia el suelo controlando la estabilidad.',
              'Sube empujando con el talón de la pierna delantera.'
            ],
            mistake: 'Dejar que la rodilla delantera colapse hacia adentro.'
          },
          {
            id: 'lun_5', name: 'Abducción de cadera en máquina', muscle: 'Glúteo medio', icon: 'abduction',
            sets: 3, reps: '15–20', rest: 60, rir: 'RIR 0–1', defaultWeight: 40,
            cue: 'Controla el cierre y abre explosivo manteniendo el abdomen firme.',
            steps: [
              'Siéntate erguido o ligeramente inclinado hacia adelante.',
              'Empuja las almohadillas hacia afuera usando los laterales de la cadera.',
              'Haz una pausa breve en la apertura máxima.',
              'Regresa en 2 segundos sin chocar las pesas.'
            ],
            mistake: 'Balancear el cuerpo o hacer repeticiones muy cortas y rápidas.'
          },
          {
            id: 'lun_6', name: 'Elevación de talones (pantorrillas)', muscle: 'Pantorrillas', icon: 'calf',
            sets: 3, reps: '15', rest: 45, rir: 'RIR 1', defaultWeight: 40,
            cue: 'Pausa 1 s abajo estirando bien y 1 s arriba en puntas.',
            steps: [
              'Apoya la punta de los pies en el escalón o plataforma.',
              'Baja lentamente los talones por debajo de la línea de los dedos.',
              'Sube con fuerza hasta máxima elevación y sostén 1 segundo.'
            ],
            mistake: 'Rebotar abajo sin completar el rango de movimiento.'
          }
        ]
      },
      {
        id: 'mar', short: 'Mar', weekday: 2, isRest: false,
        title: 'Torso A — Espalda',
        subtitle: 'Amplitud dorsal y hombro lateral',
        time: '6:00 PM · ~50 min',
        exercises: [
          {
            id: 'mar_1', name: 'Jalón al pecho en polea', muscle: 'Dorsales', icon: 'lat_pulldown',
            sets: 4, reps: '8–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 45,
            cue: 'Lleva los codos hacia abajo y hacia los bolsillos; pecho alto.',
            steps: [
              'Sujeta la barra un poco más ancho que tus hombros.',
              'Saca el pecho y baja los hombros lejos de las orejas antes de jalar.',
              'Trae la barra hacia la parte superior del pecho tirando con los codos.',
              'Sube controlado estirando bien los dorsales.'
            ],
            mistake: 'Echarse demasiado hacia atrás convirtiéndolo en un remo.'
          },
          {
            id: 'mar_2', name: 'Remo sentado en polea baja', muscle: 'Espalda media', icon: 'seated_row',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 45,
            cue: 'Aprieta las escápulas atrás 1 segundo al final de cada jalón.',
            steps: [
              'Mantén la columna neutra con las rodillas ligeramente flexionadas.',
              'Jala el agarre hacia el ombligo/abdomen bajo manteniendo los codos pegados.',
              'Junta los omóplatos un segundo y regresa extendiendo los brazos sin encorvarte.'
            ],
            mistake: 'Balancear la espalda baja para mover más peso.'
          },
          {
            id: 'mar_3', name: 'Press inclinado con mancuernas', muscle: 'Pecho superior', icon: 'incline_press',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 18,
            cue: 'Banco a 30°; codos a unos 45° respecto al tronco.',
            steps: [
              'Apoya firmemente los pies y retrae suavemente las escápulas.',
              'Baja las mancuernas a los costados del pecho alto con control.',
              'Empuja hacia arriba siguiendo una línea ligeramente convergente.'
            ],
            mistake: 'Abrir los codos a 90° cargando innecesariamente el hombro.'
          },
          {
            id: 'mar_4', name: 'Elevaciones laterales con mancuernas', muscle: 'Hombro lateral', icon: 'lateral_raise',
            sets: 4, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 8,
            cue: 'Sube ligeramente al frente (plano escapular) sin encoger el trapecio.',
            steps: [
              'Ponte de pie con mancuernas a los lados y codos ligeramente flexionados.',
              'Eleva los brazos hacia los lados hasta la altura de los hombros.',
              'Piensa en empujar las mancuernas hacia las paredes laterales.',
              'Baja en 2 segundos manteniendo la tensión.'
            ],
            mistake: 'Dar impulso con la cadera o levantar los hombros hacia las orejas.'
          },
          {
            id: 'mar_5', name: 'Face Pull en polea', muscle: 'Deltoide posterior', icon: 'face_pull',
            sets: 3, reps: '15', rest: 60, rir: 'RIR 1', defaultWeight: 15,
            cue: 'Tira la cuerda hacia la frente rotando externamente las manos.',
            steps: [
              'Coloca la polea a la altura del rostro y agarra la cuerda con pulgares hacia atrás.',
              'Jala separando los extremos de la cuerda hacia tus orejas.',
              'Pausa 1 segundo apretando la parte posterior del hombro y regresa lento.'
            ],
            mistake: 'Dejar que los codos caigan por debajo de los hombros.'
          },
          {
            id: 'mar_6', name: 'Curl de bíceps con mancuernas', muscle: 'Bíceps', icon: 'bicep_curl',
            sets: 2, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 10,
            cue: 'Codos fijos pegados al costado del torso en todo momento.',
            steps: [
              'Mantén las muñecas firmes y el abdomen activado.',
              'Flexiona los codos girando la palma hacia arriba.',
              'Baja despacio hasta estirar casi por completo el brazo.'
            ],
            mistake: 'Balancear los hombros o adelantar demasiado el codo.'
          }
        ]
      },
      { id: 'mie', short: 'Mié', weekday: 3, isRest: true, title: 'Descanso activo', subtitle: 'Caminata suave + recuperación' },
      {
        id: 'jue', short: 'Jue', weekday: 4, isRest: false,
        title: 'Pierna B — Glúteos/Isquios',
        subtitle: 'Peso muerto rumano + Hip Thrust',
        time: '6:00 PM · ~55 min',
        exercises: [
          {
            id: 'jue_1', name: 'Peso muerto rumano (RDL)', muscle: 'Isquios / Glúteos', icon: 'rdl',
            sets: 4, reps: '8–10', rest: 120, rir: 'RIR 1–2', defaultWeight: 50,
            cue: 'Empuja la cadera hacia atrás manteniendo la barra/mancuernas pegadas a las piernas.',
            steps: [
              'Inicia de pie con la barra pegada a los muslos y el core firme.',
              'Flexiona ligeramente las rodillas y lleva la cadera hacia atrás en línea recta.',
              'Baja hasta sentir máximo estiramiento en los isquios (debajo de las rodillas).',
              'Sube contrayendo fuerte los glúteos para devolver la cadera al frente.'
            ],
            mistake: 'Redondear la espalda baja o alejar el peso del cuerpo.'
          },
          {
            id: 'jue_2', name: 'Hip Thrust (pausa 2 s arriba)', muscle: 'Glúteos', icon: 'hip_thrust',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1', defaultWeight: 55,
            cue: 'Sostén 2 segundos completos arriba apretando glúteos.',
            steps: [
              'Coloca la espalda alta sobre el banco y pies firmes al suelo.',
              'Sube explosivo y quédate 2 segundos bloqueando la cadera arriba.',
              'Controla la bajada sin descansar el peso en el suelo entre reps.'
            ],
            mistake: 'Acortar el rango sin extender completamente la cadera.'
          },
          {
            id: 'jue_3', name: 'Curl femoral acostado o sentado', muscle: 'Isquios', icon: 'leg_curl',
            sets: 3, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 30,
            cue: 'Pega la cadera al banco y flexiona llevando talones hacia glúteos.',
            steps: [
              'Ajusta el rodillo sobre los tobillos/gemelo bajo.',
              'Mantén la cadera firmemente apoyada todo el movimiento.',
              'Contrae fuerte al final y regresa en 2–3 segundos.'
            ],
            mistake: 'Levantar la cadera del banco para ayudar al movimiento.'
          },
          {
            id: 'jue_4', name: 'Patada de glúteo en polea', muscle: 'Glúteo mayor', icon: 'glute_kick',
            sets: 3, reps: '12–15 c/u', rest: 60, rir: 'RIR 1', defaultWeight: 10,
            cue: 'Extiende hacia atrás sin arquear la espalda baja.',
            steps: [
              'Coloca la tobillera en la polea baja y apóyate en la estructura.',
              'Inclina el torso levemente y mantén el core apretado.',
              'Lleva el talón hacia atrás y ligeramente afuera contrayendo el glúteo.'
            ],
            mistake: 'Girar la cadera o compensar con la zona lumbar.'
          },
          {
            id: 'jue_5', name: 'Abducción de cadera en máquina', muscle: 'Glúteo medio', icon: 'abduction',
            sets: 3, reps: '15–20', rest: 60, rir: 'RIR 0–1', defaultWeight: 40,
            cue: 'Mantén tensión continua sin dejar descansar las placas.',
            steps: [
              'Inclínate suavemente hacia adelante agarrándote de las asas.',
              'Abre las piernas con control hasta el máximo rango.',
              'Sostén 1 segundo afuera y cierra despacio.'
            ],
            mistake: 'Rebotar en cada repetición.'
          },
          {
            id: 'jue_6', name: 'Plancha abdominal', muscle: 'Core', icon: 'plank',
            sets: 3, reps: '45 s', rest: 45, rir: 'Estable', defaultWeight: 0,
            cue: 'Cuerpo en línea recta; aprieta abdomen y glúteos.',
            steps: [
              'Apoya antebrazos justo debajo de los hombros.',
              'Alinea cabeza, espalda, cadera y talones.',
              'Respira constante manteniendo el ombligo adentro.'
            ],
            mistake: 'Dejar caer la cadera o subir demasiado el glúteo.'
          }
        ]
      },
      {
        id: 'vie', short: 'Vie', weekday: 5, isRest: false,
        title: 'Torso B — Espalda/Brazos',
        subtitle: 'Densidad dorsal, hombros y tríceps',
        time: '6:00 PM · ~50 min',
        exercises: [
          {
            id: 'vie_1', name: 'Remo con barra o máquina T', muscle: 'Espalda completa', icon: 'barbell_row',
            sets: 4, reps: '8–10', rest: 90, rir: 'RIR 1–2', defaultWeight: 40,
            cue: 'Torso firme a ~45°; lleva la barra hacia la parte baja del pecho/abdomen.',
            steps: [
              'Flexiona rodillas y lleva la cadera atrás manteniendo espalda recta.',
              'Tira con los codos pegados al cuerpo apretando escápulas.',
              'Baja con control sin perder la postura lumbar.'
            ],
            mistake: 'Ponerse casi vertical y convertir el remo en encogimientos.'
          },
          {
            id: 'vie_2', name: 'Jalón agarre neutro cerrado', muscle: 'Dorsales', icon: 'lat_pulldown',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 45,
            cue: 'Enfoque máximo en estirar arriba y llevar codos abajo.',
            steps: [
              'Usa el agarre en V o barra neutra estrecha.',
              'Mantén el pecho elevado y jala hacia el esternón.',
              'Estira completamente los dorsales al subir.'
            ],
            mistake: 'Jalar únicamente con los brazos sin activar la espalda.'
          },
          {
            id: 'vie_3', name: 'Press militar con mancuernas', muscle: 'Hombros', icon: 'overhead_press',
            sets: 3, reps: '10–12', rest: 90, rir: 'RIR 1–2', defaultWeight: 14,
            cue: 'Espalda apoyada en banco a ~80°; empuja firme hacia arriba.',
            steps: [
              'Inicia con las mancuernas a la altura de las orejas.',
              'Empuja hacia arriba evitando chocar las mancuernas arriba.',
              'Baja controlado hasta la posición inicial.'
            ],
            mistake: 'Arquear excesivamente la espalda baja al empujar.'
          },
          {
            id: 'vie_4', name: 'Aperturas en máquina (Pec Deck)', muscle: 'Pecho', icon: 'pec_deck',
            sets: 3, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 35,
            cue: 'Imagina que abrazas un árbol grande; pausa 1 s al frente.',
            steps: [
              'Ajusta el asiento para que las asas queden a nivel del pecho medio.',
              'Junta los brazos frente a ti manteniendo codos levemente doblados.',
              'Regresa despacio sintiendo el estiramiento del pecho.'
            ],
            mistake: 'Ir demasiado rápido y golpear los pesos.'
          },
          {
            id: 'vie_5', name: 'Elevaciones laterales en polea', muscle: 'Hombro lateral', icon: 'lateral_raise',
            sets: 3, reps: '15', rest: 60, rir: 'RIR 0–1', defaultWeight: 5,
            cue: 'Tensión constante desde el inicio hasta la altura del hombro.',
            steps: [
              'Polea abajo a un lado; sujeta el estribo con la mano contraria.',
              'Eleva el brazo lateralmente hasta la línea del hombro.',
              'Controla la bajada manteniendo el hombro activo.'
            ],
            mistake: 'Inclinar el tronco hacia el lado opuesto para ayudarse.'
          },
          {
            id: 'vie_6', name: 'Extensión de tríceps con cuerda', muscle: 'Tríceps', icon: 'tricep_push',
            sets: 3, reps: '12–15', rest: 60, rir: 'RIR 1', defaultWeight: 18,
            cue: 'Abre la cuerda hacia los lados abajo sin mover los codos.',
            steps: [
              'Fija los codos pegados a tus costillas.',
              'Extiende hacia abajo separando las puntas de la cuerda.',
              'Sube controlado solo doblando el antebrazo.'
            ],
            mistake: 'Dejar que los codos se muevan hacia adelante y atrás.'
          }
        ]
      },
      { id: 'sab', short: 'Sáb', weekday: 6, isRest: true, title: 'Descanso / Cardio', subtitle: '30–40 min caminata o movilidad' },
      { id: 'dom', short: 'Dom', weekday: 0, isRest: true, title: 'Descanso total', subtitle: 'Prepara comidas y descansa bien' }
    ];

    // Quick-add meals matching the user's Venezuelan-friendly nutrition plan
    const QUICK_MEALS = [
      { name: '3 huevos + 2 claras + arepa peq.', kcal: 425, p: 34, c: 36, g: 15 },
      { name: '160 g pollo + arroz + aguacate', kcal: 580, p: 55, c: 55, g: 13 },
      { name: 'Yogur griego + cambur + avena', kcal: 320, p: 21, c: 50, g: 4 },
      { name: '160 g carne magra + papa + veg.', kcal: 480, p: 51, c: 36, g: 15 },
      { name: '1 scoop proteína whey', kcal: 120, p: 24, c: 3, g: 1 },
      { name: '1 lata atún en agua', kcal: 130, p: 28, c: 0, g: 1 },
      { name: '1 cambur mediano', kcal: 105, p: 1, c: 27, g: 0 },
      { name: '50 g aguacate', kcal: 80, p: 1, c: 4, g: 7 }
    ];

    const TARGETS = {
      training: { kcal: 1800, p: 160, c: 178, g: 50 },
      rest: { kcal: 1650, p: 160, c: 140, g: 50 }
    };

    // ==================== STATE & STORAGE ====================
    const STORAGE_KEY = 'masfit_control_v1';
    const TODAY_STR = new Date().toISOString().slice(0, 10);

    function defaultState() {
      const jsDay = new Date().getDay();
      const matched = ROUTINE_DAYS.find(d => d.weekday === jsDay) || ROUTINE_DAYS[0];
      return {
        unit: 'kg',
        sound: true,
        selectedDayId: matched.id,
        activeSets: {}, // { [dayId]: { [exerciseId]: [ { weight, reps, done } ] } }
        nutritionByDate: {
          [TODAY_STR]: {
            dayType: matched.isRest ? 'rest' : 'training',
            waterMl: 0,
            meals: []
          }
        },
        weightLog: [
          { date: TODAY_STR, weight: 85.0 }
        ],
        workoutHistory: []
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultState();
        const parsed = JSON.parse(raw);
        if (!parsed.nutritionByDate) parsed.nutritionByDate = {};
        if (!parsed.nutritionByDate[TODAY_STR]) {
          const jsDay = new Date().getDay();
          const matched = ROUTINE_DAYS.find(d => d.weekday === jsDay) || ROUTINE_DAYS[0];
          parsed.nutritionByDate[TODAY_STR] = {
            dayType: matched.isRest ? 'rest' : 'training',
            waterMl: 0,
            meals: []
          };
        }
        return { ...defaultState(), ...parsed };
      } catch (e) {
        return defaultState();
      }
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    let state = loadState();
    let currentTab = 'entreno';
    let weightChartInst = null;
    let volumeChartInst = null;

    // Timers
    let sessionInterval = null;
    let sessionSeconds = 0;
    let sessionRunning = false;
    let restInterval = null;
    let restSeconds = 0;

    // ==================== HELPERS ====================
    function fmtWeight(kg) {
      const val = state.unit === 'lb' ? kg * 2.20462 : kg;
      return `${Number(val).toFixed(state.unit === 'lb' ? 0 : (Number.isInteger(val) ? 0 : 1))} ${state.unit}`;
    }

    function displayNumWeight(kg) {
      if (kg === '' || kg === null || kg === undefined) return '';
      const val = state.unit === 'lb' ? Number(kg) * 2.20462 : Number(kg);
      return Number.isInteger(val) ? val : Number(val.toFixed(1));
    }

    function parseInputWeightToKg(val) {
      const n = parseFloat(val);
      if (isNaN(n) || n < 0) return 0;
      return state.unit === 'lb' ? n / 2.20462 : n;
    }

    function fmtMMSS(sec) {
      const m = Math.floor(sec / 60).toString().padStart(2, '0');
      const s = (sec % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toastText').textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => t.classList.add('hidden'), 2200);
    }

    function playBeep() {
      if (!state.sound) return;
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } catch (e) {}
    }

    function getDayData(dayId) {
      return ROUTINE_DAYS.find(d => d.id === dayId) || ROUTINE_DAYS[0];
    }

    function ensureSets(day) {
      if (!state.activeSets[day.id]) state.activeSets[day.id] = {};
      if (day.isRest) return;
      day.exercises.forEach(ex => {
        if (!state.activeSets[day.id][ex.id]) {
          state.activeSets[day.id][ex.id] = Array.from({ length: ex.sets }, () => ({
            weight: ex.defaultWeight,
            reps: parseInt(ex.reps) || 10,
            done: false
          }));
        }
      });
    }

    function openConfirm({ title, message, okText = 'Confirmar', onConfirm }) {
      const m = document.getElementById('confirmModal');
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmMessage').textContent = message;
      document.getElementById('confirmOkBtn').textContent = okText;
      m.classList.remove('hidden');
      const okBtn = document.getElementById('confirmOkBtn');
      const cancelBtn = document.getElementById('confirmCancelBtn');
      const cleanup = () => {
        m.classList.add('hidden');
        okBtn.onclick = null;
        cancelBtn.onclick = null;
      };
      okBtn.onclick = () => { cleanup(); if (onConfirm) onConfirm(); };
      cancelBtn.onclick = cleanup;
    }

    // ==================== REST TIMER ====================
    function startRestTimer(seconds) {
      clearInterval(restInterval);
      restSeconds = seconds;
      const box = document.getElementById('restTimerFloat');
      const disp = document.getElementById('restTimerCountdown');
      box.classList.remove('hidden');
      disp.textContent = fmtMMSS(restSeconds);
      restInterval = setInterval(() => {
        restSeconds -= 1;
        if (restSeconds <= 0) {
          clearInterval(restInterval);
          box.classList.add('hidden');
          playBeep();
          showToast('¡Descanso listo! Siguiente serie');
        } else {
          disp.textContent = fmtMMSS(restSeconds);
        }
      }, 1000);
    }

    function stopRestTimer() {
      clearInterval(restInterval);
      document.getElementById('restTimerFloat').classList.add('hidden');
    }

    // ==================== RENDER: ENTRENO ====================
    function renderEntreno() {
      const day = getDayData(state.selectedDayId);
      ensureSets(day);

      // Header subtitle
      const dNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
      const now = new Date();
      document.getElementById('headerSubtitle').textContent =
        `${dNames[now.getDay()]} ${now.getDate()}/${now.getMonth() + 1} · ${day.isRest ? 'Descanso (1,650 kcal)' : 'Entreno (1,800 kcal)'}`;

      // Pills
      const pillsWrap = document.getElementById('dayPills');
      const todayJsDay = new Date().getDay();
      pillsWrap.innerHTML = ROUTINE_DAYS.map(d => {
        const active = d.id === state.selectedDayId;
        const isToday = d.weekday === todayJsDay;
        return `
          <button type="button" data-day="${d.id}"
            class="day-pill tap-btn shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              active
                ? 'bg-brand-charcoal text-brand-yellow border-brand-charcoal shadow-sm'
                : 'bg-white text-gray-600 border-gray-200'
            }">
            ${d.short}${isToday ? ' •' : ''}
            <span class="block text-[9px] font-medium ${active ? 'text-gray-200' : 'text-gray-400'}">
              ${d.isRest ? 'Desc.' : 'Gym'}
            </span>
          </button>`;
      }).join('');

      pillsWrap.querySelectorAll('.day-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedDayId = btn.dataset.day;
          saveState();
          renderEntreno();
        });
      });

      // Banner & Content
      const banner = document.getElementById('workoutBanner');
      const list = document.getElementById('exerciseList');
      const finishWrap = document.getElementById('finishWorkoutWrap');
      const restCard = document.getElementById('restDayCard');

      if (day.isRest) {
        banner.classList.add('hidden');
        list.classList.add('hidden');
        finishWrap.classList.add('hidden');
        restCard.classList.remove('hidden');
        return;
      }

      banner.classList.remove('hidden');
      list.classList.remove('hidden');
      finishWrap.classList.remove('hidden');
      restCard.classList.add('hidden');

      document.getElementById('bannerTitle').textContent = day.title;
      document.getElementById('bannerMeta').textContent = `${day.time} · ${day.exercises.length} ejercicios`;
      document.getElementById('bannerTag').textContent = day.subtitle;

      let totalSets = 0, doneSets = 0, totalVolKg = 0;
      day.exercises.forEach(ex => {
        const sets = state.activeSets[day.id][ex.id];
        totalSets += sets.length;
        sets.forEach(s => {
          if (s.done) {
            doneSets += 1;
            totalVolKg += (Number(s.weight) || 0) * (Number(s.reps) || 0);
          }
        });
      });

      const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
      document.getElementById('progressText').textContent = `${doneSets} de ${totalSets} series completadas`;
      document.getElementById('volumeText').textContent = `${fmtWeight(Math.round(totalVolKg))} movidos`;
      document.getElementById('workoutProgressBar').style.width = `${pct}%`;

      list.innerHTML = day.exercises.map((ex, idx) => {
        const sets = state.activeSets[day.id][ex.id];
        const allDone = sets.every(s => s.done);
        return `
          <article class="bg-white rounded-2xl p-3.5 card-shadow border transition ${allDone ? 'border-brand-yellow' : 'border-transparent'}">
            <div class="flex items-start gap-3">
              <button type="button" data-guide="${ex.id}" class="tap-btn shrink-0 bg-gray-50 hover:bg-amber-50 border border-gray-100 rounded-xl p-1 transition" title="Ver técnica">
                ${getExerciseSVG(ex.icon, false)}
              </button>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-wide text-amber-600">${ex.muscle}</span>
                    <h3 class="text-sm font-extrabold text-brand-charcoal leading-snug">${idx + 1}. ${ex.name}</h3>
                  </div>
                  <button type="button" data-guide="${ex.id}" class="tap-btn shrink-0 text-[10px] font-bold px-2 py-1 rounded-lg bg-gray-100 hover:bg-amber-100 text-brand-charcoal flex items-center gap-1">
                    <i data-lucide="eye" class="w-3 h-3"></i> Guía
                  </button>
                </div>
                <p class="text-[11px] text-gray-500 mt-0.5">${ex.sets} × ${ex.reps} · Descanso ${ex.rest}s</p>
                <p class="text-[11px] text-gray-600 mt-1 bg-gray-50 rounded-lg px-2 py-1 leading-snug">${ex.cue}</p>
              </div>
            </div>

            <!-- Sets table -->
            <div class="mt-3 space-y-1.5">
              <div class="grid grid-cols-12 gap-1.5 text-[10px] font-bold text-gray-400 uppercase px-1">
                <span class="col-span-2">Serie</span>
                <span class="col-span-4 text-center">Peso (${state.unit})</span>
                <span class="col-span-4 text-center">Reps / Seg</span>
                <span class="col-span-2 text-center">Listo</span>
              </div>
              ${sets.map((s, si) => `
                <div class="grid grid-cols-12 gap-1.5 items-center rounded-xl px-1 py-1 border transition ${s.done ? 'set-done' : 'border-transparent bg-gray-50/70'}">
                  <span class="col-span-2 text-xs font-extrabold text-brand-charcoal pl-2">${si + 1}</span>
                  <div class="col-span-4">
                    <input type="number" step="0.5" min="0" value="${displayNumWeight(s.weight)}"
                      data-ex="${ex.id}" data-si="${si}" data-field="weight"
                      class="set-input w-full text-center text-xs font-bold py-1.5 rounded-lg bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow" />
                  </div>
                  <div class="col-span-4">
                    <input type="number" min="0" value="${s.reps}"
                      data-ex="${ex.id}" data-si="${si}" data-field="reps"
                      class="set-input w-full text-center text-xs font-bold py-1.5 rounded-lg bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow" />
                  </div>
                  <div class="col-span-2 flex justify-center">
                    <button type="button" data-ex="${ex.id}" data-si="${si}"
                      class="set-check tap-btn w-8 h-8 rounded-lg flex items-center justify-center border transition ${
                        s.done
                          ? 'bg-brand-yellow border-brand-yellow text-brand-charcoal'
                          : 'bg-white border-gray-200 text-gray-300'
                      }">
                      <i data-lucide="check" class="w-4 h-4"></i>
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </article>`;
      }).join('');

      // Attach listeners
      list.querySelectorAll('[data-guide]').forEach(btn => {
        btn.addEventListener('click', () => openGuideModal(btn.dataset.guide));
      });
      list.querySelectorAll('.set-input').forEach(inp => {
        inp.addEventListener('change', () => {
          const { ex, si, field } = inp.dataset;
          const idxNum = parseInt(si);
          if (field === 'weight') {
            state.activeSets[day.id][ex][idxNum].weight = parseInputWeightToKg(inp.value);
          } else {
            state.activeSets[day.id][ex][idxNum].reps = parseInt(inp.value) || 0;
          }
          saveState();
          renderEntreno();
        });
      });
      list.querySelectorAll('.set-check').forEach(btn => {
        btn.addEventListener('click', () => {
          const { ex, si } = btn.dataset;
          const idxNum = parseInt(si);
          const s = state.activeSets[day.id][ex][idxNum];
          s.done = !s.done;
          saveState();
          if (s.done) {
            const exObj = day.exercises.find(e => e.id === ex);
            startRestTimer(exObj ? exObj.rest : 60);
          }
          renderEntreno();
        });
      });

      lucide.createIcons();
    }

    function openGuideModal(exId) {
      const day = getDayData(state.selectedDayId);
      const ex = day.exercises.find(e => e.id === exId);
      if (!ex) return;
      document.getElementById('guideMuscle').textContent = ex.muscle;
      document.getElementById('guideTitle').textContent = ex.name;
      document.getElementById('guideSvgContainer').innerHTML = getExerciseSVG(ex.icon, true);
      document.getElementById('guideSets').textContent = `${ex.sets} × ${ex.reps}`;
      document.getElementById('guideRest').textContent = `${ex.rest} s`;
      document.getElementById('guideRir').textContent = ex.rir;
      document.getElementById('guideSteps').innerHTML = ex.steps.map(st => `<li>${st}</li>`).join('');
      document.getElementById('guideMistake').textContent = ex.mistake;
      document.getElementById('guideModal').classList.remove('hidden');
      lucide.createIcons();
    }

    // ==================== RENDER: NUTRICIÓN ====================
    function getTodayNutrition() {
      if (!state.nutritionByDate[TODAY_STR]) {
        state.nutritionByDate[TODAY_STR] = { dayType: 'training', waterMl: 0, meals: [] };
      }
      return state.nutritionByDate[TODAY_STR];
    }

    function renderNutricion() {
      const n = getTodayNutrition();
      const target = TARGETS[n.dayType] || TARGETS.training;

      document.querySelectorAll('.daytype-btn').forEach(btn => {
        const active = btn.dataset.daytype === n.dayType;
        btn.className = `daytype-btn flex-1 py-2 rounded-xl text-xs font-bold transition ${
          active ? 'bg-brand-charcoal text-brand-yellow shadow-sm' : 'text-gray-500'
        }`;
      });

      const tot = n.meals.reduce((acc, m) => ({
        kcal: acc.kcal + (m.kcal || 0),
        p: acc.p + (m.p || 0),
        c: acc.c + (m.c || 0),
        g: acc.g + (m.g || 0)
      }), { kcal: 0, p: 0, c: 0, g: 0 });

      const rem = target.kcal - tot.kcal;
      const pct = Math.min(100, Math.round((tot.kcal / target.kcal) * 100));
      document.getElementById('calRemaining').textContent = rem >= 0 ? rem.toLocaleString('es-VE') : `−${Math.abs(rem).toLocaleString('es-VE')}`;
      document.getElementById('calRemaining').className = `text-3xl font-extrabold ${rem >= 0 ? 'text-brand-yellow' : 'text-red-400'}`;
      document.getElementById('calSubtext').textContent = `Consumido: ${tot.kcal} / Meta: ${target.kcal} kcal`;
      document.getElementById('calPercentText').textContent = `${pct}%`;

      const circ = 97.4;
      document.getElementById('calRingCircle').style.strokeDashoffset = circ - (circ * pct) / 100;

      document.getElementById('macroPText').textContent = `${tot.p}/${target.p}g`;
      document.getElementById('macroCText').textContent = `${tot.c}/${target.c}g`;
      document.getElementById('macroGText').textContent = `${tot.g}/${target.g}g`;
      document.getElementById('macroPBar').style.width = `${Math.min(100, (tot.p / target.p) * 100)}%`;
      document.getElementById('macroCBar').style.width = `${Math.min(100, (tot.c / target.c) * 100)}%`;
      document.getElementById('macroGBar').style.width = `${Math.min(100, (tot.g / target.g) * 100)}%`;

      const liters = (n.waterMl / 1000).toFixed(2).replace(/\.00$/, '.0');
      const glasses = Math.round(n.waterMl / 250);
      document.getElementById('waterText').textContent = `${liters} / 3.0 L (${glasses} vasos)`;

      // Quick meals
      const qGrid = document.getElementById('quickMealsGrid');
      qGrid.innerHTML = QUICK_MEALS.map((qm, i) => `
        <button type="button" data-qidx="${i}"
          class="quick-meal-btn tap-btn text-left p-2.5 rounded-xl bg-gray-50 hover:bg-amber-50 border border-gray-100 transition">
          <p class="text-[11px] font-bold text-brand-charcoal leading-tight">${qm.name}</p>
          <p class="text-[10px] text-gray-500 mt-1 font-medium">${qm.kcal} kcal · ${qm.p}P ${qm.c}C ${qm.g}G</p>
        </button>`).join('');

      qGrid.querySelectorAll('.quick-meal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = QUICK_MEALS[parseInt(btn.dataset.qidx)];
          n.meals.unshift({ id: Date.now() + Math.random(), ...item, time: new Date().toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' }) });
          saveState();
          renderNutricion();
          showToast(`Agregado: ${item.kcal} kcal`);
        });
      });

      // Logged meals
      const mList = document.getElementById('mealsLogList');
      if (n.meals.length === 0) {
        mList.innerHTML = `<p class="text-xs text-gray-400 text-center py-4">Aún no registras comidas hoy. Toca un botón rápido o agrega una personalizada.</p>`;
      } else {
        mList.innerHTML = n.meals.map(m => `
          <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-100">
            <div class="min-w-0">
              <p class="text-xs font-bold text-brand-charcoal truncate">${m.name}</p>
              <p class="text-[10px] text-gray-500">${m.time || ''} · ${m.kcal} kcal · ${m.p}P / ${m.c}C / ${m.g}G</p>
            </div>
            <button type="button" data-delmeal="${m.id}" class="del-meal-btn tap-btn p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>`).join('');
        mList.querySelectorAll('.del-meal-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            n.meals = n.meals.filter(x => String(x.id) !== btn.dataset.delmeal);
            saveState();
            renderNutricion();
          });
        });
      }
      lucide.createIcons();
    }

    // ==================== RENDER: PROGRESO ====================
    function renderProgreso() {
      const latestW = state.weightLog.length ? state.weightLog[state.weightLog.length - 1].weight : 85.0;
      document.getElementById('kpiWeight').textContent = fmtWeight(latestW);
      document.getElementById('kpiWorkouts').textContent = state.workoutHistory.length;

      // Count this week's sessions
      const now = new Date();
      const startOfWeek = new Date(now);
      const diff = (now.getDay() + 6) % 7;
      startOfWeek.setDate(now.getDate() - diff);
      startOfWeek.setHours(0, 0, 0, 0);
      const weekCount = state.workoutHistory.filter(w => new Date(w.date + 'T00:00:00') >= startOfWeek).length;
      document.getElementById('kpiWeek').textContent = `${weekCount}/4`;

      // Weight Chart
      const wCtx = document.getElementById('weightChart').getContext('2d');
      if (weightChartInst) weightChartInst.destroy();
      const labels = state.weightLog.map(w => w.date.slice(5));
      const dataW = state.weightLog.map(w => state.unit === 'lb' ? Number((w.weight * 2.20462).toFixed(1)) : w.weight);
      const goalVal = state.unit === 'lb' ? 165.3 : 75;
      weightChartInst = new Chart(wCtx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: `Peso (${state.unit})`,
              data: dataW,
              borderColor: '#3D3D3D',
              backgroundColor: 'rgba(250, 185, 0, 0.18)',
              borderWidth: 2.5,
              tension: 0.3,
              fill: true,
              pointBackgroundColor: '#FAB900',
              pointRadius: 4
            },
            {
              label: 'Meta',
              data: labels.map(() => goalVal),
              borderColor: '#FAB900',
              borderDash: [5, 5],
              borderWidth: 1.5,
              pointRadius: 0,
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } },
          scales: {
            y: { grid: { color: '#F3F4F6' }, ticks: { font: { size: 10 } } },
            x: { grid: { display: false }, ticks: { font: { size: 10 } } }
          }
        }
      });

      // Volume Chart
      const vCtx = document.getElementById('volumeChart').getContext('2d');
      if (volumeChartInst) volumeChartInst.destroy();
      const histSlice = state.workoutHistory.slice(-7);
      const vLabels = histSlice.length ? histSlice.map(h => h.title.split('—')[0].trim() + ' ' + h.date.slice(5)) : ['Sin datos'];
      const vData = histSlice.length ? histSlice.map(h => state.unit === 'lb' ? Math.round(h.volumeKg * 2.20462) : Math.round(h.volumeKg)) : [0];
      volumeChartInst = new Chart(vCtx, {
        type: 'bar',
        data: {
          labels: vLabels,
          datasets: [{
            label: `Volumen (${state.unit})`,
            data: vData,
            backgroundColor: '#FAB900',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#F3F4F6' }, ticks: { font: { size: 10 } } },
            x: { grid: { display: false }, ticks: { font: { size: 9 } } }
          }
        }
      });

      // History list
      const hList = document.getElementById('workoutHistoryList');
      if (state.workoutHistory.length === 0) {
        hList.innerHTML = `<p class="text-xs text-gray-400 text-center py-3">Completa y guarda tu primer entrenamiento para verlo aquí.</p>`;
      } else {
        hList.innerHTML = [...state.workoutHistory].reverse().slice(0, 10).map(h => `
          <div class="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100">
            <div>
              <p class="text-xs font-extrabold text-brand-charcoal">${h.title}</p>
              <p class="text-[10px] text-gray-500">${h.date} · ${h.setsDone} series · ${fmtMMSS(h.durationSec || 0)}</p>
            </div>
            <span class="text-xs font-extrabold text-amber-600">${fmtWeight(Math.round(h.volumeKg))}</span>
          </div>`).join('');
      }
    }

    // ==================== RENDER: PLAN ====================
    function renderPlan() {
      const btn = document.getElementById('soundToggleBtn');
      const knob = document.getElementById('soundKnob');
      btn.className = `w-11 h-6 rounded-full relative transition ${state.sound ? 'bg-brand-yellow' : 'bg-gray-300'}`;
      knob.className = `absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${state.sound ? 'right-0.5' : 'left-0.5'}`;
    }

    // ==================== TAB SWITCHING ====================
    function switchTab(tab) {
      currentTab = tab;
      ['entreno', 'nutricion', 'progreso', 'plan'].forEach(t => {
        document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tab);
      });
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.tab === tab;
        btn.className = `nav-btn flex flex-col items-center py-1 rounded-xl transition ${active ? 'text-brand-charcoal' : 'text-gray-400'}`;
        btn.querySelector('span').className = `text-[10px] mt-0.5 ${active ? 'font-extrabold' : 'font-semibold'}`;
      });
      if (tab === 'entreno') renderEntreno();
      if (tab === 'nutricion') renderNutricion();
      if (tab === 'progreso') renderProgreso();
      if (tab === 'plan') renderPlan();
      lucide.createIcons();
    }

    // ==================== GLOBAL EVENT LISTENERS ====================
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('unitToggleBtn').addEventListener('click', () => {
      state.unit = state.unit === 'kg' ? 'lb' : 'kg';
      document.getElementById('unitToggleBtn').textContent = state.unit.toUpperCase();
      saveState();
      switchTab(currentTab);
      showToast(`Unidades cambiadas a ${state.unit.toUpperCase()}`);
    });

    document.getElementById('toggleSessionTimerBtn').addEventListener('click', () => {
      const btn = document.getElementById('toggleSessionTimerBtn');
      if (sessionRunning) {
        clearInterval(sessionInterval);
        sessionRunning = false;
        btn.textContent = 'Reanudar';
      } else {
        sessionRunning = true;
        btn.textContent = 'Pausar';
        sessionInterval = setInterval(() => {
          sessionSeconds += 1;
          document.getElementById('sessionTimerDisplay').textContent = fmtMMSS(sessionSeconds);
        }, 1000);
      }
    });

    document.getElementById('finishWorkoutBtn').addEventListener('click', () => {
      const day = getDayData(state.selectedDayId);
      ensureSets(day);
      let doneSets = 0, volKg = 0;
      day.exercises.forEach(ex => {
        state.activeSets[day.id][ex.id].forEach(s => {
          if (s.done) { doneSets += 1; volKg += (Number(s.weight) || 0) * (Number(s.reps) || 0); }
        });
      });
      if (doneSets === 0) {
        showToast('Marca al menos 1 serie antes de guardar');
        return;
      }
      openConfirm({
        title: '¿Guardar entrenamiento?',
        message: `Completaste ${doneSets} series y moviste ${fmtWeight(Math.round(volKg))} en ${day.title}.`,
        okText: 'Guardar sesión',
        onConfirm: () => {
          state.workoutHistory.push({
            id: Date.now(),
            date: TODAY_STR,
            dayId: day.id,
            title: day.title,
            setsDone: doneSets,
            volumeKg: volKg,
            durationSec: sessionSeconds
          });
          // Reset checks for next week while keeping weights!
          day.exercises.forEach(ex => {
            state.activeSets[day.id][ex.id].forEach(s => s.done = false);
          });
          clearInterval(sessionInterval);
          sessionRunning = false;
          sessionSeconds = 0;
          document.getElementById('sessionTimerDisplay').textContent = '00:00';
          document.getElementById('toggleSessionTimerBtn').textContent = 'Iniciar';
          stopRestTimer();
          saveState();
          showToast('¡Entrenamiento guardado en Progreso!');
          switchTab('progreso');
        }
      });
    });

    document.getElementById('goToNextWorkoutBtn').addEventListener('click', () => {
      const next = ROUTINE_DAYS.find(d => !d.isRest && d.weekday > getDayData(state.selectedDayId).weekday) || ROUTINE_DAYS[0];
      state.selectedDayId = next.id;
      saveState();
      renderEntreno();
    });

    document.getElementById('restPlus15Btn').addEventListener('click', () => {
      restSeconds += 15;
      document.getElementById('restTimerCountdown').textContent = fmtMMSS(restSeconds);
    });
    document.getElementById('restSkipBtn').addEventListener('click', stopRestTimer);

    document.getElementById('closeGuideBtn').addEventListener('click', () => {
      document.getElementById('guideModal').classList.add('hidden');
    });
    document.getElementById('guideModal').addEventListener('click', (e) => {
      if (e.target.id === 'guideModal') document.getElementById('guideModal').classList.add('hidden');
    });

    // Nutrition listeners
    document.querySelectorAll('.daytype-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        getTodayNutrition().dayType = btn.dataset.daytype;
        saveState();
        renderNutricion();
      });
    });

    document.getElementById('waterPlusBtn').addEventListener('click', () => {
      const n = getTodayNutrition();
      n.waterMl = Math.min(6000, n.waterMl + 250);
      saveState();
      renderNutricion();
    });
    document.getElementById('waterMinusBtn').addEventListener('click', () => {
      const n = getTodayNutrition();
      n.waterMl = Math.max(0, n.waterMl - 250);
      saveState();
      renderNutricion();
    });

    document.getElementById('openCustomMealBtn').addEventListener('click', () => {
      document.getElementById('customMealModal').classList.remove('hidden');
    });
    document.getElementById('closeCustomMealBtn').addEventListener('click', () => {
      document.getElementById('customMealModal').classList.add('hidden');
    });
    document.getElementById('customMealForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('mealName').value.trim();
      const kcal = parseInt(document.getElementById('mealKcal').value) || 0;
      const p = parseInt(document.getElementById('mealP').value) || 0;
      const c = parseInt(document.getElementById('mealC').value) || 0;
      const g = parseInt(document.getElementById('mealG').value) || 0;
      if (!name) return;
      getTodayNutrition().meals.unshift({
        id: Date.now() + Math.random(), name, kcal, p, c, g,
        time: new Date().toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' })
      });
      saveState();
      e.target.reset();
      document.getElementById('customMealModal').classList.add('hidden');
      renderNutricion();
      showToast('Comida registrada');
    });

    document.getElementById('clearMealsBtn').addEventListener('click', () => {
      openConfirm({
        title: '¿Reiniciar comidas de hoy?',
        message: 'Se borrarán las comidas registradas en el día de hoy.',
        okText: 'Reiniciar',
        onConfirm: () => {
          getTodayNutrition().meals = [];
          saveState();
          renderNutricion();
        }
      });
    });

    // Weight form
    document.getElementById('weightForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const valKg = parseInputWeightToKg(document.getElementById('weightInput').value);
      if (!valKg || valKg < 30 || valKg > 250) return;
      const existing = state.weightLog.find(w => w.date === TODAY_STR);
      if (existing) existing.weight = Number(valKg.toFixed(1));
      else state.weightLog.push({ date: TODAY_STR, weight: Number(valKg.toFixed(1)) });
      saveState();
      e.target.reset();
      renderProgreso();
      showToast('Peso registrado');
    });

    // Settings
    document.getElementById('soundToggleBtn').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      renderPlan();
      if (state.sound) playBeep();
    });

    document.getElementById('exportDataBtn').addEventListener('click', () => {
      try {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `masfit_respaldo_${TODAY_STR}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Respaldo descargado');
      } catch (e) {
        showToast('No se pudo exportar en esta vista');
      }
    });

    document.getElementById('resetAllBtn').addEventListener('click', () => {
      openConfirm({
        title: '¿Borrar todos los datos?',
        message: 'Se reiniciará tu historial de entrenamientos, comidas y pesos guardados.',
        okText: 'Borrar todo',
        onConfirm: () => {
          try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
          state = defaultState();
          saveState();
          switchTab('entreno');
          showToast('Datos reiniciados');
        }
      });
    });

    // ==================== INIT ====================
    document.getElementById('unitToggleBtn').textContent = state.unit.toUpperCase();
    switchTab('entreno');
