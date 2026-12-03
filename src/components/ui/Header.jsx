import Link from 'next/link';
import styles from './Header.module.css';

export default function Header({ variant = 'home', playerName, isConnected, children }) {
    return (
        <header className={`${styles.header} ${variant === 'game' ? styles.headerGame : ''}`}>
            <Link href="/" className={styles.logo} aria-label="EcoPlay, início">
                <span className={styles.logoIcon}>
                    <span className="material-symbols-outlined">eco</span>
                </span>
                <span className={`${styles.logoText} ${variant === 'game' ? styles.logoTextGame : ''}`}>EcoPlay</span>
            </Link>

            {variant === 'game' ? (
                <div className={styles.gameRight}>
                    <div className={styles.playerChip} title={isConnected ? 'Conectado ao ranking' : 'Reconectando ao ranking...'}>
                        <span className={`${styles.statusDot} ${isConnected ? styles.online : styles.offline}`} />
                        <span className={styles.playerName}>{playerName}</span>
                    </div>
                    {children}
                </div>
            ) : (
                <nav className={styles.nav}>
                    <Link className={styles.navLink} href="/ranking">
                        <span className="material-symbols-outlined">leaderboard</span>
                        Ranking
                    </Link>
                </nav>
            )}
        </header>
    );
}
