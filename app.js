/* Registre 39-45 — école de blindés : XP, grades, leçons, entraînements */

const RANKS = [
  { xp: 0, name: 'Recrue' },
  { xp: 40, name: 'Servant' },
  { xp: 90, name: 'Tireur' },
  { xp: 150, name: 'Chef de char' },
  { xp: 210, name: 'Lieutenant' },
  { xp: 280, name: 'Capitaine' },
  { xp: 360, name: 'Commandant' },
  { xp: 450, name: 'Colonel' },
  { xp: 560, name: 'Général' },
];

const store = {
  get xp() { return Number(localStorage.getItem('r3945.xp') || 0); },
  set xp(v) { localStorage.setItem('r3945.xp', String(v)); },
  get lessons() { return JSON.parse(localStorage.getItem('r3945.lessons') || '[]'); },
  set lessons(v) { localStorage.setItem('r3945.lessons', JSON.stringify(v)); },
  best(id) { const b = JSON.parse(localStorage.getItem('r3945.best') || '{}'); return b[id] || 0; },
  setBest(id, score) {
    const b = JSON.parse(localStorage.getItem('r3945.best') || '{}');
    b[id] = Math.max(b[id] || 0, score);
    localStorage.setItem('r3945.best', JSON.stringify(b));
  },
};

function rankFor(xp) {
  let cur = RANKS[0], next = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].xp) { cur = RANKS[i]; next = RANKS[i + 1] || null; }
  }
  return { cur, next };
}

function addXp(n) {
  store.xp = store.xp + n;
  renderXp(true);
}

function renderXp(pulse) {
  const xp = store.xp;
  const { cur, next } = rankFor(xp);
  document.querySelectorAll('[data-xp-total]').forEach((el) => { el.textContent = xp + ' XP'; });
  document.querySelectorAll('[data-rank]').forEach((el) => { el.textContent = cur.name; });
  document.querySelectorAll('[data-rank-next]').forEach((el) => {
    el.textContent = next ? `${next.xp - xp} XP jusqu’à ${next.name}` : 'grade maximum atteint';
  });
  document.querySelectorAll('[data-xp-bar]').forEach((el) => {
    const from = cur.xp;
    const to = next ? next.xp : cur.xp + 1;
    el.style.width = Math.min(100, Math.round(((xp - from) / (to - from)) * 100)) + '%';
  });
  if (pulse) document.querySelectorAll('[data-xp-pulse]').forEach((el) => {
    el.classList.remove('xp-pulse');
    void el.offsetWidth;
    el.classList.add('xp-pulse');
  });
}

/* ---------- leçons ---------- */

