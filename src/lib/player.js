'use client';

// Identidade do jogador guardada no próprio celular (localStorage).
// Assim duas pessoas com o mesmo nome não se misturam no ranking, e quem
// jogar de novo no mesmo aparelho continua com o mesmo registro.

const ID_KEY = 'ecoplay:playerId';
const NAME_KEY = 'ecoplay:name';

function randomId() {
    // crypto.randomUUID só existe em HTTPS/localhost; na rede local (http://192.168...) não.
    return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getPlayerId() {
    if (typeof window === 'undefined') return '';
    try {
        let id = localStorage.getItem(ID_KEY);
        if (!id) {
            id = randomId();
            localStorage.setItem(ID_KEY, id);
        }
        return id;
    } catch {
        // Navegação anônima com storage bloqueado: id só desta aba
        if (!window.__ecoplayId) window.__ecoplayId = randomId();
        return window.__ecoplayId;
    }
}

export function getSavedName() {
    if (typeof window === 'undefined') return '';
    try {
        return localStorage.getItem(NAME_KEY) || '';
    } catch {
        return '';
    }
}

export function saveName(name) {
    try {
        localStorage.setItem(NAME_KEY, name);
    } catch {
        /* ignore */
    }
}

export function formatDuration(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return '';
    const total = Math.round(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    if (m === 0) return `${s}s`;
    return `${m}min ${String(s).padStart(2, '0')}s`;
}
