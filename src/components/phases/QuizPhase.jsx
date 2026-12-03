'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { buildQuiz } from '@/lib/gameData';
import { POINTS, QUIZ_QUESTIONS_PER_GAME, QUIZ_QUESTION_SECONDS } from '@/lib/constants';
import styles from './QuizPhase.module.css';

const AUTO_NEXT_SECONDS = 12; // tempo para ler a explicação antes de avançar sozinho

export default function QuizPhase({ onScore, onFeedback, onComplete, onUpdateExtra }) {
    const [questions] = useState(() => buildQuiz(QUIZ_QUESTIONS_PER_GAME));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [result, setResult] = useState(null); // null | { correct, points }
    const [timeLeft, setTimeLeft] = useState(QUIZ_QUESTION_SECONDS);
    const timerRef = useRef(null);
    const autoNextRef = useRef(null);
    const answeredRef = useRef(false);
    const timeLeftRef = useRef(QUIZ_QUESTION_SECONDS);
    const doneRef = useRef(false);
    const feedbackRef = useRef(null);

    const currentQ = questions[currentIndex];
    const isLast = currentIndex + 1 >= questions.length;

    useEffect(() => {
        onUpdateExtra?.(`${currentIndex + 1}/${questions.length}`);
    }, [currentIndex, questions.length, onUpdateExtra]);

    const goToNext = useCallback(() => {
        clearTimeout(autoNextRef.current);
        if (doneRef.current) return;
        if (currentIndex + 1 >= questions.length) {
            doneRef.current = true;
            onComplete();
            return;
        }
        answeredRef.current = false;
        setResult(null);
        setSelectedIndex(null);
        setAnswered(false);
        setCurrentIndex((i) => i + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentIndex, questions.length, onComplete]);

    const registerAnswer = useCallback((index) => {
        if (answeredRef.current) return;
        answeredRef.current = true;
        clearInterval(timerRef.current);

        const correct = index !== null && index === currentQ.correct;
        let points = 0;
        if (correct) {
            const bonus = Math.round((timeLeftRef.current / QUIZ_QUESTION_SECONDS) * POINTS.QUIZ_SPEED_BONUS_MAX);
            points = POINTS.QUIZ_CORRECT + bonus;
            onScore(points);
        } else if (index === null) {
            onFeedback('Tempo esgotado!', 'error');
        }

        setAnswered(true);
        setSelectedIndex(index);
        setResult({ correct, points });
        autoNextRef.current = setTimeout(() => goToNext(), AUTO_NEXT_SECONDS * 1000);
        // No celular, rola até a explicação
        setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }, [currentQ, onScore, onFeedback, goToNext]);

    // Cronômetro por pergunta
    useEffect(() => {
        if (answered) return;
        timeLeftRef.current = QUIZ_QUESTION_SECONDS;
        setTimeLeft(QUIZ_QUESTION_SECONDS);
        timerRef.current = setInterval(() => {
            timeLeftRef.current -= 1;
            setTimeLeft(timeLeftRef.current);
            if (timeLeftRef.current <= 0) registerAnswer(null);
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [currentIndex, answered, registerAnswer]);

    useEffect(() => () => clearTimeout(autoNextRef.current), []);

    if (!currentQ) return null;

    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${(currentIndex / questions.length) * 100}%` }}
                    />
                </div>

                <div className={styles.quizCard} key={currentIndex}>
                    <div className={styles.questionBody}>
                        <div className={styles.questionMeta}>
                            <span className={styles.questionBadge}>{currentQ.topic}</span>
                            <span className={`${styles.timerBadge} ${timeLeft <= 5 && !answered ? styles.danger : ''}`}>
                                <span className="material-symbols-outlined">timer</span>
                                {answered ? '—' : `${timeLeft}s`}
                            </span>
                        </div>

                        <h2 className={styles.questionText}>{currentQ.q}</h2>

                        <div className={styles.questionTimer}>
                            {!answered && (
                                <div
                                    className={`${styles.questionTimerFill} ${timeLeft <= 5 ? styles.timerDanger : ''}`}
                                    style={{ width: `${(timeLeft / QUIZ_QUESTION_SECONDS) * 100}%` }}
                                />
                            )}
                        </div>

                        <div className={styles.optionsGrid}>
                            {currentQ.options.map((opt, index) => {
                                let cardClass = styles.optionCard;
                                let iconText = '';
                                if (answered) {
                                    if (index === currentQ.correct) {
                                        cardClass += ` ${styles.correct}`;
                                        iconText = 'check_circle';
                                    } else if (index === selectedIndex) {
                                        cardClass += ` ${styles.wrong}`;
                                        iconText = 'cancel';
                                    } else {
                                        cardClass += ` ${styles.dimmed}`;
                                    }
                                }
                                return (
                                    <button
                                        type="button"
                                        key={index}
                                        className={cardClass}
                                        onClick={() => registerAnswer(index)}
                                        disabled={answered}
                                    >
                                        <span className={styles.optionLetter}>{String.fromCharCode(65 + index)}</span>
                                        <span className={styles.optionText}>{opt}</span>
                                        {iconText && (
                                            <span className={`material-symbols-outlined ${styles.statusIcon}`}>{iconText}</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {answered && result && (
                            <div
                                ref={feedbackRef}
                                className={`${styles.feedbackBox} ${result.correct ? styles.correctFeedback : styles.wrongFeedback}`}
                            >
                                <h4 className={styles.feedbackTitle}>
                                    <span className="material-symbols-outlined">
                                        {result.correct ? 'check_circle' : 'info'}
                                    </span>
                                    {result.correct
                                        ? `Correto! +${result.points} pontos`
                                        : selectedIndex === null
                                            ? 'Tempo esgotado'
                                            : 'Não foi dessa vez'}
                                </h4>
                                <p className={styles.feedbackText}>{currentQ.feedback}</p>
                                <button type="button" className={styles.nextButton} onClick={goToNext}>
                                    {isLast ? 'Ver resultado' : 'Próxima pergunta'}
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
