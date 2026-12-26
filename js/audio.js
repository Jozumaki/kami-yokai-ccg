/* =================================================
   KAMI & YOKAI — Audio Engine
   Synthesized sounds via Web Audio API (no files needed)
   Temple bells, taiko drums, layered reveals
   ================================================= */

const AudioEngine = (() => {
    let ctx = null;
    let enabled = true;
    let masterGain = null;

    function init() {
        if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            masterGain = ctx.createGain();
            masterGain.gain.value = 0.7;
            masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
    }

    function tone(freq, duration, type = 'sine', volume = 0.1, slideTo = null, delay = 0) {
        if (!enabled) return;
        init();
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(volume, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(t);
        osc.stop(t + duration + 0.05);
    }

    function noise(duration, volume = 0.1, filterFreq = 1000, delay = 0) {
        if (!enabled) return;
        init();
        const t = ctx.currentTime + delay;
        const bufferSize = ctx.sampleRate * duration;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = filterFreq;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        src.start(t);
    }

    function bell(freq, duration = 1.5, volume = 0.08, delay = 0) {
        if (!enabled) return;
        const harmonics = [1, 2.01, 2.98, 4.2, 5.4];
        const amps = [1, 0.5, 0.25, 0.12, 0.06];
        harmonics.forEach((h, i) => {
            tone(freq * h, duration * (1 - i * 0.15), 'sine', volume * amps[i], null, delay);
        });
    }

    function taiko(volume = 0.2, delay = 0) {
        if (!enabled) return;
        tone(80, 0.3, 'sine', volume, 40, delay);
        noise(0.15, volume * 0.5, 200, delay);
    }

    return {
        click() { tone(800 + Math.random() * 100, 0.04, 'sine', 0.04); },
        hover() { tone(400 + Math.random() * 50, 0.025, 'sine', 0.015); },
        packShake(intensity = 1) {
            noise(0.08, 0.04 * intensity, 400 + Math.random() * 200);
            tone(100 + Math.random() * 30, 0.06, 'triangle', 0.03 * intensity);
        },
        packOpen() {
            tone(150, 0.5, 'sawtooth', 0.04, 600);
            noise(0.6, 0.12, 3000);
            taiko(0.25, 0.5);
            noise(0.4, 0.2, 5000, 0.5);
            bell(440, 2, 0.06, 0.6);
        },
        cardFlip() {
            noise(0.08, 0.06, 2000);
            tone(300, 0.08, 'triangle', 0.04, 500);
        },
        cardReveal(rarity) {
            const config = {
                common:    { freq: 392, layers: 1, bell: false },
                uncommon:  { freq: 440, layers: 2, bell: false },
                rare:      { freq: 523, layers: 2, bell: true },
                epic:      { freq: 659, layers: 3, bell: true },
                legendary: { freq: 784, layers: 4, bell: true },
                mythic:    { freq: 1047, layers: 5, bell: true },
            }[rarity] || { freq: 392, layers: 1, bell: false };

            for (let i = 0; i < config.layers; i++) {
                tone(config.freq * Math.pow(1.25, i), 0.25, 'sine', 0.07, null, i * 0.08);
            }
            if (config.bell) bell(config.freq, 1.8, 0.05, 0.15);
            if (rarity === 'legendary' || rarity === 'mythic') {
                taiko(0.15, 0);
                setTimeout(() => {
                    tone(config.freq * 2, 0.5, 'sine', 0.05);
                    tone(config.freq * 1.5, 0.6, 'triangle', 0.04);
                    bell(config.freq * 1.5, 2.5, 0.04, 0.2);
                }, 200);
            }
            if (rarity === 'mythic') {
                setTimeout(() => {
                    taiko(0.2);
                    bell(config.freq * 0.5, 3, 0.06);
                    [0, 0.15, 0.3, 0.45].forEach((d, i) => {
                        tone(config.freq * Math.pow(1.335, i), 0.4, 'sine', 0.05, null, d);
                    });
                }, 400);
            }
        },
        purchase() {
            tone(523, 0.08, 'sine', 0.06);
            tone(659, 0.08, 'sine', 0.06, null, 0.07);
            tone(784, 0.15, 'sine', 0.07, null, 0.14);
            bell(1047, 0.8, 0.03, 0.2);
        },
        error() {
            tone(200, 0.15, 'sawtooth', 0.04);
            tone(150, 0.25, 'sawtooth', 0.04, null, 0.1);
        },
        fusion() {
            tone(100, 0.8, 'sawtooth', 0.03, 400);
            noise(0.8, 0.05, 800);
            setTimeout(() => {
                taiko(0.25);
                bell(523, 2, 0.06);
                [0, 0.1, 0.2, 0.35].forEach((d, i) => {
                    tone(523 * Math.pow(1.25, i), 0.3, 'sine', 0.06, null, d);
                });
            }, 800);
        },
        dailyReward(streak = 1) {
            const base = 523;
            [1, 1.25, 1.5, 2].forEach((n, i) => {
                tone(base * n, 0.2, 'sine', 0.05, null, i * 0.1);
            });
            if (streak >= 7) bell(base * 2, 1.5, 0.04, 0.4);
        },
        milestone() {
            taiko(0.15);
            [523, 659, 784, 1047, 1319].forEach((f, i) => {
                tone(f, 0.3, 'sine', 0.06, null, i * 0.09);
            });
            bell(1047, 2, 0.05, 0.5);
        },
        pityTrigger() {
            bell(220, 3, 0.08);
            setTimeout(() => {
                taiko(0.2);
                [440, 554, 659, 880].forEach((f, i) => {
                    tone(f, 0.5, 'sine', 0.05, null, i * 0.12);
                });
            }, 500);
        },
        setComplete() {
            taiko(0.2);
            setTimeout(() => taiko(0.2), 300);
            setTimeout(() => {
                [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => {
                    tone(f, 0.4, 'sine', 0.07, null, i * 0.1);
                });
                bell(1047, 3, 0.06, 0.3);
                bell(1568, 3, 0.04, 0.6);
            }, 600);
        },
        toggle() { enabled = !enabled; return enabled; },
        get enabled() { return enabled; },
    };
})();
