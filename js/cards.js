/* =================================================
   KAMI & YOKAI — Card Database v3 (definitive)
   48 cards: kami, yokai, tsukumogami, yūrei,
   Shichifukujin set. All public domain folklore.
   ================================================= */

const RARITY = {
    COMMON:    { id: 'common',    name: 'Commun',    weight: 55, color: '#8a8a8a' },
    UNCOMMON:  { id: 'uncommon',  name: 'Inhabituel', weight: 25, color: '#4a9e5c' },
    RARE:      { id: 'rare',      name: 'Rare',       weight: 12, color: '#4a7ebb' },
    EPIC:      { id: 'epic',      name: 'Épique',     weight: 6,  color: '#9b59b6' },
    LEGENDARY: { id: 'legendary', name: 'Légendaire', weight: 1.8, color: '#e8a33d' },
    MYTHIC:    { id: 'mythic',    name: 'Mythique',   weight: 0.2, color: '#e85555' },
};

const CARD_TYPE = {
    KAMI:       { id: 'kami',       name: 'Kami',       kanji: '神' },
    YOKAI:      { id: 'yokai',      name: 'Yōkai',      kanji: '妖' },
    TSUKUMOGAMI:{ id: 'tsukumogami',name: 'Tsukumogami',kanji: '付' },
    YUREI:      { id: 'yurei',      name: 'Yūrei',      kanji: '幽' },
};

