/* =================================================
   KAMI & YOKAI — CCG — 24 Micro-Saisons (二十四節気)
   Traditional Japanese calendar — nijūshi sekki
   Each sekki has its own visual identity, particles,
   and poetic description. The game world changes
   continuously throughout the year.
   ================================================= */

const SEKKI = [
    // ===== PRINTEMPS (春 Haru) =====
    {
        id: 'risshun', kanji: '立春', name: 'Risshun', nameFr: 'Début du Printemps',
        month: 2, day: 4, season: 'haru',
        color: '#e8a0b4', colorDim: '#c97a8a', particle: 'sakura',
        desc: 'Le printemps commence. Les pruniers fleurissent timidement, anunciant le renouveau.',
        haiku: '春来たる　梅の香漂う　山の朝'
    },
    {
        id: 'usui', kanji: '雨水', name: 'Usui', nameFr: 'Eau de Pluie',
        month: 2, day: 19, season: 'haru',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'rain',
        desc: 'La neige fond en pluie. La terre s\'humidifie, les bourgeons se préparent.',
        haiku: '雨水や　土に染み入る　春の兆し'
    },
    {
        id: 'keichitsu', kanji: '啓蟄', name: 'Keichitsu', nameFr: 'Éveil des Insectes',
        month: 3, day: 5, season: 'haru',
        color: '#4a9e5c', colorDim: '#2d6a3d', particle: 'leaf',
        desc: 'Le tonnerre réveille les insectes hivernants. La vie souterraine s\'éveille.',
        haiku: '雷鳴る　土中のもの　目を開く'
    },
    {
        id: 'shunbun', kanji: '春分', name: 'Shunbun', nameFr: 'Équinoxe de Printemps',
        month: 3, day: 20, season: 'haru',
        color: '#e8a0b4', colorDim: '#c97a8a', particle: 'sakura',
        desc: 'Jour et nuit sont égaux. Les sakura atteignent leur pleine floraison.',
        haiku: '春分や　昼夜等しき　花の雲'
    },
    {
        id: 'seimei', kanji: '清明', name: 'Seimei', nameFr: 'Clair et Lumineux',
        month: 4, day: 4, season: 'haru',
        color: '#4a9e5c', colorDim: '#2d6a3d', particle: 'leaf',
        desc: 'Le ciel est d\'un bleu pur, les jeunes feuilles d\'un vert éclatant. Tout est clarté.',
        haiku: '清明や　新緑映える　山の肌'
    },
    {
        id: 'kokuu', kanji: '穀雨', name: 'Kokuu', nameFr: 'Pluie des Céréales',
        month: 4, day: 20, season: 'haru',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'rain',
        desc: 'Les pluies printanières nourrissent les semences. Les rizières se préparent.',
        haiku: '穀雨降る　田に水張りて　苗を待つ'
    },

    // ===== ÉTÉ (夏 Natsu) =====
    {
        id: 'rikka', kanji: '立夏', name: 'Rikka', nameFr: 'Début de l\'Été',
        month: 5, day: 5, season: 'natsu',
        color: '#4a9e5c', colorDim: '#2d6a3d', particle: 'leaf',
        desc: 'L\'été s\'installe. Les iris fleurissent, les grenouilles chantent dans les rizières.',
        haiku: '立夏や　蛙の声聞く　田んぼ道'
    },
    {
        id: 'shoman', kanji: '小満', name: 'Shōman', nameFr: 'Petite Plénitude',
        month: 5, day: 21, season: 'natsu',
        color: '#c9a962', colorDim: '#8a7440', particle: 'pollen',
        desc: 'Les céréales grandissent et commencent à remplir leurs épis. La nature est généreuse.',
        haiku: '小満や　麦の穂波の　風に揺れ'
    },
    {
        id: 'bosho', kanji: '芒種', name: 'Bōshu', nameFr: 'Grain en Épi',
        month: 6, day: 5, season: 'natsu',
        color: '#4a9e5c', colorDim: '#2d6a3d', particle: 'leaf',
        desc: 'Les céréales à barbe arrivent à maturité. C\'est le temps des semailles du riz.',
        haiku: '芒種や　田植え急ぐや　早乙女'
    },
    {
        id: 'geshi', kanji: '夏至', name: 'Geshi', nameFr: 'Solstice d\'Été',
        month: 6, day: 21, season: 'natsu',
        color: '#c9a962', colorDim: '#8a7440', particle: 'firefly',
        desc: 'Le jour le plus long de l\'année. Les lucioles apparaissent à la tombée de la nuit.',
        haiku: '夏至過ぎ　蛍飛び交う　宵の川'
    },
    {
        id: 'shosho', kanji: '小暑', name: 'Shōsho', nameFr: 'Petite Chaleur',
        month: 7, day: 7, season: 'natsu',
        color: '#e8a33d', colorDim: '#b87a2d', particle: 'firefly',
        desc: 'La chaleur s\'intensifie. C\'est aussi Tanabata, la fête des étoiles.',
        haiku: '小暑や　七夕飾る　笹の葉に'
    },
    {
        id: 'taisho', kanji: '大暑', name: 'Taisho', nameFr: 'Grande Chaleur',
        month: 7, day: 23, season: 'natsu',
        color: '#e85555', colorDim: '#b83d3d', particle: 'firefly',
        desc: 'Le cœur de l\'été, la chaleur la plus intense. Les cigarales chantent à pleins poumons.',
        haiku: '大暑や　蝉の声満つ　寺の庭'
    },

    // ===== AUTOMNE (秋 Aki) =====
    {
        id: 'rikka-aki', kanji: '立秋', name: 'Rikka', nameFr: 'Début de l\'Automne',
        month: 8, day: 7, season: 'aki',
        color: '#b84a2a', colorDim: '#8a3a1d', particle: 'maple',
        desc: 'L\'automne pointe malgré la chaleur. Les premiers indices dans le vent du soir.',
        haiku: '立秋や　夕風涼し　虫の声'
    },
    {
        id: 'shosho-aki', kanji: '処暑', name: 'Shosho', nameFr: 'Fin des Chaleurs',
        month: 8, day: 23, season: 'aki',
        color: '#e8a33d', colorDim: '#b87a2d', particle: 'maple',
        desc: 'La chaleur diminue. Les nuit deviennent plus douces, les insectes changent de chant.',
        haiku: '処暑過ぎ　虫の音色の　変わりけり'
    },
    {
        id: 'hakuro', kanji: '白露', name: 'Hakuro', nameFr: 'Rosée Blanche',
        month: 9, day: 7, season: 'aki',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'dew',
        desc: 'La rosée du matin brille comme des perles blanches sur les herbes d\'automne.',
        haiku: '白露や　草の上の珠　朝の光'
    },
    {
        id: 'shubun', kanji: '秋分', name: 'Shūbun', nameFr: 'Équinoxe d\'Automne',
        month: 9, day: 23, season: 'aki',
        color: '#b84a2a', colorDim: '#8a3a1d', particle: 'maple',
        desc: 'Jour et nuit sont égaux. C\'est le temps du Tsukimi, la contemplation de la lune.',
        haiku: '秋分や　月見団子を　供えけり'
    },
    {
        id: 'kanro', kanji: '寒露', name: 'Kanro', nameFr: 'Rosée Froide',
        month: 10, day: 8, season: 'aki',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'dew',
        desc: 'La rosée devient froide. Les chrysanthèmes s\'ouvrent, annonçant la fin des récoltes.',
        haiku: '寒露や　菊の花開く　籬の辺'
    },
    {
        id: 'soko', kanji: '霜降', name: 'Sōkō', nameFr: 'Descente du Givre',
        month: 10, day: 23, season: 'aki',
        color: '#c9a962', colorDim: '#8a7440', particle: 'frost',
        desc: 'Le givre commence à se former le matin. Les érables rougissent de plus belle.',
        haiku: '霜降や　もみぢ葉重ね　山は錦'
    },

    // ===== HIVER (冬 Fuyu) =====
    {
        id: 'ritto', kanji: '立冬', name: 'Rittō', nameFr: 'Début de l\'Hiver',
        month: 11, day: 7, season: 'fuyu',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'snow',
        desc: 'L\'hiver s\'installe. Les premiers flocons peuvent tomber sur les sommets.',
        haiku: '立冬や　山に初冠　雪の雲'
    },
    {
        id: 'shosetsu', kanji: '小雪', name: 'Shōsetsu', nameFr: 'Petite Neige',
        month: 11, day: 22, season: 'fuyu',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'snow',
        desc: 'Les premières neiges tombent sans tenir. L\'air se fait plus piquant.',
        haiku: '小雪や　舞ひ散る花の　如くなり'
    },
    {
        id: 'taisetsu', kanji: '大雪', name: 'Taisetsu', nameFr: 'Grande Neige',
        month: 12, day: 7, season: 'fuyu',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'snow',
        desc: 'La neige s\'installe durablement. Le monde se couvrent d\'un manteau blanc.',
        haiku: '大雪や　銀世界なる　朝の窓'
    },
    {
        id: 'toji', kanji: '冬至', name: 'Tōji', nameFr: 'Solstice d\'Hiver',
        month: 12, day: 22, season: 'fuyu',
        color: '#2a3a5a', colorDim: '#1a2a3a', particle: 'snow',
        desc: 'La nuit la plus longue de l\'année. On prend un bain de yuzu pour se réchauffer.',
        haiku: '冬至や　柚子湯に浸る　夜半かな'
    },
    {
        id: 'shokan', kanji: '小寒', name: 'Shōkan', nameFr: 'Petit Froid',
        month: 1, day: 5, season: 'fuyu',
        color: '#8ab4c9', colorDim: '#5a7a8a', particle: 'snow',
        desc: 'Le froid s\'intensifie. C\'est le début du "kangeiko", l\'entraînement du grand froid.',
        haiku: '小寒や　寒稽古する　声凛々'
    },
    {
        id: 'daikan', kanji: '大寒', name: 'Daikan', nameFr: 'Grand Froid',
        month: 1, day: 20, season: 'fuyu',
        color: '#2a3a5a', colorDim: '#1a2a3a', particle: 'snow',
        desc: 'Le cœur de l\'hiver, le froid le plus intense de l\'année. Puis le printemps reviendra.',
        haiku: '大寒や　氷の音して　池の面'
    },
];

