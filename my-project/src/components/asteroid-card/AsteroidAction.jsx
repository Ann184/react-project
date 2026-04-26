import styles from "./AsteroidAction.module.css";
import { useAction } from "../../ActionContext";

export const AsteroidAction = ({ isDangerous, asteroid }) => {
  const { addToBasket } = useAction();

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToBasket(asteroid);
  };

  return (
    <div className={styles.container}>
      <div>Оценка:</div>
      <div>{isDangerous ? "Опасен" : "Не опасен"}</div>
      <button className={styles.button} onClick={handleClick}>
        На уничтожение
      </button>
    </div>
  );
};