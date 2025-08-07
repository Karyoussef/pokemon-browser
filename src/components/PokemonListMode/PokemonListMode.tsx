import { useSearchParams } from "react-router-dom";
import classes from './PokemonListMode.module.css';
import { modes } from "../../models/pokemonModels";

const PokemonListMode: React.FC = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const mode = searchParams.get("mode") || modes.PAGINATED;

    return (
        <div className={classes.buttonsWrapper}>
            <button
                className={`${classes.modeButton} ${mode === modes.PAGINATED && classes.activeMode}`}
                onClick = {() => setSearchParams({mode: modes.PAGINATED})}
                disabled = {mode === modes.PAGINATED}
            >
                Page Controls 
            </button>
            <button
                className={`${classes.modeButton} ${mode === modes.INFINITE && classes.activeMode}`}
                onClick = {() => setSearchParams({mode: modes.INFINITE})}
                disabled = {mode === modes.INFINITE}
            >
                Infinite Scroll
            </button>
        </div>
    )
}

export default PokemonListMode;