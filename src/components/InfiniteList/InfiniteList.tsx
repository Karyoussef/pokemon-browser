import { useEffect, useState } from "react";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import { fetchPokemonPage } from "../../api/api";
import classes from './InfiniteList.module.css';
import PokemonCard from "../PokemonCard/PokemonCard";

const InfiniteList: React.FC = () => {

    const [currPage, setCurrPage] = useState(0);
    const [list, setList] = useState<PokemonDetailsItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchPage(currPage: number) {
            setIsLoading(true);
            const pokemonPage = await fetchPokemonPage(currPage.toString());
            setList((prevList) => {
                return prevList.concat(pokemonPage);
            })
            setIsLoading(false);
        }
        fetchPage(currPage);
    }, [currPage])

    return (
        <>
            <div className={classes.gridWrapper}>
                {list.map(item => <PokemonCard item={item} key={item.name} />)}
            </div>
            {isLoading && <h1>Loading...</h1>}
        </>
    )
}

export default InfiniteList;