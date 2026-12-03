'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/ui/Header';
import Podium from '@/components/ui/Podium';
import RankingPanel from '@/components/ui/RankingPanel';
import { useSocket } from '@/hooks/useSocket';
import { getPlayerId, formatDuration } from '@/lib/player';
import styles from './page.module.css';

function exportCsv(ranking) {
    const header = ['Posicao', 'Nome', 'Pontos', 'Tempo da melhor partida', 'Partidas', 'Status'];
    const rows = ranking.map((p) => [
        p.position,
        p.name,
        p.score,
        formatDuration(p.duration),
        p.attempts,
        p.status === 'finished' ? 'Finalizou' : p.status === 'playing' ? 'Jogando' : 'Pausado',
    ]);
    const csv = [header, ...rows]
        .map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ranking-ecoplay-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

export default function RankingPage() {
    const { ranking, isConnected, serverInfo, resetRanking } = useSocket();
    const [playerId, setPlayerId] = useState('');
    const [origin, setOrigin] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        setPlayerId(getPlayerId());
        setOrigin(window.location.origin);
    }, []);

    // Endereço que os celulares devem digitar (IP da rede local, não "localhost")
    const isLocalhost = /localhost|127\.0\.0\.1/.test(origin);
    const joinUrls = isLocalhost ? serverInfo?.urls || [] : origin ? [origin] : [];

    const playing = ranking.filter((p) => p.status === 'playing').length;
    const finished = ranking.filter((p) => p.status === 'finished').length;

    const handleReset = async () => {
        const pin = window.prompt('Digite o PIN do apresentador para zerar o ranking (aparece no terminal do servidor):');
        if (pin === null) return;
        const res = await resetRanking(pin.trim());
        if (res?.ok) setMessage('Ranking zerado. Pronto para uma nova rodada!');
        else if (res?.offline) setMessage('Sem conexão com o servidor. Tente de novo.');
        else setMessage('PIN incorreto.');
        setTimeout(() => setMessage(''), 4000);
    };

    return (
        <div className={styles.container}>
            <Header variant="home" />
            <main className={styles.main}>
                <div className={styles.titleRow}>
                    <div>
                        <h1 className={styles.title}>
                            <span className="material-symbols-outlined">leaderboard</span>
                            Ranking EcoPlay
                        </h1>
                        <p className={styles.subtitle}>
                            {isConnected ? 'Atualiza sozinho conforme as pessoas jogam.' : 'Conectando ao servidor...'}
                        </p>
                    </div>
                    <div className={styles.stats}>
                        <div className={styles.stat}>
                            <strong>{ranking.length}</strong>
                            <span>participantes</span>
                        </div>
                        <div className={styles.stat}>
                            <strong>{playing}</strong>
                            <span>jogando</span>
                        </div>
                        <div className={styles.stat}>
                            <strong>{finished}</strong>
                            <span>finalizaram</span>
                        </div>
                    </div>
                </div>

                {joinUrls.length > 0 && (
                    <div className={styles.joinBox}>
                        <span className="material-symbols-outlined">smartphone</span>
                        <div>
                            <p className={styles.joinLabel}>Para jogar, abra no navegador do celular (mesma rede Wi-Fi):</p>
                            {joinUrls.map((u) => (
                                <p key={u} className={styles.joinUrl}>{u.replace(/^https?:\/\//, '')}</p>
                            ))}
                        </div>
                    </div>
                )}

                <div className={styles.grid}>
                    <section className={styles.podiumCard}>
                        <h2 className={styles.sectionTitle}>Pódio</h2>
                        {ranking.length > 0 ? (
                            <Podium ranking={ranking} currentPlayerId={playerId} />
                        ) : (
                            <p className={styles.empty}>O pódio aparece assim que a primeira pessoa pontuar.</p>
                        )}
                    </section>
                    <RankingPanel ranking={ranking} currentPlayerId={playerId} large title="Classificação geral" />
                </div>

                <div className={styles.adminRow}>
                    <button className={styles.adminButton} onClick={() => exportCsv(ranking)} disabled={!ranking.length}>
                        <span className="material-symbols-outlined">download</span>
                        Exportar CSV
                    </button>
                    <button className={`${styles.adminButton} ${styles.danger}`} onClick={handleReset}>
                        <span className="material-symbols-outlined">restart_alt</span>
                        Zerar ranking
                    </button>
                    {message && <p className={styles.message}>{message}</p>}
                </div>
                <p className={styles.note}>
                    Critério: maior pontuação. Em caso de empate, vence quem terminou a partida em menos tempo. Quem joga
                    mais de uma vez fica com o melhor resultado.
                </p>
            </main>
        </div>
    );
}
