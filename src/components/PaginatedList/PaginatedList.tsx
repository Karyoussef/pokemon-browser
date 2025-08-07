import { Suspense } from "react";
import { Await, useLoaderData } from "react-router-dom";
import { PokemonDetailsItem } from "../../models/pokemonModels";
import PokemonCard from "../PokemonCard/PokemonCard";
import classes from './PaginatedList.module.css';

const PaginatedList: React.FC = () => {

    const { list } = useLoaderData<{list: PokemonDetailsItem[]}>();        

    return (
        <Suspense fallback={<p style={{textAlign: 'center'}} >Loading ...</p>}>
            <Await resolve={list}>
                {/* { (loadedList) => loadedList.map(item  => <PokemonCard item={item} key={item.name} />) } */}
                { (loadedList) => (
                    <div className={classes.gridWrapper}>
                        { loadedList.map(item  => <PokemonCard item={item} key={item.name} />) }
                    </div>
                ) }
            </Await>
        </Suspense>
    )
}

export default PaginatedList;