const CARDS = [
    // ===== COMMON =====
    {
        id: 'zashiki-warashi', name: 'Zashiki-warashi', nameJp: '座敷童子',
        type: 'yokai', rarity: 'common', emoji: '👧',
        desc: 'Esprit domestique espiègle qui apporte la fortune aux foyers qu\'il habite.',
        lore: '"Là où réside le Zashiki-warashi, la richesse ne manque jamais. Mais gare à celui qui le chasse : la ruine s\'ensuit."',
    },
    {
        id: 'kappa', name: 'Kappa', nameJp: '河童',
        type: 'yokai', rarity: 'common', emoji: '🐢',
        desc: 'Créature aquatique farceuse, amateur de concombres et de sumo.',
        lore: '"Une courbette lui videra la tête de son eau et lui prendra toute son énergie."',
    },
    {
        id: 'tanuki', name: 'Tanuki', nameJp: '狸',
        type: 'yokai', rarity: 'common', emoji: '🦝',
        desc: 'Esprit blaireau maître du déguisement et de la transformation.',
        lore: '"Une feuille sur le front, et le Tanuki devient ce qu\'il veut."',
    },
    {
        id: 'kamaitachi', name: 'Kamaitachi', nameJp: '鎌鼬',
        type: 'yokai', rarity: 'common', emoji: '🌪️',
        desc: 'Esprit belette qui chevauche les rafales de vent avec des lames pour griffes.',
        lore: '"Le premier vous renverse, le second vous lacère, le troisième panse vos plaies."',
    },
    {
        id: 'yama-uba', name: 'Yama-uba', nameJp: '山姥',
        type: 'yokai', rarity: 'common', emoji: '🧙‍♀️',
        desc: 'Sorcière des montagnes qui hante les sentiers isolés.',
        lore: '"On dit qu\'elle offre l\'hospitalité aux voyageurs égarés. On dit aussi beaucoup d\'autres choses..."',
    },
    {
        id: 'bake-zori', name: 'Bake-zōri', nameJp: '化け草履',
        type: 'tsukumogami', rarity: 'common', emoji: '👡',
        desc: 'Vieilles sandales de paille qui ont pris vie après cent ans de service.',
        lore: '"Les objets abandonnés avec ingratitude peuvent se venger. Les Bake-zōri poursuivent ceux qui les jettent sans remerciement."',
    },

    // ===== UNCOMMON =====
    {
        id: 'kitsune', name: 'Kitsune', nameJp: '狐',
        type: 'yokai', rarity: 'uncommon', emoji: '🦊',
        desc: 'Renard esprit doué de magie illusionniste, messager d\'Inari.',
        lore: '"Plus ses queues sont nombreuses, plus sa sagesse est grande. Un Kitsune centenaire peut avoir jusqu\'à neuf queues."',
    },
    {
        id: 'tengu', name: 'Tengu', nameJp: '天狗',
        type: 'yokai', rarity: 'uncommon', emoji: '👺',
        desc: 'Guerrier corbeau au nez long, maître incontesté des arts martiaux.',
        lore: '"Celui qui cherche la voie de l\'épée doit d\'abord survivre à l\'enseignement du Tengu."',
    },
    {
        id: 'oni', name: 'Oni', nameJp: '鬼',
        type: 'yokai', rarity: 'uncommon', emoji: '😈',
        desc: 'Démon cornu à la force colossale, portant un kanabō clouté.',
        lore: '"Lors de Setsubun, on leur lance des haricots en criant \'Oni wa soto, fuku wa uchi\' — démons dehors, chance dedans."',
    },
    {
        id: 'yuki-onna', name: 'Yuki-onna', nameJp: '雪女',
        type: 'yokai', rarity: 'uncommon', emoji: '❄️',
        desc: 'Esprit de la neige d\'une beauté glaciale, apparition des nuits d\'hiver.',
        lore: '"Elle souffle sa glace mortelle sur les égarés. Pourtant, certains contes la dépeignent capable d\'amour."',
    },
    {
        id: 'kasa-obake', name: 'Kasa-obake', nameJp: '唐傘お化け',
        type: 'tsukumogami', rarity: 'uncommon', emoji: '☂️',
        desc: 'Vieux parapluie à une jambe qui saute joyeusement dans la pluie.',
        lore: '"Le plus inoffensif des tsukumogami. Il adore la pluie et n\'a qu\'un œil et une langue qui pend."',
    },
    {
        id: 'chouchin-obake', name: 'Chōchin-obake', nameJp: '提灯お化け',
        type: 'tsukumogami', rarity: 'uncommon', emoji: '🏮',
        desc: 'Lanterne de papier abandonnée qui souffle des flammes bleues.',
        lore: '"Les lanternes jetées sans cérémonie peuvent garder rancune. On lesapaise en leur offrant une dernière nuit de lumière."',
    },

    // ===== RARE =====
    {
        id: 'inari', name: 'Inari', nameJp: '稲荷神',
        type: 'kami', rarity: 'rare', emoji: '⛩️',
        desc: 'Kami du riz, de la prospérité et des renards, aux formes multiples.',
        lore: '"Des milliers de sanctuaires lui sont dédiés, gardés par des statues de renards aux bavoirs rouges."',
    },
    {
        id: 'tenjin', name: 'Tenjin', nameJp: '天神',
        type: 'kami', rarity: 'rare', emoji: '📚',
        desc: 'Kami de la connaissance, esprit de Sugawara no Michizane.',
        lore: '"Les étudiants lui adressent leurs prières avant les examens. Les pruniers fleurissent en son honneur."',
    },
    {
        id: 'benzaiten', name: 'Benzaiten', nameJp: '弁財天',
        type: 'kami', rarity: 'rare', emoji: '🎵', set: 'shichifukujin',
        desc: 'Seule femme des Sept Dieux de la Chance. Déesse de la musique, des arts et de l\'éloquence.',
        lore: '"Elle joue du biwa et fait danser les dragons. Son sanctuaire sur l\'île d\'Enoshima attire musiciens et artistes."',
    },
    {
        id: 'ebisu', name: 'Ebisu', nameJp: '恵比寿',
        type: 'kami', rarity: 'rare', emoji: '🎣', set: 'shichifukujin',
        desc: 'Dieu de la Chance des pêcheurs et du commerce. L\'un des Sept Dieux de la Chance, d\'ascendance japonaise pure.',
        lore: '"Sourd mais souriant, il porte une canne à pêche et un pagre sous le bras. Les marchands l\'invoquent pour les bonnes affaires."',
    },
    {
        id: 'daikokuten', name: 'Daikokuten', nameJp: '大黒天',
        type: 'kami', rarity: 'rare', emoji: '🍚', set: 'shichifukujin',
        desc: 'Dieu de la Chance de la richesse et de l\'agriculture, au visage souriant et au sac sans fond.',
        lore: '"Posé sur des ballots de riz, un marteau magique à la main. Il fait croître les richesses comme les récoltes."',
    },
    {
        id: 'nurikabe', name: 'Nurikabe', nameJp: 'ぬりかべ',
        type: 'yokai', rarity: 'rare', emoji: '🧱',
        desc: 'Mur invisible qui bloque les voyageurs sur les chemins nocturnes.',
        lore: '"Impossible de le contourner. La seule issue : attendre qu\'il s\'ennuie et s\'en aille."',
    },
    {
        id: 'biwa-bokuboku', name: 'Biwa-bokuboku', nameJp: '琵琶牧々',
        type: 'tsukumogami', rarity: 'rare', emoji: '🪕',
        desc: 'Vieux luth biwa devenu esprit, qui joue de lui-même la nuit.',
        lore: '"De son instrument s\'échappe une musique mélancolique. On dit qu\'il joue pour les masters qu\'il a servis."',
    },
    {
        id: 'onryo', name: 'Onryō', nameJp: '怨霊',
        type: 'yurei', rarity: 'rare', emoji: '👻',
        desc: 'Esprit vengeur d\'une personne morte dans la haine ou le désespoir.',
        lore: '"Vêtu de blanc, cheveux noirs défaits. Sa vengeance frappe quiconque croise son chemin, coupable ou non."',
    },
    {
        id: 'ubume', name: 'Ubume', nameJp: '産女',
        type: 'yurei', rarity: 'rare', emoji: '🤱',
        desc: 'Esprit d\'une mère morte en couches, qui revient acheter des douceurs pour son enfant.',
        lore: '"Les pièces qu\'elle donne se transforment en feuilles mortes. Son amour survit à la mort, mais pas à l\'aube."',
    },

    // ===== EPIC =====
    {
        id: 'raijin', name: 'Raijin', nameJp: '雷神',
        type: 'kami', rarity: 'epic', emoji: '⚡',
        desc: 'Kami du tonnerre et de la foudre, tambourinant sur ses tambours célestes.',
        lore: '"Quand gronde le tonnerre en été, on cache son nombril pour ne pas qu\'il le dévore."',
    },
    {
        id: 'fujin', name: 'Fujin', nameJp: '風神',
        type: 'kami', rarity: 'epic', emoji: '🍃',
        desc: 'Kami du vent, frère jumeau de Raijin, portant un sac des bourrasques.',
        lore: '"D\'un signe de son sac, il déchaîne les tempêtes ou apaise les cieux."',
    },
    {
        id: 'tsukuyomi', name: 'Tsukuyomi', nameJp: '月読命',
        type: 'kami', rarity: 'epic', emoji: '🌙',
        desc: 'Kami de la lune et du temps, frère d\'Amaterasu et de Susanoo.',
        lore: '"Il compte les jours et mesure les nuits. Son regard froid éclaire le chemin des âmes."',
    },
    {
        id: 'bishamonten', name: 'Bishamonten', nameJp: '毘沙門天',
        type: 'kami', rarity: 'epic', emoji: '🗡️', set: 'shichifukujin',
        desc: 'Dieu de la Chance guerrier, protecteur des foyers et vainqueur des démons. Porte une pagode sur la paume.',
        lore: '"L\'un des Quatre Rois Célestes. Son visage feroce inspire autant la crainte que la confiance."',
    },
    {
        id: 'fukurokuju', name: 'Fukurokuju', nameJp: '福禄寿',
        type: 'kami', rarity: 'epic', emoji: '🧠', set: 'shichifukujin',
        desc: 'Dieu de la Chance de la sagesse et de la longévité, au front proéminent.',
        lore: '"Son nom unit bonheur (fuku), prospérité (roku) et longévité (ju). Il est souvent accompagné d\'une grue et d\'une tortue."',
    },
    {
        id: 'okiku', name: 'Okiku', nameJp: 'お菊',
        type: 'yurei', rarity: 'epic', emoji: '🍽️',
        desc: 'Fantôme de la servante du château de Himeji, qui compte eternellement les assiettes précieuses.',
        lore: '"\'Une... deux... trois...\' Elle compte jusqu\'à neuf, car la dixième assiette fut brisée. Son comptage hantera à jamais le puits."',
    },
    {
        id: 'goryo', name: 'Goryō', nameJp: '御霊',
        type: 'yurei', rarity: 'epic', emoji: '💀',
        desc: 'Esprit vengeur d\'un noble mort injustement, capable de causer épidémies et catastrophes.',
        lore: '"On les apaise par des festivals — les matsuri sont nés pour calmer leur colère. Le Gion Matsuri en est un exemple."',
    },
    {
        id: 'morinji-okama', name: 'Morinji-no-okama', nameJp: '守林院の釜',
        type: 'tsukumogami', rarity: 'epic', emoji: '🫖',
        desc: 'Bouilloire magique du temple Morinji, ancienne forme d\'un tanuki moine.',
        lore: '"Le moine tanuki se transforma en bouilloire pour méditer. Quand on la fait bouillir, elle projette des feuilles et des pièces d\'or."',
    },

    // ===== LEGENDARY =====
    {
        id: 'amaterasu', name: 'Amaterasu', nameJp: '天照大神',
        type: 'kami', rarity: 'legendary', emoji: '☀️',
        desc: 'Grande kami du soleil, souveraine du paradis céleste et ancêtre de la lignée impériale.',
        lore: '"Quand elle se cacha dans une grotte, le monde plongea dans les ténèbres. Huit millions de kami durent user de ruse pour la faire sortir."',
    },
    {
        id: 'susanoo', name: 'Susanoo', nameJp: '須佐之男命',
        type: 'kami', rarity: 'legendary', emoji: '⛈️',
        desc: 'Kami des tempêtes et des océans, vainqueur du serpent Yamata no Orochi.',
        lore: '"De ses larmes naquirent les rivières. De sa colère, les tempêtes. De son épée, la paix des provinces."',
    },
    {
        id: 'yamata-orochi', name: 'Yamata no Orochi', nameJp: '八岐大蛇',
        type: 'yokai', rarity: 'legendary', emoji: '🐍',
        desc: 'Serpent colossal à huit têtes et huit queues, fléau des provinces d\'Izumo.',
        lore: '"Ses yeux sont des lanternes rougeoyantes. Huit vallées, huit têtes, une seule fin : l\'épée de Susanoo."',
    },
    {
        id: 'kagutsuchi', name: 'Kagutsuchi', nameJp: '迦具土神',
        type: 'kami', rarity: 'legendary', emoji: '🔥',
        desc: 'Kami du feu dont la naissance brûla sa mère Izanami.',
        lore: '"Décapité par son père en deuil, son sang donna naissance à des myriades de divinités."',
    },
    {
        id: 'ryujin', name: 'Ryūjin', nameJp: '龍神',
        type: 'kami', rarity: 'legendary', emoji: '🐉',
        desc: 'Roi dragon des mers, maître du palais sous-marin Ryūgū-jō et des marées.',
        lore: '"Des perles de marée à la couronne de corail, tout dans son palais est fait des trésors des profondeurs."',
    },
    {
        id: 'jurojin', name: 'Jurōjin', nameJp: '寿老人',
        type: 'kami', rarity: 'legendary', emoji: '📜', set: 'shichifukujin',
        desc: 'Dieu de la Chance de la longévité, au long crâne chauve. Basé sur une figure historique.',
        lore: '"Il porte un bâton auquel est attachée la rouleau de la sagesse du monde. Les grues et les tortues, symboles de longue vie, le suivent."',
    },
    {
        id: 'hotei', name: 'Hotei', nameJp: '布袋',
        type: 'kami', rarity: 'legendary', emoji: '😂', set: 'shichifukujin',
        desc: 'Dieu de la Chance de la joie et de l\'abondance, moine bouddhiste au ventre rebondi.',
        lore: '"Son sac ne se vide jamais. Les enfants lui touchent le ventre pour la chance. C\'est lui, le \'Bouddha riant\' que l\'on connaît en Occident."',
    },

    // ===== MYTHIC =====
    {
        id: 'izanami-izanagi', name: 'Izanami & Izanagi', nameJp: 'イザナミ・イザナギ',
        type: 'kami', rarity: 'mythic', emoji: '🪞',
        desc: 'Les premiers kami, créateurs du Japon. Leur amour et leur séparation donnèrent naissance au monde.',
        lore: '"De leur lance trempée dans l\'océan primordial goutta la première île. De leur union naquirent les kami, les hommes et les îles du Japon."',
    },
    {
        id: 'shuten-doji', name: 'Shuten-dōji', nameJp: '酒呑童子',
        type: 'yokai', rarity: 'mythic', emoji: '🍶',
        desc: 'Roi des Oni, démon de l\'ivresse au château de Rashōmon, au pouvoir sans égal.',
        lore: '"Son sake n\'est pas fait de riz, mais des espoirs des hommes. Une goutte suffit à oublier son nom, sa vie, son âme."',
    },
    {
        id: 'kue', name: 'Kue', nameJp: '鵺',
        type: 'yokai', rarity: 'mythic', emoji: '🦅',
        desc: 'Chimère impériale : tête de singe, corps de tanuki, queue de serpent, voix de rossignol.',
        lore: '"Ses cris déchirent les nuits de Kyoto. Il fallut tout l\'archer Minamoto no Yorimasa pour abattre cette abomination."',
    },

    // ===== EXTENSION 1 : "LES CENT ESPRITS" — 25 cartes =====

    // --- COMMON (4) ---
    {
        id: 'azuki-arai', name: 'Azuki-arai', nameJp: '小豆洗い',
        type: 'yokai', rarity: 'common', emoji: '🫧',
        desc: 'Esprit invisible qui lave des haricots azuki dans les rivières, la nuit.',
        lore: '"On ne le voit jamais, seulement on l\'entend : \'chac-chac-chac\' dans l\'eau sombre. Si tu réponds, il ne reviendra jamais."',
    },
    {
        id: 'betobeto-san', name: 'Betobeto-san', nameJp: 'べとべとさん',
        type: 'yokai', rarity: 'common', emoji: '👣',
        desc: 'Esprit qui suit les voyageurs nocturnes en imitant leurs pas.',
        lore: '"Derrière toi sur le chemin sombre, des pas qui se superposent aux tiens. Ne te retourne pas. Laisse-le te suivre jusqu\'à chez toi."',
    },
    {
        id: 'akaname', name: 'Akaname', nameJp: '垢なめ',
        type: 'yokai', rarity: 'common', emoji: '👅',
        desc: 'Petite créature qui lèche la crasse oubliée dans les salles de bain sales.',
        lore: '"Il ne représente aucun danger, sauf pour ta dignité. Une salle de bain propre le prive de nourriture — c\'est sa seule faiblesse."',
    },
    {
        id: 'tofu-kozo', name: 'Tofu-kozō', nameJp: '豆腐小僧',
        type: 'yokai', rarity: 'common', emoji: '⬜',
        desc: 'Petit esprit blanc et tremblotant qui se promène la nuit en portant du tofu.',
        lore: '"Fragile comme le tofu qu\'il porte. Une legsère brise peut le disperser. On dit qu\'il est né des tofu oubliés sur les autels."',
    },

    // --- UNCOMMON (4) ---
    {
        id: 'noppera-bo', name: 'Noppera-bō', nameJp: 'のっぺらぼう',
        type: 'yokai', rarity: 'uncommon', emoji: '👤',
        desc: 'Esprit sans visage qui emprunte l\'apparence de proches avant de révéler son vide.',
        lore: '"Il marche comme un ami, parle comme un ami. Puis il se frotte le visage... et il n\'y a plus rien. Ni yeux, ni nez, ni bouche. Juste du vide."',
    },
    {
        id: 'okuri-inu', name: 'Okuri-inu', nameJp: '送り犬',
        type: 'yokai', rarity: 'uncommon', emoji: '🐕',
        desc: 'Chien spectral qui escort les voyageurs sur les routes de montagne isolées.',
        lore: '"Il te suit sans jamais attaquer. Mais si tu trébuches ou montres de la peur, il se jette sur toi. Reste debout, reste calme."',
    },
    {
        id: 'nurarihyon', name: 'Nurarihyon', nameJp: 'ぬらりひょん',
        type: 'yokai', rarity: 'uncommon', emoji: '🎩',
        desc: 'Seigneur des yōkai qui s\'invite sans façon dans les demeures et s\'y installe.',
        lore: '"Il entre chez toi sans être invité et s\'installe comme chez lui. Les autres yōkai le respectent comme leur chef — le Grand Seigneur des Ombres."',
    },
    {
        id: 'waira', name: 'Waira', nameJp: 'わいら',
        type: 'yokai', rarity: 'uncommon', emoji: '🌨️',
        desc: 'Esprit de la neige qui prend l\'apparence d\'un enfant pour attirer les voyageurs.',
        lore: '"Un petit garçon seul dans la tempête de neige, qui tend les bras. Si tu t\'approches pour l\'aider, le froid de son corps te gèle sur place."',
    },

    // --- RARE (5) ---
    {
        id: 'nekomata', name: 'Nekomata', nameJp: '猫又',
        type: 'yokai', rarity: 'rare', emoji: '🐈‍⬛',
        desc: 'Chat à la queue fourchue doué de nécromancie et de danse mortelle.',
        lore: '"Les vieux chats dont la queue se divise en deux deviennent des Nekomata. Ils dansent sur les cadavres et contrôlent les morts qu\'ils ont dévorés."',
    },
    {
        id: 'ittan-momen', name: 'Ittan-momen', nameJp: '一反木綿',
        type: 'yokai', rarity: 'rare', emoji: '🧣',
        desc: 'Rouleau de coton volant qui attaque en enveloppant les visages des voyageurs.',
        lore: '"Un tissu de trois mètres qui vole la nuit dans la préfecture de Kagoshima. Il se colle au visage et aspire la chaleur du corps jusqu\'à l\'asphyxie."',
    },
    {
        id: 'mikoshi-nyudo', name: 'Mikoshi-nyūdō', nameJp: '見越入道',
        type: 'yokai', rarity: 'rare', emoji: '🧘',
        desc: 'Moine géant au cou extensible qui espionne par-dessus les écrans et les murs.',
        lore: '"D\'abord tu vois ses yeux au-dessus du paravent. Puis son visage descend, souriant. Son cou s\'allonge de plus en plus jusqu\'à toi."',
    },
    {
        id: 'sukunahikona', name: 'Sukunahikona', nameJp: '少彦名',
        type: 'kami', rarity: 'rare', emoji: '🌿',
        desc: 'Petit kami de la médecine et des sources chaudes, compagnon d\'Ōkuninushi.',
        lore: '"Aussi petit qu\'un grain de millet, il navigue dans une coquille de mousse. Il enseigna aux hommes l\'art de guérir et de préparer les onguents."',
    },
    {
        id: 'kameosa', name: 'Kameosa', nameJp: 'かめおさ',
        type: 'tsukumogami', rarity: 'rare', emoji: '🏺',
        desc: 'Vieille jarre à saké devenue esprit, qui offre des boissons aux voyageurs perdus.',
        lore: '"Cent ans de saké dans une jarre, et l\'esprit s\'éveille. Elle propose son contenu à ceux qui se sont égarés — mais le saké des tsukumogami enivre l\'âme."',
    },

    // --- EPIC (8) ---
    {
        id: 'tsuchigumo', name: 'Tsuchigumo', nameJp: '土蜘蛛',
        type: 'yokai', rarity: 'epic', emoji: '🕷️',
        desc: 'Araignée colossale du sol qui tisse des pièges souterrains dans les provinces lointaines.',
        lore: '"Dans les provinces rebelles à la cour impériale, les Tsuchigumo tissent leurs toiles souterraines. Il fallut une armée entière pour les vaincre."',
    },
    {
        id: 'umibozu', name: 'Umibōzu', nameJp: '海坊主',
        type: 'yokai', rarity: 'epic', emoji: '🌊',
        desc: 'Moine marin colossal qui émergent des vagues pour détruire les navires.',
        lore: '"Quand la mer se calme trop soudainement, méfie-toi. Une silhouette massive émerge, bras levés. Elle demande une cuve — remplis-la par le bas et elle noie tout."',
    },
    {
        id: 'futakuchi-onna', name: 'Futakuchi-onna', nameJp: '二口女',
        type: 'yokai', rarity: 'epic', emoji: '👄',
        desc: 'Femme maudite avec une seconde bouche dans le dos de la tête, qui dévore tout.',
        lore: '"La bouche du dos murmure des insultes et mord les cheveux pour se nourrir. Elle mange le double, et pourtant la femme maigrit de plus en plus."',
    },
    {
        id: 'sarutahiko', name: 'Sarutahiko', nameJp: '猿田彦',
        type: 'kami', rarity: 'epic', emoji: '🧭',
        desc: 'Kami des carrefours et des chemins, au nez long qui illumine la route des dieux.',
        lore: '"Son nez rougeoyant éclairait le chemin de Takamagahara jusqu\'à la terre. Il guida Ninigi-no-Mikoto dans sa descente céleste — et épousa la danseuse Ame-no-Uzume."',
    },
    {
        id: 'ame-no-uzume', name: 'Ame-no-Uzume', nameJp: '天鈿女命',
        type: 'kami', rarity: 'epic', emoji: '💃',
        desc: 'Kami de l\'aube, de la danse et de la joie, qui fit rire les dieux pour sortir Amaterasu de sa grotte.',
        lore: '"Elle dansa si follement qu\'elle en perdit ses vêtements. Les huit millions de kami éclatèrent de rire — et Amaterasu, curieuse, sortit de sa grotte. Le soleil revint."',
    },
    {
        id: 'takemikazuchi', name: 'Takemikazuchi', nameJp: '武甕槌',
        type: 'kami', rarity: 'epic', emoji: '🗡️',
        desc: 'Kami du tonnerre et de l\'épée, né du sang de Kagutsuchi, maître des arts martiaux.',
        lore: '"Quand Izanagi décapita Kagutsuchi, le sang jailli sur son épée donna naissance à Takemikazuchi. Sa lame tonne encore dans les cieux."',
    },
    {
        id: 'ungaikyo', name: 'Ungaikyō', nameJp: '雲外鏡',
        type: 'tsukumogami', rarity: 'epic', emoji: '🪞',
        desc: 'Miroir ancien devenu esprit, qui montre non pas le visage mais le cœur de celui qui regarde.',
        lore: '"Après cent ans de reflets, le miroir s\'éveille. Il ne montre plus ton visage, mais tes intentions cachées. Peu supportent sa vérité."',
    },
    {
        id: 'otsuyu', name: 'Otsuyu', nameJp: 'お露',
        type: 'yurei', rarity: 'epic', emoji: '💧',
        desc: 'Fantôme de la servante aimée, l\'un des Trois Grands Yūrei du Japon avec Okiku et Oiwa.',
        lore: '"Morte d\'amour non partagé, elle hante la lanterne de pierre où elle attendait son bien-aimé. Les nuits de pluie, on entend ses sanglots dans l\'eau."',
    },

    // --- LEGENDARY (4) ---
    {
        id: 'gashadokuro', name: 'Gashadokuro', nameJp: 'がしゃどくろ',
        type: 'yokai', rarity: 'legendary', emoji: '💀',
        desc: 'Squelette géant formé des os de ceux morts sans sépulture, quinze fois plus grand qu\'un homme.',
        lore: '"Après les famines et les batailles, les os oubliés s\'assemblent dans la rancune. Un bourdonnement dans les oreilles annonce sa venue. Il mord la tête et boit le sang."',
    },
    {
        id: 'hachiman', name: 'Hachiman', nameJp: '八幡神',
        type: 'kami', rarity: 'legendary', emoji: '🏹',
        desc: 'Kami du guerre et des archers, protecteur du Japon et de la lignée impériale.',
        lore: '"Dieu synchrétique du bouddhisme et du shintoïsme. Les samouraïs portaient son étendard. Des millions de sanctuaires lui sont dédiés à travers le Japon."',
    },
    {
        id: 'okuninushi', name: 'Ōkuninushi', nameJp: '大国主',
        type: 'kami', rarity: 'legendary', emoji: '🏔️',
        desc: 'Grande kami de la nation, constructeur du monde terrestre et maître des relations.',
        lore: '"Il parcourut le Japon pour le créer et le pacifier. Sa générosité lui valut de nombreuses épouses, et sa sagesse fit de lui le seigneur d\'Izumo."',
    },
    {
        id: 'oiwa', name: 'Oiwa', nameJp: 'お岩',
        type: 'yurei', rarity: 'legendary', emoji: '😱',
        desc: 'Le fantôme le plus célèbre du Japon, trahi et empoisonné par son mari dans le Yotsuya Kaidan.',
        lore: '"Son visage se dissolvait par le poison, ses cheveux tombaient. Revenant en onryō, elle hante toute actrice qui joue son rôle. Son rire se brise dans les théâtres."',
    },
];

