import classes from './PokemonBrowse.module.css';
import { useSearchParams } from 'react-router-dom';
import { modes } from '../models/pokemonModels';
import PokemonListMode from '../components/PokemonListMode/PokemonListMode';
import PaginatedList from '../components/PaginatedList/PaginatedList';
import InfiniteList from '../components/InfiniteList/InfiniteList';

const PokemonBrowser: React.FC = () => {

    const [searchParams] = useSearchParams();

    const mode = searchParams.get('mode') || modes.PAGINATED;

    function setPageStyle(): string {
        if (mode === modes.PAGINATED) {
            return classes.pokemonPaginatedPage;
        }
        if (mode === modes.INFINITE) {
            return classes.pokemonInfinitePage;
        }
        return "";
    }

    return (
        <main className={`page-wrapper ${setPageStyle()}`}>
            <h1 className={classes.pageTitle}> Pokedex </h1>
            <p className={classes.pageCaption}> Discover and explore Pokemon with { mode === modes.PAGINATED? "page controls" : "infinite scroll" } </p>
            <PokemonListMode />
            { mode === modes.PAGINATED && <PaginatedList key={mode} /> }
            { mode === modes.INFINITE && <InfiniteList key={mode} /> }
        </main>
    )
}

export default PokemonBrowser;