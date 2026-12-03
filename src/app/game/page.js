'use client';

import { useCallback, useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGameState } from '@/hooks/useGameState';
import { useSocket } from '@/hooks/useSocket';
import { PHASE_CONFIG } from '@/lib/constants';
import { getPlayerId } from '@/lib/player';
import Header from '@/components/ui/Header';
import ProgressTracker from '@/components/ui/ProgressTracker';
import ScoreCard from '@/components/ui/ScoreCard';
import FeedbackToast from '@/components/ui/FeedbackToast';
import PhaseTransition from '@/components/ui/PhaseTransition';
import FloatingRanking from '@/components/ui/FloatingRanking';
import RecyclingPhase from '@/components/phases/RecyclingPhase';
import EnergyPhase from '@/components/phases/EnergyPhase';
import QuizPhase from '@/components/phases/QuizPhase';
import EndScreen from '@/components/game/EndScreen';
import styles from './page.module.css';

function GameContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const playerName = searchParams.get('name') || 'Jogador';

    const {
        score,
        currentPhase,
        feedbacks,
        gameState,
        progress,
        updateScore,
        showFeedback,
        nextPhase,
        resetGame,
        startGame,
        endGame,
    } = useGameState();

    const { ranking, isConnected, joinGame, sendScore, finishGame } = useSocket();

    const [playerId, setPlayerId] = useState('');
    const [scoreFeedback, setScoreFeedback] = useState('');
    const [extraValue, setExtraValue] = useState(PHASE_CONFIG[1].extraValue);
    // A fase só começa (e o cronômetro só corre) depois que a pessoa toca em "Começar"
    const [showIntro, setShowIntro] = useState(true);
    const scoreRef = useRef(0);
    const scoreTimerRef = useRef(null);

    // Entra no jogo ao abrir a página
    useEffect(() => {
        setPlayerId(getPlayerId());
        startGame();
        joinGame(playerName);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // Envia a pontuação ao servidor a cada mudança
    useEffect(() => {
        scoreRef.current = score;
        if (score > 0) sendScore(score);
    }, [score, sendScore]);

    const handleScore = useCallback((points) => {
        updateScore(points);
        setScoreFeedback(`+${points}`);
        clearTimeout(scoreTimerRef.current);
        scoreTimerRef.current = setTimeout(() => setScoreFeedback(''), 1500);
    }, [updateScore]);

    const handleComplete = useCallback(() => {
        if (currentPhase >= 3) {
            endGame();
            // Pequeno atraso para o último ponto ser somado antes de fechar
            setTimeout(() => finishGame(scoreRef.current), 50);
            return;
        }
        const nextP = currentPhase + 1;
        setExtraValue(PHASE_CONFIG[nextP]?.extraValue || '');
        setShowIntro(true);
        nextPhase();
    }, [currentPhase, nextPhase, endGame, finishGame]);

    const handleUpdateExtra = useCallback((value) => setExtraValue(value), []);

    const handlePlayAgain = useCallback(() => {
        resetGame();
        setExtraValue(PHASE_CONFIG[1].extraValue);
        setShowIntro(true);
        startGame();
        joinGame(playerName);
        window.scrollTo(0, 0);
    }, [resetGame, startGame, joinGame, playerName]);

    const handleHome = useCallback(() => {
        resetGame();
        router.push('/');
    }, [resetGame, router]);

    if (gameState === 'ended') {
        return (
            <>
                <Header variant="game" playerName={playerName} isConnected={isConnected} />
                <EndScreen
                    score={score}
                    ranking={ranking}
                    playerId={playerId}
                    onPlayAgain={handlePlayAgain}
                    onHome={handleHome}
                />
            </>
        );
    }

    const config = PHASE_CONFIG[currentPhase] || PHASE_CONFIG[1];
    const phaseProps = {
        onScore: handleScore,
        onFeedback: showFeedback,
        onComplete: handleComplete,
        onUpdateExtra: handleUpdateExtra,
    };

    return (
        <>
            {showIntro && <PhaseTransition phase={currentPhase} onStart={() => setShowIntro(false)} />}

            <FeedbackToast feedbacks={feedbacks} />
            <Header variant="game" playerName={playerName} isConnected={isConnected}>
                <FloatingRanking ranking={ranking} playerId={playerId} />
            </Header>

            <main className={styles.main}>
                <div className={styles.statusGrid}>
                    <ProgressTracker phaseNumber={currentPhase} title={config.title} progress={progress} />
                    <div className={styles.cardsRow}>
                        <ScoreCard label="Pontos" value={score} feedback={scoreFeedback} />
                        <ScoreCard label={config.extraLabel} value={extraValue} />
                    </div>
                </div>

                <div className={styles.phaseArea}>
                    {!showIntro && currentPhase === 1 && <RecyclingPhase {...phaseProps} />}
                    {!showIntro && currentPhase === 2 && <EnergyPhase {...phaseProps} />}
                    {!showIntro && currentPhase === 3 && <QuizPhase {...phaseProps} />}
                </div>
            </main>
        </>
    );
}

export default function GamePage() {
    return (
        <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Carregando...</div>}>
            <GameContent />
        </Suspense>
    );
}
