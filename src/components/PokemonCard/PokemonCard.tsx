import { Link } from "react-router-dom";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import classes from './PokemonCard.module.css'

const PokemonCard: React.FC<{item: PokemonDetailsItem}> = ({ item }) => {
    
    function getItemUrl(): string {
        const id = new URL(item.url).pathname.split('/').filter(Boolean).pop();
        return "details/" + id;
    }
    
    return (
        <Link to={getItemUrl()} className={classes.cardWrapper}>
            <img className={classes.spriteImg} src={item.sprite} alt={item.name} />
            <h3 className={classes.cardName} >{item.name}</h3>
        </Link>
    )
}

export default PokemonCard;