// ===== EXTENSIONS (monthly content drops) =====
// Structure for adding new card sets over time.
// Each extension groups cards thematically and can have its own pack.
const EXTENSIONS = [
    {
        id: 'base-set',
        name: 'Set de Base',
        nameJp: '基本',
        description: 'Les Cent Esprits — la collection fondatrice du sanctuaire.',
        icon: '⛩️',
        releaseDate: null, // Always available
        cardIds: null, // null = all cards without an extension tag
    },
    // Future extensions example:
    // {
    //     id: 'winter-spirits',
    //     name: 'Esprits de l\'Hiver',
    //     nameJp: '冬の精霊',
    //     description: 'Les esprits de la neige et du froid.',
    //     icon: '❄️',
    //     releaseDate: '2025-12-01',
    //     cardIds: ['yuki-onna', 'waira', /* ...new cards... */],
    // },
];

// ===== SETS =====
const SETS = [
    {
        id: 'shichifukujin',
        name: 'Shichifukujin',
        nameJp: '七福神',
        desc: 'Les Sept Dieux de la Chance',
        longDesc: 'Collectionner les 7 Dieux de la Chance — comme les netsuke traditionnels — accorde une bénédiction permanente : +15% de chance sur toutes les raretés.',
        cardIds: ['ebisu', 'daikokuten', 'bishamonten', 'benzaiten', 'fukurokuju', 'jurojin', 'hotei'],
        reward: { type: 'luck', value: 0.15, label: '+15% chance permanente' },
        icon: '🍀',
    },
];