const LESSONS = [
  {
    id: 'blindage', title: 'Lire un blindage', min: 3,
    body: [
      `Une épaisseur ne vaut rien sans son angle. À 60°, une plaque de 45 mm oppose l’équivalent de 90 mm perpendiculaires : l’obus doit traverser deux fois plus de matière, et il ricoche plus facilement.`,
      `C’est toute la leçon du T-34 de 1941, copiée par le Panther en 1943. À l’inverse, le Tiger I garde ses 100 mm droits : il compense par la masse. En jeu comme en 1941, lis d’abord la pente, ensuite le chiffre.`,
      `Au-delà d’environ 70° d’angle effectif, l’obus ricoche. Approche-toi donc de face ou de flanc net, jamais à mi-angle : c’est la pire des deux.`,
    ],
    points: [
      `L’angle multiplie : 45 mm à 60° valent ≈ 90 mm droits.`,
      `Le ricochet arrive vers 70° d’angle effectif.`,
      `Face ou flanc net — jamais la moitié.`,
    ],
  },
  {
    id: 'canon', title: 'Le canon : longueur d’abord', min: 3,
    body: [
      `Un canon se lit en calibres : le L/56 du Tiger tire des obus de 88 mm sortis à 773 m/s ; le L/70 du Panther, des 75 mm à plus de 900 m/s. Plus le tube est long, plus la vitesse est haute, plus la trajectoire est tendue.`,
      `Résultat mesuré en 1943 : le 75 mm long du Panther perce mieux à distance que le 88 mm court du Tiger I. Le calibre séduit, la longueur décide.`,
      `En jeu, la même règle tient : un canon long tire juste loin, un canon court frappe près. Choisis ta distance d’engagement d’après ton tube, pas d’après ton envie.`,
    ],
    points: [
      `L/70 du Panther > L/56 du Tiger à distance, malgré un calibre inférieur.`,
      `Trajectoire tendue = marge d’erreur de visée plus grande.`,
      `Le canon décide ta distance de combat.`,
    ],
  },
  {
    id: 'munitions', title: 'Les munitions : le bon obus au bon moment', min: 3,
    body: [
      `Quatre familles, quatre emplois. Le perforant (AP) perce à trajectoire stable. Le sous-calibré (APCR), cœur en tungstène, part encore plus vite mais décroche avec la distance — l’Allemagne en manquera cruellement dès 1944.`,
      `La charge creuse (HEAT) perce la même épaisseur à 800 m qu’à 100 m, mais elle explose au premier écran : grillages, chenilles, feuillage la neutralisent. L’explosif (HE) ne perce presque rien — mais il éclate tout ce qui a un toit ouvert ou une plaque mince.`,
      `Charger par habitude est un gaspillage de tir. Regarde la cible : lourde de face ? Perforant ou charge creuse. Chasseur à toit ouvert ? Explosif, même à faible dégât direct : l’éclat fait le travail.`,
    ],
    points: [
      `APCR décroche avec la distance, HEAT non — mais HEAT craint les écrans.`,
      `HE sur toits ouverts et plaques fines.`,
      `Le tungstène de 1944 t’a donné la règle : l’APCR se garde pour l’occasion.`,
    ],
  },
  {
    id: 'position', title: 'La position : ne montrer que le nécessaire', min: 3,
    body: [
      `Hull-down : la caisse derrière la crête, seule la tourelle dépasse. C’est la position du Tiger embourbé dans un village de Normandie qui tient une route entière en 1944 — tirer, reculer, recharger à couvert.`,
      `La pente arrière compte autant que la pente avant : reculer de cinq mètres derrière une crête vaut mieux qu’un blindage supplémentaire. Et le canon descend rarement bien : un char en haut d’une montagne ne peut pas tirer sur ce qui est à ses pieds.`,
      `Règle d’atelier : avant de t’arrêter, demande-toi ce que l’ennemi verra. Si la réponse est « tout le flanc », tu n’es pas en position, tu es en offre.`,
    ],
    points: [
      `Caisse couverte, tourelle seule : la position qui rapporte.`,
      `Recule de cinq mètres plutôt que d’encaisser.`,
      `Regarde le flanc que tu montres avant de t’arrêter.`,
    ],
  },
  {
    id: 'masse', title: 'La masse : ce qu’elle donne, ce qu’elle prend', min: 3,
    body: [
      `Entre le T-60 (5,8 t) et le Maus (188 t), tout se paie. La masse donne le blindage et l’énergie au contact — elle prend l’accélération, les ponts, la vitesse. Le Tiger de 57 t ne franchit pas toutes les passerelles ; le Maus, à 13 km/h, ne fuit jamais et n’arrive jamais.`,
      `Ce qui compte en jeu est le rapport poids/puissance, pas le tonnage brut : un char léger bien motorisé repart derrière un couvert qu’un lourd mettrait dix secondes à quitter — et dix secondes, sous le feu, c’est une vie.`,
      `Donc : choisis la masse pour tenir une position, la légèreté pour choisir les combats. Le milieu — le T-34-85, 32 t à 55 km/h — existe précisément pour ne pas choisir.`,
    ],
    points: [
      `Poids/puissance gouverne, pas le tonnage.`,
      `Lourd = tenir ; léger = choisir ; moyen = s’adapter.`,
      `Chaque tonne se paie en accélération.`,
    ],
  },
  {
    id: 'tier', title: 'Le tier : un étage, pas un classement', min: 3,
    body: [
      `Les tiers organisent les rencontres, ils ne classent pas les chars. Un KV-1 (V) bien placé gagne contre un VIII mal engagé : le placement du premier vaut plus que l’étiquette du second.`,
      `Grinder, c’est traverser les étages en apprenant un métier à chaque palier : le V apprend le placement, le VI-VII la gestion du canon, le VIII-X l’économie de la vie. Brûler les étapes avec des XP libres sans lire les paliers, c’est arriver en X avec un permis de V.`,
      `La bonne ligne est celle dont tu sais jouer le tier intermédiaire — le X n’est qu’une conséquence.`,
    ],
    points: [
      `Le tier met en face, il ne dit pas qui gagne.`,
      `Chaque palier apprend un métier.`,
      `La ligne se choisit au tier intermédiaire, pas au X.`,
    ],
  },
];

