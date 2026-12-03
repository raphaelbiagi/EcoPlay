'use client';

import { useState } from 'react';
import Link from 'next/link';
import { homeActions, shuffle } from '@/lib/gameData';
import Podium from '@/components/ui/Podium';
import RankingPanel from '@/components/ui/RankingPanel';
import styles from './EndScreen.module.css';

export default function EndScreen({ score, ranking, playerId, onPlayAgain, onHome }) {
    const [actions] = useState(() => shuffle(homeActions).slice(0, 3));
    const me = ranking.find((p) => p.id === playerId);
    const total = ranking.length;
    const stillPlaying = ranking.filter((p) => p.status === 'playing').length;
    const bestIsHigher = me && me.score > score;

    return (
        <main className={styles.container}>
            <section className={styles.card}>
                <div className={styles.iconWrapper}>
                    <span className="material-symbols-outlined">emoji_events</span>
                </div>
                <h1 className={styles.title}>Missão cumprida!</h1>
                <p className={styles.scoreLabel}>Sua pontuação</p>
                <p className={styles.scoreValue}>{score}</p>

                {me ? (
                    <p className={styles.position}>
                        Você está em <strong>{me.position}º lugar</strong> de {total}{' '}
                        {total === 1 ? 'participante' : 'participantes'}
                        {bestIsHigher && <span className={styles.best}> (com seu melhor resultado: {me.score} pts)</span>}
                    </p>
                ) : (
                    <p className={styles.position}>Calculando sua posição no ranking...</p>
                )}
                {stillPlaying > 0 && (
                    <p className={styles.live}>
                        <span className={styles.liveDot} />
                        {stillPlaying} {stillPlaying === 1 ? 'pessoa ainda está jogando' : 'pessoas ainda estão jogando'}. O ranking se atualiza sozinho.
                    </p>
                )}
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Pódio</h2>
                <Podium ranking={ranking} currentPlayerId={playerId} />
                <RankingPanel ranking={ranking} currentPlayerId={playerId} title="Classificação geral" />
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Comece hoje, em casa</h2>
                <ul className={styles.actions}>
                    {actions.map((a) => (
                        <li key={a.title} className={styles.action}>
                            <span className="material-symbols-outlined">{a.icon}</span>
                            <div>
                                <p className={styles.actionTitle}>{a.title}</p>
                                <p className={styles.actionText}>{a.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <div className={styles.buttons}>
                <button className={styles.primaryButton} onClick={onPlayAgain}>
                    <span className="material-symbols-outlined">refresh</span>
                    Jogar novamente
                </button>
                <Link className={styles.secondaryButton} href="/ranking">
                    <span className="material-symbols-outlined">leaderboard</span>
                    Ranking em tela cheia
                </Link>
                <button className={styles.linkButton} onClick={onHome}>
                    Voltar ao início
                </button>
            </div>
        </main>
    );
}
