/* =================================================
   KAMI & YOKAI — Mini-Jeux (Matsuri Arcade)
   3 traditional Japanese games, each awards ◈
   with daily caps. Vanilla JS, no dependencies.
   ================================================= */

const MiniGames = (() => {
    // ---- Config ----
    const DAILY_CAP_PER_GAME = (typeof BALANCE_CONFIG !== 'undefined') ? BALANCE_CONFIG.minigameDailyCap : 40;
    const SAVE_KEY = 'kami_yokai_minigames_v1';

    let earnings = {}; // { gameId: { date: 'YYYY-MM-DD', amount: N } }
    let activeGame = null;
    let gameCleanup = null;

    // ---- Persistence ----
    function loadEarnings() {
        try {
            const data = localStorage.getItem(SAVE_KEY);
            if (data) earnings = JSON.parse(data);
        } catch (e) { earnings = {}; }
    }

    function saveEarnings() {
        localStorage.setItem(SAVE_KEY, JSON.stringify(earnings));
    }

    function getTodayStr() {
        return new Date().toISOString().slice(0, 10);
    }

    function getEarnedToday(gameId) {
        const e = earnings[gameId];
        if (!e || e.date !== getTodayStr()) return 0;
        return e.amount;
    }

    function getRemainingToday(gameId) {
        return Math.max(0, DAILY_CAP_PER_GAME - getEarnedToday(gameId));
    }

    function awardCurrency(gameId, amount, onAward) {
        const remaining = getRemainingToday(gameId);
        const actual = Math.min(amount, remaining);
        if (actual <= 0) return 0;

        const today = getTodayStr();
        if (!earnings[gameId] || earnings[gameId].date !== today) {
            earnings[gameId] = { date: today, amount: 0 };
        }
        earnings[gameId].amount += actual;
        saveEarnings();

        // Track in main game stats
        if (window.Game && window.Game.trackMinigame) {
            window.Game.trackMinigame(actual);
        }

        if (onAward) onAward(actual);
        return actual;
    }

    // ---- Game definitions ----
    const GAMES = [
        {
            id: 'menko',
            name: 'Menko',
            nameJp: 'めんこ',
            icon: '🎴',
            desc: 'Retourne les cartes de ton adversaire en lançant la tienne. Plus tu en retournes, plus tu gagnes.',
            rewardPerPoint: 5,
            maxScore: 16,
            color: '#4a7ebb',
        },
        {
            id: 'kingyo',
            name: 'Kingyo Sukui',
            nameJp: '金魚すくい',
            icon: '🐟',
            desc: 'Attrape les poissons rouges avec ton épuisette en papier. Va trop vite et le papier se déchire !',
            rewardPerPoint: 10,
            maxScore: 8,
            color: '#e85555',
        },
        {
            id: 'daruma',
            name: 'Daruma Otoshi',
            nameJp: 'だるま落とし',
            icon: '🗿',
            desc: 'Frappe la pièce du milieu sans faire tomber la tour. Un jeu de timing pur.',
            rewardPerPoint: 15,
            maxScore: 5,
            color: '#e8a33d',
        },
    ];

    // =================================================
    // GAME 1: MENKO (card flipping)
    // =================================================
    function initMenko(container, onEnd) {
        const GRID_SIZE = 4;
        const THROWS = 3;
        let throwsLeft = THROWS;
        let score = 0;
        let cards = [];

        container.innerHTML = `
            <div class="mg-header">
                <div class="mg-stat">Lancers: <strong id="menko-throws">${throwsLeft}</strong></div>
                <div class="mg-stat">Cartes retournées: <strong id="menko-score">0</strong></div>
            </div>
            <p class="mg-instruction">Clique sur la grille pour lancer ta carte. Les cartes proches du point d'impact se retournent !</p>
            <div class="menko-grid" id="menko-grid"></div>
            <div class="mg-footer" id="menko-footer"></div>
        `;

        const grid = container.querySelector('#menko-grid');
        const throwsEl = container.querySelector('#menko-throws');
        const scoreEl = container.querySelector('#menko-score');
        const footer = container.querySelector('#menko-footer');

        // Build grid
        for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
            const card = document.createElement('div');
            card.className = 'menko-card';
            card.dataset.index = i;
            card.innerHTML = '<div class="menko-card-inner"><div class="menko-back">封</div><div class="menko-front">🀄</div></div>';
            grid.appendChild(card);
            cards.push({ el: card, flipped: false });
        }

        function handleThrow(e) {
            if (throwsLeft <= 0) return;
            const rect = grid.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cellW = rect.width / GRID_SIZE;
            const cellH = rect.height / GRID_SIZE;
            const hitCol = Math.floor(x / cellW);
            const hitRow = Math.floor(y / cellH);

            throwsLeft--;
            throwsEl.textContent = throwsLeft;

            // Flip cards in radius (3x3 around impact)
            let flippedThisThrow = 0;
            for (let r = Math.max(0, hitRow - 1); r <= Math.min(GRID_SIZE - 1, hitRow + 1); r++) {
                for (let c = Math.max(0, hitCol - 1); c <= Math.min(GRID_SIZE - 1, hitCol + 1); c++) {
                    const idx = r * GRID_SIZE + c;
                    if (!cards[idx].flipped) {
                        // Probability decreases with distance from center
                        const dist = Math.abs(r - hitRow) + Math.abs(c - hitCol);
                        const chance = dist === 0 ? 1.0 : dist === 1 ? 0.7 : 0.4;
                        if (Math.random() < chance) {
                            cards[idx].flipped = true;
                            cards[idx].el.classList.add('flipped');
                            flippedThisThrow++;
                            score++;
                        }
                    }
                }
            }

            scoreEl.textContent = score;
            AudioEngine.cardFlip();

            // Impact animation
            const impact = document.createElement('div');
            impact.className = 'menko-impact';
            impact.style.left = `${x}px`;
            impact.style.top = `${y}px`;
            grid.appendChild(impact);
            setTimeout(() => impact.remove(), 500);

            if (flippedThisThrow > 0) {
                AudioEngine.cardReveal(flippedThisThrow >= 4 ? 'rare' : 'common');
            }

            if (throwsLeft <= 0) {
                setTimeout(() => endGame(), 800);
            }
        }

        function endGame() {
            grid.removeEventListener('click', handleThrow);
            const earned = awardCurrency('menko', score * 5, (amt) => {
                if (window.Game && window.Game.addCurrency) window.Game.addCurrency(amt);
            });
            footer.innerHTML = `
                <div class="mg-result">
                    <p>Partie terminée ! <strong>${score}</strong> cartes retournées.</p>
                    <p class="mg-earned">+${earned} ◈ gagnés ${earned < score * 5 ? '(cap quotidien atteint)' : ''}</p>
                    <button class="btn-primary" id="menko-again">Rejouer</button>
                    <button class="btn-secondary" id="menko-quit">Retour</button>
                </div>
            `;
            footer.querySelector('#menko-again').addEventListener('click', () => {
                AudioEngine.click();
                initMenko(container, onEnd);
            });
            footer.querySelector('#menko-quit').addEventListener('click', () => {
                AudioEngine.click();
                if (onEnd) onEnd();
            });
            if (onEnd) onEnd(score, earned);
        }

        grid.addEventListener('click', handleThrow);
        return () => grid.removeEventListener('click', handleThrow);
    }

    // =================================================
    // GAME 2: KINGYO SUKUI (goldfish scooping)
    // =================================================
    function initKingyo(container, onEnd) {
        const GAME_DURATION = 30000; // 30 seconds
        const FISH_COUNT = 6;
        let score = 0;
        let paperHP = 100;
        let gameActive = true;
        let fish = [];
        let poi = { x: 200, y: 150, radius: 30 };
        let lastPoiPos = { x: 200, y: 150 };
        let animationId = null;
        let startTime = Date.now();

        container.innerHTML = `
            <div class="mg-header">
                <div class="mg-stat">🐟 Poissons: <strong id="kingyo-score">0</strong></div>
                <div class="mg-stat">📄 Papier: <strong id="kingyo-paper">100%</strong></div>
                <div class="mg-stat">⏱️ Temps: <strong id="kingyo-time">30</strong>s</div>
            </div>
            <p class="mg-instruction">Déplace ta sourie pour guider l'épuisette. Plonge-la sous un poisson et remonte doucement. Les mouvements rapides déchirent le papier !</p>
            <div class="kingyo-container">
                <canvas id="kingyo-canvas" width="400" height="300"></canvas>
            </div>
            <div class="mg-footer" id="kingyo-footer"></div>
        `;

        const canvas = container.querySelector('#kingyo-canvas');
        const ctx = canvas.getContext('2d');
        const scoreEl = container.querySelector('#kingyo-score');
        const paperEl = container.querySelector('#kingyo-paper');
        const timeEl = container.querySelector('#kingyo-time');
        const footer = container.querySelector('#kingyo-footer');

        // Init fish
        for (let i = 0; i < FISH_COUNT; i++) {
            fish.push({
                x: Math.random() * 350 + 25,
                y: Math.random() * 250 + 25,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: 12 + Math.random() * 8,
                color: ['#ff6b6b', '#ff8c42', '#ffd93d', '#ff5e7e'][Math.floor(Math.random() * 4)],
                caught: false,
                phase: Math.random() * Math.PI * 2,
            });
        }

        function handleMouseMove(e) {
            if (!gameActive) return;
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            poi.x = (e.clientX - rect.left) * scaleX;
            poi.y = (e.clientY - rect.top) * scaleY;

            // Paper damage from fast movement
            const dx = poi.x - lastPoiPos.x;
            const dy = poi.y - lastPoiPos.y;
            const speed = Math.sqrt(dx * dx + dy * dy);
            if (speed > 15) {
                paperHP -= (speed - 15) * 0.5;
                paperHP = Math.max(0, paperHP);
                paperEl.textContent = `${Math.round(paperHP)}%`;
                if (paperHP <= 0) endGame();
            }
            lastPoiPos = { x: poi.x, y: poi.y };
        }

        function handleTouchMove(e) {
            if (!gameActive) return;
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            poi.x = (touch.clientX - rect.left) * scaleX;
            poi.y = (touch.clientY - rect.top) * scaleY;

            const dx = poi.x - lastPoiPos.x;
            const dy = poi.y - lastPoiPos.y;
            const speed = Math.sqrt(dx * dx + dy * dy);
            if (speed > 15) {
                paperHP -= (speed - 15) * 0.5;
                paperHP = Math.max(0, paperHP);
                paperEl.textContent = `${Math.round(paperHP)}%`;
                if (paperHP <= 0) endGame();
            }
            lastPoiPos = { x: poi.x, y: poi.y };
        }

        function gameLoop() {
            if (!gameActive) return;

            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, Math.ceil((GAME_DURATION - elapsed) / 1000));
            timeEl.textContent = remaining;

            if (elapsed >= GAME_DURATION) {
                endGame();
                return;
            }

            // Clear
            ctx.fillStyle = '#1a3a5a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Water ripple effect
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.arc(canvas.width / 2, canvas.height / 2, 40 + i * 30 + Math.sin(Date.now() / 500 + i) * 5, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Update and draw fish
            fish.forEach(f => {
                if (f.caught) return;
                f.phase += 0.05;
                f.x += f.vx + Math.sin(f.phase) * 0.3;
                f.y += f.vy + Math.cos(f.phase * 0.7) * 0.3;

                // Bounce off walls
                if (f.x < f.size || f.x > canvas.width - f.size) f.vx *= -1;
                if (f.y < f.size || f.y > canvas.height - f.size) f.vy *= -1;
                f.x = Math.max(f.size, Math.min(canvas.width - f.size, f.x));
                f.y = Math.max(f.size, Math.min(canvas.height - f.size, f.y));

                // Random direction change
                if (Math.random() < 0.01) {
                    f.vx = (Math.random() - 0.5) * 2;
                    f.vy = (Math.random() - 0.5) * 2;
                }

                // Check if scooped (poi is below fish and close)
                const dist = Math.sqrt((f.x - poi.x) ** 2 + (f.y - poi.y) ** 2);
                if (dist < poi.radius + f.size && poi.y > f.y) {
                    // Scooping! Paper takes damage based on fish size
                    paperHP -= f.size * 0.3;
                    paperEl.textContent = `${Math.round(Math.max(0, paperHP))}%`;
                    f.caught = true;
                    score++;
                    scoreEl.textContent = score;
                    AudioEngine.cardReveal('uncommon');
                    if (paperHP <= 0) {
                        endGame();
                        return;
                    }
                }

                // Draw fish
                ctx.save();
                ctx.translate(f.x, f.y);
                ctx.rotate(Math.atan2(f.vy, f.vx));
                // Body
                ctx.fillStyle = f.color;
                ctx.beginPath();
                ctx.ellipse(0, 0, f.size, f.size * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                // Tail
                ctx.beginPath();
                ctx.moveTo(-f.size * 0.8, 0);
                ctx.lineTo(-f.size * 1.5, -f.size * 0.4);
                ctx.lineTo(-f.size * 1.5, f.size * 0.4);
                ctx.closePath();
                ctx.fill();
                // Eye
                ctx.fillStyle = '#000';
                ctx.beginPath();
                ctx.arc(f.size * 0.5, -f.size * 0.15, 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });

            // Draw poi (paper scoop)
            const paperAlpha = paperHP / 100;
            ctx.save();
            ctx.translate(poi.x, poi.y);
            // Paper circle
            ctx.fillStyle = `rgba(255, 240, 200, ${0.3 + paperAlpha * 0.5})`;
            ctx.strokeStyle = `rgba(200, 170, 100, ${0.5 + paperAlpha * 0.5})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(0, 0, poi.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // Paper frame (bamboo ring)
            ctx.strokeStyle = '#8a7440';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, poi.radius + 3, 0, Math.PI * 2);
            ctx.stroke();
            // Cracks based on damage
            if (paperHP < 70) {
                ctx.strokeStyle = 'rgba(100, 80, 50, 0.5)';
                ctx.lineWidth = 1;
                const cracks = Math.floor((100 - paperHP) / 15);
                for (let i = 0; i < cracks; i++) {
                    const angle = (i / cracks) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(angle) * poi.radius * 0.3, Math.sin(angle) * poi.radius * 0.3);
                    ctx.lineTo(Math.cos(angle) * poi.radius, Math.sin(angle) * poi.radius);
                    ctx.stroke();
                }
            }
            ctx.restore();

            animationId = requestAnimationFrame(gameLoop);
        }

        function endGame() {
            if (!gameActive) return;
            gameActive = false;
            if (animationId) cancelAnimationFrame(animationId);
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('touchmove', handleTouchMove);

            const earned = awardCurrency('kingyo', score * 10, (amt) => {
                if (window.Game && window.Game.addCurrency) window.Game.addCurrency(amt);
            });
            footer.innerHTML = `
                <div class="mg-result">
                    <p>Partie terminée ! <strong>${score}</strong> poisson${score > 1 ? 's' : ''} attrapé${score > 1 ? 's' : ''}.</p>
                    <p class="mg-earned">+${earned} ◈ gagnés ${earned < score * 10 ? '(cap quotidien atteint)' : ''}</p>
                    <button class="btn-primary" id="kingyo-again">Rejouer</button>
                    <button class="btn-secondary" id="kingyo-quit">Retour</button>
                </div>
            `;
            footer.querySelector('#kingyo-again').addEventListener('click', () => {
                AudioEngine.click();
                initKingyo(container, onEnd);
            });
            footer.querySelector('#kingyo-quit').addEventListener('click', () => {
                AudioEngine.click();
                if (onEnd) onEnd();
            });
            if (onEnd) onEnd(score, earned);
        }

        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
        gameLoop();

        return () => {
            gameActive = false;
            if (animationId) cancelAnimationFrame(animationId);
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('touchmove', handleTouchMove);
        };
    }

    // =================================================
    // GAME 3: DARUMA OTOSHI (stacking/timing)
    // =================================================
    function initDaruma(container, onEnd) {
        const PIECES = 5;
        let score = 0;
        let gameActive = true;
        let indicatorPos = 0;
        let indicatorDir = 1;
        let indicatorSpeed = 2;
        let animationId = null;
        let stack = [];

        container.innerHTML = `
            <div class="mg-header">
                <div class="mg-stat">🗿 Pièces extraites: <strong id="daruma-score">0</strong>/${PIECES}</div>
            </div>
            <p class="mg-instruction">Clique (ou presse Espace) quand le marteau est dans la zone verte pour extraire la pièce du milieu sans faire tomber la tour !</p>
            <div class="daruma-container">
                <div class="daruma-stack" id="daruma-stack"></div>
                <div class="daruma-timing-bar">
                    <div class="daruma-zone"></div>
                    <div class="daruma-indicator" id="daruma-indicator"></div>
                </div>
            </div>
            <div class="mg-footer" id="daruma-footer"></div>
        `;

        const stackEl = container.querySelector('#daruma-stack');
        const indicatorEl = container.querySelector('#daruma-indicator');
        const scoreEl = container.querySelector('#daruma-score');
        const footer = container.querySelector('#daruma-footer');
        const timingBar = container.querySelector('.daruma-timing-bar');

        // Build stack (top to bottom visually)
        function renderStack() {
            stackEl.innerHTML = '';
            for (let i = stack.length - 1; i >= 0; i--) {
                const piece = document.createElement('div');
                piece.className = `daruma-piece ${stack[i].removed ? 'removed' : ''}`;
                piece.textContent = stack[i].removed ? '' : '🗿';
                stackEl.appendChild(piece);
            }
        }

        for (let i = 0; i < PIECES; i++) {
            stack.push({ removed: false });
        }
        renderStack();

        function animateIndicator() {
            if (!gameActive) return;
            indicatorPos += indicatorDir * indicatorSpeed;
            if (indicatorPos >= 100) {
                indicatorPos = 100;
                indicatorDir = -1;
            } else if (indicatorPos <= 0) {
                indicatorPos = 0;
                indicatorDir = 1;
            }
            indicatorEl.style.left = `${indicatorPos}%`;
            // Speed increases with score
            indicatorSpeed = 2 + score * 0.5;
            animationId = requestAnimationFrame(animateIndicator);
        }

        function handleStrike() {
            if (!gameActive) return;

            // Green zone is 40-60%
            const inZone = indicatorPos >= 40 && indicatorPos <= 60;
            const perfect = indicatorPos >= 47 && indicatorPos <= 53;

            if (inZone) {
                // Success! Remove middle piece
                const midIdx = Math.floor(stack.length / 2);
                // Find first non-removed piece from middle
                let targetIdx = -1;
                for (let i = midIdx; i < stack.length; i++) {
                    if (!stack[i].removed) { targetIdx = i; break; }
                }
                if (targetIdx === -1) {
                    for (let i = midIdx; i >= 0; i--) {
                        if (!stack[i].removed) { targetIdx = i; break; }
                    }
                }

                if (targetIdx >= 0) {
                    stack[targetIdx].removed = true;
                    score++;
                    scoreEl.textContent = score;
                    AudioEngine.taiko ? AudioEngine.taiko(0.2) : AudioEngine.click();
                    if (perfect) {
                        AudioEngine.cardReveal('rare');
                    }
                    renderStack();

                    // Shake animation
                    stackEl.classList.add('daruma-shake');
                    setTimeout(() => stackEl.classList.remove('daruma-shake'), 300);

                    if (score >= PIECES) {
                        endGame(true);
                    }
                }
            } else {
                // Fail! Tower topples
                AudioEngine.error();
                stackEl.classList.add('daruma-topple');
                setTimeout(() => endGame(false), 600);
            }
        }

        function handleKeydown(e) {
            if (e.code === 'Space') {
                e.preventDefault();
                handleStrike();
            }
        }

        function endGame(won) {
            if (!gameActive) return;
            gameActive = false;
            if (animationId) cancelAnimationFrame(animationId);
            document.removeEventListener('keydown', handleKeydown);
            timingBar.removeEventListener('click', handleStrike);

            const earned = awardCurrency('daruma', score * 15, (amt) => {
                if (window.Game && window.Game.addCurrency) window.Game.addCurrency(amt);
            });
            footer.innerHTML = `
                <div class="mg-result">
                    <p>${won ? '🎉 Tour démontée parfaitement !' : '💥 La tour s\'est effondrée !'} <strong>${score}</strong> pièce${score > 1 ? 's' : ''} extraite${score > 1 ? 's' : ''}.</p>
                    <p class="mg-earned">+${earned} ◈ gagnés ${earned < score * 15 ? '(cap quotidien atteint)' : ''}</p>
                    <button class="btn-primary" id="daruma-again">Rejouer</button>
                    <button class="btn-secondary" id="daruma-quit">Retour</button>
                </div>
            `;
            footer.querySelector('#daruma-again').addEventListener('click', () => {
                AudioEngine.click();
                initDaruma(container, onEnd);
            });
            footer.querySelector('#daruma-quit').addEventListener('click', () => {
                AudioEngine.click();
                if (onEnd) onEnd();
            });
            if (onEnd) onEnd(score, earned);
        }

        timingBar.addEventListener('click', handleStrike);
        document.addEventListener('keydown', handleKeydown);
        animateIndicator();

        return () => {
            gameActive = false;
            if (animationId) cancelAnimationFrame(animationId);
            document.removeEventListener('keydown', handleKeydown);
            timingBar.removeEventListener('click', handleStrike);
        };
    }

    // ---- Public API ----
    function init() {
        loadEarnings();
    }

    function getGames() {
        return GAMES.map(g => ({
            ...g,
            earnedToday: getEarnedToday(g.id),
            remainingToday: getRemainingToday(g.id),
            cap: DAILY_CAP_PER_GAME,
        }));
    }

    function startGame(gameId, container, onEnd) {
        if (gameCleanup) gameCleanup();
        activeGame = gameId;

        switch (gameId) {
            case 'menko':
                gameCleanup = initMenko(container, onEnd);
                break;
            case 'kingyo':
                gameCleanup = initKingyo(container, onEnd);
                break;
            case 'daruma':
                gameCleanup = initDaruma(container, onEnd);
                break;
        }
    }

    function stopGame() {
        if (gameCleanup) {
            gameCleanup();
            gameCleanup = null;
        }
        activeGame = null;
    }

    return { init, getGames, startGame, stopGame, getRemainingToday, DAILY_CAP_PER_GAME };
})();