// ===== HANAFUDA — 12 mois, 12 fleurs (card back themes) =====
const HANAFUDA_MONTHS = [
    { month: 0,  flower: 'Matsu',    kanji: '松', meaning: 'Pin',        color: '#2d4a2d' },
    { month: 1,  flower: 'Ume',      kanji: '梅', meaning: 'Prunier',    color: '#8a3a4a' },
    { month: 2,  flower: 'Sakura',   kanji: '桜', meaning: 'Cerisier',   color: '#c97a8a' },
    { month: 3,  flower: 'Fuji',     kanji: '藤', meaning: 'Glycine',    color: '#7a6a9a' },
    { month: 4,  flower: 'Ayame',    kanji: '菖蒲', meaning: 'Iris',     color: '#4a6a8a' },
    { month: 5,  flower: 'Botan',    kanji: '牡丹', meaning: 'Pivoine',  color: '#a84a5a' },
    { month: 6,  flower: 'Hagi',     kanji: '萩', meaning: 'Lespédéza',  color: '#8a5a7a' },
    { month: 7,  flower: 'Susuki',   kanji: '芒', meaning: 'Herbe à écus', color: '#9a8a4a' },
    { month: 8,  flower: 'Kiku',     kanji: '菊', meaning: 'Chrysanthème', color: '#c9a962' },
    { month: 9,  flower: 'Momiji',   kanji: '紅葉', meaning: 'Érable',   color: '#b84a2a' },
    { month: 10, flower: 'Yanagi',   kanji: '柳', meaning: 'Saule',      color: '#5a7a4a' },
    { month: 11, flower: 'Kiri',     kanji: '桐', meaning: 'Paulownia',  color: '#6a5a8a' },
];

// ===== SEASONAL PACKS (based on real date) =====
const SEASONAL_PACKS = [
    {
        id: 'shogatsu', name: 'Fukubukuro du Nouvel An', nameJp: '福袋',
        months: [0], desc: 'Le sac surprise du Nouvel An. Les kami de la chance y sont plus nombreux.',
        price: 300, cards: 4, guaranteedRare: true, bonusCurrency: 20,
        boostedType: 'kami', boostFactor: 2.0, visualClass: 'premium', seal: '福',
        cardBackMonth: 0,
    },
    {
        id: 'setsubun', name: 'Reliquaire de Setsubun', nameJp: '節分',
        months: [1], desc: '"Oni wa soto, fuku wa uchi !" Les démons se manifestent en masse — et les haricots de la chance avec eux.',
        price: 300, cards: 4, guaranteedRare: true, bonusCurrency: 20,
        boostedCards: ['oni', 'shuten-doji'], boostFactor: 3.0, visualClass: 'standard', seal: '豆',
        cardBackMonth: 1,
    },
    {
        id: 'hanami', name: 'Reliquaire du Hanami', nameJp: '花見',
        months: [2, 3], desc: 'Sous les cerisiers en fleurs, les esprits printaniers se révèlent. Éphémères comme les sakura.',
        price: 375, cards: 4, guaranteedRare: true, bonusCurrency: 30,
        boostedRarity: 'epic', boostFactor: 1.5, visualClass: 'premium', seal: '桜',
        cardBackMonth: 2,
    },
    {
        id: 'tanabata', name: 'Reliquaire de Tanabata', nameJp: '七夕',
        months: [6], desc: 'La nuit où Orihime et Hikoboshi se retrouvent. Écrivez votre vœu, les étoiles l\'exauceront peut-être.',
        price: 375, cards: 4, guaranteedRare: true, bonusCurrency: 30,
        boostedRarity: 'legendary', boostFactor: 1.8, visualClass: 'premium', seal: '星',
        cardBackMonth: 6,
    },
    {
        id: 'obon', name: 'Reliquaire d\'Obon', nameJp: 'お盆',
        months: [7], desc: 'Le retour des ancêtres. Les yūrei sont particulièrement actifs cette nuit-là...',
        price: 450, cards: 4, guaranteedRare: true, bonusCurrency: 40,
        boostedType: 'yurei', boostFactor: 3.0, visualClass: 'ultimate', seal: '盆',
        cardBackMonth: 7,
    },
    {
        id: 'tsukimi', name: 'Reliquaire du Tsukimi', nameJp: '月見',
        months: [8], desc: 'Contemplation de la pleine lune d\'automne. Tsukuyomi veille, et les probabilités mythiques s\'éveillent.',
        price: 600, cards: 4, guaranteedRare: true, guaranteedEpic: true, bonusCurrency: 50,
        boostedRarity: 'mythic', boostFactor: 3.0, visualClass: 'ultimate', seal: '月',
        cardBackMonth: 8,
    },
    {
        id: 'autumn', name: 'Reliquaire des Érables', nameJp: '紅葉',
        months: [9, 10], desc: 'Les momiji rougissent. Les tsukumogami sortent de leur sommeil automnal.',
        price: 375, cards: 4, guaranteedRare: true, bonusCurrency: 30,
        boostedType: 'tsukumogami', boostFactor: 2.5, visualClass: 'premium', seal: '楓',
        cardBackMonth: 9,
    },
    {
        id: 'yearend', name: 'Reliquaire de Fin d\'Année', nameJp: '大晦日',
        months: [11], desc: 'Ōmisoka. On purge l\'ancienne année pour accueillir la nouvelle. Dernière chance de l\'an.',
        price: 525, cards: 4, guaranteedRare: true, guaranteedEpic: true, bonusCurrency: 50,
        boostedRarity: 'legendary', boostFactor: 2.0, visualClass: 'ultimate', seal: '年',
        cardBackMonth: 11,
    },
];

