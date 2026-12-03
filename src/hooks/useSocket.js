'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';
import { getPlayerId } from '@/lib/player';

export function useSocket() {
    const [ranking, setRanking] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [serverInfo, setServerInfo] = useState(null);
    const socketRef = useRef(null);
    const joinRef = useRef(null); // { name } da partida atual, para reconectar
    const scoreRef = useRef(0);
    const finishedRef = useRef(null); // pontuação final, se já terminou

    useEffect(() => {
        const socket = io({ transports: ['websocket', 'polling'] });
        socketRef.current = socket;

        socket.on('connect', () => {
            setIsConnected(true);
            socket.emit('ranking:get');
            // Celular bloqueou a tela / Wi-Fi oscilou: volta para a mesma partida
            if (joinRef.current) {
                socket.emit('player:join', { playerId: getPlayerId(), name: joinRef.current.name, newGame: false });
                if (scoreRef.current > 0) socket.emit('player:score', scoreRef.current);
                if (finishedRef.current !== null) socket.emit('player:finish', finishedRef.current);
            }
        });
        socket.on('disconnect', () => setIsConnected(false));
        socket.on('ranking:update', (data) => Array.isArray(data) && setRanking(data));
        socket.on('server:info', (info) => setServerInfo(info));

        return () => socket.disconnect();
    }, []);

    const joinGame = useCallback((name) => {
        joinRef.current = { name };
        scoreRef.current = 0;
        finishedRef.current = null;
        socketRef.current?.emit('player:join', { playerId: getPlayerId(), name, newGame: true });
    }, []);

    const sendScore = useCallback((score) => {
        scoreRef.current = score;
        socketRef.current?.emit('player:score', score);
    }, []);

    const finishGame = useCallback((score) => {
        finishedRef.current = score;
        socketRef.current?.emit('player:finish', score);
    }, []);

    const resetRanking = useCallback(
        (pin) =>
            new Promise((resolve) => {
                const socket = socketRef.current;
                if (!socket?.connected) return resolve({ ok: false, offline: true });
                socket.timeout(5000).emit('admin:reset', pin, (err, res) => {
                    resolve(err ? { ok: false, offline: true } : res);
                });
            }),
        []
    );

    return { ranking, isConnected, serverInfo, joinGame, sendScore, finishGame, resetRanking };
}
