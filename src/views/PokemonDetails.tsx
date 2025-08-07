import classes from './PokemonDetails.module.css';
import PokemonDetailsItem from "../components/PokemonDetailsItem/PokemonDetailsItem";

const PokemonDetails: React.FC = () => {
    return (
        <main className={`page-wrapper ${classes.pageWrapperBackground}`}>
            <PokemonDetailsItem />
        </main>
    )
}

export default PokemonDetails;