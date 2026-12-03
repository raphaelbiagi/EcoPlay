'use client';

import {
    RECYCLING_TIMER_SECONDS,
    ENERGY_TIMER_SECONDS,
    QUIZ_QUESTIONS_PER_GAME,
    QUIZ_QUESTION_SECONDS,
} from '@/lib/constants';
import styles from './PhaseTransition.module.css';

const PHASE_INFO = {
    1: {
        icon: 'recycling',
        title: 'Separação de Resíduos',
        description: 'Itens que todo mundo tem em casa. Para onde vai cada um?',
        steps: [
            'Toque no coletor certo para descartar o item da vez.',
            'Inclui orgânicos e eletrônicos (celular, cabos, pilhas).',
            `Você tem ${RECYCLING_TIMER_SECONDS}s. Terminar antes rende bônus.`,
        ],
    },
    2: {
        icon: 'bolt',
        title: 'Labirinto de Energia',
        description: 'Os maiores vilões da conta de luz estão ligados. Chegue até a tomada para desligá-los.',
        steps: [
            'Toque nas casas vizinhas, deslize o dedo ou use as setas.',
            'Leia a dica de economia de cada aparelho.',
            `Você tem ${ENERGY_TIMER_SECONDS}s para os 4 aparelhos.`,
        ],
    },
    3: {
        icon: 'public',
        title: 'Desafio do Dia a Dia',
        description: 'Perguntas rápidas sobre água, luz, lixo e clima. Coisas que dá para fazer em casa.',
        steps: [
            `${QUIZ_QUESTIONS_PER_GAME} perguntas, ${QUIZ_QUESTION_SECONDS}s para cada uma.`,
            'Acertou rápido? Ganha pontos extras.',
            'Cada resposta traz uma dica para usar no dia a dia.',
        ],
    },
};

export default function PhaseTransition({ phase, onStart }) {
    const info = PHASE_INFO[phase] || PHASE_INFO[1];

    return (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="phase-title">
            <div className={styles.content} key={phase}>
                <div className={styles.iconRing}>
                    <span className="material-symbols-outlined">{info.icon}</span>
                </div>
                <p className={styles.phaseLabel}>Fase {phase} de 3</p>
                <h2 id="phase-title" className={styles.phaseTitle}>{info.title}</h2>
                <p className={styles.phaseDescription}>{info.description}</p>
                <ul className={styles.steps}>
                    {info.steps.map((step) => (
                        <li key={step}>
                            <span className="material-symbols-outlined">check_circle</span>
                            {step}
                        </li>
                    ))}
                </ul>
                <button className={styles.startButton} onClick={onStart} autoFocus>
                    Começar
                    <span className="material-symbols-outlined">play_arrow</span>
                </button>
            </div>
        </div>
    );
}