// ===== STANDARD PACKS =====
const PACKS = [
    {
        id: 'standard', name: 'Reliquaire Standard', nameJp: '標準',
        desc: 'Un reliquaire scellé contenant 4 esprits. Le choix des néophytes.',
        price: 150, cards: 4, guaranteedRare: false, bonusCurrency: 0,
        visualClass: 'standard', seal: '封',
    },
    {
        id: 'premium', name: 'Reliquaire Précieux', nameJp: '貴重',
        desc: '4 esprits dont au moins un Rare ou mieux. Pour les collectionneurs avertis.',
        price: 350, cards: 4, guaranteedRare: true, bonusCurrency: 0,
        visualClass: 'premium', seal: '貴',
    },
    {
        id: 'ultimate', name: 'Reliquaire Suprême', nameJp: '最高',
        desc: '4 esprits dont au moins un Épique ou mieux. Les plus grands esprits y sont scellés.',
        price: 600, cards: 4, guaranteedRare: true, guaranteedEpic: true, bonusCurrency: 30,
        visualClass: 'ultimate', seal: '極',
    },
];

// ===== GAME CONFIG =====
const DAILY_REWARD = 30;
const STARTING_CURRENCY = 300;
const PITY_LIMIT = 10;
const STREAK_BONUSES = { 3: 15, 7: 60, 14: 150, 30: 300 };

// ===== BALANCE CONFIG (Config D) =====
// Centralized multipliers for easy balance adjustments.
// Apply these in game.js when processing rewards/income.
const BALANCE_CONFIG = {
    // Income multipliers
    dailyQuestMult: 0.6,       // Applied to DAILY_QUESTS rewards (already adjusted in data)
    weeklyQuestMult: 0.6,      // Applied to WEEKLY_QUESTS rewards (already adjusted in data)
    weeklyChallengeMult: 0.6,  // Applied to weekly theme challenge rewards (already adjusted)
    streakBonusMult: 0.6,      // Applied to STREAK_BONUSES (already adjusted in data)
    bpCurrencyMult: 0.6,       // Applied to Battle Pass currency rewards at claim time
    bpPackChance: 0.5,         // Probability that a BP pack reward actually grants a pack
    bpFoilChance: 0.6,         // Probability that a BP foil reward is granted
    eventCurrencyMult: 0.6,    // Applied to limited event currency rewards
    bonusCurrencyMult: 0.6,    // Applied to pack bonusCurrency
    levelRewardMult: 0.6,      // Applied to level-up currency rewards
    milestoneRewardMult: 0.6,  // Applied to milestone rewards
    // Stamina
    staminaMax: 1,
    staminaRegenMs: 24 * 60 * 60 * 1000, // 24 hours
    // Mini-games
    minigameDailyCap: 40,      // Per game, per day (was 80)
};

// ===== ADAPTIVE PITY SYSTEM =====
// Pity thresholds scale with the number of cards in each rarity pool.
// As new cards are added, pity adjusts automatically to maintain balance.
function getPityLimits() {
    const legendaryCount = CARDS.filter(c => c.rarity === 'legendary').length;
    const mythicCount = CARDS.filter(c => c.rarity === 'mythic').length;
    return {
        legendary: 10 + Math.max(0, legendaryCount - 11) * 2,
        mythic: 30 + Math.max(0, mythicCount - 3) * 10,
    };
}

// ===== QUESTS =====
const DAILY_QUESTS = [
    { id: 'daily-packs', name: 'Ouverture Ritual', desc: 'Ouvre 3 packs', icon: '📦', target: 3, reward: 30, type: 'packsOpened' },
    { id: 'daily-minigames', name: 'Esprit Festif', desc: 'Joue 2 mini-jeux', icon: '🎮', target: 2, reward: 25, type: 'minigamesPlayed' },
    { id: 'daily-daily', name: 'Offrande Assidue', desc: 'Réclame l\'offrande quotidienne', icon: '🎁', target: 1, reward: 12, type: 'dailyClaimed' },
];

const WEEKLY_QUESTS = [
    { id: 'weekly-packs', name: 'Grand Ritual', desc: 'Ouvre 20 packs cette semaine', icon: '📜', target: 20, reward: 180, type: 'packsOpened' },
    { id: 'weekly-fusion', name: 'Alchimiste', desc: 'Fusionne 3 cartes cette semaine', icon: '⚗️', target: 3, reward: 120, type: 'fusionsDone' },
    { id: 'weekly-minigames', name: 'Maître des Matsuri', desc: 'Gagne 400◈ aux mini-jeux cette semaine', icon: '🏆', target: 400, reward: 150, type: 'minigameEarnings' },
];

// ===== ACHIEVEMENTS =====
const ACHIEVEMENTS = [
    { id: 'first-pack', name: 'Première Invocation', desc: 'Ouvre ton premier pack', icon: '🎴', check: (s) => s.totalPacksOpened >= 1 },
    { id: 'packs-10', name: 'Novice des Esprits', desc: 'Ouvre 10 packs', icon: '📦', check: (s) => s.totalPacksOpened >= 10 },
    { id: 'packs-50', name: 'Invoqueur Confirmé', desc: 'Ouvre 50 packs', icon: '📜', check: (s) => s.totalPacksOpened >= 50 },
    { id: 'packs-100', name: 'Maître du Sanctuaire', desc: 'Ouvre 100 packs', icon: '🏆', check: (s) => s.totalPacksOpened >= 100 },
    { id: 'first-legendary', name: 'Élu des Dieux', desc: 'Obtiens un Légendaire', icon: '👑', check: (s) => s.stats?.legendaryPulled >= 1 },
    { id: 'first-mythic', name: 'Au-delà du Voile', desc: 'Obtiens un Mythique', icon: '🌌', check: (s) => s.stats?.mythicPulled >= 1 },
    { id: 'streak-7', name: 'Semaine Parfaite', desc: 'Série de 7 jours', icon: '🔥', check: (s) => s.streak >= 7 },
    { id: 'streak-30', name: 'Mois Dévoué', desc: 'Série de 30 jours', icon: '💯', check: (s) => s.streak >= 30 },
    { id: 'collect-16', name: 'Collectionneur', desc: 'Possède 16 esprits différents', icon: '📖', check: (s) => Object.keys(s.collection).length >= 16 },
    { id: 'collect-32', name: 'Grand Collectionneur', desc: 'Possède 32 esprits différents', icon: '📚', check: (s) => Object.keys(s.collection).length >= 32 },
    { id: 'collect-all', name: 'Kami Suprême', desc: 'Complète la collection', icon: '🎊', check: (s) => Object.keys(s.collection).length >= CARDS.length },
    { id: 'set-shichifukujin', name: 'Béni des Sept', desc: 'Complète le set Shichifukujin', icon: '🍀', check: (s) => s.completedSets?.includes('shichifukujin') },
    { id: 'fuse-first', name: 'Premier Alchimiste', desc: 'Fusionne ta première carte', icon: '⚗️', check: (s) => s.stats?.fusionsDone >= 1 },
    { id: 'minigame-master', name: 'Champion des Matsuri', desc: 'Gagne 1000◈ aux mini-jeux', icon: '🎮', check: (s) => s.stats?.minigameEarnings >= 1000 },
];

