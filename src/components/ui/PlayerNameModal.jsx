'use client';

import { useState } from 'react';
import { getSavedName } from '@/lib/player';
import styles from './PlayerNameModal.module.css';

export default function PlayerNameModal({ onConfirm, onClose }) {
    const [name, setName] = useState(() => getSavedName());

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if (trimmed) onConfirm(trimmed);
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="name-title"
            >
                <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Fechar">
                    <span className="material-symbols-outlined">close</span>
                </button>
                <div className={styles.iconWrapper}>
                    <span className="material-symbols-outlined">person_add</span>
                </div>
                <h2 id="name-title" className={styles.title}>Qual é o seu nome?</h2>
                <p className={styles.subtitle}>
                    Ele aparece no ranking ao vivo. Use nome e sobrenome para não confundir com colegas.
                </p>
                <form onSubmit={handleSubmit}>
                    <div className={styles.inputGroup}>
                        <input
                            className={styles.input}
                            type="text"
                            placeholder="Ex.: Ana Souza"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoFocus
                            autoComplete="off"
                            autoCapitalize="words"
                            enterKeyHint="go"
                            maxLength={20}
                            aria-label="Seu nome"
                        />
                        <span className={`material-symbols-outlined ${styles.inputIcon}`} aria-hidden="true">badge</span>
                    </div>
                    <button className={styles.playButton} type="submit" disabled={!name.trim()}>
                        <span>JOGAR AGORA</span>
                        <span className="material-symbols-outlined">play_circle</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
