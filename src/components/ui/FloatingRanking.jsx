'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './FloatingRanking.module.css';

const MEDALS = ['🥇', '🥈', '🥉'];

/**
 * Botão compacto de ranking (fica no cabeçalho, sem cobrir os controles do jogo).
 * Ao tocar, abre um painel com o top 5 e a posição da pessoa.
 */
export default function FloatingRanking({ ranking, playerId }) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);

    // Em telas bem largas começa aberto
    useEffect(() => {
        if (window.matchMedia('(min-width: 1280px)').matches) setOpen(true);
    }, []);

    // Fecha ao tocar fora (celular)
    useEffect(() => {
        if (!open) return;
        const close = (e) => {
            if (window.matchMedia('(min-width: 1280px)').matches) return;
            if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('pointerdown', close);
        return () => document.removeEventListener('pointerdown', close);
    }, [open]);

    const me = ranking.find((p) => p.id === playerId);
    const top = ranking.slice(0, 5);
    const meOutsideTop = me && me.position > top.length;

    return (
        <div className={styles.root} ref={rootRef}>
            <button
                className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-label="Ranking ao vivo"
            >
                <span className="material-symbols-outlined">leaderboard</span>
                {me ? (
                    <span className={styles.toggleLabel}>
                        <strong>{me.position}º</strong>/{ranking.length}
                    </span>
                ) : (
                    <span className={styles.toggleLabel}>Ranking</span>
                )}
            </button>

            {open && (
                <div className={styles.panel}>
                    <p className={styles.panelTitle}>Ranking ao vivo</p>
                    {ranking.length === 0 ? (
                        <p className={styles.empty}>Aguardando jogadores...</p>
                    ) : (
                        <ul className={styles.list}>
                            {top.map((p) => (
                                <Row key={p.id} player={p} isMe={p.id === playerId} />
                            ))}
                            {meOutsideTop && (
                                <>
                                    <li className={styles.gap}>⋯</li>
                                    <Row player={me} isMe />
                                </>
                            )}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
}

function Row({ player, isMe }) {
    return (
        <li className={`${styles.row} ${isMe ? styles.isMe : ''}`}>
            <span className={styles.pos}>{MEDALS[player.position - 1] || `${player.position}º`}</span>
            <span className={styles.name}>
                {player.name}
                {isMe ? ' (você)' : ''}
            </span>
            <span className={styles.score}>{player.score}</span>
        </li>
    );
}
