import { memo, useCallback } from "react";
import { AsteroidAction } from "./AsteroidAction";
import { AsteroidData } from "./AsteroidData";
import styles from "./AsteroidCard.module.css";
import { Link } from "react-router";

export const AsteroidCard = memo((props) => {
    const { id, isDangerous, isAdded, onDestroymentClick, imageMode, isKilometers } = props;

    const clickHandler = useCallback((ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        
        if (typeof onDestroymentClick === 'function') {
            onDestroymentClick(props); 
        } else {
            console.error("Ошибка: onDestroymentClick не передан в AsteroidCard!");
        }
    }, [onDestroymentClick, props]);

    const containerClass = `${styles.container} ${isDangerous ? styles.dangerous : styles.safe}`;

    return (
        <Link to={`/asteroids/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className={containerClass}>
                <AsteroidData 
                    {...props}
                    imageType={imageMode} 
                    isKilometers={isKilometers} 
                />
                <AsteroidAction 
                    isDangerous={isDangerous} 
                    isAdded={isAdded}
                    onDestroymentClick={clickHandler} 
                />
            </div> 
        </Link>
    );
});

AsteroidCard.displayName = "AsteroidCard";