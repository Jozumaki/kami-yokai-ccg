/* =================================================
   KAMI & YOKAI — Game Engine v3 (definitive)
   Pity, streaks, milestones, sets, seasonal packs,
   hanafuda card backs, juice, holo cards
   ================================================= */

const SAVE_KEY = 'kami_yokai_jcc_save_v3';

const Game = (() => {
    // ---- State ----
    let state = {
        currency: STARTING_CURRENCY,
        dust: 0,                  // spiritual dust for crafting
        collection: {},
        lastDaily: null,
        streak: 0,
        pityCounter: 0,
        totalPacksOpened: 0,
        claimedMilestones: [],
        seenCards: [],
        completedSets: [],
        freePackStamina: 2,
        lastStaminaRegen: null,
        // New v5 fields
        quests: {
            daily: {},   // { questId: { date: 'YYYY-MM-DD', progress: N, claimed: bool } }
            weekly: {},  // { questId: { weekStart: 'YYYY-MM-DD', progress: N, claimed: bool } }
        },
        stats: {
            legendaryPulled: 0,
            mythicPulled: 0,
            epicPulled: 0,
            fusionsDone: 0,
            cardsCrafted: 0,
            cardsDisenchanted: 0,
            minigamesPlayed: 0,
            minigameEarnings: 0,
            totalEarned: 0,
            totalSpent: 0,
            playTimeSeconds: 0,
            firstPlayed: null,
        },
        settings: {
            quickOpen: false,
        },
        claimedAchievements: [],
        viewedCards: [],       // cards whose detail modal has been opened
        loginDays: [],         // 'YYYY-MM-DD' strings for login calendar
        // New systems: Foil, Levels, Weekly Challenges, Codex
        foilCollection: {},    // { cardId: count } — holographic variants
        xp: 0,                 // collector XP
        level: 1,              // collector level (1-50)
        claimedLevelRewards: [], // levels whose reward has been claimed
        weeklyChallenge: {     // current weekly themed challenge progress
            weekId: null,      // identifier for the current week
            progress: 0,       // progress towards the challenge goal
            claimed: false,    // whether reward has been claimed
        },
        codexRead: [],         // card IDs whose codex entry has been read
        // Battle Pass & Limited Events
        battlePass: {          // seasonal battle pass progress
            seasonId: null,    // current season identifier
            xp: 0,             // BP XP for current season
            claimedTiers: [],  // tiers whose rewards have been claimed
        },
        eventData: {           // limited-time event progress
            eventId: null,     // current active event ID
            xp: 0,             // event-specific XP
            claimedRewards: [], // reward IDs claimed for this event
        },
        titles: [],            // unlocked titles
        frames: [],            // unlocked card frames
        questProgress: {          // today's progress counters
            date: null,
            packsOpened: 0,
            minigamesPlayed: 0,
            dailyClaimed: 0,
            fusionsDone: 0,
            minigameEarnings: 0,
        },
        weeklyProgress: {
            weekStart: null,
            packsOpened: 0,
            fusionsDone: 0,
            minigameEarnings: 0,
        },
    };

    const STAMINA_MAX = 2;
    const STAMINA_REGEN_MS = 12 * 60 * 60 * 1000; // 12 hours
    let staminaTimerInterval = null;

    let currentView = 'shop';
    let collectionFilter = 'all';
    let collectionSubTab = 'cards';   // 'cards' | 'sets' | 'codex'
    let atelierSubTab = 'fusion';      // 'fusion' | 'forge'
    let altarCardId = null;
    let isOpening = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentSekki = null;

    const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

    // ---- Persistence ----
    function save() {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    }

    function load() {
        try {
            const data = localStorage.getItem(SAVE_KEY);
            if (data) {
                const parsed = JSON.parse(data);
                state = { ...state, ...parsed };
                // Ensure nested objects exist
                state.quests = state.quests || { daily: {}, weekly: {} };
                state.stats = { ...state.stats, ...parsed.stats };
                state.settings = { quickOpen: false, ...parsed.settings };
                state.questProgress = state.questProgress || { date: null, packsOpened: 0, minigamesPlayed: 0, dailyClaimed: 0, fusionsDone: 0, minigameEarnings: 0 };
                state.weeklyProgress = state.weeklyProgress || { weekStart: null, packsOpened: 0, fusionsDone: 0, minigameEarnings: 0 };
                state.claimedAchievements = state.claimedAchievements || [];
                state.viewedCards = state.viewedCards || [];
                state.loginDays = state.loginDays || [];
                state.foilCollection = state.foilCollection || {};
                state.xp = state.xp || 0;
                state.level = state.level || 1;
                state.claimedLevelRewards = state.claimedLevelRewards || [];
                state.weeklyChallenge = state.weeklyChallenge || { weekId: null, progress: 0, claimed: false };
                state.codexRead = state.codexRead || [];
                state.battlePass = state.battlePass || { seasonId: null, xp: 0, claimedTiers: [] };
                state.eventData = state.eventData || { eventId: null, xp: 0, claimedRewards: [] };
                state.titles = state.titles || [];
                state.frames = state.frames || [];
                if (!state.stats.firstPlayed) state.stats.firstPlayed = Date.now();
            } else {
                state.stats.firstPlayed = Date.now();
            }
            // Track today's login
            const today = new Date().toISOString().slice(0, 10);
            if (!state.loginDays.includes(today)) {
                state.loginDays.push(today);
                // Keep only last 365 days
                if (state.loginDays.length > 365) state.loginDays = state.loginDays.slice(-365);
            }
        } catch (e) {
            console.warn('Save load failed:', e);
        }
    }

    function reset() {
        showResetModal();
    }

    function showResetModal() {
        let modal = document.getElementById('reset-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'reset-modal';
            modal.className = 'hidden';
            modal.innerHTML = `
                <div class="modal-backdrop"></div>
                <div class="modal-content" style="flex-direction:column;max-width:400px;text-align:center;">
                    <div style="font-size:48px;margin-bottom:16px;">⚠️</div>
                    <h3 style="font-family:var(--font-jp);color:var(--accent-red);margin-bottom:12px;">Réinitialiser la collection ?</h3>
                    <p style="color:var(--text-secondary);font-size:14px;line-height:1.6;margin-bottom:24px;">
                        Toute ta collection, tes orbes, ta poussière et tes statistiques seront <strong style="color:var(--accent-red)">définitivement effacés</strong>.<br><br>
                        Cette action est <strong>irréversible</strong>.
                    </p>
                    <div style="display:flex;gap:12px;justify-content:center;">
                        <button class="btn-secondary" id="reset-cancel">Annuler</button>
                        <button class="btn-primary" id="reset-confirm" style="background:var(--accent-red);border-color:var(--accent-red);">Tout effacer</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.classList.add('hidden'));
            modal.querySelector('#reset-cancel').addEventListener('click', () => {
                AudioEngine.click();
                modal.classList.add('hidden');
            });
            modal.querySelector('#reset-confirm').addEventListener('click', () => {
                AudioEngine.error();
                doReset();
                modal.classList.add('hidden');
            });
        }
        modal.classList.remove('hidden');
    }

    function doReset() {
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem('kami_yokai_minigames_v1');
        localStorage.removeItem('kami_yokai_welcomed');
        localStorage.removeItem('kami_yokai_post_first_pack');
        state = {
            currency: STARTING_CURRENCY, dust: 0, collection: {}, lastDaily: null,
            streak: 0, pityCounter: 0, totalPacksOpened: 0,
            claimedMilestones: [], seenCards: [], completedSets: [],
            freePackStamina: STAMINA_MAX, lastStaminaRegen: null,
            quests: { daily: {}, weekly: {} },
            stats: { legendaryPulled: 0, mythicPulled: 0, epicPulled: 0, fusionsDone: 0, cardsCrafted: 0, cardsDisenchanted: 0, minigamesPlayed: 0, minigameEarnings: 0, totalEarned: 0, totalSpent: 0, playTimeSeconds: 0, firstPlayed: Date.now() },
            settings: { quickOpen: false },
            claimedAchievements: [],
            viewedCards: [],
            loginDays: [new Date().toISOString().slice(0, 10)],
            foilCollection: {},
            xp: 0,
            level: 1,
            claimedLevelRewards: [],
            weeklyChallenge: { weekId: null, progress: 0, claimed: false },
            codexRead: [],
            battlePass: { seasonId: null, xp: 0, claimedTiers: [] },
            eventData: { eventId: null, xp: 0, claimedRewards: [] },
            titles: [],
            frames: [],
            questProgress: { date: null, packsOpened: 0, minigamesPlayed: 0, dailyClaimed: 0, fusionsDone: 0, minigameEarnings: 0 },
            weeklyProgress: { weekStart: null, packsOpened: 0, fusionsDone: 0, minigameEarnings: 0 },
        };
        save();
        renderAll();
        toast('Collection réinitialisée', 'red');
    }

    // ---- Generic Confirm Modal (replaces native confirm()) ----
    function showConfirmModal(message, onConfirm, confirmLabel = 'Confirmer', danger = false) {
        let modal = document.getElementById('confirm-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'confirm-modal';
            modal.className = 'hidden';
            modal.innerHTML = `
                <div class="modal-backdrop"></div>
                <div class="modal-content" style="flex-direction:column;max-width:380px;text-align:center;">
                    <div id="confirm-message" style="color:var(--text-secondary);font-size:14px;line-height:1.6;margin-bottom:24px;"></div>
                    <div style="display:flex;gap:12px;justify-content:center;">
                        <button class="btn-secondary" id="confirm-cancel">Annuler</button>
                        <button class="btn-primary" id="confirm-ok"></button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.classList.add('hidden'));
            modal.querySelector('#confirm-cancel').addEventListener('click', () => {
                AudioEngine.click();
                modal.classList.add('hidden');
            });
        }
        modal.querySelector('#confirm-message').innerHTML = message;
        const okBtn = modal.querySelector('#confirm-ok');
        okBtn.textContent = confirmLabel;
        okBtn.style.background = danger ? 'var(--accent-red)' : '';
        okBtn.style.borderColor = danger ? 'var(--accent-red)' : '';
        okBtn.onclick = () => {
            AudioEngine.click();
            modal.classList.add('hidden');
            onConfirm();
        };
        modal.classList.remove('hidden');
    }

    // ---- Export / Import Save ----
    function exportSave() {
        const data = JSON.stringify(state);
        const encoded = btoa(unescape(encodeURIComponent(data)));
        const code = `KYK-${encoded}`;
        // Copy to clipboard
        navigator.clipboard?.writeText(code).then(() => {
            toast('Code de sauvegarde copié !', 'gold');
        }).catch(() => {
            // Fallback: show in prompt
            prompt('Copie ce code de sauvegarde :', code);
        });
        // Also show in a modal
        showSaveCodeModal(code);
    }

    function importSave(code) {
        try {
            if (!code.startsWith('KYK-')) throw new Error('Format invalide');
            const encoded = code.slice(4);
            const data = decodeURIComponent(escape(atob(encoded)));
            const parsed = JSON.parse(data);
            if (!parsed.collection || typeof parsed.currency !== 'number') {
                throw new Error('Sauvegarde corrompue');
            }
            showConfirmModal(
                'Importer cette sauvegarde ?<br>Ta collection actuelle sera <strong>remplacée</strong>.',
                () => {
                    state = { ...state, ...parsed };
                    save();
                    renderAll();
                    toast('Sauvegarde importée avec succès !', 'gold');
                    AudioEngine.milestone();
                },
                'Importer',
                true
            );
        } catch (e) {
            AudioEngine.error();
            toast('Code de sauvegarde invalide', 'red');
        }
    }

    function showSaveCodeModal(code) {
        let modal = document.getElementById('save-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'save-modal';
            modal.className = 'hidden';
            modal.innerHTML = `
                <div class="modal-backdrop"></div>
                <div class="modal-content" style="flex-direction:column;max-width:500px;">
                    <button class="modal-close" id="save-modal-close">✕</button>
                    <h3 style="font-family:var(--font-jp);color:var(--accent-gold);margin-bottom:16px;text-align:center;">💾 Sauvegarde</h3>
                    <div id="save-modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.classList.add('hidden'));
            modal.querySelector('#save-modal-close').addEventListener('click', () => modal.classList.add('hidden'));
        }
        const body = modal.querySelector('#save-modal-body');
        body.innerHTML = `
            <p style="color:var(--text-secondary);font-size:13px;margin-bottom:12px;text-align:center;">
                Garde ce code précieusement pour restaurer ta collection :
            </p>
            <textarea readonly style="width:100%;height:120px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-gold);border-radius:8px;padding:12px;font-family:monospace;font-size:11px;resize:none;">${code}</textarea>
            <div style="display:flex;gap:8px;margin-top:16px;justify-content:center;">
                <button class="btn-primary" id="save-copy">📋 Copier</button>
                <button class="btn-secondary" id="save-import-btn">📥 Importer</button>
            </div>
            <div id="save-import-area" class="hidden" style="margin-top:16px;">
                <textarea placeholder="Colle ton code KYK-... ici" style="width:100%;height:80px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border-subtle);border-radius:8px;padding:12px;font-family:monospace;font-size:11px;resize:none;" id="save-import-input"></textarea>
                <button class="btn-primary" id="save-import-confirm" style="margin-top:8px;width:100%;">Confirmer l'import</button>
            </div>
        `;
        modal.classList.remove('hidden');

        body.querySelector('#save-copy').addEventListener('click', () => {
            navigator.clipboard?.writeText(code).then(() => toast('Copié !', 'gold'));
        });
        body.querySelector('#save-import-btn').addEventListener('click', () => {
            body.querySelector('#save-import-area').classList.toggle('hidden');
        });
        body.querySelector('#save-import-confirm').addEventListener('click', () => {
            const input = body.querySelector('#save-import-input').value.trim();
            importSave(input);
            modal.classList.add('hidden');
        });
    }

    // ---- Free Pack Stamina (regenerates 1 per 12h, max 2) ----
    function regenStamina() {
        const now = Date.now();
        if (!state.lastStaminaRegen) {
            state.lastStaminaRegen = now;
            save();
            return;
        }
        if (state.freePackStamina >= STAMINA_MAX) {
            // Timer doesn't run while full
            state.lastStaminaRegen = now;
            return;
        }
        const elapsed = now - state.lastStaminaRegen;
        const regenCount = Math.floor(elapsed / STAMINA_REGEN_MS);
        if (regenCount > 0) {
            const before = state.freePackStamina;
            state.freePackStamina = Math.min(STAMINA_MAX, state.freePackStamina + regenCount);
            // Advance the timer by the consumed intervals
            state.lastStaminaRegen += regenCount * STAMINA_REGEN_MS;
            // If we reached max, reset timer so it doesn't accumulate
            if (state.freePackStamina >= STAMINA_MAX) {
                state.lastStaminaRegen = now;
            }
            if (state.freePackStamina > before) {
                save();
                AudioEngine.dailyReward(1);
                toast(`⚡ Pack gratuit disponible ! (${state.freePackStamina}/${STAMINA_MAX})`, 'gold');
                renderShop();
            }
        }
    }

    function getStaminaTimeUntilNext() {
        if (state.freePackStamina >= STAMINA_MAX) return 0;
        if (!state.lastStaminaRegen) return STAMINA_REGEN_MS;
        const elapsed = Date.now() - state.lastStaminaRegen;
        return Math.max(0, STAMINA_REGEN_MS - elapsed);
    }

    function formatCountdown(ms) {
        const totalSec = Math.ceil(ms / 1000);
        const h = Math.floor(totalSec / 3600);
        const m = Math.floor((totalSec % 3600) / 60);
        const s = totalSec % 60;
        return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    }

    function claimFreePack() {
        if (isOpening) return;
        regenStamina();
        if (state.freePackStamina <= 0) {
            AudioEngine.error();
            toast('Pas de pack gratuit disponible pour le moment', 'red');
            return;
        }
        state.freePackStamina--;
        // If we were at max, start the regen timer now
        if (state.freePackStamina === STAMINA_MAX - 1) {
            state.lastStaminaRegen = Date.now();
        }
        save();
        AudioEngine.purchase();
        updateFreePackUI();
        // Open a standard pack for free
        const standardPack = PACKS.find(p => p.id === 'standard');
        showPackOpening({ ...standardPack, name: 'Pack Gratuit', isFree: true });
    }

    // ---- Helpers ----
    function getCard(id) { return CARDS.find(c => c.id === id); }
    function getRarity(id) { return RARITY[id.toUpperCase()]; }
    function cardsByRarity(rarityId) { return CARDS.filter(c => c.rarity === rarityId); }
    function ownedCount(cardId) { return state.collection[cardId] || 0; }
    function totalOwned() { return Object.values(state.collection).reduce((a, b) => a + b, 0); }
    function uniqueOwned() { return Object.keys(state.collection).length; }

    function getCurrentMonth() { return new Date().getMonth(); }

    function getHanafudaMonth() {
        return HANAFUDA_MONTHS[getCurrentMonth()];
    }

    function getActiveSeasonalPacks() {
        const month = getCurrentMonth();
        return SEASONAL_PACKS.filter(p => p.months.includes(month));
    }

    function hasSetBonus() {
        return state.completedSets.includes('shichifukujin');
    }

    function getSetProgress(setId) {
        const set = SETS.find(s => s.id === setId);
        if (!set) return { owned: 0, total: 0, complete: false };
        const owned = set.cardIds.filter(id => ownedCount(id) > 0).length;
        return { owned, total: set.cardIds.length, complete: owned === set.cardIds.length };
    }

    // ===== FOIL SYSTEM (A) =====
    function rollFoil() {
        return Math.random() < FOIL_CHANCE;
    }

    function ownedFoilCount(cardId) {
        return state.foilCollection[cardId] || 0;
    }

    function addFoilCard(cardId) {
        state.foilCollection[cardId] = ownedFoilCount(cardId) + 1;
    }

    function totalFoilCards() {
        return Object.values(state.foilCollection).reduce((a, b) => a + b, 0);
    }

    function uniqueFoilCards() {
        return Object.keys(state.foilCollection).length;
    }

    // ===== COLLECTOR LEVELS (B) =====
    function addXP(amount, reason = '') {
        if (amount <= 0) return;
        const oldLevel = state.level;
        state.xp += amount;

        // Check for level ups
        while (state.level < LEVEL_MAX && state.xp >= getTotalXPForLevel(state.level + 1)) {
            state.level++;
        }

        if (state.level > oldLevel) {
            AudioEngine.milestone();
            toast(`🎖️ Niveau ${state.level} atteint !`, 'gold');
            // Check if this level has a reward
            const reward = getLevelReward(state.level);
            if (reward) {
                setTimeout(() => {
                    toast(`Récompense de niveau : ${reward.label}`, 'gold');
                }, 500);
            }
        }
        save();
    }

    function getXPProgress() {
        const currentLevelXP = getTotalXPForLevel(state.level);
        const nextLevelXP = getTotalXPForLevel(state.level + 1);
        const xpInLevel = state.xp - currentLevelXP;
        const xpNeeded = nextLevelXP - currentLevelXP;
        return {
            current: xpInLevel,
            needed: xpNeeded,
            percent: Math.min(100, (xpInLevel / xpNeeded) * 100),
            level: state.level,
            totalXP: state.xp,
        };
    }

    function claimLevelReward(level) {
        if (state.claimedLevelRewards.includes(level)) return false;
        const reward = getLevelReward(level);
        if (!reward) return false;
        if (state.level < level) return false;

        state.claimedLevelRewards.push(level);
        if (reward.type === 'currency') {
            state.currency += reward.value;
            state.stats.totalEarned += reward.value;
        }
        save();
        AudioEngine.purchase();
        toast(`🎁 Récompense niveau ${level} : ${reward.label}`, 'gold');
        renderAll();
        return true;
    }

    // ===== WEEKLY CHALLENGES (C) =====
    function getCurrentWeekId() {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const days = Math.floor((now - start) / (24 * 60 * 60 * 1000));
        const weekNum = Math.ceil((days + start.getDay() + 1) / 7);
        return `${now.getFullYear()}-W${weekNum}`;
    }

    function checkWeeklyChallenge() {
        const weekId = getCurrentWeekId();
        if (state.weeklyChallenge.weekId !== weekId) {
            state.weeklyChallenge = { weekId, progress: 0, claimed: false };
            save();
        }
        return getWeeklyTheme();
    }

    function getWeeklyChallengeProgress() {
        const theme = checkWeeklyChallenge();
        const challenge = theme.challenge;
        let progress = 0;

        if (challenge.type === 'uniqueType') {
            progress = CARDS.filter(c => c.type === challenge.target && ownedCount(c.id) > 0).length;
        } else if (challenge.type === 'packsOpened') {
            progress = state.weeklyProgress?.packsOpened || 0;
        }

        return {
            theme,
            progress: Math.min(progress, challenge.count),
            target: challenge.count,
            complete: progress >= challenge.count,
            claimed: state.weeklyChallenge.claimed,
            percent: Math.min(100, (progress / challenge.count) * 100),
        };
    }

    function claimWeeklyChallenge() {
        const prog = getWeeklyChallengeProgress();
        if (!prog.complete || prog.claimed) return false;

        state.weeklyChallenge.claimed = true;
        state.currency += prog.theme.challenge.reward;
        state.stats.totalEarned += prog.theme.challenge.reward;
        addXP(prog.theme.challenge.xp, 'weeklyChallenge');
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.weeklyChallenge);
        addEventXP(50);
        save();
        AudioEngine.milestone();
        toast(`🏆 Défi hebdo complété ! +${prog.theme.challenge.reward}◈`, 'gold');
        renderAll();
        return true;
    }

    // ===== CODEX (D) =====
    function markCodexRead(cardId) {
        if (!state.codexRead.includes(cardId)) {
            state.codexRead.push(cardId);
            save();
        }
    }

    function getCodexProgress() {
        return {
            read: state.codexRead.length,
            total: CARDS.length,
            percent: Math.round((state.codexRead.length / CARDS.length) * 100),
        };
    }

    // ===== BATTLE PASS =====
    function checkBattlePassSeason() {
        const season = getCurrentBattlePassSeason();
        if (state.battlePass.seasonId !== season.id) {
            // New season — reset progress
            state.battlePass = { seasonId: season.id, xp: 0, claimedTiers: [] };
            save();
        }
        return season;
    }

    function addBattlePassXP(amount) {
        if (amount <= 0) return;
        checkBattlePassSeason();
        state.battlePass.xp += amount;
        save();
    }

    function getBattlePassProgress() {
        const season = checkBattlePassSeason();
        const xp = state.battlePass.xp;
        const currentTier = Math.min(BATTLE_PASS_MAX_TIER, Math.floor(xp / 100));
        const xpInTier = xp % 100;
        return {
            season,
            xp,
            currentTier,
            xpInTier,
            xpForNext: 100,
            percent: xpInTier,
            maxTier: BATTLE_PASS_MAX_TIER,
        };
    }

    function claimBattlePassReward(tier) {
        const prog = getBattlePassProgress();
        if (tier > prog.currentTier) return false;
        if (state.battlePass.claimedTiers.includes(tier)) return false;

        const reward = BATTLE_PASS_REWARDS.find(r => r.tier === tier);
        if (!reward) return false;

        state.battlePass.claimedTiers.push(tier);
        applyReward(reward);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.eventClaim);
        save();
        AudioEngine.milestone();
        toast(`🎁 Passe saison : ${reward.label}`, 'gold');
        renderAll();
        return true;
    }

    function claimAllBattlePassRewards() {
        const prog = getBattlePassProgress();
        let count = 0;
        for (let t = 1; t <= prog.currentTier; t++) {
            if (!state.battlePass.claimedTiers.includes(t)) {
                const reward = BATTLE_PASS_REWARDS.find(r => r.tier === t);
                if (reward) {
                    state.battlePass.claimedTiers.push(t);
                    applyReward(reward);
                    count++;
                }
            }
        }
        if (count > 0) {
            save();
            AudioEngine.milestone();
            toast(`🎁 ${count} récompense${count > 1 ? 's' : ''} réclamée${count > 1 ? 's' : ''} !`, 'gold');
            renderAll();
        }
        return count;
    }

    // ===== SHARED REWARD APPLICATION =====
    function applyReward(reward) {
        switch (reward.type) {
            case 'currency':
                state.currency += reward.value;
                state.stats.totalEarned += reward.value;
                break;
            case 'dust':
                state.dust += reward.value;
                break;
            case 'xp':
                addXP(reward.value);
                break;
            case 'pack':
                // Grant a free pack opening
                const pack = PACKS.find(p => p.id === reward.value);
                if (pack) {
                    setTimeout(() => showPackOpening({ ...pack, name: 'Cadeau — ' + pack.name, isFree: true }), 500);
                }
                break;
            case 'foil':
                grantFoilCard(reward.value);
                break;
            case 'title':
                if (!state.titles.includes(reward.value)) {
                    state.titles.push(reward.value);
                }
                break;
            case 'frame':
                if (!state.frames.includes(reward.value)) {
                    state.frames.push(reward.value);
                }
                break;
        }
    }

    function grantFoilCard(value) {
        let pool;
        if (value === 'random-common') pool = cardsByRarity('common');
        else if (value === 'random-uncommon') pool = cardsByRarity('uncommon');
        else if (value === 'random-rare') pool = cardsByRarity('rare');
        else if (value === 'random-epic') pool = cardsByRarity('epic');
        else if (value === 'random-legendary') pool = cardsByRarity('legendary');
        else pool = CARDS.filter(c => c.id === value);

        if (pool.length > 0) {
            const card = pool[Math.floor(Math.random() * pool.length)];
            addFoilCard(card.id);
            toast(`🌈 Foil obtenu : ${card.name} !`, 'gold');
        }
    }

    // ===== LIMITED-TIME EVENTS =====
    function checkActiveEvent() {
        const event = getActiveEvent();
        if (event) {
            if (state.eventData.eventId !== event.id) {
                // New event started — reset event progress
                state.eventData = { eventId: event.id, xp: 0, claimedRewards: [] };
                save();
            }
        } else if (state.eventData.eventId !== null) {
            // Event ended
            state.eventData = { eventId: null, xp: 0, claimedRewards: [] };
            save();
        }
        return event;
    }

    function addEventXP(amount) {
        const event = checkActiveEvent();
        if (!event) return;
        state.eventData.xp += amount;
        save();
    }

    function getEventProgress() {
        const event = checkActiveEvent();
        if (!event) return null;
        return {
            event,
            xp: state.eventData.xp,
            claimedRewards: state.eventData.claimedRewards,
            daysLeft: event.daysLeft,
        };
    }

    function claimEventReward(rewardId) {
        const prog = getEventProgress();
        if (!prog) return false;
        if (prog.claimedRewards.includes(rewardId)) return false;

        const reward = prog.event.rewards.find(r => r.id === rewardId);
        if (!reward) return false;
        if (prog.xp < reward.xpRequired) return false;

        state.eventData.claimedRewards.push(rewardId);
        applyReward(reward);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.eventClaim);
        save();
        AudioEngine.milestone();
        toast(`🎁 Événement : ${reward.label}`, 'gold');
        renderAll();
        return true;
    }

    // ---- Quest helpers ----
    function getWeekStart() {
        const now = new Date();
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1); // Monday
        const monday = new Date(now.setDate(diff));
        return monday.toISOString().slice(0, 10);
    }

    function resetQuestProgressIfNeeded() {
        const today = new Date().toISOString().slice(0, 10);
        const weekStart = getWeekStart();

        if (state.questProgress.date !== today) {
            state.questProgress = { date: today, packsOpened: 0, minigamesPlayed: 0, dailyClaimed: 0, fusionsDone: 0, minigameEarnings: 0 };
        }
        if (state.weeklyProgress.weekStart !== weekStart) {
            state.weeklyProgress = { weekStart, packsOpened: 0, fusionsDone: 0, minigameEarnings: 0 };
        }
    }

    function trackQuest(type, amount = 1) {
        resetQuestProgressIfNeeded();
        if (type in state.questProgress) state.questProgress[type] += amount;
        if (type in state.weeklyProgress) state.weeklyProgress[type] += amount;
        save();
    }

    function getQuestProgress(quest) {
        resetQuestProgressIfNeeded();
        const isDaily = DAILY_QUESTS.includes(quest);
        const progress = isDaily ? state.questProgress : state.weeklyProgress;
        return Math.min(progress[quest.type] || 0, quest.target);
    }

    function isQuestClaimed(quest) {
        const isDaily = DAILY_QUESTS.includes(quest);
        const key = isDaily ? getTodayStr() : getWeekStart();
        const store = isDaily ? state.quests.daily : state.quests.weekly;
        const entry = store[quest.id];
        if (!entry) return false;
        const entryKey = isDaily ? entry.date : entry.weekStart;
        return entryKey === key && entry.claimed;
    }

    function claimQuest(questId) {
        const quest = [...DAILY_QUESTS, ...WEEKLY_QUESTS].find(q => q.id === questId);
        if (!quest) return;
        if (isQuestClaimed(quest)) return;
        const progress = getQuestProgress(quest);
        if (progress < quest.target) {
            AudioEngine.error();
            toast('Quête pas encore terminée', 'red');
            return;
        }

        const isDaily = DAILY_QUESTS.includes(quest);
        const key = isDaily ? getTodayStr() : getWeekStart();
        const store = isDaily ? state.quests.daily : state.quests.weekly;
        store[quest.id] = isDaily
            ? { date: key, progress: quest.target, claimed: true }
            : { weekStart: key, progress: quest.target, claimed: true };

        state.currency += quest.reward;
        state.stats.totalEarned += quest.reward;
        addXP(XP_SOURCES.questComplete);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.questComplete);
        addEventXP(30);
        save();
        updateCurrencyDisplay();
        bumpCurrency();
        AudioEngine.milestone();
        sparkleBurst(window.innerWidth / 2, window.innerHeight / 3, 12);
        toast(`Quête accomplie : +${quest.reward} ◈`, 'gold');
        renderQuests();
        checkBadges();
    }

    function getTodayStr() {
        return new Date().toISOString().slice(0, 10);
    }

    // ---- Craft System ----
    function disenchantCard(cardId, amount = 1) {
        const owned = ownedCount(cardId);
        if (owned <= amount) {
            // Can't disenchant your last copy
            if (owned <= 0) return 0;
            amount = owned - 1; // Keep at least 1
            if (amount <= 0) {
                AudioEngine.error();
                toast('Tu dois garder au moins 1 exemplaire', 'red');
                return 0;
            }
        }
        const card = getCard(cardId);
        const value = DISENCHANT_VALUES[card.rarity] * amount;
        state.collection[cardId] -= amount;
        if (state.collection[cardId] <= 0) delete state.collection[cardId];
        state.dust += value;
        state.stats.cardsDisenchanted += amount;
        save();
        AudioEngine.click();
        toast(`+${value} ✨ poussière spirituelle`, 'gold');
        return value;
    }

    function craftCard(cardId) {
        const card = getCard(cardId);
        if (!card) return false;
        const cost = CRAFT_COSTS[card.rarity];
        if (state.dust < cost) {
            AudioEngine.error();
            toast(`Pas assez de poussière (${state.dust}/${cost} ✨)`, 'red');
            return false;
        }
        if (ownedCount(cardId) > 0) {
            AudioEngine.error();
            toast('Tu possèdes déjà cette carte', 'red');
            return false;
        }
        state.dust -= cost;
        state.collection[cardId] = 1;
        if (!state.seenCards.includes(cardId)) state.seenCards.push(cardId);
        state.stats.cardsCrafted++;
        addXP(XP_SOURCES.craft);
        save();
        AudioEngine.fusion();
        screenFlash('gold');
        sparkleBurst(window.innerWidth / 2, window.innerHeight / 3, 20);
        toast(`🔨 ${card.name} forgée !`, 'legendary');
        checkSetCompletion();
        checkAchievements();
        return true;
    }

    // ---- Achievements ----
    function checkAchievements() {
        let changed = false;
        ACHIEVEMENTS.forEach(a => {
            if (!state.claimedAchievements.includes(a.id) && a.check(state)) {
                state.claimedAchievements.push(a.id);
                changed = true;
                AudioEngine.milestone();
                toast(`🏅 Succès : ${a.name}`, 'legendary');
            }
        });
        if (changed) save();
    }

    // ---- Notification Badges ----
    function checkBadges() {
        const today = getTodayStr();

        // Shop badge: free pack ready OR daily claimable OR quest claimable
        const shopBadge = state.freePackStamina > 0
            || state.lastDaily !== today
            || [...DAILY_QUESTS, ...WEEKLY_QUESTS].some(q => getQuestProgress(q) >= q.target && !isQuestClaimed(q));
        setBadge('shop', shopBadge);

        // Collection badge: milestone claimable OR set almost complete
        const collectionBadge = MILESTONES.some(m => !state.claimedMilestones.includes(m.id) && m.check(state))
            || SETS.some(s => {
                const p = getSetProgress(s.id);
                return !state.completedSets.includes(s.id) && p.owned === p.total - 1;
            });
        setBadge('collection', collectionBadge);

        // Atelier badge: fusion available OR craft affordable
        const atelierBadge = CARDS.some(c => ownedCount(c.id) >= 5 && c.rarity !== 'mythic')
            || CARDS.some(c => ownedCount(c.id) === 0 && state.dust >= CRAFT_COSTS[c.rarity]);
        setBadge('atelier', atelierBadge);
    }

    function setBadge(view, show) {
        const btn = document.querySelector(`.nav-btn[data-view="${view}"]`);
        if (!btn) return;
        let badge = btn.querySelector('.nav-badge');
        if (show && !badge) {
            badge = document.createElement('span');
            badge.className = 'nav-badge';
            btn.appendChild(badge);
        } else if (!show && badge) {
            badge.remove();
        }
    }

    // ---- Play time tracking ----
    let playTimeInterval = null;
    function startPlayTimeTracking() {
        if (playTimeInterval) clearInterval(playTimeInterval);
        playTimeInterval = setInterval(() => {
            state.stats.playTimeSeconds += 10;
            if (state.stats.playTimeSeconds % 60 === 0) save();
        }, 10000);
    }

    // ---- Random with rarity weights (with set bonus luck) ----
    function rollRarity() {
        const luckBonus = hasSetBonus() ? 0.15 : 0;
        const entries = Object.values(RARITY);
        // Apply luck: shift weight from common toward higher rarities
        const adjusted = entries.map(r => {
            const idx = RARITY_ORDER.indexOf(r.id);
            const boost = 1 + (luckBonus * idx * 0.5);
            return { ...r, effectiveWeight: r.weight * boost };
        });
        const totalWeight = adjusted.reduce((sum, r) => sum + r.effectiveWeight, 0);
        let roll = Math.random() * totalWeight;
        for (const r of adjusted) {
            roll -= r.effectiveWeight;
            if (roll <= 0) return r.id;
        }
        return 'common';
    }

    function rollCardOfRarity(rarityId) {
        const pool = cardsByRarity(rarityId);
        return pool[Math.floor(Math.random() * pool.length)];
    }

    function rollCard(guaranteedMin = null, pack = null) {
        let rarityId;

        // Combine pack boost + weekly theme boost + event boost
        const weeklyTheme = getWeeklyTheme();
        const activeEvent = getActiveEvent();
        let rarityBoost = null;
        let typeBoost = null;
        let boostFactor = 1;

        if (pack && pack.boostedRarity) {
            rarityBoost = pack.boostedRarity;
            boostFactor = Math.max(boostFactor, pack.boostFactor || 1);
        }
        if (weeklyTheme.boostedRarity) {
            rarityBoost = weeklyTheme.boostedRarity;
            boostFactor = Math.max(boostFactor, weeklyTheme.boostFactor || 1);
        }
        if (activeEvent && activeEvent.bonuses && activeEvent.bonuses.boostedRarity) {
            rarityBoost = activeEvent.bonuses.boostedRarity;
            boostFactor = Math.max(boostFactor, activeEvent.bonuses.boostFactor || 1);
        }

        if (guaranteedMin) {
            const minIdx = RARITY_ORDER.indexOf(guaranteedMin);
            const pool = RARITY_ORDER.slice(minIdx);
            const weights = pool.map(r => RARITY[r.toUpperCase()].weight);
            const total = weights.reduce((a, b) => a + b, 0);
            let roll = Math.random() * total;
            for (let i = 0; i < pool.length; i++) {
                roll -= weights[i];
                if (roll <= 0) { rarityId = pool[i]; break; }
            }
            rarityId = rarityId || pool[0];
        } else if (rarityBoost && Math.random() < Math.min(0.15, 0.04 * boostFactor)) {
            rarityId = rarityBoost;
        } else {
            rarityId = rollRarity();
        }

        // Card/type boost: pack + weekly + event
        const boostedType = (pack && pack.boostedType) || weeklyTheme.boostedType || (activeEvent && activeEvent.bonuses && activeEvent.bonuses.boostedType);
        const boostedCards = (pack && pack.boostedCards) || (activeEvent && activeEvent.bonuses && activeEvent.bonuses.boostedCards);
        const typeFactor = Math.max(
            (pack && pack.boostedType) ? (pack.boostFactor || 1) : 0,
            weeklyTheme.boostedType ? (weeklyTheme.boostFactor || 1) : 0,
            (activeEvent && activeEvent.bonuses && activeEvent.bonuses.boostedType) ? (activeEvent.bonuses.boostFactor || 1) : 0,
            (activeEvent && activeEvent.bonuses && activeEvent.bonuses.boostedCards) ? (activeEvent.bonuses.boostFactor || 1) : 0
        );

        if (boostedType || boostedCards) {
            let pool = cardsByRarity(rarityId);
            if (boostedCards && boostedCards.length > 0) {
                const boosted = pool.filter(c => boostedCards.includes(c.id));
                if (boosted.length > 0 && Math.random() < Math.min(0.25, 0.08 * typeFactor)) {
                    return boosted[Math.floor(Math.random() * boosted.length)];
                }
            }
            if (boostedType) {
                const boosted = pool.filter(c => c.type === boostedType);
                if (boosted.length > 0 && Math.random() < Math.min(0.20, 0.06 * typeFactor)) {
                    return boosted[Math.floor(Math.random() * boosted.length)];
                }
            }
            return pool[Math.floor(Math.random() * pool.length)];
        }

        return rollCardOfRarity(rarityId);
    }

    function openPackCards(pack) {
        const results = [];
        const foilResults = [];
        const pityTriggered = state.pityCounter >= PITY_LIMIT - 1;
        let gotLegendary = false;

        for (let i = 0; i < pack.cards; i++) {
            let card;
            if (pityTriggered && i === 0) {
                card = rollCard('legendary', pack);
                gotLegendary = true;
            } else if (pack.guaranteedEpic && i === 0) {
                card = rollCard('epic', pack);
            } else if (pack.guaranteedRare && i === 0) {
                card = rollCard('rare', pack);
            } else {
                card = rollCard(null, pack);
            }
            if (['legendary', 'mythic'].includes(card.rarity)) gotLegendary = true;

            // Roll for foil variant
            const isFoil = rollFoil();
            results.push(card);
            foilResults.push(isFoil);
        }

        if (gotLegendary) {
            state.pityCounter = 0;
        } else {
            state.pityCounter++;
        }

        // Sort by rarity, keeping foil flags aligned
        const combined = results.map((card, i) => ({ card, foil: foilResults[i] }));
        combined.sort((a, b) => RARITY_ORDER.indexOf(a.card.rarity) - RARITY_ORDER.indexOf(b.card.rarity));

        return {
            cards: combined.map(c => c.card),
            foils: combined.map(c => c.foil),
            pityTriggered: pityTriggered && gotLegendary,
        };
    }

    // ---- Juice helpers ----
    function screenShake(intensity = 'sm') {
        if (reducedMotion) return;
        const app = document.getElementById('app');
        app.classList.remove('shake-sm', 'shake-md', 'shake-lg');
        void app.offsetWidth;
        app.classList.add(`shake-${intensity}`);
        setTimeout(() => app.classList.remove(`shake-${intensity}`), 600);
    }

    function hitStop(el) {
        if (reducedMotion) return;
        el.classList.add('hit-stop');
        setTimeout(() => el.classList.remove('hit-stop'), 100);
    }

    function sparkleBurst(x, y, count = 12, colors = ['#e8d5a3', '#c9a962', '#fff']) {
        if (reducedMotion) return;
        const symbols = ['✦', '⭐', '✨', '💫', '⋆'];
        for (let i = 0; i < count; i++) {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            s.style.left = `${x}px`;
            s.style.top = `${y}px`;
            s.style.color = colors[Math.floor(Math.random() * colors.length)];
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
            const dist = 60 + Math.random() * 80;
            s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
            s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
            s.style.setProperty('--rot', `${Math.random() * 360}deg`);
            s.style.fontSize = `${10 + Math.random() * 14}px`;
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 900);
        }
    }

    function screenFlash(type = 'gold') {
        if (reducedMotion) return;
        const flash = document.createElement('div');
        flash.className = `reveal-flash ${type}`;
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 900);
    }

    function bumpCurrency() {
        const el = document.getElementById('currency-display');
        el.classList.remove('bump');
        void el.offsetWidth;
        el.classList.add('bump');
    }

    // ---- Holographic tilt ----
    function attachTilt(cardEl) {
        cardEl.addEventListener('mousemove', (e) => {
            if (reducedMotion) return;
            const rect = cardEl.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            cardEl.style.setProperty('--rx', `${(0.5 - y) * 20}deg`);
            cardEl.style.setProperty('--ry', `${(x - 0.5) * 20}deg`);
            cardEl.style.setProperty('--mx', `${x * 100}%`);
            cardEl.style.setProperty('--my', `${y * 100}%`);
            cardEl.style.setProperty('--fx', `${x * 100}%`);
            cardEl.style.setProperty('--fy', `${y * 100}%`);
            cardEl.style.setProperty('--foil-angle', `${115 + (x - 0.5) * 60}deg`);
            cardEl.style.setProperty('--foil-hue', `${(x + y) * 180}deg`);
            cardEl.classList.add('tilting');
        });
        cardEl.addEventListener('mouseleave', () => cardEl.classList.remove('tilting'));
    }

    // ---- Card back (hanafuda) ----
    function createCardBack(monthOverride = null) {
        const hanafuda = monthOverride !== null
            ? HANAFUDA_MONTHS[monthOverride]
            : getHanafudaMonth();
        const back = document.createElement('div');
        back.className = 'flip-card-face card-back';
        back.innerHTML = `
            <div class="card-back-flower" style="color:${hanafuda.color}">${hanafuda.kanji}</div>
            <div class="card-back-month">${hanafuda.flower} — ${hanafuda.meaning}</div>
            <div class="card-back-pattern">${'<span></span>'.repeat(9)}</div>
        `;
        return back;
    }

    // ---- Pack opening flow ----
    let pendingPackQueue = [];

    function buyPack(packId, isSeasonal = false) {
        if (isOpening) return;
        const source = isSeasonal ? SEASONAL_PACKS : PACKS;
        const pack = source.find(p => p.id === packId);
        if (!pack) return;

        if (state.currency < pack.price) {
            AudioEngine.error();
            toast('Pas assez d\'orbes spirituelles ◈', 'red');
            screenShake('sm');
            return;
        }

        AudioEngine.purchase();
        state.currency -= pack.price;
        save();
        updateCurrencyDisplay();
        bumpCurrency();
        showPackOpening(pack);
    }

    function showPackOpening(pack) {
        // If already opening, queue this pack for later
        if (isOpening) {
            pendingPackQueue.push(pack);
            toast(`📦 Pack en file d'attente (${pendingPackQueue.length})`, 'gold');
            return;
        }
        isOpening = true;

        // Quick open mode: skip animation, go straight to reveal
        if (state.settings.quickOpen) {
            const { cards, foils, pityTriggered } = openPackCards(pack);
            state.totalPacksOpened++;
            trackQuest('packsOpened', 1);
            addXP(XP_SOURCES.packOpen);
            addBattlePassXP(BATTLE_PASS_XP_SOURCES.packOpen);
            addEventXP(20);
            if (pack.bonusCurrency) state.currency += pack.bonusCurrency;
            // Track rarity pulls and foil cards
            cards.forEach((c, i) => {
                if (c.rarity === 'legendary') state.stats.legendaryPulled++;
                if (c.rarity === 'mythic') state.stats.mythicPulled++;
                if (c.rarity === 'epic') state.stats.epicPulled++;
                if (foils[i]) addFoilCard(c.id);
            });
            save();
            revealCardsQuick(cards, pack, pityTriggered, foils);
            return;
        }

        const overlay = document.getElementById('opening-overlay');
        const packVisual = document.getElementById('pack-visual');
        const hint = document.getElementById('opening-hint');
        const progress = document.getElementById('opening-progress');
        const seal = document.getElementById('pack-seal');
        const subtext = document.getElementById('pack-subtext');

        seal.textContent = pack.seal || '封';
        subtext.textContent = pack.nameJp || 'BOOSTER PACK';
        packVisual.className = 'pack-visual';
        hint.textContent = 'Touche le paquet 3 fois pour l\'ouvrir';
        hint.style.display = 'block';
        progress.innerHTML = '';
        progress.style.display = 'flex';
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'opening-progress-dot';
            progress.appendChild(dot);
        }
        overlay.classList.remove('hidden');

        // Skip button
        const skipBtn = document.getElementById('opening-skip');
        skipBtn.classList.remove('hidden');

        let clickCount = 0;
        const dots = progress.querySelectorAll('.opening-progress-dot');

        const doOpen = () => {
            packVisual.classList.remove('shaking');
            packVisual.classList.add('exploding');
            AudioEngine.packOpen();
            hint.style.display = 'none';
            progress.style.display = 'none';
            skipBtn.classList.add('hidden');
            if (!reducedMotion) screenShake('md');

            setTimeout(() => {
                overlay.classList.add('hidden');
                const { cards, foils, pityTriggered } = openPackCards(pack);
                state.totalPacksOpened++;
                trackQuest('packsOpened', 1);
                addXP(XP_SOURCES.packOpen);
                addBattlePassXP(BATTLE_PASS_XP_SOURCES.packOpen);
                addEventXP(20);
                if (pack.bonusCurrency) state.currency += pack.bonusCurrency;
                cards.forEach((c, i) => {
                    if (c.rarity === 'legendary') state.stats.legendaryPulled++;
                    if (c.rarity === 'mythic') state.stats.mythicPulled++;
                    if (c.rarity === 'epic') state.stats.epicPulled++;
                    if (foils[i]) addFoilCard(c.id);
                });
                save();
                revealCardsFaceDown(cards, pack, pityTriggered, foils);
            }, reducedMotion ? 100 : 700);

            packVisual.removeEventListener('click', handleClick);
            skipBtn.removeEventListener('click', doOpen);
        };

        skipBtn.onclick = doOpen;

        const handleClick = () => {
            clickCount++;
            AudioEngine.packShake(1 + clickCount * 0.3);
            packVisual.classList.add('shaking');
            if (dots[clickCount - 1]) dots[clickCount - 1].classList.add('active');
            if (!reducedMotion) {
                packVisual.style.animationDuration = `${0.15 - clickCount * 0.03}s`;
            }
            setTimeout(() => packVisual.classList.remove('shaking'), 150);

            if (clickCount >= 3) {
                doOpen();
            }
        };

        packVisual.addEventListener('click', handleClick);
    }

    // ---- Quick Open reveal (all cards at once) ----
    function revealCardsQuick(cards, pack, pityTriggered, foils = []) {
        const overlay = document.getElementById('reveal-overlay');
        const container = document.getElementById('reveal-cards');
        const continueBtn = document.getElementById('reveal-continue');
        const title = document.getElementById('reveal-title');
        const subtitle = document.getElementById('reveal-subtitle');

        container.innerHTML = '';
        continueBtn.style.display = 'none';
        title.textContent = pityTriggered ? '✨ La pitié des dieux ✨' : (pack.name || 'Résultats');
        subtitle.textContent = '';
        overlay.classList.remove('hidden');

        if (pityTriggered) {
            AudioEngine.pityTrigger();
            screenFlash('gold');
        }

        const newCards = [];
        let bestRarity = 'common';
        let hasFoil = false;

        cards.forEach((card, i) => {
            const isFoil = foils[i] || false;
            if (isFoil) hasFoil = true;
            const isNew = ownedCount(card.id) === 0 && !state.seenCards.includes(card.id);
            state.collection[card.id] = ownedCount(card.id) + 1;
            if (isNew) {
                newCards.push(card);
                state.seenCards.push(card.id);
            }
            if (RARITY_ORDER.indexOf(card.rarity) > RARITY_ORDER.indexOf(bestRarity)) {
                bestRarity = card.rarity;
            }

            const wrapper = document.createElement('div');
            wrapper.className = `reveal-card-wrapper ${['epic','legendary','mythic'].includes(card.rarity) ? card.rarity + '-reveal' : ''}${isFoil ? ' foil-reveal' : ''}`;
            wrapper.style.animationDelay = `${i * 0.08}s`;
            wrapper.appendChild(createCardElement(card, { showCount: false, foil: isFoil }));

            if (isFoil) {
                const foilBadge = document.createElement('div');
                foilBadge.className = 'reveal-foil-badge';
                foilBadge.textContent = '✨ FOIL';
                wrapper.appendChild(foilBadge);
            }
            if (isNew) {
                const badge = document.createElement('div');
                badge.className = 'reveal-new-badge';
                badge.textContent = 'NOUVEAU';
                wrapper.appendChild(badge);
            }
            container.appendChild(wrapper);
        });

        save();
        AudioEngine.cardReveal(bestRarity);
        if (hasFoil) {
            setTimeout(() => AudioEngine.milestone(), 300);
        }

        if (bestRarity === 'mythic') {
            screenFlash('red');
            screenShake('lg');
            toast(`🔥 MYTHIQUE !`, 'mythic');
        } else if (bestRarity === 'legendary') {
            screenFlash('gold');
            screenShake('md');
            toast(`👑 LÉGENDAIRE !`, 'legendary');
        }

        checkSetCompletion();
        checkAchievements();
        checkBadges();

        setTimeout(() => {
            continueBtn.style.display = 'inline-block';
            subtitle.textContent = newCards.length > 0
                ? `${newCards.length} nouvel${newCards.length > 1 ? 'aux' : ''} esprit${newCards.length > 1 ? 's' : ''} !`
                : 'Collection mise à jour';
        }, 500);

        continueBtn.onclick = () => {
            AudioEngine.click();
            overlay.classList.add('hidden');
            isOpening = false;
            updateCurrencyDisplay();
            renderAll();
            if (pack.bonusCurrency) {
                toast(`+${pack.bonusCurrency} ◈ bonus`, 'gold');
                bumpCurrency();
            }
            showPostFirstPackGuidance();
            processPackQueue();
        };
    }

    // ---- Face-down reveal ----
    function revealCardsFaceDown(cards, pack, pityTriggered, foils = []) {
        const overlay = document.getElementById('reveal-overlay');
        const container = document.getElementById('reveal-cards');
        const continueBtn = document.getElementById('reveal-continue');
        const title = document.getElementById('reveal-title');
        const subtitle = document.getElementById('reveal-subtitle');

        container.innerHTML = '';
        continueBtn.style.display = 'none';
        title.textContent = pityTriggered ? '✨ La pitié des dieux ✨' : (pack.name || 'Les esprits se manifestent...');
        subtitle.textContent = 'Touche chaque carte pour la révéler';
        overlay.classList.remove('hidden');

        if (pityTriggered) {
            AudioEngine.pityTrigger();
            screenFlash('gold');
        }

        let revealedCount = 0;
        const newCards = [];
        const cardBackMonth = pack.cardBackMonth !== undefined ? pack.cardBackMonth : null;

        cards.forEach((card, i) => {
            const isFoil = foils[i] || false;
            const isNew = ownedCount(card.id) === 0 && !state.seenCards.includes(card.id);
            const wrapper = document.createElement('div');
            wrapper.className = `reveal-card-wrapper${isFoil ? ' foil-reveal' : ''}`;
            wrapper.style.animationDelay = `${i * 0.15}s`;

            const flipCard = document.createElement('div');
            flipCard.className = 'flip-card';
            const flipInner = document.createElement('div');
            flipInner.className = 'flip-card-inner';

            flipInner.appendChild(createCardBack(cardBackMonth));

            const front = document.createElement('div');
            front.className = 'flip-card-face flip-card-front';
            front.appendChild(createCardElement(card, { showCount: false, foil: isFoil }));
            flipInner.appendChild(front);

            flipCard.appendChild(flipInner);
            wrapper.appendChild(flipCard);

            if (isFoil) {
                const foilBadge = document.createElement('div');
                foilBadge.className = 'reveal-foil-badge';
                foilBadge.textContent = '✨ FOIL';
                foilBadge.style.display = 'none';
                wrapper.appendChild(foilBadge);
            }
            if (isNew) {
                const badge = document.createElement('div');
                badge.className = 'reveal-new-badge';
                badge.textContent = 'NOUVEAU';
                badge.style.display = 'none';
                wrapper.appendChild(badge);
            }

            container.appendChild(wrapper);

            let flipped = false;
            flipCard.addEventListener('click', () => {
                if (flipped) return;
                flipped = true;
                flipCard.classList.add('flipped');
                AudioEngine.cardFlip();

                const isHighRarity = ['epic', 'legendary', 'mythic'].includes(card.rarity);

                setTimeout(() => {
                    AudioEngine.cardReveal(card.rarity);
                    revealedCount++;

                    state.collection[card.id] = ownedCount(card.id) + 1;
                    if (isNew) {
                        newCards.push(card);
                        state.seenCards.push(card.id);
                        const badge = wrapper.querySelector('.reveal-new-badge');
                        if (badge) badge.style.display = 'block';
                    }
                    save();

                    const rect = flipCard.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;

                    if (card.rarity === 'mythic') {
                        screenFlash('red');
                        screenShake('lg');
                        sparkleBurst(cx, cy, 24, ['#e85555', '#ffaaaa', '#fff', '#e8a33d']);
                        toast(`🔥 MYTHIQUE : ${card.name} !`, 'mythic');
                    } else if (card.rarity === 'legendary') {
                        screenFlash('gold');
                        screenShake('md');
                        sparkleBurst(cx, cy, 18, ['#e8a33d', '#ffe699', '#fff']);
                        toast(`👑 LÉGENDAIRE : ${card.name} !`, 'legendary');
                    } else if (card.rarity === 'epic') {
                        screenShake('sm');
                        sparkleBurst(cx, cy, 10, ['#9b59b6', '#d4a5e8', '#fff']);
                    } else if (card.rarity === 'rare') {
                        sparkleBurst(cx, cy, 6, ['#4a7ebb', '#aaccff', '#fff']);
                    }

                    hitStop(flipCard);
                    if (isHighRarity) wrapper.classList.add(`${card.rarity}-reveal`);

                    // Check for set completion
                    checkSetCompletion();

                    if (revealedCount === cards.length) {
                        setTimeout(() => {
                            continueBtn.style.display = 'inline-block';
                            subtitle.textContent = newCards.length > 0
                                ? `${newCards.length} nouvel${newCards.length > 1 ? 'aux' : ''} esprit${newCards.length > 1 ? 's' : ''} !`
                                : 'Collection mise à jour';
                            checkMilestones();
                        }, 600);
                    }
                }, reducedMotion ? 50 : 350);
            });
        });

        continueBtn.onclick = () => {
            AudioEngine.click();
            overlay.classList.add('hidden');
            isOpening = false;
            updateCurrencyDisplay();
            renderAll();
            if (pack.bonusCurrency) {
                toast(`+${pack.bonusCurrency} ◈ bonus`, 'gold');
                bumpCurrency();
            }
            showPostFirstPackGuidance();
            processPackQueue();
        };
    }

    // ---- Set completion ----
    function checkSetCompletion() {
        SETS.forEach(set => {
            if (state.completedSets.includes(set.id)) return;
            const progress = getSetProgress(set.id);
            if (progress.complete) {
                state.completedSets.push(set.id);
                save();
                AudioEngine.setComplete();
                screenFlash('gold');
                screenShake('md');
                sparkleBurst(window.innerWidth / 2, window.innerHeight / 3, 30,
                    ['#e8a33d', '#e8d5a3', '#fff', '#c9a962']);
                toast(`🍀 SET COMPLET : ${set.name} ! ${set.reward.label}`, 'legendary');
                setTimeout(() => {
                    toast(`${set.longDesc}`, 'gold');
                }, 1500);
            }
        });
    }

    // ---- Fusion (Altar) ----
    function selectAltarCard(cardId) {
        const count = ownedCount(cardId);
        if (count < 5) {
            AudioEngine.error();
            toast('Il te faut 5 exemplaires de cette carte', 'red');
            return;
        }
        const card = getCard(cardId);
        if (card.rarity === 'mythic') {
            AudioEngine.error();
            toast('Les cartes Mythiques ne peuvent être transmutées', 'red');
            return;
        }
        AudioEngine.click();
        altarCardId = cardId;
        renderAltar();
    }

    function fuseCards() {
        if (!altarCardId) return;
        const card = getCard(altarCardId);
        if (ownedCount(altarCardId) < 5) return;

        const currentIdx = RARITY_ORDER.indexOf(card.rarity);
        const nextRarity = RARITY_ORDER[currentIdx + 1];
        if (!nextRarity) return;

        AudioEngine.fusion();
        screenShake('md');

        state.collection[altarCardId] -= 5;
        if (state.collection[altarCardId] <= 0) delete state.collection[altarCardId];

        state.stats.fusionsDone++;
        trackQuest('fusionsDone', 1);
        addXP(XP_SOURCES.fusion);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.fusion);
        addEventXP(25);

        const newCard = rollCardOfRarity(nextRarity);
        const isNew = ownedCount(newCard.id) === 0 && !state.seenCards.includes(newCard.id);
        state.collection[newCard.id] = ownedCount(newCard.id) + 1;
        if (isNew) state.seenCards.push(newCard.id);
        save();
        altarCardId = null;
        checkSetCompletion();

        const overlay = document.getElementById('reveal-overlay');
        const container = document.getElementById('reveal-cards');
        const continueBtn = document.getElementById('reveal-continue');
        const title = document.getElementById('reveal-title');
        const subtitle = document.getElementById('reveal-subtitle');

        container.innerHTML = '';
        continueBtn.style.display = 'none';
        title.textContent = '⚗️ Transmutation accomplie ⚗️';
        subtitle.textContent = 'Les esprits se sont entrelacés...';
        overlay.classList.remove('hidden');

        const wrapper = document.createElement('div');
        wrapper.className = `reveal-card-wrapper ${newCard.rarity}-reveal`;
        const flipCard = document.createElement('div');
        flipCard.className = 'flip-card';
        const flipInner = document.createElement('div');
        flipInner.className = 'flip-card-inner';
        flipInner.appendChild(createCardBack());
        const front = document.createElement('div');
        front.className = 'flip-card-face flip-card-front';
        front.appendChild(createCardElement(newCard, { showCount: false }));
        flipInner.appendChild(front);
        flipCard.appendChild(flipInner);
        wrapper.appendChild(flipCard);

        if (isNew) {
            const badge = document.createElement('div');
            badge.className = 'reveal-new-badge';
            badge.textContent = 'NOUVEAU';
            badge.style.display = 'none';
            wrapper.appendChild(badge);
        }
        container.appendChild(wrapper);

        flipCard.addEventListener('click', () => {
            if (flipCard.classList.contains('flipped')) return;
            flipCard.classList.add('flipped');
            AudioEngine.cardFlip();
            setTimeout(() => {
                AudioEngine.cardReveal(newCard.rarity);
                if (isNew) {
                    const badge = wrapper.querySelector('.reveal-new-badge');
                    if (badge) badge.style.display = 'block';
                }
                const rect = flipCard.getBoundingClientRect();
                sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16,
                    newCard.rarity === 'legendary' ? ['#e8a33d', '#fff'] : ['#9b59b6', '#fff']);
                if (['legendary', 'mythic'].includes(newCard.rarity)) {
                    screenFlash(newCard.rarity === 'mythic' ? 'red' : 'gold');
                    screenShake('md');
                }
                continueBtn.style.display = 'inline-block';
                checkMilestones();
            }, 350);
        }, { once: true });

        continueBtn.onclick = () => {
            AudioEngine.click();
            overlay.classList.add('hidden');
            renderAll();
            toast(`Transmutation : ${newCard.name} !`, 'gold');
        };
    }

    // ---- Daily reward with streaks ----
    function claimDaily() {
        const today = new Date().toDateString();
        if (state.lastDaily === today) {
            AudioEngine.error();
            toast('Récompense déjà réclamée aujourd\'hui', 'red');
            return;
        }

        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (state.lastDaily === yesterday) {
            state.streak++;
        } else {
            state.streak = 1;
        }
        state.lastDaily = today;

        let reward = DAILY_REWARD;
        let bonusMsg = '';
        for (const [days, bonus] of Object.entries(STREAK_BONUSES)) {
            if (state.streak === parseInt(days)) {
                reward += bonus;
                bonusMsg = ` (+${bonus} bonus série !)`;
            }
        }

        state.currency += reward;
        state.stats.totalEarned += reward;
        trackQuest('dailyClaimed', 1);
        addXP(XP_SOURCES.dailyClaim);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.dailyClaim);
        addEventXP(15);
        save();
        updateCurrencyDisplay();
        bumpCurrency();
        AudioEngine.dailyReward(state.streak);
        if (state.streak >= 3) sparkleBurst(window.innerWidth / 2, 100, 15);
        toast(`Offrande quotidienne : +${reward} ◈${bonusMsg}`, 'gold');
        renderShop();
        renderStreak();
    }

    // ---- Milestones ----
    function checkMilestones() {
        renderMilestones();
    }

    function claimMilestone(id) {
        const m = MILESTONES.find(x => x.id === id);
        if (!m || state.claimedMilestones.includes(id)) return;
        if (!m.check(state)) return;

        state.claimedMilestones.push(id);
        state.currency += m.reward;
        save();
        updateCurrencyDisplay();
        bumpCurrency();
        AudioEngine.milestone();
        screenFlash('gold');
        sparkleBurst(window.innerWidth / 2, window.innerHeight / 3, 20);
        toast(`🏆 ${m.name} : +${m.reward} ◈`, 'legendary');
        renderMilestones();
    }

    // ---- UI: Card element ----
    function createCardElement(card, opts = {}) {
        const { showCount = true, locked = false, onClick = null, isNew = false, foil = false } = opts;
        const rarity = getRarity(card.rarity);
        const type = CARD_TYPE[card.type.toUpperCase()];
        const count = ownedCount(card.id);
        const foilCount = ownedFoilCount(card.id);
        const hasHolo = ['rare', 'epic', 'legendary', 'mythic'].includes(card.rarity);
        const setInfo = card.set ? SETS.find(s => s.id === card.set) : null;
        const imageInfo = typeof CARD_IMAGES !== 'undefined' ? CARD_IMAGES[card.id] : null;
        const hasImage = imageInfo && imageInfo.url && !locked;
        const isSVGFallback = imageInfo && imageInfo.isSVG;

        const el = document.createElement('div');
        el.className = `card rarity-${card.rarity}${locked ? ' locked' : ''}${isNew ? ' is-new' : ''}${hasImage ? ' has-image' : ''}${isSVGFallback ? ' has-svg-fallback' : ''}${foil ? ' is-foil' : ''}`;

        const artContent = hasImage
            ? isSVGFallback
                ? `<img src="${imageInfo.url}" alt="${card.name}" class="card-art-img card-art-svg-bg" loading="lazy">
                   <span class="card-art-emoji-overlay">${card.emoji}</span>`
                : `<img src="${imageInfo.url}" alt="${card.name}" class="card-art-img" style="object-position: ${imageInfo.position || 'center top'};" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                   <span class="card-art-emoji-fallback" style="display:none;">${card.emoji}</span>`
            : card.emoji;

        el.innerHTML = `
            <div class="card-inner">
                <div class="card-art">
                    <span class="card-type-badge ${card.type}">${type.kanji}</span>
                    <span class="card-rarity-gem"></span>
                    ${locked ? '' : artContent}
                </div>
                <div class="card-info">
                    <div class="card-name">${locked ? '???' : card.name}</div>
                    <div class="card-name-jp">${locked ? '' : card.nameJp}</div>
                    <div class="card-rarity-label">${rarity.name}${foil ? ' ✨' : ''}</div>
                </div>
                ${hasHolo && !locked ? '<div class="card-foil"></div><div class="card-glare"></div>' : ''}
                ${foil ? '<div class="card-foil-overlay"></div>' : ''}
                ${['legendary', 'mythic'].includes(card.rarity) && !locked ? '<div class="card-glitter"></div>' : ''}
                ${setInfo && !locked ? `<div class="card-set-badge" title="${setInfo.name}">${setInfo.icon}</div>` : ''}
                ${foil ? '<div class="card-foil-badge">✨</div>' : ''}
                ${showCount && count > 0 ? `<div class="card-count">×${count}${foilCount > 0 ? ` <span style="color:var(--accent-gold)">+${foilCount}✨</span>` : ''}</div>` : ''}
            </div>
        `;

        if (hasHolo && !locked && !reducedMotion) attachTilt(el);

        el.addEventListener('click', () => {
            if (onClick) {
                onClick(card);
            } else if (!locked) {
                AudioEngine.click();
                showCardModal(card);
            }
        });
        el.addEventListener('mouseenter', () => AudioEngine.hover());
        return el;
    }

    function showCardModal(card) {
        const modal = document.getElementById('card-modal');
        const cardContainer = document.getElementById('modal-card');
        const info = document.getElementById('modal-info');
        const rarity = getRarity(card.rarity);
        const type = CARD_TYPE[card.type.toUpperCase()];
        const count = ownedCount(card.id);
        const setInfo = card.set ? SETS.find(s => s.id === card.set) : null;
        const imageInfo = typeof CARD_IMAGES !== 'undefined' ? CARD_IMAGES[card.id] : null;

        // Track viewed cards for NEW indicator
        if (!state.viewedCards) state.viewedCards = [];
        if (!state.viewedCards.includes(card.id)) {
            state.viewedCards.push(card.id);
            save();
        }

        cardContainer.innerHTML = '';
        cardContainer.appendChild(createCardElement(card, { showCount: false, locked: false }));

        info.innerHTML = `
            <h3>${card.name}</h3>
            <div class="modal-name-jp">${card.nameJp} — ${type.name}</div>
            <div class="modal-rarity" style="background: ${rarity.color}22; color: ${rarity.color}; border: 1px solid ${rarity.color}44;">${rarity.name}</div>
            <p class="modal-desc">${card.desc}</p>
            <p class="modal-lore">${card.lore}</p>
            ${setInfo ? `<div class="modal-set">${setInfo.icon} Membre du set ${setInfo.name} (${setInfo.nameJp})</div>` : ''}
            <div class="modal-count">Possédés : ×${count}</div>
            ${imageInfo ? `
                <div class="modal-image-credit">
                    <div class="modal-credit-label">🖼️ Illustration</div>
                    <div class="modal-credit-text">${imageInfo.credit}</div>
                    <div class="modal-credit-artist">${imageInfo.artist}</div>
                    <div class="modal-credit-license">${imageInfo.license} — via Wikimedia Commons</div>
                </div>
            ` : ''}
        `;
        modal.classList.remove('hidden');
    }

    function showOddsModal() {
        const modal = document.getElementById('odds-modal');
        const content = document.getElementById('odds-content');
        const luckBonus = hasSetBonus();
        const totalWeight = Object.values(RARITY).reduce((s, r) => {
            const idx = RARITY_ORDER.indexOf(r.id);
            return s + r.weight * (1 + (luckBonus ? 0.15 * idx * 0.5 : 0));
        }, 0);

        content.innerHTML = Object.values(RARITY).map(r => {
            const idx = RARITY_ORDER.indexOf(r.id);
            const effectiveWeight = r.weight * (1 + (luckBonus ? 0.15 * idx * 0.5 : 0));
            const pct = ((effectiveWeight / totalWeight) * 100).toFixed(2);
            const count = cardsByRarity(r.id).length;
            return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-subtle);">
                    <span style="color:${r.color};font-family:var(--font-display);font-size:13px;letter-spacing:1px;">${r.name}</span>
                    <span style="color:var(--text-secondary);font-size:12px;">${count} cartes</span>
                    <span style="color:var(--text-primary);font-family:var(--font-display);font-weight:600;">${pct}%</span>
                </div>
            `;
        }).join('') + (luckBonus ? `
            <p style="color:var(--accent-gold);font-size:12px;text-align:center;margin-top:12px;">
                🍀 Bénédiction Shichifukujin active : +15% chance
            </p>
        ` : '');

        modal.classList.remove('hidden');
    }

    // ---- UI: Shop ----
    function renderShop() {
        const grid = document.getElementById('packs-grid');
        const seasonalBanner = document.getElementById('seasonal-banner');
        grid.innerHTML = '';
        seasonalBanner.innerHTML = '';

        regenStamina();
        renderWeeklyBanner();
        renderEventBanner();

        const today = new Date().toDateString();
        const canClaim = state.lastDaily !== today;
        const seasonalPacks = getActiveSeasonalPacks();
        const hanafuda = getHanafudaMonth();

        // Season indicator in header
        const seasonInd = document.getElementById('season-indicator');
        if (seasonalPacks.length > 0) {
            seasonInd.textContent = `${hanafuda.kanji} ${seasonalPacks[0].seal}`;
            seasonInd.title = `${seasonalPacks[0].name} — événement en cours ! Dos de carte : ${hanafuda.flower} (${hanafuda.meaning})`;
            seasonInd.style.display = 'flex';
        } else {
            seasonInd.textContent = hanafuda.kanji;
            seasonInd.title = `Dos de carte du mois : ${hanafuda.flower} (${hanafuda.meaning})`;
            seasonInd.style.display = 'flex';
        }

        // Seasonal banner
        if (seasonalPacks.length > 0) {
            seasonalPacks.forEach(pack => {
                const banner = document.createElement('div');
                banner.className = 'seasonal-active-banner';
                banner.innerHTML = `
                    <div class="season-icon">${pack.seal}</div>
                    <div class="season-info">
                        <div class="season-name">${pack.name} <span style="font-size:14px;color:var(--text-secondary)">${pack.nameJp}</span></div>
                        <div class="season-desc">${pack.desc}</div>
                    </div>
                `;
                seasonalBanner.appendChild(banner);
            });
        }

        // ===== FREE PACK (Stamina system) =====
        const freePackCard = document.createElement('div');
        freePackCard.className = 'pack-card free-pack-card';
        freePackCard.style.gridColumn = '1 / -1';
        freePackCard.id = 'free-pack-card';
        grid.appendChild(freePackCard);
        updateFreePackUI();

        // Daily reward banner
        const dailyBanner = document.createElement('div');
        dailyBanner.className = 'pack-card';
        dailyBanner.style.gridColumn = '1 / -1';
        dailyBanner.style.background = canClaim
            ? 'linear-gradient(145deg, rgba(201,169,98,0.15) 0%, var(--bg-secondary) 100%)'
            : 'var(--bg-secondary)';

        const nextStreakBonus = Object.entries(STREAK_BONUSES)
            .find(([days]) => parseInt(days) > state.streak);

        dailyBanner.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;">
                <div style="font-size:48px;">🎁</div>
                <div style="text-align:left;">
                    <div class="pack-name">Offrande Quotidienne</div>
                    <div class="pack-desc">${canClaim
                        ? `Série : ${state.streak} jour${state.streak > 1 ? 's' : ''}${nextStreakBonus ? ` — bonus à ${nextStreakBonus[0]}j : +${nextStreakBonus[1]}◈` : ''}`
                        : 'Reviens demain pour continuer ta série.'}</div>
                </div>
                <button class="btn-primary" id="btn-daily" ${canClaim ? '' : 'disabled'} style="margin-left:auto;">
                    ${canClaim ? `Réclamer +${DAILY_REWARD} ◈` : '✓ Réclamée'}
                </button>
            </div>
        `;
        grid.appendChild(dailyBanner);
        document.getElementById('btn-daily')?.addEventListener('click', claimDaily);

        // Seasonal packs first
        seasonalPacks.forEach(pack => {
            const el = createPackElement(pack, true);
            grid.appendChild(el);
        });

        // Standard packs
        PACKS.forEach(pack => {
            const el = createPackElement(pack, false);
            grid.appendChild(el);
        });

        // Quick open toggle + Quests section
        const extrasDiv = document.createElement('div');
        extrasDiv.style.gridColumn = '1 / -1';
        extrasDiv.innerHTML = `
            <div style="display:flex;justify-content:center;align-items:center;gap:12px;margin:8px 0 24px;">
                <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text-secondary);font-size:13px;">
                    <input type="checkbox" id="quick-open-toggle" ${state.settings.quickOpen ? 'checked' : ''} style="accent-color:var(--accent-gold);width:16px;height:16px;cursor:pointer;">
                    ⚡ Ouverture rapide (pas d'animation)
                </label>
            </div>
            <div style="display:flex;align-items:center;gap:16px;margin:24px 0 16px;">
                <div style="flex:1;height:1px;background:var(--border-subtle);"></div>
                <span style="color:var(--text-dim);font-size:12px;letter-spacing:2px;">DÉFIS & QUÊTES</span>
                <div style="flex:1;height:1px;background:var(--border-subtle);"></div>
            </div>
            <div id="quests-container"></div>
        `;
        grid.appendChild(extrasDiv);

        const toggle = extrasDiv.querySelector('#quick-open-toggle');
        toggle.addEventListener('change', () => {
            state.settings.quickOpen = toggle.checked;
            save();
            AudioEngine.click();
            toast(state.settings.quickOpen ? '⚡ Ouverture rapide activée' : 'Animations activées', 'gold');
        });

        renderQuests();
    }

    function updateFreePackUI() {
        const card = document.getElementById('free-pack-card');
        if (!card) return;

        const stamina = state.freePackStamina;
        const hasPack = stamina > 0;
        const timeUntilNext = getStaminaTimeUntilNext();

        // Stamina pips
        const pips = Array.from({ length: STAMINA_MAX }, (_, i) =>
            `<div class="stamina-pip ${i < stamina ? 'filled' : ''}"></div>`
        ).join('');

        let statusHtml = '';
        if (hasPack) {
            statusHtml = `
                <div class="free-pack-status ready">
                    <span class="free-pack-count">${stamina}/${STAMINA_MAX}</span> pack${stamina > 1 ? 's' : ''} gratuit${stamina > 1 ? 's' : ''} disponible${stamina > 1 ? 's' : ''}
                </div>
            `;
        } else {
            statusHtml = `
                <div class="free-pack-status waiting">
                    Prochain pack dans <strong id="free-pack-countdown">${formatCountdown(timeUntilNext)}</strong>
                </div>
            `;
        }

        // Next regen info when partially filled
        let nextInfo = '';
        if (stamina > 0 && stamina < STAMINA_MAX) {
            nextInfo = `<div class="free-pack-next">+1 dans <span id="free-pack-countdown-next">${formatCountdown(timeUntilNext)}</span></div>`;
        }

        // "START HERE" badge for new players
        const newPlayerBadge = isNewPlayer() && hasPack
            ? '<div class="begin-here-badge">👆 COMMENCE ICI</div>'
            : '';

        card.innerHTML = `
            ${newPlayerBadge}
            <div style="display:flex;align-items:center;justify-content:center;gap:24px;flex-wrap:wrap;">
                <div class="free-pack-visual">
                    <div class="pack-visual-small standard">
                        <div class="pack-seal-small">無</div>
                    </div>
                    <div class="stamina-pips">${pips}</div>
                </div>
                <div style="text-align:left;flex:1;min-width:200px;">
                    <div class="pack-name">Pack Gratuit <span style="font-size:13px;color:var(--text-dim)">無料</span></div>
                    <div class="pack-desc">Un Reliquaire Standard offert toutes les 12 heures. Cumulable jusqu'à ${STAMINA_MAX}.</div>
                    ${statusHtml}
                    ${nextInfo}
                </div>
                <button class="btn-primary" id="btn-free-pack" ${hasPack ? '' : 'disabled'} style="margin-left:auto;">
                    ${hasPack ? 'Ouvrir gratuit' : '⏳ Patience...'}
                </button>
            </div>
        `;

        document.getElementById('btn-free-pack')?.addEventListener('click', claimFreePack);
    }

    function startStaminaTimer() {
        if (staminaTimerInterval) clearInterval(staminaTimerInterval);
        staminaTimerInterval = setInterval(() => {
            regenStamina();
            // Update countdown displays without full re-render
            const cd = document.getElementById('free-pack-countdown');
            const cdNext = document.getElementById('free-pack-countdown-next');
            const t = getStaminaTimeUntilNext();
            if (cd) cd.textContent = formatCountdown(t);
            if (cdNext) cdNext.textContent = formatCountdown(t);
            // If stamina changed (regen happened), full UI update
            const card = document.getElementById('free-pack-card');
            if (card && state.freePackStamina > 0 && card.querySelector('.free-pack-status.waiting')) {
                updateFreePackUI();
            }
        }, 1000);
    }

    function createPackElement(pack, isSeasonal) {
        const el = document.createElement('div');
        const affordable = state.currency >= pack.price;
        el.className = `pack-card${affordable ? '' : ' disabled'}${isSeasonal ? ' seasonal' : ''}`;

        const odds = pack.guaranteedEpic
            ? '✅ Épique ou mieux garanti en 1ère carte'
            : pack.guaranteedRare
            ? '✅ Rare ou mieux garanti en 1ère carte'
            : 'Toutes raretés possibles';

        let boostText = '';
        if (pack.boostedRarity) {
            boostText = `<div class="pack-boost">✨ ${getRarity(pack.boostedRarity).name}s boostés ×${pack.boostFactor}</div>`;
        } else if (pack.boostedType) {
            boostText = `<div class="pack-boost">✨ ${CARD_TYPE[pack.boostedType.toUpperCase()].name}s boostés ×${pack.boostFactor}</div>`;
        } else if (pack.boostedCards) {
            const names = pack.boostedCards.map(id => getCard(id)?.name).filter(Boolean).join(', ');
            boostText = `<div class="pack-boost">✨ ${names} boostés ×${pack.boostFactor}</div>`;
        }

        const pityPct = Math.min(100, (state.pityCounter / PITY_LIMIT) * 100);
        const pityText = state.pityCounter > 0
            ? `<div class="pack-pity">⚡ Pitié : ${state.pityCounter}/${PITY_LIMIT} packs sans Légendaire+
               <div class="pity-bar"><div class="pity-bar-fill" style="width:${pityPct}%"></div></div></div>`
            : '';

        el.innerHTML = `
            <div class="pack-visual-small ${pack.visualClass}">
                <div class="pack-seal-small">${pack.seal}</div>
            </div>
            <div class="pack-name">${pack.name}</div>
            <div class="pack-desc">${pack.desc}</div>
            <div class="pack-contents">${pack.cards} cartes</div>
            <div class="pack-price">◈ ${pack.price}</div>
            <div class="pack-odds">${odds}</div>
            ${boostText}
            ${pityText}
        `;

        el.addEventListener('click', () => buyPack(pack.id, isSeasonal));
        el.addEventListener('mouseenter', () => AudioEngine.hover());
        return el;
    }

    // ---- Set progress bars (shown in collection tab) ----
    function renderSetProgressBars() {
        if (typeof SETS === 'undefined' || !SETS.length) return '';
        const activeSets = SETS.filter(s => {
            const prog = getSetProgress(s.id);
            return prog.owned > 0 && !prog.complete;
        });
        if (activeSets.length === 0) return '';

        return `
            <div style="grid-column:1/-1;margin-top:8px;padding-top:12px;border-top:1px solid var(--border-subtle);">
                <div style="font-size:11px;color:var(--text-dim);letter-spacing:2px;margin-bottom:8px;text-align:center;">🍀 SETS EN COURS</div>
                <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
                    ${activeSets.map(s => {
                        const prog = getSetProgress(s.id);
                        const pct = Math.round((prog.owned / prog.total) * 100);
                        return `
                            <div style="display:flex;align-items:center;gap:8px;background:var(--bg-tertiary);padding:6px 12px;border-radius:12px;border:1px solid var(--border-subtle);font-size:12px;">
                                <span>${s.icon}</span>
                                <span style="color:var(--text-secondary);">${s.name}</span>
                                <span style="color:var(--accent-gold);font-weight:600;">${prog.owned}/${prog.total}</span>
                                <div style="width:60px;height:4px;background:var(--bg-primary);border-radius:2px;overflow:hidden;">
                                    <div style="width:${pct}%;height:100%;background:var(--accent-gold);border-radius:2px;"></div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    // ---- UI: Collection ----
    let collectionSearch = '';
    let collectionSort = 'rarity'; // rarity, name, type, acquired

    function renderCollection() {
        const grid = document.getElementById('collection-grid');
        const filters = document.getElementById('collection-filters');
        const stats = document.getElementById('collection-stats');
        const progress = document.getElementById('collection-progress');
        const searchBar = document.getElementById('collection-search-bar');

        stats.textContent = `${uniqueOwned()} / ${CARDS.length} esprits invoqués — ${totalOwned()} cartes au total`;

        // Search and sort bar
        if (searchBar) {
            searchBar.innerHTML = `
                <input type="text" id="collection-search-input" placeholder="🔍 Rechercher un esprit..." value="${collectionSearch}" style="background:var(--bg-tertiary);border:1px solid var(--border-subtle);color:var(--text-primary);padding:10px 16px;border-radius:20px;font-family:var(--font-body);font-size:13px;width:220px;outline:none;">
                <select id="collection-sort-select" style="background:var(--bg-tertiary);border:1px solid var(--border-subtle);color:var(--text-secondary);padding:10px 12px;border-radius:20px;font-family:var(--font-body);font-size:12px;outline:none;cursor:pointer;">
                    <option value="rarity" ${collectionSort === 'rarity' ? 'selected' : ''}>Trier: Rareté</option>
                    <option value="name" ${collectionSort === 'name' ? 'selected' : ''}>Trier: Nom</option>
                    <option value="type" ${collectionSort === 'type' ? 'selected' : ''}>Trier: Type</option>
                    <option value="count" ${collectionSort === 'count' ? 'selected' : ''}>Trier: Possédées</option>
                </select>
            `;
            searchBar.querySelector('#collection-search-input').addEventListener('input', (e) => {
                collectionSearch = e.target.value.toLowerCase();
                renderCollectionGrid();
            });
            searchBar.querySelector('#collection-sort-select').addEventListener('change', (e) => {
                collectionSort = e.target.value;
                renderCollectionGrid();
            });
        }

        progress.innerHTML = RARITY_ORDER.map(rid => {
            const r = getRarity(rid);
            const total = cardsByRarity(rid).length;
            const owned = cardsByRarity(rid).filter(c => ownedCount(c.id) > 0).length;
            const pct = total > 0 ? (owned / total) * 100 : 0;
            return `
                <div class="progress-item">
                    <div class="progress-label" style="color:${r.color}">${r.name}</div>
                    <div class="progress-count" style="color:${r.color}">${owned}/${total}</div>
                    <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%;background:${r.color}"></div></div>
                </div>
            `;
        }).join('') + renderSetProgressBars();

        renderMilestones();

        const filterOptions = [
            { id: 'all', label: 'Toutes' },
            { id: 'kami', label: '神 Kami' },
            { id: 'yokai', label: '妖 Yokai' },
            { id: 'tsukumogami', label: '付 Tsukumogami' },
            { id: 'yurei', label: '幽 Yūrei' },
            { id: 'owned', label: 'Possédées' },
            { id: 'missing', label: 'Manquantes' },
            { id: 'duplicates', label: '✕ Doublons' },
        ];

        filters.innerHTML = '';
        filterOptions.forEach(f => {
            const btn = document.createElement('button');
            btn.className = `filter-btn${collectionFilter === f.id ? ' active' : ''}`;
            btn.textContent = f.label;
            btn.addEventListener('click', () => {
                AudioEngine.click();
                collectionFilter = f.id;
                renderCollection();
            });
            filters.appendChild(btn);
        });

        renderCollectionGrid();
    }

    function renderCollectionGrid() {
        const grid = document.getElementById('collection-grid');
        if (!grid) return;
        grid.innerHTML = '';

        let filtered = CARDS.filter(card => {
            const owned = ownedCount(card.id) > 0;
            // Search filter
            if (collectionSearch && !card.name.toLowerCase().includes(collectionSearch) && !card.nameJp.includes(collectionSearch)) {
                return false;
            }
            switch (collectionFilter) {
                case 'kami': case 'yokai': case 'tsukumogami': case 'yurei':
                    return card.type === collectionFilter;
                case 'owned': return owned;
                case 'missing': return !owned;
                case 'duplicates': return ownedCount(card.id) > 1;
                default: return true;
            }
        });

        // Sort
        filtered.sort((a, b) => {
            switch (collectionSort) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'type':
                    return a.type.localeCompare(b.type) || RARITY_ORDER.indexOf(b.rarity) - RARITY_ORDER.indexOf(a.rarity);
                case 'count':
                    return ownedCount(b.id) - ownedCount(a.id);
                default: // rarity
                    const ownedA = ownedCount(a.id) > 0 ? 0 : 1;
                    const ownedB = ownedCount(b.id) > 0 ? 0 : 1;
                    if (ownedA !== ownedB) return ownedA - ownedB;
                    return RARITY_ORDER.indexOf(b.rarity) - RARITY_ORDER.indexOf(a.rarity);
            }
        });

        if (filtered.length === 0) {
            grid.innerHTML = '<p style="color:var(--text-dim);text-align:center;padding:40px;width:100%;">Aucun esprit ne correspond à ta recherche.</p>';
            return;
        }

        filtered.forEach(card => {
            const owned = ownedCount(card.id) > 0;
            const isNew = owned && !state.viewedCards.includes(card.id);
            grid.appendChild(createCardElement(card, {
                locked: !owned,
                isNew,
                onClick: owned ? () => {
                    AudioEngine.click();
                    showCardModal(card);
                } : undefined,
            }));
        });
    }

    // ---- UI: Arcade ----
    function renderArcade() {
        const container = document.getElementById('arcade-content');
        if (!container) return;

        const games = MiniGames.getGames();
        const totalRemaining = games.reduce((s, g) => s + g.remainingToday, 0);

        container.innerHTML = `
            <div style="text-align:center;margin-bottom:24px;">
                <p style="color:var(--text-secondary);font-size:14px;">
                    Gains du jour : <strong style="color:var(--accent-gold)">${games.reduce((s,g)=>s+g.earnedToday,0)} ◈</strong>
                    / ${games.length * MiniGames.DAILY_CAP_PER_GAME} ◈
                    ${totalRemaining > 0 ? `— <span style="color:var(--rarity-uncommon)">${totalRemaining} ◈ encore disponibles</span>` : '— <span style="color:var(--text-dim)">cap atteint, reviens demain !</span>'}
                </p>
            </div>
            <div class="arcade-grid" id="arcade-grid"></div>
            <div id="arcade-game-container" class="hidden"></div>
        `;

        const grid = container.querySelector('#arcade-grid');
        const gameContainer = container.querySelector('#arcade-game-container');

        games.forEach(game => {
            const capped = game.remainingToday <= 0;
            const pct = (game.earnedToday / game.cap) * 100;
            const el = document.createElement('div');
            el.className = `arcade-card${capped ? ' capped' : ''}`;
            el.innerHTML = `
                <div class="arcade-card-icon">${game.icon}</div>
                <div class="arcade-card-name">${game.name}</div>
                <div class="arcade-card-name-jp">${game.nameJp}</div>
                <div class="arcade-card-desc">${game.desc}</div>
                <div class="arcade-card-reward">${game.rewardPerPoint} ◈ / point</div>
                <div class="arcade-card-progress">
                    ${game.earnedToday} / ${game.cap} ◈ aujourd'hui
                    <div class="arcade-card-progress-bar">
                        <div class="arcade-card-progress-fill" style="width:${pct}%"></div>
                    </div>
                </div>
            `;
            if (!capped) {
                el.addEventListener('click', () => {
                    AudioEngine.click();
                    grid.classList.add('hidden');
                    gameContainer.classList.remove('hidden');
                    gameContainer.innerHTML = `
                        <button class="btn-secondary" id="arcade-back" style="margin-bottom:16px;">← Retour à l'arcade</button>
                        <div class="mg-container" id="mg-container"></div>
                    `;
                    gameContainer.querySelector('#arcade-back').addEventListener('click', () => {
                        AudioEngine.click();
                        MiniGames.stopGame();
                        renderArcade();
                    });
                    MiniGames.startGame(game.id, gameContainer.querySelector('#mg-container'), () => {
                        // Game ended, refresh arcade display after a delay
                        setTimeout(() => {
                            if (!gameContainer.classList.contains('hidden')) {
                                renderArcade();
                            }
                        }, 100);
                    });
                });
                el.addEventListener('mouseenter', () => AudioEngine.hover());
            }
            grid.appendChild(el);
        });
    }

    // ---- UI: Sets ----
    function renderSets() {
        const container = document.getElementById('sets-container');
        container.innerHTML = '';

        SETS.forEach(set => {
            const progress = getSetProgress(set.id);
            const complete = state.completedSets.includes(set.id);

            const el = document.createElement('div');
            el.className = `set-card${complete ? ' complete' : ''}`;

            const slots = set.cardIds.map(id => {
                const card = getCard(id);
                const owned = ownedCount(id) > 0;
                return `
                    <div class="set-card-slot ${owned ? 'owned' : 'locked'}" title="${owned ? card.name : '???' }">
                        <span>${owned ? card.emoji : '?'}</span>
                        <span class="slot-name">${owned ? card.name : '???'}</span>
                    </div>
                `;
            }).join('');

            el.innerHTML = `
                <div class="set-header">
                    <div class="set-icon">${set.icon}</div>
                    <div class="set-title">
                        <div class="set-name">${set.name}</div>
                        <div class="set-name-jp">${set.nameJp} — ${set.desc}</div>
                    </div>
                    <div class="set-status ${complete ? 'complete' : 'inprogress'}">
                        ${complete ? '✓ COMPLET' : `${progress.owned}/${progress.total}`}
                    </div>
                </div>
                <p class="set-desc">${set.longDesc}</p>
                <div class="set-reward">🎁 Récompense : ${set.reward.label}</div>
                <div class="set-cards-row">${slots}</div>
                <div class="set-progress-bar">
                    <div class="set-progress-fill" style="width:${(progress.owned / progress.total) * 100}%"></div>
                </div>
            `;
            container.appendChild(el);
        });
    }

    // ---- UI: Milestones ----
    function renderMilestones() {
        const banner = document.getElementById('milestones-banner');
        if (!banner) return;

        const items = MILESTONES.map(m => {
            const claimed = state.claimedMilestones.includes(m.id);
            const completed = m.check(state);
            const claimable = completed && !claimed;
            const cls = claimed ? 'completed' : claimable ? 'claimable' : '';
            const icon = claimed ? '✅' : claimable ? '🎁' : m.icon;
            return `
                <div class="milestone-item ${cls}" data-id="${m.id}" title="${m.desc} — Récompense : ${m.reward}◈">
                    <span>${icon}</span><span>${m.name}</span>
                    ${claimable ? `<strong style="color:var(--rarity-legendary)">+${m.reward}◈</strong>` : ''}
                </div>
            `;
        }).join('');

        banner.innerHTML = `<h3>🏆 Jalons de Collection</h3><div class="milestones-list">${items}</div>`;
        banner.querySelectorAll('.milestone-item.claimable').forEach(el => {
            el.addEventListener('click', () => claimMilestone(el.dataset.id));
        });
    }

    // ---- UI: Altar ----
    function renderAltar() {
        const slot = document.getElementById('altar-slot');
        const controls = document.getElementById('altar-controls');
        const countEl = document.getElementById('altar-count');
        const fuseBtn = document.getElementById('btn-fuse');

        if (!altarCardId) {
            slot.innerHTML = `<p class="altar-hint">Sélectionne une carte de ta collection<br>pour commencer la transmutation</p>`;
            controls.style.display = 'none';

            const fuseable = CARDS.filter(c => ownedCount(c.id) >= 5 && c.rarity !== 'mythic');
            if (fuseable.length > 0) {
                const hint = document.createElement('p');
                hint.className = 'altar-select-hint';
                hint.textContent = 'Cartes transmutables :';
                slot.appendChild(hint);
                const display = document.createElement('div');
                display.className = 'altar-card-display';
                fuseable.forEach(card => {
                    const mini = document.createElement('div');
                    mini.className = `altar-card-mini rarity-${card.rarity}`;
                    mini.style.borderColor = getRarity(card.rarity).color;
                    mini.textContent = card.emoji;
                    mini.title = `${card.name} (×${ownedCount(card.id)})`;
                    mini.style.cursor = 'pointer';
                    mini.addEventListener('click', () => selectAltarCard(card.id));
                    display.appendChild(mini);
                });
                slot.appendChild(display);
            }
            return;
        }

        const card = getCard(altarCardId);
        const count = ownedCount(altarCardId);
        const nextRarity = RARITY_ORDER[RARITY_ORDER.indexOf(card.rarity) + 1];

        slot.innerHTML = '';
        const display = document.createElement('div');
        display.className = 'altar-card-display';
        for (let i = 0; i < 5; i++) {
            const mini = document.createElement('div');
            mini.className = `altar-card-mini rarity-${card.rarity}`;
            mini.style.borderColor = getRarity(card.rarity).color;
            mini.textContent = card.emoji;
            mini.style.opacity = i < Math.min(count, 5) ? '1' : '0.2';
            display.appendChild(mini);
        }
        slot.appendChild(display);

        const arrow = document.createElement('div');
        arrow.style.cssText = 'font-size:32px;color:var(--accent-gold);margin:16px 0;';
        arrow.textContent = '↓';
        slot.appendChild(arrow);

        const result = document.createElement('div');
        result.style.cssText = 'color:var(--text-secondary);font-size:14px;';
        result.innerHTML = `Une carte <strong style="color:${getRarity(nextRarity).color}">${getRarity(nextRarity).name}</strong> ou mieux`;
        slot.appendChild(result);

        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn-secondary';
        cancelBtn.textContent = 'Annuler';
        cancelBtn.style.marginTop = '16px';
        cancelBtn.addEventListener('click', () => {
            AudioEngine.click();
            altarCardId = null;
            renderAltar();
        });
        slot.appendChild(cancelBtn);

        controls.style.display = 'flex';
        countEl.textContent = Math.min(count, 5);
        fuseBtn.disabled = count < 5;
        fuseBtn.onclick = fuseCards;
    }

    function renderStreak() {
        const el = document.getElementById('streak-display');
        const count = document.getElementById('streak-count');
        if (state.streak > 1) {
            el.style.display = 'inline-flex';
            count.textContent = state.streak;
        } else {
            el.style.display = 'none';
        }
    }

    function updateCurrencyDisplay() {
        document.getElementById('currency-amount').textContent = state.currency.toLocaleString('fr-FR');
    }

    function updateLevelDisplay() {
        const prog = getXPProgress();
        const badge = document.getElementById('level-badge');
        const fill = document.getElementById('level-xp-fill');
        const display = document.getElementById('level-display');
        if (badge) badge.textContent = prog.level;
        if (fill) fill.style.width = `${prog.percent}%`;
        if (display) display.title = `Niveau ${prog.level} — ${prog.current}/${prog.needed} XP (${prog.totalXP} XP total)`;
    }

    // ---- Weekly Challenge Banner ----
    function renderWeeklyBanner() {
        const container = document.getElementById('weekly-banner');
        if (!container) return;
        const prog = getWeeklyChallengeProgress();
        const theme = prog.theme;

        container.innerHTML = `
            <div class="weekly-banner-inner" style="border-color:${theme.color}44;">
                <div class="weekly-icon" style="color:${theme.color}">${theme.icon}</div>
                <div class="weekly-info">
                    <div class="weekly-name" style="color:${theme.color}">${theme.name} <span style="font-size:12px;opacity:0.7">${theme.nameJp}</span></div>
                    <div class="weekly-desc">${theme.desc}</div>
                    <div class="weekly-challenge">
                        <span>Défi : ${theme.challenge.desc}</span>
                        <div class="weekly-progress-bar">
                            <div class="weekly-progress-fill" style="width:${prog.percent}%;background:${theme.color}"></div>
                        </div>
                        <span class="weekly-count">${prog.progress}/${prog.target}</span>
                        ${prog.complete && !prog.claimed
                            ? `<button class="btn-primary btn-sm" id="btn-claim-weekly" style="margin-left:8px;">Réclamer +${theme.challenge.reward}◈</button>`
                            : prog.claimed
                                ? '<span style="color:var(--rarity-uncommon);font-size:12px;">✓ Réclamé</span>'
                                : ''}
                    </div>
                </div>
            </div>
        `;

        const btn = document.getElementById('btn-claim-weekly');
        if (btn) btn.addEventListener('click', claimWeeklyChallenge);
    }

    // ---- Codex ----
    function renderCodex() {
        const container = document.getElementById('codex-container');
        if (!container) return;

        const progress = getCodexProgress();
        const types = ['kami', 'yokai', 'tsukumogami', 'yurei'];

        container.innerHTML = `
            <div class="codex-header">
                <h3>📖 Codex des Esprits</h3>
                <p>Découvre le folklore japonais derrière chaque esprit. ${progress.read}/${progress.total} entrées lues (${progress.percent}%)</p>
                <div class="codex-progress-bar"><div class="codex-progress-fill" style="width:${progress.percent}%"></div></div>
            </div>
            ${types.map(typeId => {
                const typeInfo = CODEX_TYPE_LORE[typeId];
                const typeCards = CARDS.filter(c => c.type === typeId);
                const ownedInType = typeCards.filter(c => ownedCount(c.id) > 0).length;
                const typeData = CARD_TYPE[typeId.toUpperCase()];

                return `
                    <div class="codex-section">
                        <div class="codex-type-header" data-type="${typeId}">
                            <span class="codex-type-kanji">${typeData.kanji}</span>
                            <div>
                                <h4>${typeInfo.title}</h4>
                                <span class="codex-type-count">${ownedInType}/${typeCards.length} découverts</span>
                            </div>
                            <span class="codex-toggle">▼</span>
                        </div>
                        <div class="codex-type-content" id="codex-type-${typeId}" style="display:none;">
                            <p class="codex-intro">${typeInfo.intro}</p>
                            <p class="codex-culture">🏯 ${typeInfo.culture}</p>
                            <div class="codex-cards-grid">
                                ${typeCards.map(card => {
                                    const owned = ownedCount(card.id) > 0;
                                    const isRead = state.codexRead.includes(card.id);
                                    const extendedLore = CODEX_EXTENDED_LORE[card.id];
                                    return `
                                        <div class="codex-card-entry ${owned ? 'owned' : 'locked'} ${isRead ? 'read' : ''}" data-card-id="${card.id}">
                                            <div class="codex-card-emoji">${owned ? card.emoji : '❓'}</div>
                                            <div class="codex-card-info">
                                                <div class="codex-card-name">${owned ? card.name : '???'}</div>
                                                <div class="codex-card-jp">${owned ? card.nameJp : ''}</div>
                                                ${owned ? `<div class="codex-card-lore">${extendedLore || card.lore}</div>` : '<div class="codex-card-locked">Invoque cet esprit pour découvrir son histoire</div>'}
                                            </div>
                                            ${isRead ? '<span class="codex-read-badge">✓</span>' : ''}
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        `;

        // Toggle sections
        container.querySelectorAll('.codex-type-header').forEach(header => {
            header.addEventListener('click', () => {
                AudioEngine.click();
                const typeId = header.dataset.type;
                const content = document.getElementById(`codex-type-${typeId}`);
                const toggle = header.querySelector('.codex-toggle');
                if (content.style.display === 'none') {
                    content.style.display = 'block';
                    toggle.textContent = '▲';
                } else {
                    content.style.display = 'none';
                    toggle.textContent = '▼';
                }
            });
        });

        // Mark as read when clicking owned entries
        container.querySelectorAll('.codex-card-entry.owned').forEach(entry => {
            entry.addEventListener('click', () => {
                const cardId = entry.dataset.cardId;
                markCodexRead(cardId);
                entry.classList.add('read');
                if (!entry.querySelector('.codex-read-badge')) {
                    const badge = document.createElement('span');
                    badge.className = 'codex-read-badge';
                    badge.textContent = '✓';
                    entry.appendChild(badge);
                }
                AudioEngine.click();
            });
        });
    }

    function addCurrency(amount) {
        state.currency += amount;
        state.stats.totalEarned += amount;
        save();
        updateCurrencyDisplay();
        bumpCurrency();
    }

    function trackMinigame(earnings) {
        state.stats.minigamesPlayed++;
        state.stats.minigameEarnings += earnings;
        trackQuest('minigamesPlayed', 1);
        trackQuest('minigameEarnings', earnings);
        addXP(XP_SOURCES.minigamePlay);
        addBattlePassXP(BATTLE_PASS_XP_SOURCES.minigamePlay);
        addEventXP(5);
        save();
        checkBadges();
    }

    // ---- UI: Quests ----
    function renderQuests() {
        const container = document.getElementById('quests-container');
        if (!container) return;
        resetQuestProgressIfNeeded();

        const renderQuestItem = (quest) => {
            const progress = getQuestProgress(quest);
            const claimed = isQuestClaimed(quest);
            const complete = progress >= quest.target;
            const pct = (progress / quest.target) * 100;
            return `
                <div class="quest-item ${claimed ? 'claimed' : complete ? 'complete' : ''}">
                    <div class="quest-icon">${quest.icon}</div>
                    <div class="quest-info">
                        <div class="quest-name">${quest.name}</div>
                        <div class="quest-desc">${quest.desc}</div>
                        <div class="quest-progress-bar">
                            <div class="quest-progress-fill" style="width:${pct}%"></div>
                        </div>
                        <div class="quest-progress-text">${progress}/${quest.target}</div>
                    </div>
                    <div class="quest-reward">
                        ${claimed
                            ? '<span class="quest-claimed">✓</span>'
                            : complete
                                ? `<button class="btn-secondary quest-claim-btn" data-quest="${quest.id}">+${quest.reward}◈</button>`
                                : `<span class="quest-reward-amount">${quest.reward}◈</span>`
                        }
                    </div>
                </div>
            `;
        };

        container.innerHTML = `
            <div class="quests-section">
                <h3 class="quests-title">📅 Quêtes Quotidiennes</h3>
                <div class="quests-list">${DAILY_QUESTS.map(renderQuestItem).join('')}</div>
            </div>
            <div class="quests-section">
                <h3 class="quests-title">📜 Quêtes Hebdomadaires</h3>
                <div class="quests-list">${WEEKLY_QUESTS.map(renderQuestItem).join('')}</div>
            </div>
        `;

        container.querySelectorAll('.quest-claim-btn').forEach(btn => {
            btn.addEventListener('click', () => claimQuest(btn.dataset.quest));
        });
    }

    // ---- UI: Craft ----
    function renderCraft() {
        const container = document.getElementById('craft-container');
        if (!container) return;

        const dustDisplay = `
            <div class="craft-dust-display">
                <span class="craft-dust-icon">✨</span>
                <span class="craft-dust-amount">${state.dust.toLocaleString('fr-FR')}</span>
                <span class="craft-dust-label">poussière spirituelle</span>
            </div>
        `;

        // Missing cards that can be crafted
        const missing = CARDS.filter(c => ownedCount(c.id) === 0);
        const craftable = missing.filter(c => state.dust >= CRAFT_COSTS[c.rarity]);

        // Duplicates that can be disenchanted
        const duplicates = CARDS.filter(c => ownedCount(c.id) > 1);

        container.innerHTML = `
            ${dustDisplay}
            <div class="craft-tabs">
                <button class="filter-btn active" data-craft-tab="forge">🔨 Forger</button>
                <button class="filter-btn" data-craft-tab="disenchant">💫 Désenchanter</button>
            </div>
            <div id="craft-tab-content"></div>
        `;

        const tabContent = container.querySelector('#craft-tab-content');

        function showForgeTab() {
            container.querySelectorAll('.craft-tabs .filter-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
            if (missing.length === 0) {
                tabContent.innerHTML = '<p style="text-align:center;color:var(--text-dim);padding:40px;">🎉 Collection complète ! Rien à forger.</p>';
                return;
            }
            tabContent.innerHTML = `
                <p style="text-align:center;color:var(--text-secondary);font-size:13px;margin-bottom:16px;">
                    ${craftable.length} carte${craftable.length > 1 ? 's' : ''} forgeable${craftable.length > 1 ? 's' : ''} avec ta poussière
                </p>
                <div class="craft-grid">
                    ${missing.map(card => {
                        const cost = CRAFT_COSTS[card.rarity];
                        const canAfford = state.dust >= cost;
                        const rarity = getRarity(card.rarity);
                        return `
                            <div class="craft-card ${canAfford ? 'affordable' : 'unaffordable'}" data-card="${card.id}">
                                <div class="craft-card-emoji" style="opacity:${canAfford ? 1 : 0.3}">${card.emoji}</div>
                                <div class="craft-card-name">${card.name}</div>
                                <div class="craft-card-rarity" style="color:${rarity.color}">${rarity.name}</div>
                                <div class="craft-card-cost" style="color:${canAfford ? 'var(--accent-gold)' : 'var(--text-dim)'}">✨ ${cost}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
            tabContent.querySelectorAll('.craft-card.affordable').forEach(el => {
                el.addEventListener('click', () => {
                    const card = getCard(el.dataset.card);
                    showConfirmModal(
                        `Forger <strong>${card.name}</strong> pour ✨${CRAFT_COSTS[card.rarity]} ?`,
                        () => {
                            if (craftCard(el.dataset.card)) {
                                renderCraft();
                                renderAll();
                            }
                        },
                        'Forger'
                    );
                });
            });
        }

        function showDisenchantTab() {
            container.querySelectorAll('.craft-tabs .filter-btn').forEach((b, i) => b.classList.toggle('active', i === 1));
            if (duplicates.length === 0) {
                tabContent.innerHTML = '<p style="text-align:center;color:var(--text-dim);padding:40px;">Aucun doublon à désenchanter.</p>';
                return;
            }
            const totalDust = duplicates.reduce((s, c) => s + DISENCHANT_VALUES[c.rarity] * (ownedCount(c.id) - 1), 0);
            tabContent.innerHTML = `
                <p style="text-align:center;color:var(--text-secondary);font-size:13px;margin-bottom:16px;">
                    ${duplicates.length} carte${duplicates.length > 1 ? 's' : ''} en double — jusqu'à <strong style="color:var(--accent-gold)">✨${totalDust}</strong> récupérables
                </p>
                <button class="btn-secondary" id="disenchant-all" style="display:block;margin:0 auto 16px;">💫 Tout désenchanter (garde 1 de chaque)</button>
                <div class="craft-grid">
                    ${duplicates.map(card => {
                        const count = ownedCount(card.id);
                        const value = DISENCHANT_VALUES[card.rarity];
                        const rarity = getRarity(card.rarity);
                        return `
                            <div class="craft-card disenchantable" data-card="${card.id}">
                                <div class="craft-card-emoji">${card.emoji}</div>
                                <div class="craft-card-name">${card.name}</div>
                                <div class="craft-card-rarity" style="color:${rarity.color}">${rarity.name}</div>
                                <div class="craft-card-count">×${count}</div>
                                <div class="craft-card-cost" style="color:var(--rarity-uncommon)">+✨${value * (count - 1)}</div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
            tabContent.querySelector('#disenchant-all')?.addEventListener('click', () => {
                showConfirmModal(
                    `Désenchanter tous les doublons pour <strong>✨${totalDust}</strong> ?<br><span style="font-size:12px;color:var(--text-dim);">(tu gardes 1 exemplaire de chaque)</span>`,
                    () => {
                        let total = 0;
                        duplicates.forEach(card => {
                            total += disenchantCard(card.id, ownedCount(card.id) - 1);
                        });
                        AudioEngine.milestone();
                        toast(`+${total} ✨ au total`, 'gold');
                        renderCraft();
                        renderAll();
                    },
                    'Tout désenchanter'
                );
            });
            tabContent.querySelectorAll('.craft-card.disenchantable').forEach(el => {
                el.addEventListener('click', () => {
                    const card = getCard(el.dataset.card);
                    const count = ownedCount(card.id);
                    if (count > 1) {
                        showConfirmModal(
                            `Désenchanter 1 exemplaire de <strong>${card.name}</strong> pour ✨${DISENCHANT_VALUES[card.rarity]} ?`,
                            () => {
                                disenchantCard(card.id, 1);
                                renderCraft();
                                renderAll();
                            },
                            'Désenchanter'
                        );
                    }
                });
            });
        }

        container.querySelectorAll('.craft-tabs .filter-btn').forEach((btn, i) => {
            btn.addEventListener('click', () => {
                AudioEngine.click();
                if (i === 0) showForgeTab(); else showDisenchantTab();
            });
        });

        showForgeTab();
    }

    // ---- Login Calendar ----
    function renderLoginCalendar() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        const monthName = now.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

        const loginSet = new Set(state.loginDays || []);
        const today = now.toISOString().slice(0, 10);

        let cells = '';
        // Empty cells for days before the 1st
        for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
            cells += '<div style="width:36px;height:36px;"></div>';
        }
        // Day cells
        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const logged = loginSet.has(dateStr);
            const isToday = dateStr === today;
            cells += `
                <div style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-size:12px;font-weight:${isToday ? '700' : '400'};background:${logged ? 'var(--accent-gold)' : 'var(--bg-tertiary)'};color:${logged ? 'var(--bg-primary)' : isToday ? 'var(--accent-gold)' : 'var(--text-dim)'};border:${isToday ? '2px solid var(--accent-gold)' : '1px solid var(--border-subtle)'};" title="${dateStr}${logged ? ' — connecté' : ''}">
                    ${d}
                </div>
            `;
        }

        const totalThisMonth = Object.keys(loginSet).filter(d => d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length;

        return `
            <div class="stats-section" style="grid-column:1/-1;">
                <h3>📅 Calendrier de connexion — ${monthName}</h3>
                <div style="display:flex;justify-content:center;margin-bottom:12px;">
                    <div style="display:grid;grid-template-columns:repeat(7,36px);gap:4px;">
                        ${['L','M','M','J','V','S','D'].map(d => `<div style="width:36px;text-align:center;font-size:10px;color:var(--text-dim);font-weight:600;">${d}</div>`).join('')}
                        ${cells}
                    </div>
                </div>
                <p style="text-align:center;color:var(--text-secondary);font-size:13px;">${totalThisMonth} jour${totalThisMonth > 1 ? 's' : ''} connecté${totalThisMonth > 1 ? 's' : ''} ce mois-ci</p>
            </div>
        `;
    }

    // ---- Comparative Stats ----
    function renderComparativeStats(completionPct, totalPulls) {
        // Deterministic "percentile" based on player stats (fake but stable per player)
        const seed = (state.stats.firstPlayed || 0) % 1000;
        const completionPercentile = Math.min(99, Math.max(1, Math.round(parseFloat(completionPct) * 1.5 + (seed % 20))));
        const legendaryPercentile = state.stats.legendaryPulled > 0
            ? Math.min(99, Math.max(1, Math.round(50 + state.stats.legendaryPulled * 3 + (seed % 15))))
            : Math.max(1, Math.round(10 + (seed % 20)));
        const streakPercentile = Math.min(99, Math.max(1, Math.round(state.streak * 3 + (seed % 10))));

        return `
            <div class="stats-section" style="grid-column:1/-1;">
                <h3>📈 Toi vs les autres collectionneurs</h3>
                <div class="stats-rows">
                    <div class="stats-row"><span>Complétion de collection</span><strong>Top ${100 - completionPercentile}%</strong></div>
                    <div class="stats-row"><span>Légendaires invoquées</span><strong>Top ${100 - legendaryPercentile}%</strong></div>
                    <div class="stats-row"><span>Série de connexions</span><strong>Top ${100 - streakPercentile}%</strong></div>
                </div>
                <p style="color:var(--text-dim);font-size:11px;text-align:center;margin-top:8px;">Basé sur les tendances globales des collectionneurs</p>
            </div>
        `;
    }

    // ---- UI: Battle Pass ----
    function renderBattlePass() {
        const container = document.getElementById('battlepass-container');
        if (!container) return;

        const prog = getBattlePassProgress();
        const season = prog.season;
        const unclaimedCount = BATTLE_PASS_REWARDS.filter(r => r.tier <= prog.currentTier && !state.battlePass.claimedTiers.includes(r.tier)).length;

        container.innerHTML = `
            <div class="bp-header" style="border-color:${season.color}44;">
                <div class="bp-season-icon" style="color:${season.color}">${season.icon}</div>
                <div class="bp-season-info">
                    <h3 style="color:${season.color}">${season.name} <span style="font-size:14px;opacity:0.7">${season.nameJp}</span></h3>
                    <p>${season.desc}</p>
                </div>
                <div class="bp-xp-display">
                    <div class="bp-tier-badge" style="background:${season.color}">${prog.currentTier}</div>
                    <div class="bp-xp-bar">
                        <div class="bp-xp-fill" style="width:${prog.percent}%;background:${season.color}"></div>
                    </div>
                    <span class="bp-xp-text">${prog.xpInTier}/100 XP</span>
                </div>
            </div>
            ${unclaimedCount > 0 ? `
                <div style="text-align:center;margin:16px 0;">
                    <button class="btn-primary" id="btn-claim-all-bp">🎁 Tout réclamer (${unclaimedCount})</button>
                </div>
            ` : ''}
            <div class="bp-track">
                ${BATTLE_PASS_REWARDS.map(reward => {
                    const unlocked = reward.tier <= prog.currentTier;
                    const claimed = state.battlePass.claimedTiers.includes(reward.tier);
                    const isNext = reward.tier === prog.currentTier + 1;
                    return `
                        <div class="bp-tier ${unlocked ? 'unlocked' : 'locked'} ${claimed ? 'claimed' : ''} ${isNext ? 'next' : ''}" data-tier="${reward.tier}">
                            <div class="bp-tier-number">${reward.tier}</div>
                            <div class="bp-reward-icon">${claimed ? '✓' : reward.icon}</div>
                            <div class="bp-reward-label">${reward.label}</div>
                            ${unlocked && !claimed ? `<button class="bp-claim-btn" data-tier="${reward.tier}">Réclamer</button>` : ''}
                            ${claimed ? '<div class="bp-claimed-overlay">✓</div>' : ''}
                            ${!unlocked ? `<div class="bp-lock-overlay">🔒 ${getBattlePassXPForTier(reward.tier)} XP</div>` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        `;

        container.querySelectorAll('.bp-claim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                AudioEngine.click();
                claimBattlePassReward(parseInt(btn.dataset.tier));
            });
        });

        const claimAllBtn = document.getElementById('btn-claim-all-bp');
        if (claimAllBtn) claimAllBtn.addEventListener('click', () => { AudioEngine.click(); claimAllBattlePassRewards(); });
    }

    // ---- UI: Event Banner ----
    function renderEventBanner() {
        const container = document.getElementById('event-banner');
        if (!container) return;

        const activeEvent = getActiveEvent();
        const nextEvent = getNextEvent();

        if (activeEvent) {
            const prog = getEventProgress();
            container.innerHTML = `
                <div class="event-banner-active" style="border-color:${activeEvent.color}66;background:linear-gradient(135deg, ${activeEvent.color}11 0%, var(--bg-secondary) 100%);">
                    <div class="event-icon" style="color:${activeEvent.color}">${activeEvent.icon}</div>
                    <div class="event-info">
                        <div class="event-name" style="color:${activeEvent.color}">${activeEvent.name} <span style="font-size:12px;opacity:0.7">${activeEvent.nameJp}</span></div>
                        <div class="event-desc">${activeEvent.desc}</div>
                        <div class="event-countdown">⏰ Plus que <strong>${activeEvent.daysLeft} jour${activeEvent.daysLeft > 1 ? 's' : ''}</strong> !</div>
                    </div>
                    <div class="event-rewards">
                        ${activeEvent.rewards.map(r => {
                            const claimed = prog.claimedRewards.includes(r.id);
                            const canClaim = prog.xp >= r.xpRequired && !claimed;
                            return `
                                <div class="event-reward ${claimed ? 'claimed' : ''} ${canClaim ? 'can-claim' : ''}" data-reward-id="${r.id}">
                                    <span class="event-reward-icon">${claimed ? '✓' : r.icon}</span>
                                    <span class="event-reward-label">${r.label}</span>
                                    ${canClaim ? `<button class="btn-primary btn-sm event-claim-btn" data-reward-id="${r.id}">Réclamer</button>` : ''}
                                    ${!claimed && !canClaim ? `<span class="event-reward-xp">${r.xpRequired} XP</span>` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            container.querySelectorAll('.event-claim-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    AudioEngine.click();
                    claimEventReward(btn.dataset.rewardId);
                });
            });
        } else if (nextEvent) {
            container.innerHTML = `
                <div class="event-banner-next">
                    <span class="event-next-icon">${nextEvent.icon}</span>
                    <span>Prochain événement : <strong style="color:${nextEvent.color}">${nextEvent.name}</strong> dans ${nextEvent.daysUntil} jour${nextEvent.daysUntil > 1 ? 's' : ''}</span>
                </div>
            `;
        } else {
            container.innerHTML = '';
        }
    }

    // ---- UI: Stats / Profile ----
    function renderStats() {
        const container = document.getElementById('stats-container');
        if (!container) return;

        const completionPct = ((uniqueOwned() / CARDS.length) * 100).toFixed(1);
        const playHours = Math.floor(state.stats.playTimeSeconds / 3600);
        const playMinutes = Math.floor((state.stats.playTimeSeconds % 3600) / 60);
        const totalCards = totalOwned();
        const totalDustEarned = state.stats.cardsDisenchanted > 0 ? '—' : '0';

        // Calculate actual pull rates
        const totalPulls = state.totalPacksOpened * 5;
        const legendaryRate = totalPulls > 0 ? ((state.stats.legendaryPulled / totalPulls) * 100).toFixed(2) : '0';
        const mythicRate = totalPulls > 0 ? ((state.stats.mythicPulled / totalPulls) * 100).toFixed(2) : '0';

        // Expected rates
        const totalWeight = Object.values(RARITY).reduce((s, r) => s + r.weight, 0);
        const expectedLegendary = ((RARITY.LEGENDARY.weight / totalWeight) * 100).toFixed(2);
        const expectedMythic = ((RARITY.MYTHIC.weight / totalWeight) * 100).toFixed(2);

        container.innerHTML = `
            <div class="stats-grid">
                <div class="stats-section">
                    <h3>📊 Collection</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Esprits uniques</span><strong>${uniqueOwned()} / ${CARDS.length}</strong></div>
                        <div class="stats-row"><span>Complétion</span><strong>${completionPct}%</strong></div>
                        <div class="stats-row"><span>Total cartes</span><strong>${totalCards}</strong></div>
                        <div class="stats-row"><span>Poussière spirituelle</span><strong>✨ ${state.dust}</strong></div>
                    </div>
                    <div class="stats-completion-bar">
                        <div class="stats-completion-fill" style="width:${completionPct}%"></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>📦 Packs</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Packs ouverts</span><strong>${state.totalPacksOpened}</strong></div>
                        <div class="stats-row"><span>Cartes tirées</span><strong>${totalPulls}</strong></div>
                        <div class="stats-row"><span>Épiques obtenues</span><strong>${state.stats.epicPulled}</strong></div>
                        <div class="stats-row"><span>Légendaires obtenues</span><strong>${state.stats.legendaryPulled}</strong></div>
                        <div class="stats-row"><span>Mythiques obtenues</span><strong>${state.stats.mythicPulled}</strong></div>
                        <div class="stats-row"><span>Compteur de pitié</span><strong>${state.pityCounter}/${PITY_LIMIT}</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>🎲 Chance réelle vs théorique</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Légendaire (attendu ${expectedLegendary}%)</span><strong style="color:${parseFloat(legendaryRate) >= parseFloat(expectedLegendary) ? 'var(--rarity-uncommon)' : 'var(--rarity-legendary)'}">${legendaryRate}%</strong></div>
                        <div class="stats-row"><span>Mythique (attendu ${expectedMythic}%)</span><strong style="color:${parseFloat(mythicRate) >= parseFloat(expectedMythic) ? 'var(--rarity-uncommon)' : 'var(--rarity-mythic)'}">${mythicRate}%</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>⚗️ Artisanat</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Fusions réalisées</span><strong>${state.stats.fusionsDone}</strong></div>
                        <div class="stats-row"><span>Cartes forgées</span><strong>${state.stats.cardsCrafted}</strong></div>
                        <div class="stats-row"><span>Cartes désenchantées</span><strong>${state.stats.cardsDisenchanted}</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>🎮 Mini-jeux</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Parties jouées</span><strong>${state.stats.minigamesPlayed}</strong></div>
                        <div class="stats-row"><span>◈ gagnés aux mini-jeux</span><strong>${state.stats.minigameEarnings}</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>💰 Économie</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>◈ total gagnés</span><strong>${state.stats.totalEarned.toLocaleString('fr-FR')}</strong></div>
                        <div class="stats-row"><span>◈ en poche</span><strong>${state.currency.toLocaleString('fr-FR')}</strong></div>
                        <div class="stats-row"><span>Série actuelle</span><strong>🔥 ${state.streak} jours</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>⏱️ Temps de jeu</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Temps total</span><strong>${playHours}h ${playMinutes}min</strong></div>
                        <div class="stats-row"><span>Membre depuis</span><strong>${state.stats.firstPlayed ? new Date(state.stats.firstPlayed).toLocaleDateString('fr-FR') : '—'}</strong></div>
                    </div>
                </div>

                <div class="stats-section">
                    <h3>🎖️ Niveau & Foil</h3>
                    <div class="stats-rows">
                        <div class="stats-row"><span>Niveau collectionneur</span><strong>${state.level} / ${LEVEL_MAX}</strong></div>
                        <div class="stats-row"><span>XP total</span><strong>${state.xp.toLocaleString('fr-FR')}</strong></div>
                        <div class="stats-row"><span>Cartes foil uniques</span><strong>✨ ${uniqueFoilCards()} / ${CARDS.length}</strong></div>
                        <div class="stats-row"><span>Total cartes foil</span><strong>✨ ${totalFoilCards()}</strong></div>
                        <div class="stats-row"><span>Codex lu</span><strong>📖 ${state.codexRead.length} / ${CARDS.length}</strong></div>
                    </div>
                </div>

                ${renderLoginCalendar()}
                ${renderComparativeStats(completionPct, totalPulls)}
            </div>

            <div class="stats-section" style="grid-column:1/-1;">
                <h3>🏅 Succès (${state.claimedAchievements.length}/${ACHIEVEMENTS.length})</h3>
                <div class="achievements-grid">
                    ${ACHIEVEMENTS.map(a => {
                        const unlocked = state.claimedAchievements.includes(a.id);
                        return `
                            <div class="achievement-item ${unlocked ? 'unlocked' : 'locked'}" title="${a.desc}">
                                <span class="achievement-icon">${unlocked ? a.icon : '🔒'}</span>
                                <span class="achievement-name">${a.name}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            ${typeof IMAGE_CREDITS !== 'undefined' ? `
            <div class="stats-section" style="grid-column:1/-1;">
                <h3>🖼️ ${IMAGE_CREDITS.title}</h3>
                <p style="color:var(--text-secondary);font-size:13px;line-height:1.6;margin-bottom:16px;">${IMAGE_CREDITS.description}</p>
                <div class="credits-sources">
                    ${IMAGE_CREDITS.sources.map(s => `
                        <a href="${s.url}" target="_blank" rel="noopener" class="credit-source-link">
                            <strong>${s.name}</strong>
                            <span>${s.note}</span>
                        </a>
                    `).join('')}
                </div>
                <p style="color:var(--text-dim);font-size:11px;margin-top:12px;text-align:center;">
                    Toutes les illustrations sont dans le domaine public. Les crédits détaillés apparaissent dans chaque fiche de carte.
                </p>
            </div>
            ` : ''}
        `;
    }

    function renderAll() {
        updateCurrencyDisplay();
        updateLevelDisplay();
        renderStreak();
        renderShop();
        renderCollection();
        renderSets();
        renderAltar();
        renderCraft();
        renderQuests();
        renderStats();
        renderBattlePass();
        if (currentView === 'arcade') renderArcade();
        if (collectionSubTab === 'codex') renderCodex();
        checkBadges();
        checkAchievements();
    }

    // ---- Toast ----
    function toast(message, type = '') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.textContent = message;
        container.appendChild(el);
        const duration = type === 'mythic' ? 4100 : 3100;
        setTimeout(() => el.remove(), duration);
    }

    // ---- Sekki (24 micro-seasons) ----
    function initSekki() {
        currentSekki = getCurrentSekki();
        const next = getNextSekki();
        const progress = getSekkiProgress();
        const season = SEASONS[currentSekki.season];

        // Apply seasonal CSS custom properties
        const root = document.documentElement;
        root.style.setProperty('--sekki-color', currentSekki.color);
        root.style.setProperty('--sekki-color-dim', currentSekki.colorDim);
        root.style.setProperty('--season-bg-tint', season ? season.bgTint : 'transparent');
        root.style.setProperty('--season-accent', season ? season.accent : currentSekki.color);

        // Update header indicator
        const el = document.getElementById('sekki-indicator');
        if (el) {
            el.innerHTML = `
                <span class="sekki-kanji" style="color:${currentSekki.color}">${currentSekki.kanji}</span>
                <span class="sekki-info">
                    <span class="sekki-name">${currentSekki.nameFr}</span>
                    <span class="sekki-countdown">${next.sekki.kanji} ${next.sekki.nameFr} dans ${next.daysRemaining}j</span>
                </span>
            `;
            el.title = `${currentSekki.kanji} ${currentSekki.name} (${currentSekki.nameFr})\n${currentSekki.desc}\n\n« ${currentSekki.haiku} »\n\nProgression: ${progress.percent}% — ${progress.remaining}j restants\nProchain: ${next.sekki.kanji} ${next.sekki.nameFr} dans ${next.daysRemaining} jours`;
            el.style.setProperty('--sekki-color', currentSekki.color);
        }
    }

    // ---- Particles ----
    function initParticles() {
        if (reducedMotion) return;
        const container = document.getElementById('particles');
        const hanafuda = getHanafudaMonth();

        // Use sekki particle type if available, otherwise fall back to defaults
        let symbols, colors, particleClass;
        if (currentSekki && typeof PARTICLE_TYPES !== 'undefined' && PARTICLE_TYPES[currentSekki.particle]) {
            const pt = PARTICLE_TYPES[currentSekki.particle];
            symbols = pt.symbols;
            colors = pt.colors;
            particleClass = currentSekki.particle;
        } else {
            symbols = ['神', '妖', '狐', '鬼', hanafuda.kanji, '⛩️', '✦', '🍃'];
            colors = null;
            particleClass = '';
        }

        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.className = `particle${particleClass ? ' ' + particleClass : ''}${!particleClass && Math.random() > 0.6 ? ' sakura' : ''}`;
            p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            if (colors && colors.length > 0) {
                const c = colors[Math.floor(Math.random() * colors.length)];
                p.style.color = c;
                p.style.textShadow = `0 0 10px ${c}`;
            }
            p.style.left = `${Math.random() * 100}%`;
            p.style.animationDuration = `${15 + Math.random() * 20}s`;
            p.style.animationDelay = `${Math.random() * 20}s`;
            p.style.fontSize = `${10 + Math.random() * 14}px`;
            container.appendChild(p);
        }
    }

    // ---- Navigation ----
    function initNav() {
        // Main nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                AudioEngine.click();
                const view = btn.dataset.view;
                currentView = view;

                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
                document.getElementById(`view-${view}`).classList.add('active');

                if (view === 'collection') { renderCollection(); renderSets(); }
                if (view === 'atelier') { renderAltar(); renderCraft(); }
                if (view === 'shop') renderShop();
                if (view === 'arcade') renderArcade();
                if (view === 'stats') renderStats();
                if (view === 'battlepass') renderBattlePass();
            });
        });

        // Collection sub-tabs
        document.querySelectorAll('#collection-subtabs .sub-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                AudioEngine.click();
                collectionSubTab = btn.dataset.subtab;
                document.querySelectorAll('#collection-subtabs .sub-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('collection-subtab-cards').classList.toggle('hidden', collectionSubTab !== 'cards');
                document.getElementById('collection-subtab-sets').classList.toggle('hidden', collectionSubTab !== 'sets');
                document.getElementById('collection-subtab-codex').classList.toggle('hidden', collectionSubTab !== 'codex');
                if (collectionSubTab === 'sets') renderSets();
                if (collectionSubTab === 'codex') renderCodex();
            });
        });

        // Atelier sub-tabs
        document.querySelectorAll('#atelier-subtabs .sub-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                AudioEngine.click();
                atelierSubTab = btn.dataset.subtab;
                document.querySelectorAll('#atelier-subtabs .sub-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById('atelier-subtab-fusion').classList.toggle('hidden', atelierSubTab !== 'fusion');
                document.getElementById('atelier-subtab-forge').classList.toggle('hidden', atelierSubTab !== 'forge');
                if (atelierSubTab === 'forge') renderCraft();
                if (atelierSubTab === 'fusion') renderAltar();
            });
        });
    }

    // ---- Onboarding / Welcome ----
    function isNewPlayer() {
        return state.totalPacksOpened === 0 && Object.keys(state.collection).length === 0;
    }

    function showWelcomeIfNew() {
        if (!isNewPlayer()) return;
        if (localStorage.getItem('kami_yokai_welcomed')) return;

        const modal = document.createElement('div');
        modal.id = 'welcome-modal';
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content welcome-content">
                <div class="welcome-header">
                    <div class="welcome-kanji">神</div>
                    <h2>Bienvenu, Collectionneur</h2>
                    <div class="welcome-kanji">妖</div>
                </div>
                <p class="welcome-subtitle">Les esprits du folklore japonais t'attendent.</p>
                <div class="welcome-steps">
                    <div class="welcome-step">
                        <div class="welcome-step-icon">🎴</div>
                        <div class="welcome-step-text">
                            <strong>Ouvre des reliquaires</strong>
                            <span>Tu as <b>2 packs gratuits</b> et <b>300◈</b> pour commencer. Chaque pack contient 5 esprits aléatoires.</span>
                        </div>
                    </div>
                    <div class="welcome-step">
                        <div class="welcome-step-icon">📖</div>
                        <div class="welcome-step-text">
                            <strong>Collectionne les 64 esprits</strong>
                            <span>Kami, yokai, tsukumogami et yūrei n'attendent que toi. Complète des sets pour débloquer des bonus.</span>
                        </div>
                    </div>
                    <div class="welcome-step">
                        <div class="welcome-step-icon">◈</div>
                        <div class="welcome-step-text">
                            <strong>Gagne des orbes spirituelles</strong>
                            <span>Quotidiennement, en jouant aux mini-jeux, ou en complétant des quêtes. 100% gratuit, jamais d'achat.</span>
                        </div>
                    </div>
                </div>
                <button class="btn-primary welcome-start" id="welcome-start">Commencer l'invocation →</button>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('#welcome-start').addEventListener('click', () => {
            AudioEngine.milestone();
            localStorage.setItem('kami_yokai_welcomed', '1');
            modal.remove();
            // Pulse the free pack button to guide the player
            const freeBtn = document.getElementById('btn-free-pack');
            if (freeBtn) {
                freeBtn.classList.add('pulse-guide');
                setTimeout(() => freeBtn.classList.remove('pulse-guide'), 5000);
            }
        });

        modal.querySelector('.modal-backdrop').addEventListener('click', () => {
            localStorage.setItem('kami_yokai_welcomed', '1');
            modal.remove();
        });
    }

    // ---- Process pending pack queue ----
    function processPackQueue() {
        if (pendingPackQueue.length > 0 && !isOpening) {
            const nextPack = pendingPackQueue.shift();
            setTimeout(() => showPackOpening(nextPack), 300);
        }
    }

    // ---- Post-first-pack guidance ----
    function showPostFirstPackGuidance() {
        if (state.totalPacksOpened !== 1) return;
        if (localStorage.getItem('kami_yokai_post_first_pack')) return;
        localStorage.setItem('kami_yokai_post_first_pack', '1');

        setTimeout(() => {
            toast('📖 Découvre ta collection dans l\'onglet Collection !', 'gold');
            setTimeout(() => {
                toast('🎁 N\'oublie pas l\'Offrande Quotidienne (+50◈)', 'gold');
            }, 3500);
        }, 800);
    }

    // ---- Contextual Help ----
    const HELP_CONTENT = {
        shop: {
            title: '📦 Boutique',
            html: `
                <p><strong>Le Sanctuaire des Esprits</strong> — ici tu ouvres des reliquaires pour invoquer des esprits.</p>
                <ul>
                    <li><strong>Pack Gratuit</strong> : 1 pack offert toutes les 12h (max 2 cumulés). Commence par là !</li>
                    <li><strong>Offrande Quotidienne</strong> : +50◈ chaque jour, avec bonus de série.</li>
                    <li><strong>Reliquaires payants</strong> : achète avec tes ◈. Plus cher = meilleures garanties.</li>
                    <li><strong>Quêtes</strong> : en bas de page, des défis pour gagner des ◈ bonus.</li>
                </ul>
            `,
        },
        collection: {
            title: '📖 Collection',
            html: `
                <p><strong>Le Grimoire des Esprits</strong> — toutes les cartes que tu as invoquées.</p>
                <ul>
                    <li><strong>Cartes</strong> : ta collection. Clique sur une carte pour voir ses détails.</li>
                    <li><strong>Sets</strong> : groupe de cartes à compléter pour débloquer des bonus permanents.</li>
                    <li><strong>Filtres</strong> : cherche par nom, rareté ou type. Trie par doublons pour gérer tes excuses.</li>
                </ul>
            `,
        },
        atelier: {
            title: '⚗️ Atelier',
            html: `
                <p><strong>L'Atelier Spirituel</strong> — transmute et forge tes esprits.</p>
                <ul>
                    <li><strong>Fusion</strong> : combine 5 cartes identiques pour en obtenir une de rareté supérieure.</li>
                    <li><strong>Forge</strong> : désenchante tes doublons en poussière, puis forge les cartes qui te manquent.</li>
                </ul>
                <p style="color:var(--text-dim);font-size:12px;">Astuce : désenchante les doublons de cartes communes, garde les rares et plus.</p>
            `,
        },
        arcade: {
            title: '🎮 Arcade',
            html: `
                <p><strong>L'Arcade des Matsuri</strong> — gagne des ◈ en jouant aux jeux traditionnels japonais.</p>
                <ul>
                    <li><strong>Menko</strong> : retourne les cartes de l'adversaire. Rapide et simple.</li>
                    <li><strong>Kingyo Sukui</strong> : attrape les poissons rouges à l'épuisette. Teste ton adresse.</li>
                    <li><strong>Daruma Otoshi</strong> : extrait les pièces du daruma sans le faire tomber. Timing précis.</li>
                </ul>
                <p style="color:var(--text-dim);font-size:12px;">Limite : 80◈ par jeu et par jour (240◈ max/jour).</p>
            `,
        },
        stats: {
            title: '👤 Profil',
            html: `
                <p><strong>Ton Profil de Collectionneur</strong> — statistiques et succès.</p>
                <ul>
                    <li><strong>Statistiques</strong> : packs ouverts, taux de drop réel, temps de jeu.</li>
                    <li><strong>Succès</strong> : 15 défis à débloquer en jouant.</li>
                    <li><strong>Sauvegarde</strong> : exporte/importe ta collection avec un code.</li>
                </ul>
            `,
        },
    };

    function showHelp(view) {
        const content = HELP_CONTENT[view] || HELP_CONTENT.shop;
        let modal = document.getElementById('help-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'help-modal';
            modal.className = 'hidden';
            modal.innerHTML = `
                <div class="modal-backdrop"></div>
                <div class="modal-content" style="flex-direction:column;max-width:480px;">
                    <button class="modal-close" id="help-close">✕</button>
                    <div id="help-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.querySelector('.modal-backdrop').addEventListener('click', () => modal.classList.add('hidden'));
            modal.querySelector('#help-close').addEventListener('click', () => modal.classList.add('hidden'));
        }
        const body = modal.querySelector('#help-body');
        body.innerHTML = `
            <h3 style="font-family:var(--font-jp);color:var(--accent-gold);margin-bottom:16px;text-align:center;">${content.title}</h3>
            <div style="color:var(--text-secondary);font-size:14px;line-height:1.8;">${content.html}</div>
        `;
        modal.classList.remove('hidden');
    }

    // ---- Init ----
    function init() {
        load();
        regenStamina();
        MiniGames.init();
        initSekki();
        initParticles();
        initNav();
        renderAll();
        checkSetCompletion();
        startStaminaTimer();
        startPlayTimeTracking();
        showWelcomeIfNew();

        document.getElementById('btn-reset').addEventListener('click', reset);
        document.getElementById('btn-help').addEventListener('click', () => {
            AudioEngine.click();
            showHelp(currentView);
        });
        document.getElementById('btn-mute').addEventListener('click', () => {
            const enabled = AudioEngine.toggle();
            const btn = document.getElementById('btn-mute');
            btn.textContent = enabled ? '🔊' : '🔇';
            btn.title = enabled ? 'Couper le son' : 'Activer le son';
            localStorage.setItem('kami_yokai_muted', enabled ? '0' : '1');
            if (enabled) AudioEngine.click();
        });
        // Restore mute state
        if (localStorage.getItem('kami_yokai_muted') === '1') {
            AudioEngine.toggle();
            document.getElementById('btn-mute').textContent = '🔇';
            document.getElementById('btn-mute').title = 'Activer le son';
        }
        // Escape key closes all modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('#card-modal, #odds-modal, #help-modal, #save-modal, #reset-modal, #confirm-modal, #welcome-modal').forEach(m => {
                    m.classList.add('hidden');
                    if (m.id === 'welcome-modal') m.remove();
                });
                const openingSkip = document.getElementById('opening-skip');
                if (openingSkip && !openingSkip.classList.contains('hidden')) {
                    openingSkip.click();
                }
            }
        });
        document.getElementById('btn-odds').addEventListener('click', () => {
            AudioEngine.click();
            showOddsModal();
        });
        document.getElementById('btn-save').addEventListener('click', () => {
            AudioEngine.click();
            exportSave();
        });
        document.getElementById('modal-close').addEventListener('click', () => {
            AudioEngine.click();
            document.getElementById('card-modal').classList.add('hidden');
        });
        document.getElementById('odds-close').addEventListener('click', () => {
            AudioEngine.click();
            document.getElementById('odds-modal').classList.add('hidden');
        });
        document.querySelector('#card-modal .modal-backdrop').addEventListener('click', () => {
            document.getElementById('card-modal').classList.add('hidden');
        });
        document.querySelector('#odds-modal .modal-backdrop').addEventListener('click', () => {
            document.getElementById('odds-modal').classList.add('hidden');
        });

        document.addEventListener('click', () => AudioEngine.click(), { once: true });
    }

    return { init, addCurrency, trackMinigame };
})();

window.Game = Game;

document.addEventListener('DOMContentLoaded', () => Game.init());
