'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/ui/Header';
import FeatureCard from '@/components/ui/FeatureCard';
import PlayerNameModal from '@/components/ui/PlayerNameModal';
import { features, worldFacts, homeActions } from '@/lib/gameData';
import { saveName } from '@/lib/player';
import styles from './page.module.css';

export default function HomePage() {
    const [showModal, setShowModal] = useState(false);
    const router = useRouter();

    const handleConfirmName = (name) => {
        setShowModal(false);
        const trimmed = name?.trim() || 'Jogador';
        saveName(trimmed);
        router.push(`/game?name=${encodeURIComponent(trimmed)}`);
    };

    return (
        <>
            {showModal && <PlayerNameModal onConfirm={handleConfirmName} onClose={() => setShowModal(false)} />}

            <div className={styles.bgDecorations} aria-hidden="true">
                <span className={`material-symbols-outlined ${styles.bgIcon}`}>park</span>
                <span className={`material-symbols-outlined ${styles.bgIcon}`}>solar_power</span>
                <span className={`material-symbols-outlined ${styles.bgIcon}`}>wind_power</span>
            </div>

            <Header variant="home" />

            <main className={`${styles.main} hero-pattern`}>
                <section className={styles.hero}>
                    <div className={styles.badge}>
                        <span className="material-symbols-outlined">verified</span>
                        <span>Educação em sustentabilidade</span>
                    </div>

                    <h1 className={styles.heroTitle}>
                        O planeta mudou.
                        <br />
                        <span className={styles.heroHighlight}>A mudança começa em casa.</span>
                    </h1>
                    <p className={styles.heroDescription}>
                        Em cerca de 5 minutos, descubra como pequenas decisões do dia a dia afetam a conta de luz, o
                        lixo da sua casa e o clima. Jogue pelo celular e dispute o ranking com os colegas.
                    </p>

                    <button className={styles.startButton} onClick={() => setShowModal(true)}>
                        <span>INICIAR JOGO</span>
                        <span className="material-symbols-outlined">play_circle</span>
                    </button>
                    <p className={styles.startHint}>3 fases · cerca de 5 minutos · ranking ao vivo</p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Como o mundo está hoje</h2>
                    <div className={styles.factsGrid}>
                        {worldFacts.map((f) => (
                            <article key={f.title} className={styles.factCard}>
                                <span className={`material-symbols-outlined ${styles.factIcon}`}>{f.icon}</span>
                                <p className={styles.factValue}>{f.value}</p>
                                <p className={styles.factTitle}>{f.title}</p>
                                <p className={styles.factText}>{f.description}</p>
                                <p className={styles.factSource}>Fonte: {f.source}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>As 3 fases do jogo</h2>
                    <div className={styles.featuresGrid}>
                        {features.map((feature) => (
                            <FeatureCard key={feature.title} {...feature} />
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>O que dá para fazer começando em casa</h2>
                    <ul className={styles.actionsGrid}>
                        {homeActions.map((a) => (
                            <li key={a.title} className={styles.actionCard}>
                                <span className="material-symbols-outlined">{a.icon}</span>
                                <div>
                                    <p className={styles.actionTitle}>{a.title}</p>
                                    <p className={styles.actionText}>{a.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <button className={`${styles.startButton} ${styles.bottomStart}`} onClick={() => setShowModal(true)}>
                    <span>INICIAR JOGO</span>
                    <span className="material-symbols-outlined">play_circle</span>
                </button>
            </main>
        </>
    );
}
