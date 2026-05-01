import { useAction } from "../../ActionContext";
import { AsteroidCard } from "./AsteroidCard";
import { memo, useCallback } from "react"; 

export const AsteroidCardContainer = memo((props) => {
    const { basket, addToBasket } = useAction();

    const isAdded = basket.some((it) => it.id === props.id);

    const onDestroymentClick = useCallback((asteroid) => {
        addToBasket(asteroid);
    }, [addToBasket]);

    return (
        <AsteroidCard 
            {...props} 
            isAdded={isAdded} 
            onDestroymentClick={onDestroymentClick} 
        />
    );
});

AsteroidCardContainer.displayName = "AsteroidCardContainer";