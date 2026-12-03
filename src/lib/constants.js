export const TOTAL_PHASES = 3;

export const RECYCLING_ITEMS_PER_GAME = 12;
export const QUIZ_QUESTIONS_PER_GAME = 10;

export const RECYCLING_TIMER_SECONDS = 45;
export const ENERGY_TIMER_SECONDS = 40;
export const QUIZ_QUESTION_SECONDS = 20;

export const PHASE_CONFIG = {
    1: {
        title: 'Separação de Resíduos',
        extraLabel: 'Tempo',
        extraValue: `${RECYCLING_TIMER_SECONDS}s`,
    },
    2: {
        title: 'Labirinto de Energia',
        extraLabel: 'Tempo',
        extraValue: `${ENERGY_TIMER_SECONDS}s`,
    },
    3: {
        title: 'Desafio do Dia a Dia',
        extraLabel: 'Questão',
        extraValue: `1/${QUIZ_QUESTIONS_PER_GAME}`,
    },
};

export const POINTS = {
    RECYCLING_CORRECT: 10,
    ENERGY_CORRECT: 50,
    QUIZ_CORRECT: 20,
    // Bônus por segundo restante ao concluir uma fase cronometrada
    TIME_BONUS_PER_SECOND: 2,
    // Bônus máximo por responder rápido no quiz (proporcional ao tempo restante)
    QUIZ_SPEED_BONUS_MAX: 10,
};
