const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Persistent ranking store file
const RANKING_FILE = path.join(__dirname, 'ranking-data.json');

function loadRankingFromFile() {
    try {
        if (fs.existsSync(RANKING_FILE)) {
            const raw = fs.readFileSync(RANKING_FILE, 'utf-8');
            const data = JSON.parse(raw);
            if (Array.isArray(data) && data.length > 0) {
                return new Map(data.map((p, idx) => [
                    p.name.toLowerCase().trim(),
                    {
                        id: p.id || `p-${idx}`,
                        name: p.name,
                        score: Number(p.score) || 0,
                        status: p.status || 'finished',
                        joinedAt: p.joinedAt || Date.now(),
                    }
                ]));
            }
        }
    } catch (err) {
        console.error('[WS] Error loading ranking file:', err);
    }
    const defaults = [
        { id: 'hero-1', name: 'EcoHero', score: 320, status: 'finished', joinedAt: Date.now() - 3600000 },
        { id: 'hero-2', name: 'PlanetaVerde', score: 250, status: 'finished', joinedAt: Date.now() - 7200000 },
        { id: 'hero-3', name: 'GuardiãoDaTerra', score: 180, status: 'finished', joinedAt: Date.now() - 10800000 },
    ];
    return new Map(defaults.map(p => [p.name.toLowerCase().trim(), p]));
}

const leaderboard = loadRankingFromFile();
const socketToPlayer = new Map(); // socket.id -> playerNameKey

function saveRankingToFile() {
    try {
        const arr = Array.from(leaderboard.values());
        fs.writeFileSync(RANKING_FILE, JSON.stringify(arr, null, 2), 'utf-8');
    } catch (err) {
        console.error('[WS] Error saving ranking file:', err);
    }
}

// Initial save
saveRankingToFile();

function getRanking() {
    return Array.from(leaderboard.values())
        .sort((a, b) => b.score - a.score || a.joinedAt - b.joinedAt)
        .map((p, i) => ({ ...p, position: i + 1 }));
}

app.prepare().then(() => {
    const httpServer = createServer((req, res) => {
        const parsedUrl = parse(req.url, true);
        handle(req, res, parsedUrl);
    });

    const io = new Server(httpServer, {
        cors: { origin: '*' },
    });

    io.on('connection', (socket) => {
        console.log(`[WS] Client connected: ${socket.id}`);

        // Send current ranking immediately to any newly connected client
        socket.emit('ranking:update', getRanking());

        // Allow clients to request ranking on-demand
        socket.on('ranking:get', () => {
            socket.emit('ranking:update', getRanking());
        });

        // Player joins with name
        socket.on('player:join', (name) => {
            const trimmedName = (name || 'Jogador').trim();
            const key = trimmedName.toLowerCase();
            socketToPlayer.set(socket.id, key);

            const existing = leaderboard.get(key);
            if (existing) {
                existing.id = socket.id;
                existing.name = trimmedName;
                existing.status = 'playing';
                existing.score = 0;
                existing.joinedAt = Date.now();
                leaderboard.set(key, existing);
            } else {
                leaderboard.set(key, {
                    id: socket.id,
                    name: trimmedName,
                    score: 0,
                    status: 'playing',
                    joinedAt: Date.now(),
                });
            }
            saveRankingToFile();
            console.log(`[WS] ${trimmedName} joined the game`);
            io.emit('ranking:update', getRanking());
        });

        // Player updates score
        socket.on('player:score', (score) => {
            const key = socketToPlayer.get(socket.id);
            if (key && leaderboard.has(key)) {
                const player = leaderboard.get(key);
                player.score = Number(score) || 0;
                saveRankingToFile();
                io.emit('ranking:update', getRanking());
            } else {
                const autoKey = `jogador_${socket.id.slice(0, 4)}`;
                const entry = {
                    id: socket.id,
                    name: 'Jogador',
                    score: Number(score) || 0,
                    status: 'playing',
                    joinedAt: Date.now(),
                };
                socketToPlayer.set(socket.id, autoKey);
                leaderboard.set(autoKey, entry);
                saveRankingToFile();
                io.emit('ranking:update', getRanking());
            }
        });

        // Player finishes the game
        socket.on('player:finish', () => {
            const key = socketToPlayer.get(socket.id);
            if (key && leaderboard.has(key)) {
                const player = leaderboard.get(key);
                player.status = 'finished';
                saveRankingToFile();
                io.emit('ranking:update', getRanking());
            }
        });

        // Player disconnects - PRESERVE SCORE in ranking!
        socket.on('disconnect', () => {
            const key = socketToPlayer.get(socket.id);
            if (key && leaderboard.has(key)) {
                const player = leaderboard.get(key);
                console.log(`[WS] ${player.name} disconnected`);
                if (player.status === 'playing') {
                    player.status = 'finished';
                }
                saveRankingToFile();
                io.emit('ranking:update', getRanking());
            }
            socketToPlayer.delete(socket.id);
        });
    });

    httpServer.listen(port, () => {
        console.log(`> EcoPlay running on http://${hostname}:${port}`);
    });
});
