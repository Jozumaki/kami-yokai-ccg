/* =================================================
   KAMI & YOKAI — CCG — Card Images
   Public domain artwork from Wikimedia Commons.
   All images are ukiyo-e prints / paintings from
   Edo period Japan (1603-1868), public domain.
   ================================================= */

const CARD_IMAGES = {
    // ===== LEGENDARY =====
    'amaterasu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amaterasu_cave_-_large_-_1856.jpeg?width=400',
        credit: 'Amaterasu émergeant de la grotte — estampe ukiyo-e, 1856',
        artist: 'Artiste inconnu (époque Edo)',
        license: 'Domaine public',
    },
    'jurojin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jurojin,_The_God_of_Longevity.jpg?width=400',
        credit: 'Jurōjin, Dieu de la Longévité',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
    },
    'hachiman': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%E5%85%AB%E5%B9%A1%E7%A5%9E%E5%9D%90%E5%83%8F,_Hachiman.jpg?width=400',
        credit: 'Hachiman, kami de la guerre — statue traditionnelle',
        artist: 'Sculpture japonaise classique',
        license: 'Domaine public',
    },
    'okuninushi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%C5%8Cnamuji_(%C5%8Ckuninushi)_and_Mouse.jpg?width=400',
        credit: 'Ōkuninushi et la souris — estampe japonaise',
        artist: 'Estampe ukiyo-e (époque Edo)',
        license: 'Domaine public',
    },
    'oiwa': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuniyoshi_oiwa.jpg?width=400',
        credit: 'Oiwa — le fantôme de Yotsuya Kaidan',
        artist: 'Utagawa Kuniyoshi (1798-1861)',
        license: 'Domaine public',
    },
    'gashadokuro': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Takiyasha_the_Witch_and_the_Skeleton_Spectre.jpg?width=400',
        credit: 'Takiyasha la sorcière et le spectre squelette (Gashadokuro)',
        artist: 'Utagawa Kuniyoshi (1844)',
        license: 'Domaine public',
    },

    // ===== EPIC =====
    'raijin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wind-God-Fujin-and-Thunder-God-Raijin-by-Tawaraya-Sotatsu.png?width=400',
        credit: 'Fujin (vent) et Raijin (tonnerre)',
        artist: 'Tawaraya Sōtatsu (XVIIe siècle)',
        license: 'Domaine public',
    },
    'okiku': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_Ogiku.jpg?width=400',
        credit: 'Okiku comptant les assiettes — 100 Aspects de la Lune',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
    },
    'goryo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hokusai_Onryo.jpg?width=400',
        credit: 'Onryō — esprit vengeur',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
    },
    'futakuchi-onna': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Futakuchi-onna.jpg?width=400',
        credit: 'Futakuchi-onna — la femme à deux bouches',
        artist: 'Toriyama Sekien (1776)',
        license: 'Domaine public',
    },
    'ame-no-uzume': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Uzume_dancing.jpg?width=400',
        credit: 'Ame-no-Uzume dansant pour faire sortir Amaterasu',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
    },
    'takemikazuchi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Katana.jpg?width=400',
        credit: 'Katana — l\'arme de Takemikazuchi, kami de l\'épée',
        artist: 'Photographie d\'un katana traditionnel',
        license: 'Domaine public / CC',
    },
    'tsuchigumo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Earth_Spider_Tsuchigumo_Kuniyoshi.jpg?width=400',
        credit: 'Tsuchigumo — l\'araignée de terre',
        artist: 'Utagawa Kuniyoshi (1843)',
        license: 'Domaine public',
    },

    // ===== UNCOMMON =====
    'kitsune': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Japanese_Fox_Spirit_(%E3%81%8D%E3%81%A4%E3%81%AD)_Kitsune.jpg?width=400',
        credit: 'Kitsune — l\'esprit renard',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
    },
    'oni': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienOni.jpg?width=400',
        credit: 'Oni — le démon cornu',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
    'nurarihyon': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suushi_Nurarihyon.jpg?width=400',
        credit: 'Nurarihyon — le seigneur des yōkai',
        artist: 'Sawaki Sūshi (Hyakkai Zuan, 1737)',
        license: 'Domaine public',
    },
    'tengu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienTengu.jpg?width=400',
        credit: 'Tengu — le guerrier corbeau',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
    'yuki-onna': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienYukionna.jpg?width=400',
        credit: 'Yuki-onna — la femme des neiges',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },

    // ===== COMMON =====
    'kappa': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kappa_jap_myth.jpg?width=400',
        credit: 'Kappa — la créature aquatique',
        artist: 'Illustration japonaise traditionnelle',
        license: 'Domaine public',
    },
    'tanuki': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienTanuki.jpg?width=400',
        credit: 'Tanuki — l\'esprit blaireau',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
    'kamaitachi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienKamaitachi.jpg?width=400',
        credit: 'Kamaitachi — la belette aux griffes de lame',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
    'zashiki-warashi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Akinari_Zeni-no-sei.jpg?width=400',
        credit: 'Esprit domestique porte-bonheur',
        artist: 'Illustration de Ueda Akinari (XVIIIe siècle)',
        license: 'Domaine public',
    },

    // ===== RARE =====
    'inari': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fushimi_Inari Shrine.jpg?width=400',
        credit: 'Sanctuaire Fushimi Inari — les mille torii',
        artist: 'Photographie du sanctuaire',
        license: 'CC / Domaine public',
    },

    // ===== TSUKUMOGAMI =====
    'kasa-obake': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienKasa-obake.jpg?width=400',
        credit: 'Kasa-obake — le parapluie démon',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
    'ungaikyo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienUngaikyo.jpg?width=400',
        credit: 'Ungaikyō — le miroir esprit',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
    },
};

// Credits summary for the credits page
const IMAGE_CREDITS = {
    title: 'Crédits des illustrations',
    description: 'Toutes les illustrations de cartes proviennent d\'œuvres du domaine public — estampes ukiyo-e et peintures de l\'époque Edo (1603-1868), ainsi que du Gazu Hyakki Yagyō de Toriyama Sekien (1776).',
    sources: [
        { name: 'Wikimedia Commons', url: 'https://commons.wikimedia.org', note: 'Répertoire média libre' },
        { name: 'Gazu Hyakki Yagyō — Toriyama Sekien (1776)', url: 'https://commons.wikimedia.org/wiki/Category:Gazu_Hyakki_Yagy%C5%8D', note: 'Bestiaire de yōkai de référence' },
        { name: 'Utagawa Kuniyoshi (1798-1861)', url: 'https://commons.wikimedia.org/wiki/Category:Utagawa_Kuniyoshi', note: 'Maître de l\'ukiyo-e' },
        { name: 'Tsukioka Yoshitoshi (1839-1892)', url: 'https://commons.wikimedia.org/wiki/Category:Tsukioka_Yoshitoshi', note: '100 Aspects de la Lune' },
        { name: 'Katsushika Hokusai (1760-1849)', url: 'https://commons.wikimedia.org/wiki/Category:Katsushika_Hokusai', note: 'Le Grand Vague, yōkai' },
        { name: 'Metropolitan Museum of Art — Open Access (CC0)', url: 'https://www.metmuseum.org/hubs/open-access', note: 'Collection en libre accès' },
    ],
};