function renderLessons() {
  const wrap = document.getElementById('lesson-list');
  if (!wrap) return;
  const done = store.lessons;
  wrap.innerHTML = '';
  LESSONS.forEach((l, i) => {
    const read = done.includes(l.id);
    const el = document.createElement('article');
    el.className = 'plate rivets lesson' + (read ? ' is-read' : '');
    el.innerHTML = `
      <div class="plate-hd">
        <h3>${l.title}</h3>
        <span class="hint">leçon ${String(i + 1).padStart(2, '0')} · ${l.min} min</span>
      </div>
      <div class="lesson-body">
        ${l.body.map((p) => `<p>${p}</p>`).join('')}
        <ul class="points">${l.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        <button class="btn ${read ? '' : 'btn--primary'}" type="button" data-lesson="${l.id}" ${read ? 'disabled' : ''}>
          ${read ? 'Leçon acquise' : 'Marquer comme lue · +15 XP'}
        </button>
      </div>`;
    wrap.appendChild(el);
  });
  wrap.querySelectorAll('[data-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.lesson;
      const lessons = store.lessons;
      if (!lessons.includes(id)) {
        lessons.push(id);
        store.lessons = lessons;
        addXp(15);
      }
      renderLessons();
    });
  });
}

/* ---------- entraînements ---------- */

const SIL = {
  'kv-1': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 48 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="56" r="7"/><circle cx="66" cy="56" r="7"/><circle cx="96" cy="56" r="7"/><circle cx="126" cy="56" r="7"/><circle cx="156" cy="56" r="7"/><path d="M24 48 L28 30 H150 V48"/><path d="M64 30 V18 h56 V30"/><path d="M120 24 h44"/><path d="M76 18 v-3 h10 v3"/></svg>',
  't-34-85': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 48 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="56" r="8"/><circle cx="66" cy="56" r="8"/><circle cx="96" cy="56" r="8"/><circle cx="126" cy="56" r="8"/><circle cx="156" cy="56" r="8"/><path d="M24 48 L30 32 H140 L156 48"/><path d="M74 32 L80 22 h38 l6 10"/><path d="M118 27 h58"/><path d="M86 22 v-3 h12 v3"/></svg>',
  'cromwell': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 50 h164 a8 8 0 0 1 0 14 H18 a8 8 0 0 1 0-14 Z"/><circle cx="38" cy="57" r="7"/><circle cx="68" cy="57" r="7"/><circle cx="98" cy="57" r="7"/><circle cx="128" cy="57" r="7"/><circle cx="158" cy="57" r="7"/><path d="M26 50 L32 36 q6 -4 14 -4 H140 q10 0 18 8 l6 10"/><path d="M72 32 L78 24 h40 l6 8"/><path d="M116 28 h58"/><path d="M84 24 v-3 h10 v3"/></svg>',
  'tiger-i': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 46 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="54" r="7"/><circle cx="66" cy="54" r="7"/><circle cx="96" cy="54" r="7"/><circle cx="126" cy="54" r="7"/><circle cx="156" cy="54" r="7"/><path d="M24 46 V26 H152 V46"/><path d="M68 26 V14 h58 V26"/><path d="M126 20 h64"/><path d="M182 18 v4 h8"/><path d="M140 14 v-4 h14 v4"/></svg>',
  'panther': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 46 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="54" r="8"/><circle cx="66" cy="54" r="8"/><circle cx="96" cy="54" r="8"/><circle cx="126" cy="54" r="8"/><circle cx="156" cy="54" r="8"/><path d="M24 46 L30 28 H96 L118 28 L160 40 V46"/><path d="M88 28 L94 16 h34 l6 12"/><path d="M132 22 h62"/><path d="M88 16 v-3 h12 v3"/></svg>',
  'is-2': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 48 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="56" r="8"/><circle cx="66" cy="56" r="8"/><circle cx="96" cy="56" r="8"/><circle cx="126" cy="56" r="8"/><circle cx="156" cy="56" r="8"/><path d="M24 48 L28 34 H96 L118 34 L154 44 V48"/><path d="M76 34 q10 -14 40 -12 q8 2 10 12"/><path d="M124 28 h58"/><path d="M170 25 v6 h8"/></svg>',
  'kv-2': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 48 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="56" r="7"/><circle cx="66" cy="56" r="7"/><circle cx="96" cy="56" r="7"/><circle cx="126" cy="56" r="7"/><circle cx="156" cy="56" r="7"/><path d="M24 48 L28 30 H150 V48"/><path d="M70 30 V14 h64 V30"/><path d="M118 22 h30"/><path d="M82 14 v-3 h12 v3"/></svg>',
  'tiger-ii': '<svg viewBox="0 0 200 70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M18 46 h164 a9 9 0 0 1 0 16 H18 a9 9 0 0 1 0-16 Z"/><circle cx="36" cy="54" r="7"/><circle cx="66" cy="54" r="7"/><circle cx="96" cy="54" r="7"/><circle cx="126" cy="54" r="7"/><circle cx="156" cy="54" r="7"/><path d="M24 46 L34 26 H150 L156 46"/><path d="M70 26 L76 12 h58 l6 14"/><path d="M130 19 h66"/><path d="M184 16 v6 h8"/><path d="M84 12 v-3 h12 v3"/></svg>',
};

