import styles from "./AsteroidAction.module.css";
import { memo } from "react";

export const AsteroidAction = memo(({ isDangerous, onDestroymentClick, isAdded }) => {
    return (
        <div className={styles.container}>
            <div>Оценка:</div>
            <div style={{ fontWeight: 'bold' }}>
                {isDangerous ? 'Опасен' : 'Не опасен'}
            </div>
            <button className={styles.button} onClick={onDestroymentClick}>
                {isAdded ? 'Отобран' : 'На уничтожение'}
            </button>
        </div>
    );
});

AsteroidAction.displayName = "AsteroidAction";