'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { recyclingItems, binData, shuffle } from '@/lib/gameData';
import { POINTS, RECYCLING_TIMER_SECONDS, RECYCLING_ITEMS_PER_GAME } from '@/lib/constants';
import styles from './RecyclingPhase.module.css';

const binLabel = Object.fromEntries(binData.map((b) => [b.type, b.label]));

export default function RecyclingPhase({ onScore, onFeedback, onComplete, onUpdateExtra }) {
    const [pool] = useState(() => shuffle(recyclingItems).slice(0, RECYCLING_ITEMS_PER_GAME));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [dragOverBin, setDragOverBin] = useState(null);
    const [flashBin, setFlashBin] = useState(null); // { type, ok }
    const [timeLeft, setTimeLeft] = useState(RECYCLING_TIMER_SECONDS);
    const [recycledCount, setRecycledCount] = useState(0);
    const [lastTip, setLastTip] = useState(null);
    const timerRef = useRef(null);
    const completedRef = useRef(false);
    const timeLeftRef = useRef(RECYCLING_TIMER_SECONDS);
    const recycledRef = useRef(0);

    const currentItem = pool[currentIndex] || null;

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
                            onFeedback(`Tempo esgotado! ${recycledRef.current} itens separados.`, 'success');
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

    const handleDrop = useCallback((binType) => {
        if (completedRef.current || !currentItem) return;

        if (currentItem.type === binType) {
            onScore(POINTS.RECYCLING_CORRECT);
            onFeedback(`Correto! +${POINTS.RECYCLING_CORRECT}`, 'success');
            setFlashBin({ type: binType, ok: true });
            setLastTip({ ok: true, item: currentItem });
            recycledRef.current += 1;
            setRecycledCount(recycledRef.current);

            const nextIdx = currentIndex + 1;
            setCurrentIndex(nextIdx);
            if (nextIdx >= pool.length) {
                completedRef.current = true;
                clearInterval(timerRef.current);
                const bonus = timeLeftRef.current * POINTS.TIME_BONUS_PER_SECOND;
                if (bonus > 0) onScore(bonus);
                onFeedback(`Tudo separado! Bônus de tempo: +${bonus}`, 'success');
                setTimeout(() => onComplete(), 1800);
            }
        } else {
            setFlashBin({ type: binType, ok: false });
            onFeedback(`${currentItem.name} não vai em ${binLabel[binType]}. Tente de novo.`, 'error');
        }
        setTimeout(() => setFlashBin(null), 450);
    }, [currentItem, currentIndex, pool, onScore, onFeedback, onComplete]);

    // Arrastar (computador) — no celular basta tocar no coletor
    const handleDragStart = (e) => e.dataTransfer.setData('text/plain', currentItem?.id || '');
    const handleBinDrop = (e, binType) => {
        e.preventDefault();
        setDragOverBin(null);
        handleDrop(binType);
    };

    return (
        <div className={styles.container}>
            <div className={styles.arena}>
                <div className={styles.timerBar}>
                    <div className={styles.timerTrack}>
                        <div
                            className={`${styles.timerFill} ${timeLeft <= 10 ? styles.timerDanger : ''}`}
                            style={{ width: `${(timeLeft / RECYCLING_TIMER_SECONDS) * 100}%` }}
                        />
                    </div>
                    <span className={styles.itemCount}>
                        {recycledCount}/{pool.length}
                    </span>
                </div>

                <div className={styles.itemsZone}>
                    {!currentItem && (
                        <div className={styles.doneBadge}>
                            <span className="material-symbols-outlined">task_alt</span>
                            Tudo separado!
                        </div>
                    )}
                    {currentItem && (
                        <div
                            key={currentItem.id}
                            className={styles.draggableItem}
                            draggable
                            onDragStart={handleDragStart}
                        >
                            <div className={styles.itemCard}>
                                <span className={styles.itemEmoji} aria-hidden="true">{currentItem.icon}</span>
                            </div>
                            <div className={styles.itemLabel}>{currentItem.name}</div>
                        </div>
                    )}
                    <p className={styles.hint}>Toque no coletor correto</p>
                </div>

                <div className={styles.binsGrid}>
                    {binData.map((bin) => {
                        let cls = styles.binInner;
                        if (dragOverBin === bin.type) cls += ` ${styles.dragOver}`;
                        if (flashBin?.type === bin.type) cls += ` ${flashBin.ok ? styles.flashOk : styles.flashWrong}`;
                        return (
                            <button
                                key={bin.type}
                                type="button"
                                className={styles.bin}
                                onClick={() => handleDrop(bin.type)}
                                onDragOver={(e) => e.preventDefault()}
                                onDragEnter={() => setDragOverBin(bin.type)}
                                onDragLeave={() => setDragOverBin(null)}
                                onDrop={(e) => handleBinDrop(e, bin.type)}
                                aria-label={`Coletor ${bin.label}`}
                            >
                                <span className={cls} style={{ backgroundColor: bin.color }}>
                                    <span className={`material-symbols-outlined ${styles.binIcon}`}>{bin.icon}</span>
                                    <span className={styles.binLabel}>{bin.label}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className={styles.tipBox} aria-live="polite">
                    <span className="material-symbols-outlined">lightbulb</span>
                    {lastTip ? (
                        <p>
                            <strong>{lastTip.item.name}: </strong>
                            {lastTip.item.tip}
                        </p>
                    ) : (
                        <p>Acerte o coletor para ver uma dica prática sobre o item.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
