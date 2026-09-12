'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';

export function useSocket() {
    const [ranking, setRanking] = useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const socketRef = useRef(null);
    const pendingPlayerRef = useRef(null);
    const currentScoreRef = useRef(0);

    useEffect(() => {
        const socket = io({
            transports: ['websocket', 'polling'],
        });

        socketRef.current = socket;

        socket.on('connect', () => {
            setIsConnected(true);
            // Request ranking immediately upon connection
            socket.emit('ranking:get');

            // If player join was called before or during connection/reconnection
            if (pendingPlayerRef.current) {
                socket.emit('player:join', pendingPlayerRef.current);
                if (currentScoreRef.current > 0) {
                    socket.emit('player:score', currentScoreRef.current);
                }
            }
        });

        socket.on('disconnect', () => {
            setIsConnected(false);
        });

        socket.on('ranking:update', (data) => {
            if (Array.isArray(data)) {
                setRanking(data);
            }
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    const joinGame = useCallback((name) => {
        pendingPlayerRef.current = name;
        if (socketRef.current) {
            socketRef.current.emit('player:join', name);
        }
    }, []);

    const sendScore = useCallback((score) => {
        currentScoreRef.current = score;
        if (socketRef.current) {
            socketRef.current.emit('player:score', score);
        }
    }, []);

    const finishGame = useCallback(() => {
        if (socketRef.current) {
            socketRef.current.emit('player:finish');
        }
    }, []);

    return {
        ranking,
        isConnected,
        joinGame,
        sendScore,
        finishGame,
    };
}
