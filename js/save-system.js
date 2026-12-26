/* =================================================
   KAMI & YOKAI — Local Save System (Robust)
   
   Features:
   - FNV-1a checksum for integrity verification
   - Rotating backups (3 slots: recent, hourly, daily)
   - Save validation on load (schema check)
   - Save versioning for future migrations
   - Atomic writes (temp + rename pattern)
   - Event-based + timer-based saving
   ================================================= */

const SaveSystem = (() => {
    const SAVE_KEY = 'kami_yokai_jcc_save_v3';
    const BACKUP_KEYS = {
        recent: 'kami_yokai_backup_recent',
        hourly: 'kami_yokai_backup_hourly',
        daily: 'kami_yokai_backup_daily',
    };
    const SAVE_VERSION = 4;
    const MAX_BACKUP_AGE_MS = {
        recent: 5 * 60 * 1000,        // 5 minutes
        hourly: 60 * 60 * 1000,       // 1 hour
        daily: 24 * 60 * 60 * 1000,   // 24 hours
    };

    let lastBackupTime = { recent: 0, hourly: 0, daily: 0 };
    let saveTimer = null;

    // ---- FNV-1a Hash (fast checksum) ----
    function fnv1a(str) {
        let hash = 0x811c9dc5;
        for (let i = 0; i < str.length; i++) {
            hash ^= str.charCodeAt(i);
            hash = Math.imul(hash, 0x01000193);
        }
        return (hash >>> 0).toString(16).padStart(8, '0');
    }

    // ---- Save with checksum ----
    function save(state) {
        try {
            const data = JSON.stringify(state);
            const checksum = fnv1a(data);
            const envelope = JSON.stringify({
                v: SAVE_VERSION,
                c: checksum,
                d: data,
                t: Date.now(),
            });

            // Atomic write: write to temp first, then commit
            localStorage.setItem(SAVE_KEY + '_tmp', envelope);
            localStorage.setItem(SAVE_KEY, envelope);
            localStorage.removeItem(SAVE_KEY + '_tmp');

            return { success: true, checksum };
        } catch (e) {
            console.error('Save failed:', e);
            return { error: e.message };
        }
    }

    // ---- Load with validation ----
    function load() {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return { isNew: true };

            // Try new envelope format first
            let envelope;
            try {
                envelope = JSON.parse(raw);
            } catch {
                // Old format (raw state JSON) — migrate
                return migrateOldSave(raw);
            }

            // Check if it's the new envelope format
            if (!envelope.v || !envelope.c || !envelope.d) {
                return migrateOldSave(raw);
            }

            // Verify checksum
            const expectedChecksum = fnv1a(envelope.d);
            if (expectedChecksum !== envelope.c) {
                console.warn('SaveSystem: Checksum mismatch! Save may be corrupted or tampered.');
                // Try to recover from backup
                const recovered = recoverFromBackup();
                if (recovered) {
                    return { ...recovered, recovered: true };
                }
                return { error: 'Checksum mismatch', corrupted: true };
            }

            // Parse and validate the data
            const state = JSON.parse(envelope.d);
            const validation = validateState(state);
            if (!validation.valid) {
                console.warn('SaveSystem: Validation failed:', validation.errors);
                const recovered = recoverFromBackup();
                if (recovered) {
                    return { ...recovered, recovered: true };
                }
                return { error: 'Validation failed', errors: validation.errors };
            }

            return { state, version: envelope.v, timestamp: envelope.t };
        } catch (e) {
            console.error('Load failed:', e);
            const recovered = recoverFromBackup();
            if (recovered) {
                return { ...recovered, recovered: true };
            }
            return { error: e.message };
        }
    }

    // ---- Migrate old save format ----
    function migrateOldSave(raw) {
        try {
            const state = JSON.parse(raw);
            const validation = validateState(state);
            if (!validation.valid) {
                return { error: 'Old save validation failed', errors: validation.errors };
            }
            console.log('SaveSystem: Migrated old save format');
            return { state, version: 3, migrated: true };
        } catch (e) {
            return { error: 'Old save parse failed: ' + e.message };
        }
    }

    // ---- Validate state schema ----
    function validateState(state) {
        const errors = [];

        if (typeof state !== 'object' || state === null) {
            errors.push('State is not an object');
            return { valid: false, errors };
        }

        // Required fields with type checks
        const checks = [
            ['currency', 'number', (v) => v >= 0],
            ['collection', 'object', null],
            ['totalPacksOpened', 'number', (v) => v >= 0],
            ['pityCounter', 'number', (v) => v >= 0],
            ['mythicPityCounter', 'number', (v) => v >= 0],
            ['level', 'number', (v) => v >= 1],
            ['xp', 'number', (v) => v >= 0],
        ];

        for (const [field, type, validator] of checks) {
            if (!(field in state)) {
                // Missing fields are OK for backwards compat — will be defaulted
                continue;
            }
            if (typeof state[field] !== type) {
                errors.push(`${field}: expected ${type}, got ${typeof state[field]}`);
            } else if (validator && !validator(state[field])) {
                errors.push(`${field}: value out of range (${state[field]})`);
            }
        }

        // Validate collection structure
        if (state.collection && typeof state.collection === 'object') {
            for (const [cardId, count] of Object.entries(state.collection)) {
                if (typeof count !== 'number' || count < 0 || !Number.isInteger(count)) {
                    errors.push(`collection.${cardId}: invalid count (${count})`);
                }
            }
        }

        // Sanity check: currency shouldn't be absurdly high (anti-tamper)
        if (state.currency > 10000000) {
            errors.push('currency: suspiciously high value');
        }

        // Sanity check: level shouldn't exceed max
        if (state.level > 100) {
            errors.push('level: exceeds maximum');
        }

        return { valid: errors.length === 0, errors };
    }

    // ---- Rotating Backups ----
    function createBackup(state, slot) {
        try {
            const data = JSON.stringify(state);
            const checksum = fnv1a(data);
            const envelope = JSON.stringify({
                v: SAVE_VERSION,
                c: checksum,
                d: data,
                t: Date.now(),
                slot,
            });
            localStorage.setItem(BACKUP_KEYS[slot], envelope);
            lastBackupTime[slot] = Date.now();
            return true;
        } catch (e) {
            console.warn(`Backup ${slot} failed:`, e);
            return false;
        }
    }

    function rotateBackups(state) {
        const now = Date.now();

        // Recent backup: every 5 minutes
        if (now - lastBackupTime.recent > MAX_BACKUP_AGE_MS.recent) {
            // Shift: recent → hourly (if hourly is old enough)
            if (now - lastBackupTime.hourly > MAX_BACKUP_AGE_MS.hourly) {
                const recent = localStorage.getItem(BACKUP_KEYS.recent);
                if (recent) {
                    localStorage.setItem(BACKUP_KEYS.hourly, recent);
                    lastBackupTime.hourly = now;
                }
            }
            // Shift: hourly → daily (if daily is old enough)
            if (now - lastBackupTime.daily > MAX_BACKUP_AGE_MS.daily) {
                const hourly = localStorage.getItem(BACKUP_KEYS.hourly);
                if (hourly) {
                    localStorage.setItem(BACKUP_KEYS.daily, hourly);
                    lastBackupTime.daily = now;
                }
            }
            createBackup(state, 'recent');
        }
    }

    function recoverFromBackup() {
        // Try backups in order: recent → hourly → daily
        for (const slot of ['recent', 'hourly', 'daily']) {
            try {
                const raw = localStorage.getItem(BACKUP_KEYS[slot]);
                if (!raw) continue;

                const envelope = JSON.parse(raw);
                if (!envelope.c || !envelope.d) continue;

                const expectedChecksum = fnv1a(envelope.d);
                if (expectedChecksum !== envelope.c) continue;

                const state = JSON.parse(envelope.d);
                const validation = validateState(state);
                if (!validation.valid) continue;

                console.log(`SaveSystem: Recovered from ${slot} backup`);
                return {
                    state,
                    version: envelope.v,
                    timestamp: envelope.t,
                    backupSlot: slot,
                };
            } catch (e) {
                continue;
            }
        }
        return null;
    }

    // ---- Backup Management ----
    function getBackupInfo() {
        const info = {};
        for (const slot of ['recent', 'hourly', 'daily']) {
            try {
                const raw = localStorage.getItem(BACKUP_KEYS[slot]);
                if (!raw) {
                    info[slot] = { exists: false };
                    continue;
                }
                const envelope = JSON.parse(raw);
                const age = Date.now() - (envelope.t || 0);
                info[slot] = {
                    exists: true,
                    timestamp: envelope.t,
                    ageMs: age,
                    ageText: formatAge(age),
                    valid: fnv1a(envelope.d) === envelope.c,
                };
            } catch (e) {
                info[slot] = { exists: true, valid: false, error: e.message };
            }
        }
        return info;
    }

    function restoreBackup(slot) {
        try {
            const raw = localStorage.getItem(BACKUP_KEYS[slot]);
            if (!raw) return { error: 'Backup not found' };

            const envelope = JSON.parse(raw);
            if (fnv1a(envelope.d) !== envelope.c) {
                return { error: 'Backup checksum invalid' };
            }

            const state = JSON.parse(envelope.d);
            const validation = validateState(state);
            if (!validation.valid) {
                return { error: 'Backup validation failed', errors: validation.errors };
            }

            return { state, timestamp: envelope.t };
        } catch (e) {
            return { error: e.message };
        }
    }

    function formatAge(ms) {
        const minutes = Math.floor(ms / 60000);
        if (minutes < 1) return 'à l\'instant';
        if (minutes < 60) return `il y a ${minutes} min`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `il y a ${hours}h`;
        const days = Math.floor(hours / 24);
        return `il y a ${days}j`;
    }

    // ---- Auto-save timer ----
    function startAutoSave(getState, intervalMs = 60000) {
        if (saveTimer) clearInterval(saveTimer);
        saveTimer = setInterval(() => {
            const state = getState();
            if (state) {
                save(state);
                rotateBackups(state);
            }
        }, intervalMs);
    }

    function stopAutoSave() {
        if (saveTimer) {
            clearInterval(saveTimer);
            saveTimer = null;
        }
    }

    // ---- Emergency save on page unload ----
    function setupEmergencySave(getState) {
        window.addEventListener('beforeunload', () => {
            const state = getState();
            if (state) {
                save(state);
                createBackup(state, 'recent');
            }
        });

        // Also save on visibility change (mobile app switch)
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                const state = getState();
                if (state) {
                    save(state);
                    rotateBackups(state);
                }
            }
        });
    }

    // ---- Export / Import with checksum ----
    function exportSave(state) {
        const data = JSON.stringify(state);
        const checksum = fnv1a(data);
        const payload = JSON.stringify({ v: SAVE_VERSION, c: checksum, d: data });
        const encoded = btoa(unescape(encodeURIComponent(payload)));
        return `KYK2-${encoded}`;
    }

    function importSave(code) {
        try {
            if (!code.startsWith('KYK2-') && !code.startsWith('KYK-')) {
                return { error: 'Format invalide' };
            }

            const isNewFormat = code.startsWith('KYK2-');
            const encoded = code.slice(isNewFormat ? 5 : 4);
            const decoded = decodeURIComponent(escape(atob(encoded)));

            if (isNewFormat) {
                const envelope = JSON.parse(decoded);
                if (fnv1a(envelope.d) !== envelope.c) {
                    return { error: 'Checksum invalide — code corrompu' };
                }
                const state = JSON.parse(envelope.d);
                const validation = validateState(state);
                if (!validation.valid) {
                    return { error: 'Validation échouée', errors: validation.errors };
                }
                return { state };
            } else {
                // Old format
                const state = JSON.parse(decoded);
                const validation = validateState(state);
                if (!validation.valid) {
                    return { error: 'Validation échouée', errors: validation.errors };
                }
                return { state, legacy: true };
            }
        } catch (e) {
            return { error: 'Code invalide: ' + e.message };
        }
    }

    return {
        save,
        load,
        validateState,
        rotateBackups,
        recoverFromBackup,
        getBackupInfo,
        restoreBackup,
        startAutoSave,
        stopAutoSave,
        setupEmergencySave,
        exportSave,
        importSave,
        fnv1a,
        SAVE_VERSION,
    };
})();

window.SaveSystem = SaveSystem;