const QUIZ_SIL = {
  id: 'silhouettes', title: 'Reconnaissance de silhouette', hint: '8 planches · un nom par silhouette',
  questions: [
    { key: 'tiger-i', ok: 'Tiger I', opts: ['Tiger I', 'Panther', 'KV-1', 'Tiger II'] },
    { key: 't-34-85', ok: 'T-34-85', opts: ['T-34-85', 'M4 Sherman', 'Cromwell', 'T-60'] },
    { key: 'is-2', ok: 'IS-2', opts: ['IS-2', 'KV-1', 'Tiger I', 'Churchill VII'] },
    { key: 'cromwell', ok: 'Cromwell', opts: ['Cromwell', 'M4A3E8', 'T-34-85', 'Crusader'] },
    { key: 'panther', ok: 'Panther', opts: ['Panther', 'Tiger II', 'T-34-76', 'KV-2'] },
    { key: 'kv-1', ok: 'KV-1', opts: ['KV-1', 'IS-2', 'Tiger I', 'M4 Sherman'] },
    { key: 'kv-2', ok: 'KV-2', opts: ['KV-2', 'KV-1', 'IS-2', 'Maus'] },
    { key: 'tiger-ii', ok: 'Tiger II', opts: ['Tiger II', 'Tiger I', 'Panther', 'Ferdinand'] },
  ],
};

const QUIZ_STATS = {
  id: 'stats', title: 'Chiffres d’archives', hint: '6 questions · une seule bonne réponse',
  questions: [
    { q: 'Le plus lourd du comparateur ?', ok: 'Maus — 188 t', opts: ['Maus — 188 t', 'Tiger II — 68,5 t', 'KV-2 — 52 t', 'IS-2 — 46 t'] },
    { q: 'Le plus rapide sur route ?', ok: 'Cromwell — 64 km/h', opts: ['Cromwell — 64 km/h', 'T-34-85 — 55 km/h', 'M4A3E8 — 47 km/h', 'Panther — 46 km/h'] },
    { q: 'La caisse frontale la plus épaisse : Churchill VII ou Tiger II ?', ok: 'Churchill VII — 152 mm', opts: ['Churchill VII — 152 mm', 'Tiger II — 150 mm', 'IS-2 — 120 mm', 'Panther — 80 mm à 55°'] },
    { q: '45 mm inclinés à 60° valent quelle épaisseur perpendiculaire ?', ok: '≈ 90 mm', opts: ['≈ 90 mm', '≈ 68 mm', '45 mm', '≈ 120 mm'] },
    { q: 'Le char le plus produit de la guerre ?', ok: 'M4 Sherman — ≈ 49 000 (tous types)', opts: ['M4 Sherman — ≈ 49 000 (tous types)', 'T-34-85 — ≈ 29 000', 'Panther — ≈ 6 000', 'Cromwell — 4 016'] },
    { q: 'Le canon le plus long en calibres ?', ok: '88 mm KwK 43 — L/71', opts: ['88 mm KwK 43 — L/71', '75 mm KwK 42 — L/70', '88 mm KwK 36 — L/56', '122 mm D-25T'] },
  ],
};

const QUIZ_HIST = {
  id: 'reperes', title: 'Repères 1939-1945', hint: '6 questions · l’histoire qui se joue encore',
  questions: [
    { q: 'Où le Panther fait-il ses débuts au combat ?', ok: 'Koursk, juillet 1943', opts: ['Koursk, juillet 1943', 'Normandie, juin 1944', 'Berlin, avril 1945', 'Pologne, septembre 1939'] },
    { q: 'Quand le Tiger I entre-t-il en service ?', ok: '1942', opts: ['1942', '1941', '1943', '1944'] },
    { q: 'Quel char lourd n’a jamais combattu pendant la guerre ?', ok: 'IS-3 — défilé de Berlin, septembre 1945', opts: ['IS-3 — défilé de Berlin, septembre 1945', 'IS-2 — route de Berlin, 1944', 'T-34-85 — 1944', 'Cromwell — Normandie, 1944'] },
    { q: 'Le choc du T-34 arrive pendant…', ok: 'Barbarossa, été 1941', opts: ['Barbarossa, été 1941', 'Koursk, été 1943', 'Normandie, été 1944', 'la chute de la France, 1940'] },
    { q: 'Combien de Maus ont été construits ?', ok: '2 prototypes', opts: ['2 prototypes', '1 347', '492', '≈ 6 000'] },
    { q: 'En juin 1944 en Normandie, quel croiseur rapide équipe les 7e et 11e divisions blindées britanniques ?', ok: 'Cromwell', opts: ['Cromwell', 'Crusader', 'Comet', 'Centurion'] },
  ],
};

