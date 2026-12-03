'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { devices as deviceData } from '@/lib/gameData';
import { POINTS, ENERGY_TIMER_SECONDS } from '@/lib/constants';
import { generateMaze, canMove } from '@/lib/mazeGenerator';
import styles from './EnergyPhase.module.css';

const MAZE_SIZE = 7;
const EXIT = { row: MAZE_SIZE - 1, col: MAZE_SIZE - 1 };
const DIRS = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1],
};
const KEY_TO_DIR = {
    ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', s: 'down', S: 'down',
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right',
};

export default function EnergyPhase({ onScore, onFeedback, onComplete, onUpdateExtra }) {
    const [currentDeviceIndex, setCurrentDeviceIndex] = useState(0);
    const [playerPos, setPlayerPos] = useState({ row: 0, col: 0 });
    const [timeLeft, setTimeLeft] = useState(ENERGY_TIMER_SECONDS);
    const [unpluggedCount, setUnpluggedCount] = useState(0);
    const [visited, setVisited] = useState(() => new Set(['0-0']));
    const [mazes] = useState(() => deviceData.map(() => generateMaze(MAZE_SIZE, MAZE_SIZE)));

    const timerRef = useRef(null);
    const completedRef = useRef(false);
    const transitioningRef = useRef(false);
    const posRef = useRef({ row: 0, col: 0 });
    const deviceIdxRef = useRef(0);
    const unpluggedRef = useRef(0);
    const timeLeftRef = useRef(ENERGY_TIMER_SECONDS);
    const touchStartRef = useRef(null);

    const currentDevice = deviceData[currentDeviceIndex];
    const currentMaze = mazes[currentDeviceIndex];

    useEffect(() => {
        timeLeftRef.current = timeLeft;
        onUpdateExtra?.(`${timeLeft}s`);
    }, [timeLeft, onUpdateExtra]);

    // Cronômetro
    useEffect(() => {
        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    if (!completedRef.current) {
                        completedRef.current = true;
                        setTimeout(() => {
                            onFeedback(`Tempo esgotado! ${unpluggedRef.current} aparelho(s) desligado(s).`, 'success');
                            onComplete();
                        }, 0);
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [onFeedback, onComplete]);

    const moveTo = useCallback((newR, newC) => {
        if (completedRef.current || transitioningRef.current) return;
        const { row, col } = posRef.current;
        const maze = mazes[deviceIdxRef.current];
        if (newR < 0 || newR >= MAZE_SIZE || newC < 0 || newC >= MAZE_SIZE) return;
        if (!canMove(maze, row, col, newR, newC)) return;

        posRef.current = { row: newR, col: newC };
        setPlayerPos({ row: newR, col: newC });
        setVisited((prev) => new Set(prev).add(`${newR}-${newC}`));

        if (newR === EXIT.row && newC === EXIT.col) {
            const device = deviceData[deviceIdxRef.current];
            onScore(POINTS.ENERGY_CORRECT);
            onFeedback(`${device.name} desligado! +${POINTS.ENERGY_CORRECT}`, 'success');
            unpluggedRef.current += 1;
            setUnpluggedCount(unpluggedRef.current);

            const nextIdx = deviceIdxRef.current + 1;
            if (nextIdx >= deviceData.length) {
                completedRef.current = true;
                clearInterval(timerRef.current);
                const bonus = timeLeftRef.current * POINTS.TIME_BONUS_PER_SECOND;
                setTimeout(() => {
                    if (bonus > 0) onScore(bonus);
                    onFeedback(`Tudo desligado! Bônus de tempo: +${bonus}`, 'success');
                }, 400);
                setTimeout(() => onComplete(), 2000);
            } else {
                transitioningRef.current = true;
                setTimeout(() => {
                    deviceIdxRef.current = nextIdx;
                    posRef.current = { row: 0, col: 0 };
                    setCurrentDeviceIndex(nextIdx);
                    setPlayerPos({ row: 0, col: 0 });
                    setVisited(new Set(['0-0']));
                    transitioningRef.current = false;
                }, 350);
            }
        }
    }, [mazes, onScore, onFeedback, onComplete]);

    const step = useCallback((dir) => {
        const [dr, dc] = DIRS[dir];
        moveTo(posRef.current.row + dr, posRef.current.col + dc);
    }, [moveTo]);

    // Teclado (computador)
    useEffect(() => {
        const handleKeyDown = (e) => {
            const dir = KEY_TO_DIR[e.key];
            if (!dir) return;
            e.preventDefault();
            step(dir);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [step]);

    // Deslizar o dedo sobre o labirinto (celular)
    const handleTouchStart = (e) => {
        const t = e.touches[0];
        touchStartRef.current = { x: t.clientX, y: t.clientY };
    };
    const handleTouchEnd = (e) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; // foi um toque, não um deslize
        if (Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? 'right' : 'left');
        else step(dy > 0 ? 'down' : 'up');
    };

    if (!currentDevice || !currentMaze) return null;

    return (
        <div className={styles.container}>
            <div className={styles.arena}>
                <div className={styles.topBar}>
                    <div className={styles.deviceIconBadge}>
                        <span className="material-symbols-outlined">{currentDevice.icon}</span>
                    </div>
                    <div className={styles.deviceText}>
                        <p className={styles.deviceTitle}>Desligue: {currentDevice.name}</p>
                        <p className={styles.deviceSubtitle}>{currentDevice.category}, chegue até a tomada 🔌</p>
                    </div>
                    <span className={styles.progressLabel}>
                        {unpluggedCount}/{deviceData.length}
                    </span>
                </div>

                <div className={styles.progressTrack}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${(unpluggedCount / deviceData.length) * 100}%` }}
                    />
                </div>

                <div className={styles.mazeWrapper} key={currentDeviceIndex}>
                    <div
                        className={styles.mazeGrid}
                        style={{ gridTemplateColumns: `repeat(${MAZE_SIZE}, 1fr)` }}
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >
                        {currentMaze.map((rowArr, r) =>
                            rowArr.map((cell, c) => {
                                const isPlayer = r === playerPos.row && c === playerPos.col;
                                const isExit = r === EXIT.row && c === EXIT.col;
                                const reachable = canMove(currentMaze, playerPos.row, playerPos.col, r, c);
                                const isVisited = visited.has(`${r}-${c}`);

                                let cellClass = styles.mazeCell;
                                if (cell.walls.top) cellClass += ` ${styles.wallTop}`;
                                if (cell.walls.right) cellClass += ` ${styles.wallRight}`;
                                if (cell.walls.bottom) cellClass += ` ${styles.wallBottom}`;
                                if (cell.walls.left) cellClass += ` ${styles.wallLeft}`;
                                if (isPlayer) cellClass += ` ${styles.player}`;
                                if (isExit) cellClass += ` ${styles.exit}`;
                                if (isVisited && !isPlayer && !isExit) cellClass += ` ${styles.visited}`;
                                if (reachable) cellClass += ` ${styles.reachable}`;

                                return (
                                    <div key={`${r}-${c}`} className={cellClass} onClick={() => moveTo(r, c)}>
                                        {isPlayer && <span className={styles.playerIcon}>⚡</span>}
                                        {isExit && !isPlayer && <span className={styles.exitIcon}>🔌</span>}
                                        {reachable && !isPlayer && !isExit && <div className={styles.reachableDot} />}
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                <div className={styles.dpad} aria-label="Controles de direção">
                    <button type="button" className={`${styles.dpadBtn} ${styles.up}`} onClick={() => step('up')} aria-label="Cima">
                        <span className="material-symbols-outlined">keyboard_arrow_up</span>
                    </button>
                    <button type="button" className={`${styles.dpadBtn} ${styles.left}`} onClick={() => step('left')} aria-label="Esquerda">
                        <span className="material-symbols-outlined">keyboard_arrow_left</span>
                    </button>
                    <button type="button" className={`${styles.dpadBtn} ${styles.right}`} onClick={() => step('right')} aria-label="Direita">
                        <span className="material-symbols-outlined">keyboard_arrow_right</span>
                    </button>
                    <button type="button" className={`${styles.dpadBtn} ${styles.down}`} onClick={() => step('down')} aria-label="Baixo">
                        <span className="material-symbols-outlined">keyboard_arrow_down</span>
                    </button>
                </div>

                <div className={styles.tipBox}>
                    <span className="material-symbols-outlined">savings</span>
                    <p>{currentDevice.tip}</p>
                </div>
            </div>
        </div>
    );
}
