import { formatDuration } from '@/lib/player';
import styles from './RankingPanel.module.css';

const STATUS = {
    playing: { label: 'Jogando agora', className: 'playing' },
    finished: { label: 'Finalizou', className: 'finished' },
    idle: { label: 'Pausado', className: 'idle' },
};

export default function RankingPanel({ ranking, currentPlayerId = '', large = false, title = 'Ranking ao vivo' }) {
    return (
        <div className={`${styles.panel} ${large ? styles.large : ''}`}>
            <div className={styles.header}>
                <div className={styles.headerTitle}>
                    <span className="material-symbols-outlined">leaderboard</span>
                    {title}
                </div>
                <div className={styles.liveIndicator}>
                    <span className={styles.liveDot} />
                    {ranking.length} {ranking.length === 1 ? 'participante' : 'participantes'}
                </div>
            </div>

            {ranking.length === 0 ? (
                <div className={styles.emptyState}>
                    <span className="material-symbols-outlined">group</span>
                    Aguardando participantes...
                </div>
            ) : (
                <ol className={styles.list}>
                    {ranking.map((player) => {
                        const isMe = player.id === currentPlayerId;
                        const status = STATUS[player.status] || STATUS.idle;
                        const duration = player.status === 'finished' || player.duration ? formatDuration(player.duration) : '';
                        let posClass = styles.position;
                        if (player.position === 1) posClass += ` ${styles.first}`;
                        else if (player.position === 2) posClass += ` ${styles.second}`;
                        else if (player.position === 3) posClass += ` ${styles.third}`;

                        return (
                            <li key={player.id} className={`${styles.playerRow} ${isMe ? styles.isMe : ''}`}>
                                <div className={posClass}>{player.position}</div>
                                <div className={styles.playerInfo}>
                                    <p className={styles.playerName}>
                                        {player.name}
                                        {isMe && <span className={styles.youTag}>você</span>}
                                    </p>
                                    <p className={`${styles.playerStatus} ${styles[status.className]}`}>
                                        {status.label}
                                        {duration && ` · ${duration}`}
                                    </p>
                                </div>
                                <div className={styles.playerScore}>
                                    {player.score}
                                    <small>pts</small>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            )}
        </div>
    );
}
