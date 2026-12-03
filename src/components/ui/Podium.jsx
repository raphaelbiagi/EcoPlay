import styles from './Podium.module.css';

// Ordem visual: 2º, 1º, 3º
const SLOTS = [
    { index: 1, medal: '🥈', className: 'second' },
    { index: 0, medal: '🥇', className: 'first' },
    { index: 2, medal: '🥉', className: 'third' },
];

export default function Podium({ ranking, currentPlayerId = '' }) {
    if (!ranking.length) return null;

    return (
        <div className={styles.podium}>
            {SLOTS.map(({ index, medal, className }) => {
                const player = ranking[index];
                return (
                    <div key={className} className={`${styles.slot} ${styles[className]}`}>
                        {player ? (
                            <>
                                <span className={styles.medal}>{medal}</span>
                                <span className={`${styles.name} ${player.id === currentPlayerId ? styles.me : ''}`}>
                                    {player.name}
                                </span>
                                <span className={styles.score}>{player.score} pts</span>
                            </>
                        ) : (
                            <span className={styles.emptySlot}>—</span>
                        )}
                        <div className={styles.block}>{index + 1}º</div>
                    </div>
                );
            })}
        </div>
    );
}