// Season metadata
const SEASONS = {
    haru:  { name: 'Printemps', kanji: '春', romaji: 'Haru',  bgTint: 'rgba(232,160,180,0.03)', accent: '#e8a0b4' },
    natsu: { name: 'Été',       kanji: '夏', romaji: 'Natsu', bgTint: 'rgba(74,158,92,0.03)',  accent: '#4a9e5c' },
    aki:   { name: 'Automne',   kanji: '秋', romaji: 'Aki',   bgTint: 'rgba(184,74,42,0.03)',  accent: '#b84a2a' },
    fuyu:  { name: 'Hiver',     kanji: '冬', romaji: 'Fuyu',  bgTint: 'rgba(138,180,201,0.03)',accent: '#8ab4c9' },
};

// Particle type metadata
const PARTICLE_TYPES = {
    sakura:  { symbols: ['🌸', '✿', '❀'], colors: ['#e8a0b4', '#f5c6d0', '#d98a9a'] },
    rain:    { symbols: ['💧', '′', '╱'], colors: ['#8ab4c9', '#aaccdd', '#6a8a9a'] },
    leaf:    { symbols: ['🍃', '❧', '☘'], colors: ['#4a9e5c', '#6aba7c', '#2d6a3d'] },
    pollen:  { symbols: ['✦', '·', '∘'], colors: ['#c9a962', '#e8d5a3', '#8a7440'] },
    firefly: { symbols: ['✦', '⋆', '•'], colors: ['#e8d55a', '#fff4a0', '#c9b93d'], glow: true },
    maple:   { symbols: ['🍁', '❧', '🍂'], colors: ['#b84a2a', '#d96a3a', '#8a3a1d'] },
    dew:     { symbols: ['○', '●', '◌'], colors: ['#8ab4c9', '#aaccdd', '#cce4ee'] },
    frost:   { symbols: ['❄', '✻', '✳'], colors: ['#cce4ee', '#aaccdd', '#ffffff'] },
    snow:    { symbols: ['❄', '❅', '❆'], colors: ['#ffffff', '#cce4ee', '#aaccdd'] },
};