// ===== MILESTONES =====
const MILESTONES = [
    { id: 'first-steps', name: 'Premiers Pas', desc: 'Invoquer 5 esprits différents', check: (s) => Object.keys(s.collection).length >= 5, reward: 100, icon: '👣' },
    { id: 'common-set', name: 'Esprits Familiers', desc: 'Collectionner tous les Communs', check: (s) => CARDS.filter(c => c.rarity === 'common').every(c => (s.collection[c.id] || 0) > 0), reward: 150, icon: '📿' },
    { id: 'uncommon-set', name: 'Cercle Élargi', desc: 'Collectionner tous les Inhabituels', check: (s) => CARDS.filter(c => c.rarity === 'uncommon').every(c => (s.collection[c.id] || 0) > 0), reward: 200, icon: '⛓️' },
    { id: 'tsukumogami-set', name: 'Objets Éveillés', desc: 'Collectionner tous les Tsukumogami', check: (s) => CARDS.filter(c => c.type === 'tsukumogami').every(c => (s.collection[c.id] || 0) > 0), reward: 300, icon: '🏮' },
    { id: 'yurei-set', name: 'Au-delà du Voile', desc: 'Collectionner tous les Yūrei', check: (s) => CARDS.filter(c => c.type === 'yurei').every(c => (s.collection[c.id] || 0) > 0), reward: 400, icon: '👻' },
    { id: 'kami-half', name: 'Voie des Kami', desc: 'Invoquer 10 kami différents', check: (s) => CARDS.filter(c => c.type === 'kami' && (s.collection[c.id] || 0) > 0).length >= 10, reward: 250, icon: '⛩️' },
    { id: 'rare-set', name: 'Cercle Supérieur', desc: 'Collectionner tous les Rares', check: (s) => CARDS.filter(c => c.rarity === 'rare').every(c => (s.collection[c.id] || 0) > 0), reward: 350, icon: '💠' },
    { id: 'first-legendary', name: 'Élu des Dieux', desc: 'Invoquer un Légendaire', check: (s) => CARDS.some(c => c.rarity === 'legendary' && (s.collection[c.id] || 0) > 0), reward: 250, icon: '👑' },
    { id: 'epic-set', name: 'Panthéon Majeur', desc: 'Collectionner tous les Épiques', check: (s) => CARDS.filter(c => c.rarity === 'epic').every(c => (s.collection[c.id] || 0) > 0), reward: 500, icon: '🔱' },
    { id: 'half-collection', name: 'Grand Collectionneur', desc: 'Invoquer 24 esprits différents', check: (s) => Object.keys(s.collection).length >= 24, reward: 600, icon: '📖' },
    { id: 'first-mythic', name: 'Au-delà du Mythique', desc: 'Invoquer un Mythique', check: (s) => CARDS.some(c => c.rarity === 'mythic' && (s.collection[c.id] || 0) > 0), reward: 1000, icon: '🌌' },
    { id: 'legendary-set', name: 'Panthéon Suprême', desc: 'Collectionner tous les Légendaires', check: (s) => CARDS.filter(c => c.rarity === 'legendary').every(c => (s.collection[c.id] || 0) > 0), reward: 800, icon: '🏆' },
    { id: 'completionist', name: 'Kami Suprême', desc: 'Compléter toute la collection', check: (s) => CARDS.every(c => (s.collection[c.id] || 0) > 0), reward: 5000, icon: '🎊' },
];

// ===== FOIL CARDS (A) =====
// Rare holographic variants — purely cosmetic, same gameplay value
const FOIL_CHANCE = 0.08; // 8% chance per card pulled
const FOIL_DUST_BONUS = 2; // Foil duplicates give 2x dust when disenchanted

// ===== COLLECTOR LEVELS (B) =====
// XP curve: level N requires cumulative XP = 50 * N * (N-1)
// Level 1→2: 100 XP, 2→3: 200 XP, 3→4: 300 XP... (linear per-level cost)
const XP_SOURCES = {
    packOpen: 10,       // per pack opened
    dailyClaim: 5,      // daily reward claimed
    minigamePlay: 2,    // per mini-game played
    questComplete: 20,  // per quest claimed
    fusion: 15,         // per fusion done
    weeklyChallenge: 50, // weekly themed challenge completed
};

const LEVEL_MAX = 50;

// Level rewards — every 5 levels gives a reward
function getLevelReward(level) {
    if (level % 10 === 0) return { type: 'currency', value: 500, label: '500◈ + Pack Suprême' };
    if (level % 5 === 0) return { type: 'currency', value: 200, label: '200◈' };
    return null;
}

function getXPForLevel(level) {
    // XP needed to go FROM level TO level+1
    return 50 * level;
}

function getTotalXPForLevel(level) {
    // Cumulative XP needed to REACH level (1-indexed)
    let total = 0;
    for (let i = 1; i < level; i++) total += getXPForLevel(i);
    return total;
}

// ===== WEEKLY THEMED CHALLENGES (C) =====
// Rotates based on ISO week number
const WEEKLY_THEMES = [
    {
        id: 'yokai-week', name: 'Semaine du Yōkai', nameJp: '妖週間', icon: '👹',
        desc: 'Les yōkai sortent de l\'ombre. Taux de drop yōkai doublé !',
        boostedType: 'yokai', boostFactor: 2.0,
        challenge: { desc: 'Invoque 5 yōkai différents', type: 'uniqueType', target: 'yokai', count: 5, reward: 180, xp: 50 },
        color: '#9b59b6',
    },
    {
        id: 'kami-week', name: 'Semaine des Kami', nameJp: '神週間', icon: '⛩️',
        desc: 'Les divinités descendent sur terre. Taux de drop kami doublé !',
        boostedType: 'kami', boostFactor: 2.0,
        challenge: { desc: 'Invoque 5 kami différents', type: 'uniqueType', target: 'kami', count: 5, reward: 180, xp: 50 },
        color: '#e8a33d',
    },
    {
        id: 'tsukumogami-week', name: 'Semaine des Tsukumogami', nameJp: '付喪神週間', icon: '🏮',
        desc: 'Les objets centenaires s\'éveillent. Taux de drop tsukumogami doublé !',
        boostedType: 'tsukumogami', boostFactor: 2.5,
        challenge: { desc: 'Invoque 3 tsukumogami différents', type: 'uniqueType', target: 'tsukumogami', count: 3, reward: 150, xp: 50 },
        color: '#4a9e5c',
    },
    {
        id: 'yurei-week', name: 'Semaine des Yūrei', nameJp: '幽霊週間', icon: '👻',
        desc: 'Le voile entre les mondes s\'amincit. Taux de drop yūrei doublé !',
        boostedType: 'yurei', boostFactor: 2.5,
        challenge: { desc: 'Invoque 3 yūrei différents', type: 'uniqueType', target: 'yurei', count: 3, reward: 150, xp: 50 },
        color: '#4a7ebb',
    },
    {
        id: 'legendary-week', name: 'Semaine des Légendes', nameJp: '伝説週間', icon: '👑',
        desc: 'Les esprits les plus puissants se manifestent. Chance légendaire +50% !',
        boostedRarity: 'legendary', boostFactor: 1.5,
        challenge: { desc: 'Ouvre 10 packs cette semaine', type: 'packsOpened', count: 10, reward: 240, xp: 50 },
        color: '#e85555',
    },
];

function getWeeklyTheme(date = new Date()) {
    // ISO week number determines the theme
    const start = new Date(date.getFullYear(), 0, 1);
    const days = Math.floor((date - start) / (24 * 60 * 60 * 1000));
    const weekNum = Math.ceil((days + start.getDay() + 1) / 7);
    return WEEKLY_THEMES[weekNum % WEEKLY_THEMES.length];
}

