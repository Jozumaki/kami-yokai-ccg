/* =================================================
   KAMI & YOKAI — Cloud Save Module
   
   Two modes:
   1. Local mode (default): enhanced localStorage with auto-backup
   2. Cloud mode (Supabase): cross-device sync when configured
   
   To enable cloud mode:
   1. Create a free Supabase project at https://supabase.com
   2. Run the SQL schema below in the SQL editor
   3. Add your credentials in CONFIG below
   ================================================= */

const CloudSave = (() => {
    // ============================================================
    // CONFIGURATION — Add your Supabase credentials here
    // ============================================================
    const CONFIG = {
        enabled: false, // Set to true after configuring Supabase
        supabaseUrl: '', // e.g. 'https://xxxxx.supabase.co'
        supabaseKey: '', // Your anon/public key
    };

    // ============================================================
    // SQL Schema — Run this in Supabase SQL Editor:
    // ============================================================
    /*
    -- Create saves table
    create table saves (
        id uuid default gen_random_uuid() primary key,
        user_id uuid references auth.users not null,
        save_data jsonb not null,
        updated_at timestamptz default now(),
        unique(user_id)
    );
    
    -- Enable Row Level Security
    alter table saves enable row level security;
    
    -- Policy: users can only access their own saves
    create policy "Users can manage own saves" on saves
        for all using (auth.uid() = user_id);
    
    -- Enable anonymous sign-ins in Auth settings!
    */

    let supabase = null;
    let currentUser = null;
    let syncInterval = null;
    let lastSyncTime = null;
    let isSyncing = false;

    // ---- Initialization ----
    async function init() {
        if (!CONFIG.enabled || !CONFIG.supabaseUrl || !CONFIG.supabaseKey) {
            console.log('CloudSave: Local mode (Supabase not configured)');
            initLocalBackup();
            return false;
        }

        try {
            // Load Supabase client from CDN
            if (typeof window.supabase === 'undefined') {
                await loadScript(`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js`);
            }

            supabase = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey);

            // Try to restore existing session
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                currentUser = session.user;
                console.log('CloudSave: Session restored');
                startAutoSync();
                return true;
            }

            console.log('CloudSave: Cloud mode ready (not signed in)');
            return true;
        } catch (e) {
            console.warn('CloudSave: Failed to initialize cloud, falling back to local', e);
            initLocalBackup();
            return false;
        }
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // ---- Authentication (anonymous) ----
    async function signInAnonymously() {
        if (!supabase) return { error: 'Cloud not configured' };

        const { data, error } = await supabase.auth.signInAnonymously();
        if (error) return { error: error.message };

        currentUser = data.user;
        startAutoSync();
        return { user: currentUser };
    }

    async function signOut() {
        if (!supabase) return;
        await supabase.auth.signOut();
        currentUser = null;
        stopAutoSync();
    }

    // ---- Cloud Sync ----
    async function uploadSave(saveData) {
        if (!supabase || !currentUser) return { error: 'Not signed in' };
        if (isSyncing) return { error: 'Sync in progress' };

        isSyncing = true;
        try {
            const { error } = await supabase
                .from('saves')
                .upsert({
                    user_id: currentUser.id,
                    save_data: saveData,
                    updated_at: new Date().toISOString(),
                }, { onConflict: 'user_id' });

            if (error) throw error;
            lastSyncTime = Date.now();
            return { success: true, syncedAt: lastSyncTime };
        } catch (e) {
            return { error: e.message };
        } finally {
            isSyncing = false;
        }
    }

    async function downloadSave() {
        if (!supabase || !currentUser) return { error: 'Not signed in' };

        try {
            const { data, error } = await supabase
                .from('saves')
                .select('save_data, updated_at')
                .eq('user_id', currentUser.id)
                .single();

            if (error) throw error;
            return { saveData: data.save_data, updatedAt: data.updated_at };
        } catch (e) {
            return { error: e.message };
        }
    }

    function startAutoSync() {
        if (syncInterval) return;
        // Sync every 5 minutes when cloud is active
        syncInterval = setInterval(() => {
            if (typeof Game !== 'undefined' && Game.getState) {
                uploadSave(Game.getState());
            }
        }, 5 * 60 * 1000);
    }

    function stopAutoSync() {
        if (syncInterval) {
            clearInterval(syncInterval);
            syncInterval = null;
        }
    }

    // ---- Local Backup (fallback & enhancement) ----
    const BACKUP_KEY = 'kami_yokai_backup_v1';
    const BACKUP_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
    let backupInterval = null;

    function initLocalBackup() {
        // Auto-backup every 30 minutes
        backupInterval = setInterval(() => {
            try {
                const current = localStorage.getItem('kami_yokai_jcc_save_v3');
                if (current) {
                    const backup = {
                        data: current,
                        timestamp: Date.now(),
                    };
                    localStorage.setItem(BACKUP_KEY, JSON.stringify(backup));
                }
            } catch (e) {
                console.warn('Backup failed:', e);
            }
        }, BACKUP_INTERVAL_MS);

        // Also backup on page unload
        window.addEventListener('beforeunload', () => {
            try {
                const current = localStorage.getItem('kami_yokai_jcc_save_v3');
                if (current) {
                    localStorage.setItem(BACKUP_KEY, JSON.stringify({
                        data: current,
                        timestamp: Date.now(),
                    }));
                }
            } catch (e) { /* ignore */ }
        });
    }

    function restoreFromBackup() {
        try {
            const backup = localStorage.getItem(BACKUP_KEY);
            if (!backup) return { error: 'No backup found' };

            const parsed = JSON.parse(backup);
            const age = Date.now() - parsed.timestamp;
            const ageHours = Math.floor(age / (60 * 60 * 1000));

            return {
                data: parsed.data,
                timestamp: parsed.timestamp,
                ageHours,
                ageText: ageHours < 1 ? 'moins d\'1h' : `${ageHours}h`,
            };
        } catch (e) {
            return { error: e.message };
        }
    }

    // ---- Status ----
    function getStatus() {
        return {
            mode: CONFIG.enabled ? 'cloud' : 'local',
            signedIn: !!currentUser,
            userId: currentUser?.id || null,
            lastSync: lastSyncTime,
            hasBackup: !!localStorage.getItem(BACKUP_KEY),
        };
    }

    return {
        init,
        signInAnonymously,
        signOut,
        uploadSave,
        downloadSave,
        restoreFromBackup,
        getStatus,
        get isCloudEnabled() { return CONFIG.enabled; },
        get isSignedIn() { return !!currentUser; },
    };
})();

window.CloudSave = CloudSave;
