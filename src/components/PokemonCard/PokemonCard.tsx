import { PokemonDetailsItem } from "../../models/pokemonModels";
import classes from './PokemonCard.module.css'

const PokemonCard: React.FC<{item: PokemonDetailsItem}> = ({ item }) => {
    return (
        <div className={classes.cardWrapper}>
            <img className={classes.spriteImg} src={item.sprite} alt={item.name} />
            <h3 className={classes.cardName} >{item.name}</h3>
        </div>
    )
}

export default PokemonCard;