// ===== CODEX / BESTIARY (D) =====
// Extended cultural lore for each card type and notable cards
const CODEX_TYPE_LORE = {
    kami: {
        title: '神 Kami — Les Divinités',
        intro: 'Les kami sont les esprits ou divinités du shintoïsme. Ils habitent les éléments naturels (vent, pluie, arbres, rivières) et les lieux sacrés. On les honore dans les sanctuaires (jinja) par des offrandes et des prières.',
        culture: 'Le shintoïsme, religion autochtone du Japon, compte environ 8 millions de kami. Les plus vénérés sont Amaterasu (soleil), Susanoo (tempêtes) et Tsukuyomi (lune).',
    },
    yokai: {
        title: '妖 Yōkai — Les Esprits Étranges',
        intro: 'Les yōkai sont des entités surnaturelles du folklore japonais — ni tout à fait des dieux, ni tout à fait des démons. Ils vont du farceur inoffensif au terrifiant mangeur d\'hommes.',
        culture: 'Le Gazu Hyakki Yagyō (画図百鬼夜行) de Toriyama Sekien (1776) est le bestiaire de référence, illustrant des centaines de yōkai. La parade nocturne des cent démons (Hyakki Yagyō) est un thème majeur de l\'art japonais.',
    },
    tsukumogami: {
        title: '付 Tsukumogami — Les Objets Éveillés',
        intro: 'Un objet qui atteint 100 ans d\'existence peut prendre vie et devenir un tsukumogami. Cette croyance animiste reflète le respect japonais pour les objets du quotidien.',
        culture: 'La cérémonie du Hari-Kuyō (aiguilles usagées) et le Nikko (poupées) honore les objets longs services. Les tsukumogami peuvent être bienveillants ou rancuniers selon comment on les a traités.',
    },
    yurei: {
        title: '幽 Yūrei — Les Fantômes',
        intro: 'Les yūrei sont les esprits des morts qui n\'ont pas trouvé le repos. Contrairement aux yōkai, ils étaient autrefois des humains. Leur appearance est codifiée : vêtements blancs, cheveux noirs, pas de pieds.',
        culture: 'L\'Obon (お盆) en août est la fête où les yūrei retournent visiter leur famille. Les lanternes flottantes (tōrō nagashi) guident leur chemin. Les histoires de fantômes (kaidan) sont un genre littéraire majeur.',
    },
};

// Extended lore entries for notable cards (deep cultural context)
const CODEX_EXTENDED_LORE = {
    'amaterasu': 'Amaterasu Ōmikami est la divinité suprême du shintoïsme, déesse du soleil et ancêtre de la lignée impériale. Selon le Kojiki, elle se cacha dans une grotte après une dispute avec son frère Susanoo, plongeant le monde dans l\'obscurité. Les autres kami durent user de ruse pour la faire sortir — origine de la danse kagura.',
    'susanoo': 'Susanoo-no-Mikoto, dieu des tempêtes et des mers, est le frère impulsif d\'Amaterasu. Exilé du ciel pour ses colères, il descendit à Izumo où il tua le serpent à huit têtes Yamata no Orochi. Dans l\'épée trouvée dans la queue du serpent (Kusanagi), réside l\'un des trois trésors sacrés du Japon.',
    'tsukuyomi': 'Tsukuyomi-no-Mikoto, dieu de la lune, est le troisième enfant sacré d\'Izanagi. Moins présent dans les mythes que ses siblings, il est associé au calendrier et au passage du temps. Sa rencontre avec la déesse de la nourriture Uke Mochi, qu\'il tua dans un accès de dégoût, explique la séparation éternelle du soleil et de la lune.',
    'kitsune': 'Les kitsune sont les messagers d\'Inari, divinité du riz et de la prospérité. Leur nombre de queues (jusqu\'à neuf) indique leur âge et leur puissance. La cérémonie de Kitsune-no-Yomeiri (mariage du renard) désigne un phenomenon météorologique où le soleil brille pendant la pluie.',
    'tengu': 'Les tengu sont des guerriers-esprits des montagnes, à la fois redoutés et vénérés. Leur nez long symbolise l\'orgueil — les tengu punissent les moines arrogants. Le plus célèbre, Sōjōbō du mont Kurama, aurait enseigné l\'art de l\'épée au jeune Minamoto no Yoshitsune.',
    'oni': 'Les oni sont les démons de la mythologie japonaise, généralement représentés avec des cornes, des crocs et une peau rouge ou bleue. Le Setsubun (3 février) leur est consacré : on lance des haricots pour les chasser. Le plus puissant, Shuten-dōji, fut vaincu par Minamoto no Yorimitsu et ses quatre gardiens célestes.',
    'kappa': 'Le kappa habite les rivières et les étangs. Son plat (sara) rempli d\'eau est la source de sa force — s\'il se vide, le kappa devient inoffensif. Polytechnicien dans les légendes, il connaît la médecine osseuse et enseigne le sumo. En échange de concombres, il peut devenir un allié fidèle.',
    'tanuki': 'Le tanuki (chien viverrin) est le maître du déguisement. Sa feuille magicque lui permet de se transformer en presque n\'importe quoi. Le tanuki de la province de Kinki (Shigaraki) est célèbre pour ses huit vertus : chapeau (protection), yeux (vigilance), visage (joie), ventre (calme), queue (force), testicules (chance financière — oui, vraiment), lettre de bonne fortune, et sake.',
    'zashiki-warashi': 'Le zashiki-warashi est un esprit-enfant qui habite les vieilles maisons. Sa présence apporte la prospérité — les familles le nourissent et lui laissent des jouets. Si la famille le maltraite ou s\'en moque, il part et la ruine s\'ensuit. On le décrit avec des cheveux en bol et un visage rouji.',
    'kamaitachi': 'Le kamaitachi est un yōkai-belette qui voyage en trio lors des rafales de vent. Le premier renverse la victime, le second la lacère avec ses griffes en faucille, le troisième applique une pommade pour calmer la douleur. Ses coups restent inexpliqués — on attribuait jadis aux kamaitachi les coupures mysterieuses.',
    'gashadokuro': 'Le gashadokuro est un squelette géant formé des os de ceux morts de faim ou en bataille. Il se déplace silencieusement dans l\'obscurité et croque sa victime d\'une seule bouchée. Son nom vient du bruit que font ses os entrechoqués. On dit qu\'il apparaît dans les endroits où le sang a coulé en abondance.',
    'noppera-bo': 'Le noppera-bō (littéralement "pas de visage") apparaît comme un humain normal jusqu\'à ce qu\'on le regarde de près — son visage est alors totalement lisse, sans yeux ni bouche. Inoffensif mais perturbant, il aime jouer des tours aux voyageurs nocturnes. Il ne faut pas confondre avec le mujina, qui est un blaireau transformé.',
};

// ===== BATTLE PASS (Free Seasonal Track) =====
// 30 tiers of rewards, renews each season (3 months)
// XP earned separately from collector XP — dedicated to pass progression
const BATTLE_PASS_XP_SOURCES = {
    packOpen: 20,       // per pack opened
    dailyClaim: 15,     // daily reward claimed
    minigamePlay: 5,    // per mini-game played
    questComplete: 30,  // per quest claimed
    weeklyChallenge: 100, // weekly themed challenge
    fusion: 25,         // per fusion
    eventClaim: 50,     // per event reward claimed
};

const BATTLE_PASS_MAX_TIER = 30;

// Season definitions — linked to real-world seasons
const BATTLE_PASS_SEASONS = [
    { id: 'haru-2026', name: 'Éveil du Printemps', nameJp: '春の目覚め', icon: '🌸', months: [2, 3, 4], color: '#e8a0b4',
      desc: 'Les sakura s\'épanouissent et les esprits printaniers s\'éveillent.' },
    { id: 'natsu-2026', name: 'Feux de l\'Été', nameJp: '夏の火', icon: '🎆', months: [5, 6, 7], color: '#4a9e5c',
      desc: 'Les matsuri battent leur plein. Les Lucioles dansent dans la nuit.' },
    { id: 'aki-2026', name: 'Récolte d\'Automne', nameJp: '秋の实り', icon: '🍁', months: [8, 9, 10], color: '#b84a2a',
      desc: 'Les momiji rougissent. Les esprits récoltent les fruits de l\'année.' },
    { id: 'fuyu-2026', name: 'Nuit d\'Hiver', nameJp: '冬の夜', icon: '❄️', months: [11, 0, 1], color: '#8ab4c9',
      desc: 'La neige recouvre tout. Les anciens esprits racontent leurs histoires.' },
];

function getCurrentBattlePassSeason(date = new Date()) {
    const month = date.getMonth();
    return BATTLE_PASS_SEASONS.find(s => s.months.includes(month)) || BATTLE_PASS_SEASONS[0];
}

