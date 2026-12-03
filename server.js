/**
 * EcoPlay — servidor Next.js + Socket.IO
 *
 * Ranking ao vivo SEM banco de dados: os jogadores ficam em memória e são
 * gravados em um arquivo JSON (ranking-data.json) para sobreviver a um
 * reinício do servidor. Todos os celulares se conectam a este computador
 * pela mesma rede Wi-Fi.
 *
 *   npm run dev      -> modo desenvolvimento
 *   npm run evento   -> build + modo produção (recomendado no dia da apresentação)
 *
 * Variáveis opcionais: PORT (padrão 3000) e ADMIN_PIN (padrão 1234), o PIN
 * pedido na tela /ranking para zerar o ranking.
 */
const isProd = process.argv.includes('--prod') || process.env.NODE_ENV === 'production';
if (isProd) process.env.NODE_ENV = 'production';

const { createServer } = require('http');
const { parse } = require('url');
const os = require('os');
const fs = require('fs');
const path = require('path');
const next = require('next');
const { Server } = require('socket.io');

const port = parseInt(process.env.PORT || '3000', 10);
const ADMIN_PIN = String(process.env.ADMIN_PIN || '1234');
const RANKING_FILE = path.join(__dirname, 'ranking-data.json');
const MAX_NAME_LENGTH = 20;
const MAX_SCORE = 5000;

const app = next({ dev: !isProd });
const handle = app.getRequestHandler();

// ------------------------------------------------------------------
// Endereços da rede local (para os celulares acessarem)
// ------------------------------------------------------------------
function getLanUrls() {
    const urls = [];
    for (const list of Object.values(os.networkInterfaces())) {
        for (const net of list || []) {
            if (net.family === 'IPv4' && !net.internal) {
                urls.push(`http://${net.address}:${port}`);
            }
        }
    }
    return urls;
}

// ------------------------------------------------------------------
// Armazenamento do ranking (memória + arquivo JSON)
// ------------------------------------------------------------------
/** playerId -> { playerId, name, score, duration, current, status, attempts, startedAt, updatedAt } */
const players = new Map();
const socketToPlayer = new Map(); // socket.id -> playerId

function loadRanking() {
    try {
        if (!fs.existsSync(RANKING_FILE)) return;
        const data = JSON.parse(fs.readFileSync(RANKING_FILE, 'utf-8'));
        if (!Array.isArray(data)) return;
        for (const p of data) {
            if (!p || !p.playerId || !p.name) continue; // ignora formato antigo
            players.set(p.playerId, {
                playerId: p.playerId,
                name: String(p.name).slice(0, MAX_NAME_LENGTH),
                score: Number(p.score) || 0,
                duration: Number.isFinite(p.duration) ? p.duration : null,
                current: 0,
                status: p.status === 'finished' ? 'finished' : 'idle',
                attempts: Number(p.attempts) || 1,
                startedAt: Number(p.startedAt) || Date.now(),
                updatedAt: Number(p.updatedAt) || Date.now(),
            });
        }
        console.log(`[ranking] ${players.size} jogador(es) carregado(s) de ranking-data.json`);
    } catch (err) {
        console.error('[ranking] Erro ao ler ranking-data.json:', err.message);
    }
}

let saveTimer = null;
function scheduleSave() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
        saveTimer = null;
        try {
            fs.writeFileSync(RANKING_FILE, JSON.stringify([...players.values()], null, 2), 'utf-8');
        } catch (err) {
            console.error('[ranking] Erro ao salvar ranking-data.json:', err.message);
        }
    }, 300);
}

/** Ordena: maior pontuação; empate -> quem terminou em menos tempo; depois quem chegou antes. */
function getRanking() {
    return [...players.values()]
        .sort((a, b) =>
            b.score - a.score ||
            (a.duration ?? Infinity) - (b.duration ?? Infinity) ||
            a.updatedAt - b.updatedAt
        )
        .map((p, i) => ({
            id: p.playerId,
            name: p.name,
            score: p.score,
            duration: p.duration,
            status: p.status,
            attempts: p.attempts,
            position: i + 1,
        }));
}

function cleanName(name) {
    const trimmed = String(name || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);
    return trimmed || 'Jogador';
}

function cleanScore(score) {
    const n = Math.round(Number(score) || 0);
    return Math.max(0, Math.min(MAX_SCORE, n));
}

loadRanking();