/**
 * Get the current sekki based on today's date.
 * For each sekki, finds its most recent occurrence (this year or last year).
 * The current sekki is the one with the most recent start date <= today.
 * This elegantly handles year boundaries (January sekki belong to winter).
 */
function getCurrentSekki(date = new Date()) {
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    let best = null;
    let bestDate = null;

    for (const s of SEKKI) {
        // s.month is 1-indexed (1=January), Date constructor is 0-indexed
        let sekkiDate = new Date(today.getFullYear(), s.month - 1, s.day);
        if (sekkiDate > today) {
            sekkiDate = new Date(today.getFullYear() - 1, s.month - 1, s.day);
        }
        if (!bestDate || sekkiDate > bestDate) {
            bestDate = sekkiDate;
            best = s;
        }
    }
    return best;
}

/**
 * Get the next sekki and days remaining until it starts.
 */
function getNextSekki(date = new Date()) {
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const current = getCurrentSekki(today);

    let best = null;
    let bestDate = null;

    for (const s of SEKKI) {
        if (s.id === current.id) continue;
        let sekkiDate = new Date(today.getFullYear(), s.month - 1, s.day);
        if (sekkiDate <= today) {
            sekkiDate = new Date(today.getFullYear() + 1, s.month - 1, s.day);
        }
        if (!bestDate || sekkiDate < bestDate) {
            bestDate = sekkiDate;
            best = s;
        }
    }

    const daysRemaining = Math.ceil((bestDate - today) / (1000 * 60 * 60 * 24));
    return { sekki: best, daysRemaining, date: bestDate };
}

/**
 * Get progress through the current sekki.
 */
function getSekkiProgress(date = new Date()) {
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const current = getCurrentSekki(today);
    const next = getNextSekki(today);

    let startDate = new Date(today.getFullYear(), current.month - 1, current.day);
    if (startDate > today) {
        startDate = new Date(today.getFullYear() - 1, current.month - 1, current.day);
    }

    const totalDays = Math.round((next.date - startDate) / (1000 * 60 * 60 * 24));
    const elapsed = Math.round((today - startDate) / (1000 * 60 * 60 * 24));
    const remaining = Math.max(0, totalDays - elapsed);

    return {
        elapsed,
        total: totalDays,
        remaining,
        percent: Math.min(100, Math.round((elapsed / totalDays) * 100)),
    };
}