// 30 tiers of rewards — mix of currency, packs, foil cards, cosmetics
const BATTLE_PASS_REWARDS = [
    { tier: 1,  type: 'currency', value: 50,  icon: '◈', label: '50 Orbes' },
    { tier: 2,  type: 'xp',       value: 100, icon: '⚡', label: '100 XP Collectionneur' },
    { tier: 3,  type: 'currency', value: 75,  icon: '◈', label: '75 Orbes' },
    { tier: 4,  type: 'pack',     value: 'standard', icon: '📦', label: 'Pack Standard' },
    { tier: 5,  type: 'currency', value: 100, icon: '◈', label: '100 Orbes' },
    { tier: 6,  type: 'currency', value: 80,  icon: '◈', label: '80 Orbes' },
    { tier: 7,  type: 'currency', value: 100, icon: '◈', label: '100 Orbes' },
    { tier: 8,  type: 'foil',     value: 'random-common', icon: '🌈', label: 'Foil Commun aléatoire' },
    { tier: 9,  type: 'currency', value: 125, icon: '◈', label: '125 Orbes' },
    { tier: 10, type: 'pack',     value: 'premium', icon: '📦', label: 'Pack Précieux' },
    { tier: 11, type: 'currency', value: 125, icon: '◈', label: '125 Orbes' },
    { tier: 12, type: 'title',    value: 'esprit-eveille', icon: '🏷️', label: 'Titre : Esprit Éveillé' },
    { tier: 13, type: 'currency', value: 150, icon: '◈', label: '150 Orbes' },
    { tier: 14, type: 'currency', value: 150, icon: '◈', label: '150 Orbes' },
    { tier: 15, type: 'pack',     value: 'premium', icon: '📦', label: 'Pack Précieux' },
    { tier: 16, type: 'currency', value: 150, icon: '◈', label: '150 Orbes' },
    { tier: 17, type: 'foil',     value: 'random-uncommon', icon: '🌈', label: 'Foil Inhabituel aléatoire' },
    { tier: 18, type: 'currency', value: 175, icon: '◈', label: '175 Orbes' },
    { tier: 19, type: 'xp',       value: 200, icon: '⚡', label: '200 XP Collectionneur' },
    { tier: 20, type: 'pack',     value: 'ultimate', icon: '📦', label: 'Pack Suprême' },
    { tier: 21, type: 'currency', value: 200, icon: '◈', label: '200 Orbes' },
    { tier: 22, type: 'frame',    value: 'sakura', icon: '🖼️', label: 'Cadre : Sakura' },
    { tier: 23, type: 'currency', value: 200, icon: '◈', label: '200 Orbes' },
    { tier: 24, type: 'currency', value: 200, icon: '◈', label: '200 Orbes' },
    { tier: 25, type: 'foil',     value: 'random-rare', icon: '🌈', label: 'Foil Rare aléatoire' },
    { tier: 26, type: 'currency', value: 250, icon: '◈', label: '250 Orbes' },
    { tier: 27, type: 'pack',     value: 'ultimate', icon: '📦', label: 'Pack Suprême' },
    { tier: 28, type: 'currency', value: 300, icon: '◈', label: '300 Orbes' },
    { tier: 29, type: 'title',    value: 'maitre-saison', icon: '🏷️', label: 'Titre : Maître de la Saison' },
    { tier: 30, type: 'foil',     value: 'random-epic', icon: '👑', label: '👑 Foil Épique aléatoire' },
];

// XP required per tier (cumulative)
function getBattlePassXPForTier(tier) {
    return tier * 100; // Tier 1 = 100 XP, Tier 2 = 200 XP cumulative, etc.
}

// ===== LIMITED-TIME EVENTS (FOMO) =====
// Events run for a fixed period with exclusive rewards and bonuses
const LIMITED_EVENTS = [
    {
        id: 'hyakki-yagyo',
        name: 'La Nuit des Cent Démons',
        nameJp: '百鬼夜行',
        icon: '👹',
        desc: 'Une nuit par an, tous les yōkai défilent dans les rues. Taux de drop yōkai triplé et carte exclusive à gagner !',
        // Event runs for 7 days, starting on a specific date each year
        startMonth: 7, startDay: 14, // August 14
        durationDays: 7,
        color: '#9b59b6',
        bonuses: { boostedType: 'yokai', boostFactor: 3.0 },
        rewards: [
            { id: 'hyakki-currency', type: 'currency', value: 200, icon: '◈', label: '200 Orbes', xpRequired: 0 },
            { id: 'hyakki-pack', type: 'pack', value: 'premium', icon: '📦', label: 'Pack Précieux', xpRequired: 100 },
            { id: 'hyakki-foil', type: 'foil', value: 'random-rare', icon: '🌈', label: 'Foil Rare garanti', xpRequired: 250 },
            { id: 'hyakki-title', type: 'title', value: 'marcheur-nuit', icon: '🏷️', label: 'Titre : Marcheur de Nuit', xpRequired: 500 },
        ],
    },
    {
        id: 'tsukimi-festival',
        name: 'Festival de la Lune',
        nameJp: '月見祭',
        icon: '🌕',
        desc: 'La pleine lune d\'automne éclaire le monde des esprits. Chance mythique doublée pendant le festival !',
        startMonth: 8, startDay: 15, // September 15
        durationDays: 5,
        color: '#e8d5a3',
        bonuses: { boostedRarity: 'mythic', boostFactor: 2.0 },
        rewards: [
            { id: 'tsukimi-currency', type: 'currency', value: 150, icon: '◈', label: '150 Orbes', xpRequired: 0 },
            { id: 'tsukimi-currency2', type: 'currency', value: 150, icon: '◈', label: '150 Orbes', xpRequired: 80 },
            { id: 'tsukimi-pack', type: 'pack', value: 'ultimate', icon: '📦', label: 'Pack Suprême', xpRequired: 200 },
            { id: 'tsukimi-frame', type: 'frame', value: 'moon', icon: '🖼️', label: 'Cadre :Clair de Lune', xpRequired: 400 },
        ],
    },
    {
        id: 'setsuvun-oni',
        name: 'Setsubun — Chasse aux Oni',
        nameJp: '節分の鬼',
        icon: '😈',
        desc: '"Oni wa soto, fuku wa uchi !" Les démons envahissent le sanctuaire. Drop oni garantie dans chaque pack !',
        startMonth: 1, startDay: 2, // February 2
        durationDays: 5,
        color: '#e85555',
        bonuses: { boostedCards: ['oni', 'shuten-doji'], boostFactor: 5.0 },
        rewards: [
            { id: 'setsubun-currency', type: 'currency', value: 100, icon: '◈', label: '100 Orbes', xpRequired: 0 },
            { id: 'setsubun-pack', type: 'pack', value: 'standard', icon: '📦', label: 'Pack Standard', xpRequired: 50 },
            { id: 'setsubun-foil', type: 'foil', value: 'oni', icon: '🌈', label: 'Foil Oni garanti', xpRequired: 150 },
            { id: 'setsubun-title', type: 'title', value: 'chasseur-oni', icon: '🏷️', label: 'Titre : Chasseur d\'Oni', xpRequired: 300 },
        ],
    },
    {
        id: 'tanabata-wishes',
        name: 'Tanabata — Nuit des Vœux',
        nameJp: '七夕の願い',
        icon: '🎋',
        desc: 'Orihime et Hikoboshi se retrouvent. Les étoiles exaucent les vœux — chance légendaire boostée !',
        startMonth: 6, startDay: 7, // July 7
        durationDays: 3,
        color: '#4a7ebb',
        bonuses: { boostedRarity: 'legendary', boostFactor: 2.5 },
        rewards: [
            { id: 'tanabata-currency', type: 'currency', value: 200, icon: '◈', label: '200 Orbes', xpRequired: 0 },
            { id: 'tanabata-pack', type: 'pack', value: 'premium', icon: '📦', label: 'Pack Précieux', xpRequired: 100 },
            { id: 'tanabata-foil', type: 'foil', value: 'random-legendary', icon: '👑', label: 'Foil Légendaire !', xpRequired: 300 },
        ],
    },
];

// Check if an event is currently active
function getActiveEvent(date = new Date()) {
    for (const event of LIMITED_EVENTS) {
        const start = new Date(date.getFullYear(), event.startMonth, event.startDay);
        const end = new Date(start.getTime() + event.durationDays * 24 * 60 * 60 * 1000);
        if (date >= start && date < end) {
            const daysLeft = Math.ceil((end - date) / (24 * 60 * 60 * 1000));
            return { ...event, daysLeft, endDate: end };
        }
    }
    return null;
}

// Get next upcoming event
function getNextEvent(date = new Date()) {
    let nearest = null;
    let nearestDate = null;

    for (const event of LIMITED_EVENTS) {
        let start = new Date(date.getFullYear(), event.startMonth, event.startDay);
        if (start <= date) {
            start = new Date(date.getFullYear() + 1, event.startMonth, event.startDay);
        }
        if (!nearestDate || start < nearestDate) {
            nearestDate = start;
            nearest = event;
        }
    }

    if (nearest && nearestDate) {
        const daysUntil = Math.ceil((nearestDate - date) / (24 * 60 * 60 * 1000));
        return { ...nearest, daysUntil, startDate: nearestDate };
    }
    return null;
}