function quizPlate(def, containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  let idx = 0, score = 0;
  const total = def.questions.length;

  function drawIntro() {
    const best = store.best(def.id);
    root.innerHTML = `
      <div class="quiz-intro">
        <div>
          <h3>${def.title}</h3>
          <span class="hint">${def.hint}</span>
        </div>
        <div class="quiz-best">record : <b>${best}/${total}</b></div>
        <button class="btn btn--primary" type="button">Commencer · +8 XP par bonne réponse</button>
      </div>`;
    root.querySelector('button').addEventListener('click', () => { idx = 0; score = 0; draw(); });
  }

  function drawResult() {
    const gained = score * 8;
    root.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-score">${score}<span>/${total}</span></div>
        <p>${score === total ? 'Sans faute. Le Sergent Koval du 1er bataillon te félicite.' : score >= total - 2 ? 'Solide. Revois les planches manquées et le record tombera.' : 'Le terrain t’a corrigé : relis la leçon liée, puis reviens.'}</p>
        <div class="quiz-gain">+${gained} XP</div>
        <div class="quiz-actions">
          <button class="btn btn--primary" type="button">Refaire</button>
          <button class="btn" type="button" data-quit>Terminer</button>
        </div>
      </div>`;
    store.setBest(def.id, score);
    if (gained) addXp(gained);
    root.querySelector('.btn--primary').addEventListener('click', () => { idx = 0; score = 0; draw(); });
    root.querySelector('[data-quit]').addEventListener('click', drawIntro);
  }

  function draw() {
    if (idx >= total) return drawResult();
    const q = def.questions[idx];
    const choices = q.opts || buildSilOpts(q);
    root.innerHTML = `
      <div class="quiz-q">
        <div class="quiz-meta"><span class="hint">${def.title}</span><span class="hint">${idx + 1}/${total}</span></div>
        ${q.key ? `<div class="quiz-sil">${SIL[q.key]}</div><p class="quiz-ask">Quel est ce blindé ?</p>` : `<p class="quiz-ask">${q.q}</p>`}
        <div class="quiz-opts">
          ${choices.map((c) => `<button class="qopt" type="button" data-c="${escapeHtml(c)}">${c}</button>`).join('')}
        </div>
        <div class="quiz-fb" aria-live="polite"></div>
      </div>`;
    root.querySelectorAll('.qopt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.c === (q.ok || SILQ[q.key]);
        btn.classList.add(ok ? 'is-ok' : 'is-ko');
        if (!ok) {
          root.querySelectorAll('.qopt').forEach((b) => {
            if (b.dataset.c === (q.ok || SILQ[q.key])) b.classList.add('is-ok');
          });
        } else score += 1;
        root.querySelectorAll('.qopt').forEach((b) => { b.disabled = true; });
        const fb = root.querySelector('.quiz-fb');
        fb.textContent = ok ? 'Correct.' : 'Perdu — la bonne réponse est surlignée.';
        setTimeout(() => { idx += 1; draw(); }, ok ? 650 : 1400);
      });
    });
  }

  drawIntro();
}

const SILQ = {};
QUIZ_SIL.questions.forEach((q) => { SILQ[q.key] = q.ok; });

function buildSilOpts(q) {
  const pool = Object.values(SILQ).filter((n) => n !== SILQ[q.key]);
  const picked = [SILQ[q.key]];
  while (picked.length < 4 && pool.length) {
    picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  return shuffle(picked);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

QUIZ_STATS.questions.forEach((q) => { if (!q.ok) q.ok = q.opts[0]; });
QUIZ_HIST.questions.forEach((q) => { if (!q.ok) q.ok = q.opts[0]; });

renderLessons();
quizPlate(QUIZ_SIL, 'quiz-silhouettes');
quizPlate(QUIZ_STATS, 'quiz-stats');
quizPlate(QUIZ_HIST, 'quiz-reperes');
renderXp(false);
