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
        position: 'center 30%',
    },
    'jurojin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_The_Seven_Lucky_Gods.jpg?width=400',
        credit: 'Les Sept Dieux de la Chance (dont Jurōjin)',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'hachiman': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Woodblock_print_by_Utagawa_Kuniyoshi,_digitally_enhanced_by_rawpixel-com_3.jpg?width=400',
        credit: 'Hachiman, kami de la guerre — estampe ukiyo-e',
        artist: 'Utagawa Kuniyoshi (1798-1861)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'okuninushi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%C5%8Cnamuji_(%C5%8Ckuninushi)_and_Mouse.jpg?width=400',
        credit: 'Ōkuninushi et la souris — estampe japonaise',
        artist: 'Estampe ukiyo-e (époque Edo)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'oiwa': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuniyoshi_oiwa.jpg?width=400',
        credit: 'Oiwa — le fantôme de Yotsuya Kaidan',
        artist: 'Utagawa Kuniyoshi (1798-1861)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'gashadokuro': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Takiyasha_the_Witch_and_the_Skeleton_Spectre.jpg?width=400',
        credit: 'Takiyasha la sorcière et le spectre squelette (Gashadokuro)',
        artist: 'Utagawa Kuniyoshi (1844)',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'susanoo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Susanoo-no-Mikoto-slays-Yamata-no-Orochi-in-Izumo-By-Tsukioka-Yoshitoshi.png?width=400',
        credit: 'Susanoo terrassant Yamata no Orochi',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'yamata-orochi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/YamataNoOrochi.jpg?width=400',
        credit: 'Yamata no Orochi — le serpent à huit têtes',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'hotei': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hokusai,_The_laughing_demon_cph.3g08747.jpg?width=400',
        credit: 'Hotei, le dieu du rire et de l\'abondance',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'ryujin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ryugu_Tamatori_Hime_no_su-Recovering_the_Stolen_Jewel_from_the_Palace_of_the_Dragon_King_MET_DP146820.jpg?width=400',
        credit: 'Le Palais du Roi Dragon (Ryūgū-jō) — Tamatori récupérant le joyau',
        artist: 'Estampe japonaise — Metropolitan Museum of Art (CC0)',
        license: 'CC0 / Domaine public',
        position: 'center 30%',
    },

    // ===== EPIC =====
    'raijin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Korin_Fujin_Raijin.jpg?width=400',
        credit: 'Raijin, le dieu du tonnerre (à droite) et Fujin, le dieu du vent',
        artist: 'Ogata Kōrin (1658-1716), copie de l\'original de Sōtatsu',
        license: 'Domaine public',
        position: '80% center',
    },
    'fujin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wind-God-Fujin-by-Ogata-Korin.jpg?width=400',
        credit: 'Fujin, le dieu du vent',
        artist: 'Ogata Kōrin (1658-1716)',
        license: 'Domaine public',
        position: '20% center',
    },
    'tsukuyomi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_-_100_Aspects_of_the_Moon_-_50.jpg?width=400',
        credit: 'Tsukuyomi, le kami de la lune — 100 Aspects de la Lune',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'bishamonten': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seven-Lucky-Gods-of-Japan-Hokusai-%E4%B8%83%E7%A6%8F%E7%A5%9E.png?width=400',
        credit: 'Bishamonten, dieu guerrier des Sept Dieux de la Chance',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
        position: '15% center',
    },
    'fukurokuju': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seven-Lucky-Gods-of-Japan-Hokusai-%E4%B8%83%E7%A6%8F%E7%A5%9E.png?width=400',
        credit: 'Fukurokuju, dieu de la sagesse — Sept Dieux de la Chance',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
        position: '85% center',
    },
    'okiku': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_Ogiku.jpg?width=400',
        credit: 'Okiku comptant les assiettes — 100 Aspects de la Lune',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'goryo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hokusai_Onryo.jpg?width=400',
        credit: 'Onryō — esprit vengeur',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'futakuchi-onna': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Futakuchi-onna.jpg?width=400',
        credit: 'Futakuchi-onna — la femme à deux bouches',
        artist: 'Toriyama Sekien (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'ame-no-uzume': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Uzume_dancing.jpg?width=400',
        credit: 'Ame-no-Uzume dansant pour faire sortir Amaterasu',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'takemikazuchi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%E6%AD%A6%E7%94%95%E6%A7%8C%E5%A4%AA%E7%A5%9E_Takemikazuchi_by_%E5%85%AB%E5%B3%B6%E5%B2%B3%E4%BA%AD_Yashima_Gakutei.jpg?width=400',
        credit: 'Takemikazuchi, kami de l\'épée et du tonnerre',
        artist: 'Yashima Gakutei (1786-1868)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'tsuchigumo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Earth_Spider_Tsuchigumo_Kuniyoshi.jpg?width=400',
        credit: 'Tsuchigumo — l\'araignée de terre',
        artist: 'Utagawa Kuniyoshi (1843)',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'umibozu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/24.Umibouzu.jpg?width=400',
        credit: 'Umibōzu — le moine de la mer',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'sarutahiko': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sarutahiko_%C5%8Ckami_from_Wittig_collection.png?width=400',
        credit: 'Sarutahiko Ōkami — le kami au long nez rouge',
        artist: 'Collection Wittig — estampe japonaise',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'morinji-okama': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_Bunbuku_Chagama.jpg?width=400',
        credit: 'Bunbuku Chagama — la bouilloire magique du temple Morinji',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 25%',
    },

    'otsuyu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_The_Ghost.jpg?width=400',
        credit: 'Otsuyu — le fantôme de la lanterne aux pivoines',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 20%',
    },

    // ===== RARE =====
    'inari': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fushimi_Inari_Shrine.jpg?width=400',
        credit: 'Sanctuaire Fushimi Inari — les mille torii',
        artist: 'Photographie du sanctuaire',
        license: 'CC / Domaine public',
        position: 'center 40%',
    },
    'tenjin': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sugawara_Michizane.jpg?width=400',
        credit: 'Tenjin — l\'esprit de Sugawara no Michizane, kami du savoir',
        artist: 'Portrait traditionnel japonais',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'ebisu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lucky_Gods_Fishing_Boat_Arrival_Ebisu_Daikokuten_and_Rising_Sun.png?width=400',
        credit: 'Ebisu et Daikokuten arrivant sur leur bateau au soleil levant',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
        position: '30% center',
    },
    'daikokuten': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lucky_Gods_Fishing_Boat_Arrival_Ebisu_Daikokuten_and_Rising_Sun.png?width=400',
        credit: 'Daikokuten, dieu de la richesse — Sept Dieux de la Chance',
        artist: 'Estampe japonaise traditionnelle',
        license: 'Domaine public',
        position: '60% center',
    },
    'benzaiten': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Seven-Lucky-Gods-of-Japan-Hokusai-%E4%B8%83%E7%A6%8F%E7%A5%9E.png?width=400',
        credit: 'Benzaiten, déesse des arts — seule femme des Sept Dieux',
        artist: 'Katsushika Hokusai (1760-1849)',
        license: 'Domaine public',
        position: '50% center',
    },
    'nurikabe': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nurikabe_1.png?width=400',
        credit: 'Nurikabe — le mur invisible qui bloque les chemins',
        artist: 'Illustration yōkai traditionnelle',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'nekomata': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienNekomata.jpg?width=400',
        credit: 'Nekomata — le chat à queue fourchue',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'mikoshi-nyudo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienMikoshi.jpg?width=400',
        credit: 'Mikoshi-nyūdō — le moine au cou extensible',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 15%',
    },
    'sukunahikona': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sukunahikona-Shrine-Prayer-tablet.jpg?width=400',
        credit: 'Sukunahikona, le petit kami de la médecine — tablette votive ema',
        artist: 'Tablette votive de sanctuaire japonais',
        license: 'Domaine public',
        position: 'center 30%',
    },

    // ===== UNCOMMON =====
    'kitsune': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Hanzoku_terrorised_by_a_nine-_tailed_fox.jpg?width=400',
        credit: 'Le prince Hanzoku terrorisé par un renard à neuf queues',
        artist: 'Utagawa Kuniyoshi (1798-1861)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'oni': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienOni.jpg?width=400',
        credit: 'Oni — le démon cornu',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'nurarihyon': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suushi_Nurarihyon.jpg?width=400',
        credit: 'Nurarihyon — le seigneur des yōkai',
        artist: 'Sawaki Sūshi (Hyakkai Zuan, 1737)',
        license: 'Domaine public',
        position: 'center 15%',
    },
    'tengu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienTengu.jpg?width=400',
        credit: 'Tengu — le guerrier corbeau',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'yuki-onna': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienYukionna.jpg?width=400',
        credit: 'Yuki-onna — la femme des neiges',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'noppera-bo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Masasumi_Noppera-bo.jpg?width=400',
        credit: 'Noppera-bō — le fantôme sans visage',
        artist: 'Kanjin Masasumi (Kyōka Hyaku Monogatari)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'chouchin-obake': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shunkosai_Hokuei_Obake.jpg?width=400',
        credit: 'Chōchin-obake — la lanterne démon',
        artist: 'Shunkosai Hokuei (époque Edo)',
        license: 'Domaine public',
        position: 'center 25%',
    },

    // ===== COMMON =====
    'kappa': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kappa_jap_myth.jpg?width=400',
        credit: 'Kappa — la créature aquatique',
        artist: 'Illustration japonaise traditionnelle',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'tanuki': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienTanuki.jpg?width=400',
        credit: 'Tanuki — l\'esprit blaireau',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'kamaitachi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienKamaitachi.jpg?width=400',
        credit: 'Kamaitachi — la belette aux griffes de lame',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'zashiki-warashi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Akinari_Zeni-no-sei.jpg?width=400',
        credit: 'Esprit domestique porte-bonheur',
        artist: 'Illustration de Ueda Akinari (XVIIIe siècle)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'yama-uba': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienYamauba.jpg?width=400',
        credit: 'Yama-uba — la sorcière de la montagne',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'azuki-arai': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/ShunsenAzukiarai.jpg?width=400',
        credit: 'Azuki-arai — l\'esprit qui lave les haricots',
        artist: 'Estampe japonaise (époque Edo)',
        license: 'Domaine public',
        position: 'center 30%',
    },
    'tofu-kozo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Masasumi_Tofu-kozo.jpg?width=400',
        credit: 'Tofu-kozō — le petit esprit du tofu',
        artist: 'Kanjin Masasumi (Kyōka Hyaku Monogatari)',
        license: 'Domaine public',
        position: 'center 20%',
    },

    // ===== MYTHIC =====
    'izanami-izanagi': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Izanagi_and_Izanami_giving_birth_to_Japan_c1870_after_Kawanabe_Kyosai.jpg?width=400',
        credit: 'Izanagi et Izanami donnant naissance au Japon',
        artist: 'D\'après Kawanabe Kyōsai (c.1870)',
        license: 'Domaine public',
        position: 'center 25%',
    },

    // ===== TSUKUMOGAMI =====
    'kasa-obake': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshikazu_Kasa-obake.jpg?width=400',
        credit: 'Kasa-obake — le parapluie démon à un œil',
        artist: 'Tsukioka Yoshitoshi (école)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'ungaikyo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienUngaikyo.jpg?width=400',
        credit: 'Ungaikyō — le miroir esprit',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'biwa-bokuboku': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienBiwa-bokuboku.jpg?width=400',
        credit: 'Biwa-bokuboku — le luth esprit',
        artist: 'Toriyama Sekien, Gazu Hyakki Tsurezure Bukuro',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'akaname': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienAkaname.jpg?width=400',
        credit: 'Akaname — l\'esprit qui lèche la crasse',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'ubume': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienUbume.jpg?width=400',
        credit: 'Ubume — l\'esprit de mère décédée en couches',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'okuri-inu': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Masasumi_Okuri-okami.jpg?width=400',
        credit: 'Okuri-inu — le chien escort spectral',
        artist: 'Kanjin Masasumi (Kyōka Hyaku Monogatari)',
        license: 'Domaine public',
        position: 'center 20%',
    },
    'onryo': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yoshitoshi_The_Ghost_Triptych.jpg?width=400',
        credit: 'Onryō — l\'esprit vengeur',
        artist: 'Tsukioka Yoshitoshi (1839-1892)',
        license: 'Domaine public',
        position: 'center 25%',
    },
    'shuten-doji': {
        url: 'https://commons.wikimedia.org/wiki/Special:FilePath/SekienShuten-doji.jpg?width=400',
        credit: 'Shuten-dōji — le roi des Oni',
        artist: 'Toriyama Sekien, Gazu Hyakki Yagyō (1776)',
        license: 'Domaine public',
        position: 'center 20%',
    },
};