// ------------------------------------------------------------------
// Servidor
// ------------------------------------------------------------------
app.prepare().then(() => {
    const httpServer = createServer((req, res) => handle(req, res, parse(req.url, true)));
    const io = new Server(httpServer);

    // Agrupa várias atualizações em um único envio (muitos celulares ao mesmo tempo)
    let broadcastTimer = null;
    function broadcastRanking() {
        if (broadcastTimer) return;
        broadcastTimer = setTimeout(() => {
            broadcastTimer = null;
            io.emit('ranking:update', getRanking());
        }, 150);
    }

    function setStatus(playerId, status) {
        const p = players.get(playerId);
        if (!p) return;
        p.status = status;
        p.updatedAt = Date.now();
        scheduleSave();
        broadcastRanking();
    }

    io.on('connection', (socket) => {
        socket.emit('ranking:update', getRanking());
        socket.emit('server:info', { urls: getLanUrls(), port });

        socket.on('ranking:get', () => socket.emit('ranking:update', getRanking()));
        socket.on('server:info', () => socket.emit('server:info', { urls: getLanUrls(), port }));

        // payload: { playerId, name, newGame }
        socket.on('player:join', (payload = {}) => {
            const playerId = String(payload.playerId || '').slice(0, 64);
            if (!playerId) return;
            const name = cleanName(payload.name);
            socketToPlayer.set(socket.id, playerId);

            const now = Date.now();
            const existing = players.get(playerId);
            if (!existing) {
                players.set(playerId, {
                    playerId, name, score: 0, duration: null, current: 0,
                    status: 'playing', attempts: 1, startedAt: now, updatedAt: now,
                });
                console.log(`[ranking] ${name} entrou no jogo`);
            } else {
                existing.name = name;
                existing.status = 'playing';
                existing.updatedAt = now;
                if (payload.newGame) {
                    // Nova partida: o ranking guarda sempre o MELHOR resultado da pessoa
                    existing.current = 0;
                    existing.startedAt = now;
                    existing.attempts += 1;
                }
            }
            scheduleSave();
            broadcastRanking();
        });

        socket.on('player:score', (score) => {
            const p = players.get(socketToPlayer.get(socket.id));
            if (!p) return;
            p.current = cleanScore(score);
            if (p.current > p.score) {
                p.score = p.current;
                p.duration = null; // melhor resultado ainda em andamento
            }
            p.updatedAt = Date.now();
            scheduleSave();
            broadcastRanking();
        });

        socket.on('player:finish', (score) => {
            const p = players.get(socketToPlayer.get(socket.id));
            if (!p) return;
            const final = score === undefined ? p.current : cleanScore(score);
            const duration = Date.now() - p.startedAt;
            if (final > p.score || (final === p.score && (p.duration === null || duration < p.duration))) {
                p.score = final;
                p.duration = duration;
            }
            p.current = final;
            p.status = 'finished';
            p.updatedAt = Date.now();
            console.log(`[ranking] ${p.name} terminou com ${final} pts`);
            scheduleSave();
            broadcastRanking();
        });

        // Zerar ranking (tela do apresentador) — exige o PIN
        socket.on('admin:reset', (pin, callback) => {
            const ok = String(pin) === ADMIN_PIN;
            if (ok) {
                players.clear();
                scheduleSave();
                io.emit('ranking:update', getRanking());
                console.log('[ranking] Ranking zerado pelo apresentador');
            }
            if (typeof callback === 'function') callback({ ok });
        });

        socket.on('disconnect', () => {
            const playerId = socketToPlayer.get(socket.id);
            socketToPlayer.delete(socket.id);
            if (!playerId) return;
            const stillConnected = [...socketToPlayer.values()].includes(playerId);
            const p = players.get(playerId);
            if (p && !stillConnected && p.status === 'playing') setStatus(playerId, 'idle');
        });
    });

    httpServer.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error('');
            console.error(`  A porta ${port} já está em uso: o EcoPlay (ou outro programa) já está rodando.`);
            console.error('  Feche a outra janela do terminal onde o jogo está aberto, ou use outra porta:');
            console.error('    PowerShell:  $env:PORT=3001; npm start');
            console.error('');
            process.exit(1);
        }
        throw err;
    });

    httpServer.listen(port, () => {
        const urls = getLanUrls();
        console.log('');
        console.log(`  EcoPlay rodando (${isProd ? 'produção' : 'desenvolvimento'})`);
        console.log(`  Neste computador:  http://localhost:${port}`);
        urls.forEach((u) => console.log(`  Pelo celular:      ${u}`));
        console.log(`  Ranking (telão):   http://localhost:${port}/ranking`);
        console.log(`  PIN para zerar o ranking: ${ADMIN_PIN}`);
        console.log('');
    });
});