// ===== SVG FALLBACKS pour les yōkai sans illustration domaine public =====
// Motif japonais subtil + petit sceau kanji (hanko) — style estampe épurée
function makeEnsoSVG(kanji, color = '#c9a962') {
    // Seigaiha (vague) pattern — subtle background texture
    const pattern = Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 7 }, (_, col) => {
            const x = col * 36 + (row % 2 === 0 ? 0 : 18);
            const y = row * 30 + 20;
            return `<path d="M${x - 18} ${y} a18 18 0 0 1 36 0" fill="none" stroke="${color}" stroke-width="0.5" opacity="0.06"/>`;
        }).join('')
    ).join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280">
        <defs>
            <radialGradient id="bgGlow" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stop-color="${color}" stop-opacity="0.08"/>
                <stop offset="100%" stop-color="#0d0d14" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <rect width="200" height="280" fill="#0d0d14"/>
        <rect width="200" height="280" fill="url(#bgGlow)"/>
        ${pattern}
        <!-- Decorative corner lines -->
        <line x1="20" y1="30" x2="50" y2="30" stroke="${color}" stroke-width="1" opacity="0.2"/>
        <line x1="20" y1="30" x2="20" y2="60" stroke="${color}" stroke-width="1" opacity="0.2"/>
        <line x1="180" y1="250" x2="150" y2="250" stroke="${color}" stroke-width="1" opacity="0.2"/>
        <line x1="180" y1="250" x2="180" y2="220" stroke="${color}" stroke-width="1" opacity="0.2"/>
        <!-- Small hanko seal with kanji — bottom right corner -->
        <rect x="155" y="230" width="28" height="28" rx="3" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.5"/>
        <text x="169" y="250" font-size="16" text-anchor="middle" fill="${color}" font-family="serif" opacity="0.7">${kanji}</text>
        <!-- Subtle brand text -->
        <text x="100" y="265" font-size="7" text-anchor="middle" fill="${color}" opacity="0.25" font-family="serif" letter-spacing="3">KAMI &amp; YOKAI</text>
    </svg>`;
    return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}

const SVG_FALLBACKS = {
    'kagutsuchi': { kanji: '火', color: '#e85555', credit: 'Kagutsuchi — le kami du feu', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'kue': { kanji: '鵺', color: '#9b59b6', credit: 'Kue — la chimère impériale', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'ittan-momen': { kanji: '反', color: '#4a7ebb', credit: 'Ittan-momen — le rouleau de coton volant', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'kameosa': { kanji: '亀', color: '#4a9e5c', credit: 'Kameosa — la jarre à saké esprit', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'betobeto-san': { kanji: '歩', color: '#8a8a8a', credit: 'Betobeto-san — l\'esprit des pas', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'bake-zori': { kanji: '草', color: '#8a7440', credit: 'Bake-zōri — les sandales esprit', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
    'waira': { kanji: '雪', color: '#4a7ebb', credit: 'Waira — l\'esprit de la neige', artist: 'Illustration stylisée (cercle ensō)', license: 'Création originale' },
};

// Merge SVG fallbacks into CARD_IMAGES
Object.keys(SVG_FALLBACKS).forEach(id => {
    const fb = SVG_FALLBACKS[id];
    CARD_IMAGES[id] = {
        url: makeEnsoSVG(fb.kanji, fb.color),
        credit: fb.credit,
        artist: fb.artist,
        license: fb.license,
        position: 'center center',
        isSVG: true,
    };
});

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
